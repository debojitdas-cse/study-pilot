# Study Pilot — The Living Notebook

**বই + খাতা, এক app-এ।** An offline-first study app for engineering students that aims to replace the whole study bag: textbook, notebook (খাতা), PYQ guide, formula chart, revision notes and last-minute exam panic — in one place, in Bangla + English.

Built as a flagship portfolio project under the App Architect Constitution: original visual identity ("The Living Notebook"), no fake features, and honest labelling of everything that is a starter pack.

## The signature idea — one app, two seasons

- **Semester Mode — "The Living Notebook":** warm paper background, ink-blue handwriting energy, highlighter strokes and red-pen stamps. Subjects are notebook covers on a shelf; chapters are pages.
- **Exam Mode — "The War Room":** flip one toggle (or enter the War Room) and the whole app transforms into a dark, red-pen mission theme with countdown, ranked important questions and a day-wise plan.

## What's inside (all working)

| Feature | What it does |
|---|---|
| Onboarding | Name, stream (CSE/IT/ECE/EE/ME/CE), semester 1–8 → profile saved on-device. The shelf then shows that stream+semester's real subjects. |
| হ্যাঙ্গার (Home) | Greeting, today's revision queue, exam countdown, continue-reading, subject shelf (your own stream+semester), quick tools. |
| Subject Shelf | **All 6 streams × 8 semesters × every subject (273 subjects)** as notebook covers, via one flow: pick stream → pick semester → see that semester's subjects. A switcher on the shelf browses any stream/semester without touching your saved profile (or save the browsed combo as yours). Content subjects show reading progress; the rest honestly show a "Content pack আসছে" badge. |
| Chapter Reader | Original, concise, exam-focused notes (see the notes standard below). Every section has an **"Easy ভাষায়"** simple-explanation toggle and key-point boxes. Mark-as-read tracking. |
| Formula Universe | 19 formulas with when-to-use + a worked example each. Search, subject filter, working copy button. |
| Revision Engine | 24 flashcards with flip animation and a simple spaced-repetition system (জানি → 1/3/7-day return, জানি না → 10-minute return). Daily queue + progress stats. |
| PYQ Dashboard | Previous-year questions get their own dashboard with the **same stream → semester → subject flow**. Each subject opens its solved PYQs: question, year, marks, red-pen frequency stamp, and a **full step-by-step model solution** (all 15 sample questions have worked solutions, not just outlines). Subjects without a pack show an honest "PYQ pack আসছে" page. |
| Snap-a-Doubt | Ask a question → the app first searches its own notes/formulas/PYQs/flashcards and shows real matches. Optional photo attach (downscaled, saved to doubt history). AI answers only via your own Ollama (below). |
| Infinite Notebook | Your own notes: create/edit/delete/search, organised by subject, stored on-device. |
| Exam War Room | Exam-date countdown, top questions ranked by PYQ frequency, an auto-generated day-wise study plan, and a printable **One-Night Sheet** (top formulas + top PYQ outlines on one page). |
| Settings | Profile, exam date, Ollama connection (with a real connection-test button), full data reset. |
| PWA | Installable, with a service worker caching the app shell for offline use. |

## Curriculum coverage

The **subject map is complete**: real MAKAUT/AICTE-style subject lists for **all 6 streams (CSE, IT, ECE, EE, ME, CE) × all 8 semesters — 273 subjects** (`lib/curriculum.ts`, the single source of truth for the shelf, onboarding, subject pages, PYQ dashboard and notebook). Every stream+semester combination has a shelf, and every subject has its own page — no combination dead-ends. Semesters 1–2 are largely common across streams (Mathematics I/II, Physics, Chemistry, Programming in C, Basic Electrical/Electronics, Engineering Mechanics, …).

The **authored content pack** (chapter notes, formulas, flashcards, solved PYQs) currently covers **CSE Semester 3**:

- **Data Structures & Algorithms** — Stacks & Queues · Trees & BST · Sorting & Searching
- **Computer Organisation & Architecture** — Number Systems & Boolean Algebra · CPU Organisation & Pipelining
- **Analog & Digital Electronics** — Logic Gates & Combinational Circuits · Flip-Flops & Sequential Circuits
- **Mathematics III** — Probability Basics & Bayes · Random Variables & Distributions

Every other subject opens its own page with an honest "content pack আসছে" state and a working Notebook (you can file your own notes under any of the 273 subjects) — nothing is faked, and no fake notes or PYQs are shown for unwritten packs.

## The notes standard

Notes in Study Pilot are **topic-wise and important-parts-only** — never whole-book dumps. Each chapter contains only the concepts that actually repeat in semester exams, organised by topic and ordered by importance. The most exam-critical sections carry a red-pen **"পরীক্ষায় বারবার আসে"** (comes in exams again and again) stamp in the reader, and every chapter states this standard up front so students know exactly what they are — and are not — reading.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
# or production:
npm run build
npm run start
```

No environment variables and no API keys are required for the core app. All user data (profile, progress, notes, doubts) lives in the browser's `localStorage` on the device.

## Optional: AI doubt answers (Ollama)

1. Run [Ollama](https://ollama.com) on your laptop/server and pull a model, e.g. `ollama pull llama3.1:8b`.
2. In the app: **Settings → AI Connection** → set the Ollama URL (e.g. `http://localhost:11434`) and model name → **Connection Test** → Save.
3. In **Snap-a-Doubt**, saved doubts get an "AI-কে জিজ্ঞেস করো" button that sends the question (plus matched notes context) to your Ollama `/api/generate`.

Notes: if the app is opened from a different origin than Ollama, start Ollama with `OLLAMA_ORIGINS=*` or requests will be blocked by CORS. If no AI is configured, the app says so plainly and never invents an answer.

## Honest limitations (Phase 1)

- **PYQ Dashboard is a starter/sample pack.** Questions are written in the style of MAKAUT-pattern semester papers, each with a full step-by-step model solution; the frequency stamps are part of that sample pack. They are **not** verified copies of real university papers — real papers will be added with sources cited.
- **One full content pack only** (CSE Semester 3). The curriculum *map* is complete for all streams/semesters (273 subjects, each with its own page and notebook), but authored notes/formula/flashcard/solved-PYQ packs for other streams/semesters are not written yet — those subjects show honest "pack আসছে" states.
- **Photo doubts are stored, not read.** Photo OCR/AI reading of a photographed question is not implemented; photo analysis requires the AI connection and is not yet wired to a vision model.
- **Highlight-to-explain** from the original blueprint is represented by the per-section "Easy ভাষায়" explanations; free-text selection → AI explain arrives with the AI layer's next phase.
- **Lab Companion** (from the blueprint) is not in Phase 1.
- Data is per-device/per-browser (localStorage). No accounts, no cloud sync, no multi-device support yet.
- Google Fonts load from the network; offline, the app falls back to system fonts.

## Tech

Next.js 15 (App Router) · React 19 · TypeScript · hand-written CSS design system (no Tailwind, no UI kit) · localStorage state · service-worker PWA.

## Project structure

```
app/          routes (home, onboarding, subjects, read, formulas, revision, pyq, doubt, notebook, war-room, settings)
components/   AppShell (nav + Exam Mode), icons, shared UI (stamps, page heads)
lib/          types, localStorage store, SRS engine, material search, content data
public/       PWA manifest, service worker, icon
```
