# Principia Physica — CLAUDE.md
<!-- cto:version:1 -->

## Project
Physics education SPA for Indonesian high school students. Python backend (stdlib only), vanilla JS frontend, SQLite for exercises.

## Stack
- **Backend:** Python 3.12+, `ThreadingHTTPServer`, no pip deps
- **Frontend:** Vanilla JS, single `index.html` SPA, CSS variables
- **DB:** SQLite (`data/fisika.db`, auto-created)
- **Fonts:** Google Fonts (Inter) — offline fallback included

## Quick Start
```bash
py server.py               # → http://127.0.0.1:8000 (Windows Launcher)
py server.py --port 9000
py server.py --tanpa-browser
```

## Key Files
| File | Purpose |
|------|---------|
| `server.py` | HTTP router + API endpoints |
| `fisika/bab.py` | Static data: chapters, sub-chapters, slider params |
| `static/index.html` | Full SPA (all pages as hidden sections) |
| `static/css/style.css` | All styles incl. dark/light theme |
| `static/js/app.js` | Main JS logic (~5100 lines) |
| `static/js/mindmap.js` | Interactive concept maps |
| `static/js/latihan.js` | Exercise, review & explanations, stats, streak module |

## Architecture
- **Routing:** hash-based (`#gerak`, `#dinamika`, etc.) via `rute()` in `app.js`
- **Sections:** each page is `<section hidden>` inside `.wadah`
- **Themes:** `data-tema="light|dark"` on `<html>`, all colors via CSS vars
- **API pattern:** `GET /api/<bab>/<sub>/analogi?params` → `{durasi, html}`

## Active Chapters
`gerak` · `dinamika` · `termodinamika` · `fluida` · `optik` · `listrik` · `tegar` · `gelombang`

## Conventions
- **Language:** Indonesian identifiers/UI (`bab`, `soal`, `rute`, etc.)
- **Colors:** CSS variables only — never hardcode colors
- **No new deps:** No pip, no npm, no CDN scripts
- **Line endings:** CRLF for main files; LF for fisika/*.py modules

## On-Demand Docs
- Architecture details → [docs/INDEX.md](docs/INDEX.md)
- Quick start guide → [.claude/QUICK_START.md](.claude/QUICK_START.md)
- Common mistakes → [.claude/COMMON_MISTAKES.md](.claude/COMMON_MISTAKES.md)
- Architecture map → [.claude/ARCHITECTURE_MAP.md](.claude/ARCHITECTURE_MAP.md)

<!-- cto:sections:start -->
<!-- cto:sections:end -->
