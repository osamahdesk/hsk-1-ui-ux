# HSK 1 — UI / UX

> A trilingual (AR / EN / CN) HSK 1 Mandarin learning platform with a
> scroll-controlled hero video, full curriculum, mock exam, image quiz and a
> dedicated single-page cram sheet for night-before-the-exam revision.
>
> Designed & built by **Osama Al-Huwaish** (`osamahdesk`).

**Live demo:** https://build-teyitmjs.devinapps.com

---

## What's inside

- **15 lessons** following the standard HSK 1 sequence (greetings → pronouns
  → family → numbers → time → school → eating → directions → adjectives →
  weather → routine → likes → polite forms → past actions → connectors).
- **150-word vocabulary** — the standard HSK 1 (2013) list, every word
  triple-glossed (Arabic / English / Hanzi + pinyin + part of speech).
- **Tap-to-translate reading** — tap any Hanzi character inside a paragraph
  to surface its pinyin and meaning instantly.
- **Grammar focus + dialogues + extra reading + exercises** per lesson:
  multiple-choice, fill-in-the-blank, matching, reorder.
- **Flashcards, dictionary, mock exam (20 q.), image quiz** with
  real Wikimedia photos for 15 nouns.
- **Single-page cram sheet** at `/study` — tones, sentence shape, exam tips,
  every lesson's vocab + grammar + dialogues on one scrollable page,
  print-friendly (save as PDF).
- **i18n** — AR (RTL, default), EN, CN. All UI strings flow through
  `frontend/src/lib/i18n.jsx`; no hard-coded text in components.
- **Scroll-controlled hero video** — scroll position scrubs the video time
  through a smoothed RAF loop. Honors `prefers-reduced-motion` (static
  poster fallback).

## Stack

| Layer    | Tech                                                      |
|----------|-----------------------------------------------------------|
| Frontend | React 18 · Tailwind CSS · CRA + craco                     |
| Routing  | React Router v6                                           |
| Icons    | lucide-react                                              |
| Fonts    | Reem Kufi · Tajawal · Fraunces · JetBrains Mono · Noto Sans SC |
| Backend  | FastAPI · Motor (MongoDB) · pydantic                      |
| Storage  | MongoDB (optional — falls back to in-memory)              |
| Build    | `npm install` · `npm run build` (no `--force` flags)      |

## Repo layout

```
hsk-1-ui-ux/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── media/hero.mp4              # 1080×1920, 30 fps, ~3 MB
│   │   └── images/quiz/*.jpg           # 15 image-quiz photos
│   ├── src/
│   │   ├── App.js                      # routes
│   │   ├── lib/i18n.jsx                # AR / EN / CN translations (~600 lines)
│   │   ├── data/
│   │   │   ├── hsk1.js                 # 150-word vocab + 15 lessons
│   │   │   └── hsk1_extras.js          # extra grammar / dialogues / cram notes
│   │   ├── components/
│   │   │   ├── ScrollHero.jsx          # scroll-scrubbed hero video
│   │   │   ├── WordPopover.jsx         # tap-to-translate Hanzi
│   │   │   ├── PageShell.jsx           # shared layout + page header
│   │   │   ├── TopNav.jsx · Footer.jsx · LangToggle.jsx · Reveal.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx · Learn.jsx · Lessons.jsx · Lesson.jsx
│   │   │   ├── Vocab.jsx · Flashcards.jsx · Reading.jsx · Writing.jsx
│   │   │   ├── Listening.jsx · Grammar.jsx · Exercises.jsx · Exam.jsx
│   │   │   ├── Dictionary.jsx · ImageQuiz.jsx
│   │   │   └── Study.jsx               # /study cram sheet
│   │   └── index.css · App.css
│   ├── craco.config.js · tailwind.config.js · postcss.config.js
│   └── package.json
└── backend/
    ├── server.py                        # FastAPI app
    ├── hsk1_data.py / hsk1_data.json    # backend mirror of curriculum
    ├── requirements.txt
    └── .env.example
```

## Running locally

### Frontend

```bash
cd frontend
npm install
npm start                # → http://localhost:3000
```

Production build:

```bash
cd frontend
npm run build            # outputs to ./build (~100 KB JS gz, ~6 KB CSS gz)
```

### Backend (optional)

The frontend persists progress to `localStorage` and works fully without the
backend. Run the API only if you want server-side persistence and the public
endpoints below.

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
#   MONGO_URL=mongodb://localhost:27017     (optional — falls back to memory)
#   DB_NAME=hsk_v1
#   CORS_ORIGINS=http://localhost:3000
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

The frontend reads `REACT_APP_BACKEND_URL` from `frontend/.env` (defaults to
same-origin).

### Backend endpoints

| Method | Path                  | Purpose                                    |
|--------|-----------------------|--------------------------------------------|
| GET    | `/api/curriculum`     | Full HSK 1 curriculum (15 lessons)         |
| GET    | `/api/vocab`          | 150-word vocab list                        |
| GET    | `/api/lesson/:id`     | Single lesson detail                       |
| POST   | `/api/exam`           | Generate a randomised mock exam            |
| POST   | `/api/exam/submit`    | Score an exam attempt                      |
| GET/POST | `/api/progress`     | Per-user progress snapshots                |

## Routes (frontend)

| Path          | Page                                          |
|---------------|-----------------------------------------------|
| `/`           | Landing — scroll hero, features, CTA          |
| `/learn`      | Dashboard with progress + cards               |
| `/lessons`    | All 15 lessons grid                           |
| `/lessons/:id`| Lesson detail (vocab + grammar + dialogues + reading + exercises) |
| `/vocab`      | All 150 words, filterable                     |
| `/flashcards` | Two-sided flashcards by lesson                |
| `/study`      | **Cram sheet** — everything on one page       |
| `/reading`    | Reading texts with tap-to-translate           |
| `/grammar`    | Grammar reference grouped by lesson           |
| `/exercises`  | Mixed exercise pool                           |
| `/exam`       | 20-question mock HSK 1 exam                   |
| `/dictionary` | Search any of the 150 words trilingually      |
| `/image-quiz` | Real-photo → Hanzi quiz                       |

## Visual design

Inherits the dark-ink visual language of `osamah-alhuwash.onrender.com`:

| Token       | Value     | Usage                          |
|-------------|-----------|--------------------------------|
| `--ink-0`   | `#f6f3ec` | Cream — page background        |
| `--ink-9`   | `#0b0b0c` | Dark — primary ink / footer    |
| `--accent`  | `#d1ff3a` | Lime — pills, CTAs             |
| `--brick`   | `#c44a2a` | Brick — wrong-answer indicator |
| `--sky`     | `#8cb8ff` | Sky — secondary accent         |

Typography: Reem Kufi for nav/headings, Tajawal for Arabic body, Fraunces for
display italics, JetBrains Mono for labels, Noto Sans SC for Hanzi.

## Accessibility

- All interactive elements keyboard-reachable.
- `prefers-reduced-motion: reduce` disables hero scroll-scrub and falls back
  to a static poster.
- AR layout is true RTL via `dir="rtl"` on `<html>`; toggling language flips
  document direction.
- Color contrast: cream/ink pair is AA across body text sizes.

## Content notes

The 150-word HSK 1 vocabulary list is standardised reference data. Lesson
topics follow the conventional HSK 1 sequence. All example sentences, reading
paragraphs, dialogues and exercise prompts in this app were authored for
`hsk-v1` using only vocabulary already introduced in-scope; they are not
reproductions of any third-party textbook.

## License

© Osama Al-Huwaish. All rights reserved on the platform code, design, and
written learning content.
