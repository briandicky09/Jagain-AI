<div align="center">
  <img src="public/favicon.svg" alt="JAGAIN AI Logo" width="84" />
  <h1>JAGAIN AI</h1>
  <p><strong>Wildfire Reporting, Geospatial Monitoring &amp; Human-in-the-Loop Coordination Platform</strong></p>
  <p>
    <a href="#project-overview">Overview</a> ·
    <a href="#features">Features</a> ·
    <a href="#tech-stack">Tech Stack</a> ·
    <a href="#screenshots">Screenshots</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#testing">Testing</a>
  </p>
</div>

---

## Project Overview

**JAGAIN AI** is a citizen wildfire reporting, geospatial monitoring, and emergency dispatch coordination platform built for Kalimantan, Indonesia. It pairs a **Laravel 13 + Inertia React 19** web monolith with a **Python FastAPI** multimodal AI microservice for preliminary triage, semantic-geospatial duplicate detection, and multi-layer privacy protection—keeping final verification and dispatch authority strictly under human-in-the-loop control.

---

## Features

- **Map-Based Citizen Reporting:** Interactive Leaflet / GPS coordinate selection, Kalimantan geographic bounds validation, photo evidence upload, and unique tracking codes (`JGN-YYYYMM-XXXXX`) via `/lapor` and `/laporan-saya`.
- **4-Layer Separation Architecture:** Strictly decouples administrative report status, observed field fire conditions (`OBSERVED_ACTIVE`, `OBSERVED_CONTAINED`, `OBSERVED_EXTINGUISHED`), AI triage recommendations, and human verifier decisions.
- **OPD Operational Dispatch (`/opd`):** Agency assignments for BPBD, Manggala Agni, and Damkar with progress timelines, field evidence uploads, and printable assignment views.
- **Public Transparency Map (`/peta`):** Open wildfire & satellite hotspot map with automatic PII scrubbing via `Report::toPublicArray()`.
- **Multimodal AI Microservice (`ai-service/`):** Negation-aware Indonesian text triage + swappable zero-shot vision adapters (`CLIP` / `SigLIP`), multilingual semantic-geospatial duplicate scoring (`paraphrase-multilingual-MiniLM-L12-v2`), EXIF/IPTC/XMP stripping (PHP GD + Pillow), and PII redaction before external/model processing.

---

## Tech Stack

| Layer                               | Technology                                                                                                                                |
| :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| **Web Backend**                     | Laravel `^13.17` · PHP `^8.3` · Laravel Fortify · Wayfinder · Inertia.js `^3.0`                                                           |
| **Frontend UI**                     | React `19.2` · TypeScript `^5.7` · Tailwind CSS `4` · Radix UI · Leaflet / React Leaflet `5` · Sonner                                     |
| **AI Microservice (`ai-service/`)** | Python `3.11+` · FastAPI · Pydantic v2 · PyTorch CPU · Hugging Face (`CLIP` / `SigLIP`, `paraphrase-multilingual-MiniLM-L12-v2`) · Pillow |
| **Database**                        | SQLite (`database/demo.sqlite` for local/demo) · PostgreSQL / Supabase (production)                                                       |
| **Testing & Quality**               | Pest PHP `^5.3` · Larastan / PHPStan Level 7 · Laravel Pint · `vite-plus` (`vp check`, `tsc`) · Ruff & Pytest                             |

---

## Screenshots

|                   Landing Page (`/`)                    |        Public Wildfire Distribution Map (`/peta`)        |
| :-----------------------------------------------------: | :------------------------------------------------------: |
| ![JAGAIN AI Landing Page](docs/screenshots/landing.png) | ![JAGAIN AI Public Map](docs/screenshots/public-map.png) |

|       Role & Quick-Demo Login (`/login`)       |
| :--------------------------------------------: |
| ![JAGAIN AI Login](docs/screenshots/login.png) |

---

## Installation

### Prerequisites

- PHP `8.3+` (with `gd`, `mbstring`, `pdo_sqlite` / `pdo_pgsql`) and Composer `2.x`
- Node.js `20+` and npm
- Python `3.11+` (for `ai-service/`)

### 1. Web Application Setup (Root)

```powershell
git clone https://github.com/briandicky09/Jagain-AI.git
cd Jagain-AI
composer install
cp .env.example .env
php artisan key:generate
New-Item -ItemType File -Force -Path database/database.sqlite
php artisan migrate --seed
npm ci
npm run build
```

### 2. AI Microservice Setup (`ai-service/`)

```powershell
cd ai-service
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
```

Set matching `AI_SERVICE_SECRET` values (`>= 32` characters) in both root `.env` and `ai-service/.env`.

### 3. Run Both Services

```powershell
# Terminal 1 — AI Microservice
cd ai-service
.venv\Scripts\uvicorn.exe app.main:app --host 127.0.0.1 --port 8001 --reload

# Terminal 2 — Laravel Web App
php artisan serve
```

---

## Environment Configuration

### Web Application ([`.env.example`](.env.example))

