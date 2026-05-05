# HSK 1 Learning Platform — `hsk-v1`

A Mandarin learning platform built around the standardised HSK 1 vocabulary
(150 core words) with structured lessons, an interactive vocab system, reading
texts with clickable words, grammar notes, exercises and a mock exam.

The landing page features a scroll-controlled, scrub-able hero video.
Reduced-motion users get a static poster fallback.

## Stack

- Frontend: React 18 + Tailwind CSS + CRA (craco)
- Backend: FastAPI + MongoDB (Motor)
- Languages: Arabic (default), English, simplified Chinese — all UI strings
  flow through `lib/i18n.jsx`. No hard-coded text in components.

## Layout

```
frontend/
  public/index.html
  public/media/hero.mp4
  src/App.js                   # routes
  src/lib/i18n.jsx             # AR / EN / CN translations
  src/data/hsk1.js             # 150-word vocab list + 15 lessons + grammar
  src/components/ScrollHero    # scroll-scrubbed hero video
  src/components/WordPopover   # clickable word → translation popover
  src/pages/                   # Landing / Learn / Lesson / Vocab / ...
backend/
  server.py                    # FastAPI app
  requirements.txt
```

## Running locally

```bash
# frontend
cd frontend
npm install
npm start            # http://localhost:3000

# backend (in another shell)
cd backend
pip install -r requirements.txt
cp .env.example .env # set MONGO_URL, DB_NAME, CORS_ORIGINS
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

The frontend reads `REACT_APP_BACKEND_URL` from `frontend/.env` (falls back to
the same origin when proxied).

## Deployment

- **Frontend** — Render, root `frontend`, build `npm install && npm run build`,
  publish `build`.
- **Backend** — any FastAPI host with MongoDB connectivity.

## HSK 1 content notes

The vocabulary list (150 words) follows the standard HSK 1 (2013) word list —
factual reference data. Lesson topics mirror the textbook's sequence
(greetings → pronouns → family → numbers → time → school → eating → adjectives →
daily life → demonstratives → weather → routine → health → connectors). All
example sentences, reading paragraphs and exercise prompts in this app are
written for `hsk-v1` and only reuse vocabulary already introduced in-scope —
they are not copied from the textbook.
