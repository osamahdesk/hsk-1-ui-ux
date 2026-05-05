"""Backend dataset for hsk-v1.

The dataset is sourced from the JSON snapshot of the frontend's
`src/data/hsk1.js` module, exported via a tiny Node script. Keeping a single
source of truth (the JS file) and a generated JSON mirror prevents the
frontend and backend from drifting apart.

Regenerate `hsk1_data.json` with:
    node --input-type=module -e "
        import('../frontend/src/data/hsk1.js').then(m => process.stdout.write(
            JSON.stringify({
                LEVEL: 'HSK1',
                VOCAB: m.VOCAB,
                LESSONS: m.LESSONS.map(l => ({
                    id: l.id, title: l.title, intro: l.intro,
                    vocab_ids: l.vocabIds, grammar: l.grammar,
                    reading: l.reading, exercises: l.exercises,
                }))
            })
        ));"  > backend/hsk1_data.json
"""

from __future__ import annotations

import json
import os
from typing import Any, Dict, List

_HERE = os.path.dirname(os.path.abspath(__file__))
_DATA_PATH = os.path.join(_HERE, "hsk1_data.json")

with open(_DATA_PATH, "r", encoding="utf-8") as fh:
    _data: Dict[str, Any] = json.load(fh)

LEVEL: str = _data.get("LEVEL", "HSK1")
VOCAB: List[Dict[str, Any]] = _data.get("VOCAB", [])
LESSONS: List[Dict[str, Any]] = _data.get("LESSONS", [])