| Variable                                                                    | Description                                        | Default / Example                       |
| :-------------------------------------------------------------------------- | :------------------------------------------------- | :-------------------------------------- |
| `APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_URL`                                 | Application settings and encryption key            | `JAGAIN`, `local`, `http://jagain.test` |
| `DB_CONNECTION`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`     | SQLite locally or PostgreSQL in production         | `sqlite`                                |
| `SESSION_DRIVER`, `SESSION_ENCRYPT`, `SESSION_SECURE_COOKIE`                | Encrypted database sessions (`true` HTTPS in prod) | `database`, `true`, `false`             |
| `AI_SERVICE_ENABLED`, `AI_SERVICE_URL`, `AI_SERVICE_SECRET`                 | FastAPI microservice URL & shared HMAC/secret      | `true`, `http://127.0.0.1:8001`         |
| `AI_SERVICE_TIMEOUT`, `AI_DUPLICATE_WINDOW_HOURS`, `AI_DUPLICATE_RADIUS_KM` | Timeout and duplicate detection window             | `15`, `72`, `25`                        |
| `NASA_FIRMS_MAP_KEY`, `NASA_FIRMS_SOURCE`, `NASA_FIRMS_BBOX`                | Optional NASA FIRMS satellite hotspot feed         | `VIIRS_SNPP_NRT`, Kalimantan bbox       |

### AI Microservice ([`ai-service/.env.example`](ai-service/.env.example))

| Variable                                                                 | Description                                                 | Default / Example                             |
| :----------------------------------------------------------------------- | :---------------------------------------------------------- | :-------------------------------------------- |
| `AI_APP_NAME`, `AI_ENV`, `AI_LOG_LEVEL`, `AI_SERVICE_SECRET`             | Microservice metadata and shared secret (`>= 32` chars)     | `JAGAIN AI Microservice`, `development`       |
| `AI_EMBEDDING_BACKEND`, `AI_EMBEDDING_MODEL`                             | Embedding backend (`sentence_transformer` or `lightweight`) | `paraphrase-multilingual-MiniLM-L12-v2`       |
| `AI_VISION_BACKEND`, `AI_VISION_MODEL`, `AI_PRELOAD_MODELS`              | Zero-shot vision model (`clip`, `siglip`, `unavailable`)    | `clip`, `openai/clip-vit-base-patch32`        |
| `AI_NER_BACKEND`, `AI_NER_MODEL`                                         | PII redaction NER (`heuristic` or `transformers`)           | `heuristic`, `cahya/bert-base-indonesian-NER` |
| `AI_MAX_IMAGE_BYTES`, `AI_MAX_REQUEST_BYTES`, `AI_RATE_LIMIT_PER_MINUTE` | Payload size and rate limits                                | `5242880`, `10485760`, `120`                  |
| `AI_DEDUP_*`                                                             | Semantic, geo, time, and category weights/thresholds        | `0.50` / `0.30` / `0.15` / `0.05`             |

---

## Usage

### Key Routes

- **Public:** `/` (landing), `/peta` (public wildfire map), `/laporan-publik/{tracking_code}`, `/panduan-keselamatan`, `/tentang-kami`
- **Citizen:** `/lapor`, `/laporan-saya`, `/laporan-saya/{tracking_code}`
- **Admin / Verifier:** `/admin`, `/admin/reports`, `/admin/ai-intelligence`, `/admin/agencies`, `/admin/audit-logs`
- **OPD Agency:** `/opd/dashboard`, `/opd/tugas`, `/opd/peta`

### Seeded Development Accounts (`DatabaseSeeder`)

| Role                   | Email                  | Password   |
| :--------------------- | :--------------------- | :--------- |
| **Administrator**      | `admin@jagain.id`      | `password` |
| **OPD / BPBD Kalbar**  | `opd.kalbar@jagain.id` | `password` |
| **OPD Officer**        | `petugas@bpbd.go.id`   | `password` |
| **Community Reporter** | `warga@jagain.id`      | `password` |

---

## Testing

```powershell
# TypeScript typecheck & production build
npm run types:check
npm run build

# Laravel Pest test suite
php artisan test

# Static checks
composer lint:check
composer types:check

# AI Microservice (inside ai-service/)
ruff check .
pytest -v
python evaluation/benchmarks/run_benchmarks.py
```

**Verified Locally in Audit Session:**

- `npm run types:check` (`tsc --noEmit`): `0` errors
- `npm run build` (`vp build`): passed (`3298` modules transformed)
- `php artisan test` (Pest): `123 passed` (`604 assertions`, `12.39s`)

---

## Project Structure

```text
Jagain-AI/
├── app/                        # Laravel domain logic, Controllers, Models, Services & Privacy redaction
├── ai-service/                 # Python FastAPI microservice (triage, similarity, benchmarks, pytest)
├── config/ & database/         # Laravel configs, 33 migrations, seeders & demo.sqlite
├── docs/
│   ├── screenshots/            # Captured application screenshots
│   └── ...                     # ARCHITECTURE.md, AI_ARCHITECTURE.md, AI_API.md, AI_SECURITY.md, QA reports
├── resources/js/               # React 19 + TypeScript + Inertia + Leaflet UI
├── routes/web.php              # Web, Citizen, Admin & OPD routes
├── tests/                      # Pest Feature & Unit test suites
├── docker-compose.ai.yml       # AI microservice container config
├── composer.json & package.json
└── phpstan.neon & pint.json
```

---

## Author

**Brian Dicky** — Informatics Student at UPN "Veteran" Jawa Timur

- GitHub: [github.com/briandicky09](https://github.com/briandicky09)
- LinkedIn: [linkedin.com/in/briandicky](https://www.linkedin.com/in/briandicky/)
