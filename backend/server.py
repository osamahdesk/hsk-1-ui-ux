"""hsk-v1 FastAPI backend.

Endpoints follow the handoff document for the Chinese learning platform:
  - GET  /api/health
  - GET  /api/curriculum                — list of lessons (high level)
  - GET  /api/vocab                     — full HSK 1 word list
  - GET  /api/lesson/{lesson_id}        — single lesson
  - GET  /api/exam                      — random exam questions
  - POST /api/progress                  — record per-user progress
  - POST /api/exam/submit               — record exam result

The vocab + lesson dataset lives in `hsk1_data.py` (mirrors the frontend
data/hsk1.js). Progress and exam results persist to MongoDB when MONGO_URL is
configured; otherwise they are kept in an in-memory store, which keeps local
dev easy and CI green.
"""

from __future__ import annotations

import os
import random
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from hsk1_data import LEVEL, LESSONS, VOCAB

# ---------- optional MongoDB ----------
MONGO_URL = os.getenv("MONGO_URL", "")
DB_NAME = os.getenv("DB_NAME", "hsk_v1")
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*").split(",")

_db = None
_motor_client = None
try:  # only import if MONGO_URL is set; keeps the app importable without motor.
    if MONGO_URL:
        from motor.motor_asyncio import AsyncIOMotorClient  # type: ignore

        _motor_client = AsyncIOMotorClient(MONGO_URL)
        _db = _motor_client[DB_NAME]
except Exception:  # pragma: no cover — optional dep
    _db = None
    _motor_client = None

# in-memory fallback
_memory: Dict[str, List[Dict[str, Any]]] = {"progress": [], "exam_results": []}


# ---------- schemas ----------
class ProgressIn(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=80)
    lesson_id: Optional[int] = None
    vocab_id: Optional[str] = None
    status: str = Field(..., pattern="^(started|done|learned|skipped)$")
    note: Optional[str] = None


class ExamSubmissionIn(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=80)
    score: int = Field(..., ge=0, le=100)
    total: int = Field(..., ge=1, le=200)
    correct: int = Field(..., ge=0, le=200)


# ---------- app ----------
app = FastAPI(title="hsk-v1 backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in CORS_ORIGINS if o.strip()] or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- helpers ----------
async def _insert(collection: str, doc: Dict[str, Any]) -> Dict[str, Any]:
    if _db is not None:
        await _db[collection].insert_one(doc)
    else:
        _memory.setdefault(collection, []).append(doc)
    return doc


# ---------- routes ----------
@app.get("/api/health")
async def health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "level": LEVEL,
        "vocab_count": len(VOCAB),
        "lessons_count": len(LESSONS),
        "store": "mongo" if _db is not None else "memory",
        "now": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/api/curriculum")
async def curriculum() -> Dict[str, Any]:
    return {
        "level": LEVEL,
        "lessons": [
            {
                "id": l["id"],
                "title": l["title"],
                "intro": l["intro"],
                "vocab_count": len(l["vocab_ids"]),
                "grammar_count": len(l["grammar"]),
                "exercises_count": len(l["exercises"]),
            }
            for l in LESSONS
        ],
    }


@app.get("/api/vocab")
async def vocab() -> Dict[str, Any]:
    return {"level": LEVEL, "count": len(VOCAB), "items": VOCAB}


@app.get("/api/lesson/{lesson_id}")
async def lesson(lesson_id: int) -> Dict[str, Any]:
    found = next((l for l in LESSONS if l["id"] == lesson_id), None)
    if not found:
        raise HTTPException(status_code=404, detail="lesson_not_found")
    vocab_items = [v for v in VOCAB if v["id"] in found["vocab_ids"]]
    return {**found, "vocab": vocab_items}


@app.get("/api/exam")
async def exam(n: int = 20) -> Dict[str, Any]:
    n = max(5, min(50, n))
    pool = random.sample(VOCAB, k=min(n, len(VOCAB)))
    questions = []
    for target in pool:
        decoys = random.sample([v for v in VOCAB if v["id"] != target["id"]], k=3)
        options = decoys + [target]
        random.shuffle(options)
        questions.append(
            {
                "prompt_hanzi": target["hanzi"],
                "prompt_pinyin": target["pinyin"],
                "options": [
                    {"id": o["id"], "ar": o["ar"], "en": o["en"], "hanzi": o["hanzi"]}
                    for o in options
                ],
                "answer": target["id"],
            }
        )
    return {"count": len(questions), "questions": questions}


@app.post("/api/progress")
async def post_progress(payload: ProgressIn) -> Dict[str, Any]:
    doc = {
        "_id": str(uuid.uuid4()),
        "user_id": payload.user_id,
        "lesson_id": payload.lesson_id,
        "vocab_id": payload.vocab_id,
        "status": payload.status,
        "note": payload.note,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await _insert("progress", doc)
    return {"ok": True, "id": doc["_id"]}


@app.post("/api/exam/submit")
async def post_exam(payload: ExamSubmissionIn) -> Dict[str, Any]:
    doc = {
        "_id": str(uuid.uuid4()),
        "user_id": payload.user_id,
        "score": payload.score,
        "correct": payload.correct,
        "total": payload.total,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await _insert("exam_results", doc)
    return {"ok": True, "id": doc["_id"], "score": payload.score}
