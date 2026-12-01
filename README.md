<div align="center">

<img src="public/favicon.svg" alt="JAGAIN AI Logo" width="84" />

<h3>JAGAIN AI — Pantau Karhutla. Kawal Penanganannya.</h3>

[![Laravel](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-v3-9553E9?style=for-the-badge&logo=inertia&logoColor=white)](https://inertiajs.com)
[![FastAPI](https://img.shields.io/badge/FastAPI-AI_Microservice-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<p>
  <a href="#fitur-utama">Fitur Utama</a> •
  <a href="#alur-pengguna">Alur Pengguna</a> •
  <a href="#tech-stack--arsitektur">Tech Stack</a> •
  <a href="#cara-menjalankan">Cara Menjalankan</a> •
  <a href="#pengujian--evaluasi">Pengujian</a> •
  <a href="#dokumentasi">Dokumentasi</a>
</p>

</div>

---

## Tentang JAGAIN AI

**JAGAIN AI** adalah platform pelaporan warga, pemantauan geospasial, dan koordinasi penanganan kebakaran hutan dan lahan (**karhutla**) di Indonesia (fokus awal wilayah Kalimantan).  
Platform ini menggabungkan web monolith **Laravel 13 + Inertia React 19** dengan microservice kecerdasan buatan (**Python FastAPI**) untuk triase multimodal awal, deteksi duplikasi semantik-geospasial, serta redaksi privasi berlapis—dengan kendali keputusan tetap penuh di tangan verifikator manusia (*human-in-the-loop*).

---

## Fitur Utama

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Pelaporan Warga, Peta &amp; Koordinasi OPD</h3>
      <ul>
        <li><b>Pelaporan Berbasis Peta</b>: Pemilihan koordinat interaktif Leaflet / GPS, validasi batas wilayah Kalimantan, unggah foto bukti aman, dan kode lacak unik (<code>JGN-YYYYMM-XXXXX</code>).</li>
        <li><b>4-Layer Separation</b>: Memisahkan tegas status administratif laporan, kondisi api lapangan aktual (<code>OBSERVED_ACTIVE</code>, <code>OBSERVED_CONTAINED</code>, <code>OBSERVED_EXTINGUISHED</code>), rekomendasi AI, dan keputusan verifikasi manusia.</li>
        <li><b>Posko Operasional OPD</b>: Penugasan ke BPBD, Manggala Agni, dan Damkar lengkap dengan timeline Gantt progres lapangan &amp; unggah bukti penanganan.</li>
        <li><b>Peta Publik Transparan</b>: Sebaran titik api &amp; hotspot satelit terbuka dengan data PII pelapor yang disaring otomatis (<code>Report::toPublicArray()</code>).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>AI Microservice &amp; Keamanan Privasi</h3>
      <ul>
        <li><b>Multimodal Triage</b>: Analisis teks Bahasa Indonesia sadar negasi &amp; indikator lahan gambut, dikombinasikan dengan adapter visi zero-shot yang dapat ditukar (<code>CLIP</code> / <code>SigLIP</code>).</li>
        <li><b>Deteksi Duplikasi Semantik-Geospasial</b>: Embedding multilingual <code>paraphrase-multilingual-MiniLM-L12-v2</code> (384-dim) + skor jarak geografis + kedekatan waktu tanpa menghapus laporan asli.</li>
        <li><b>Privasi Berlapis</b>: Penghapusan metadata EXIF/IPTC/XMP sebelum analisis AI (PHP GD + Pillow) dan redaksi PII (nama, NIK, telepon, email, alamat).</li>
        <li><b>Dashboard AI Intelligence</b>: Telemetri kesehatan service, latensi, memori, benchmark dev/test, serta pelacakan persetujuan verifikator.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Alur Pengguna

```mermaid
flowchart LR
    A["Masyarakat / Citizen\nLapor Koordinat & Foto (/lapor)"] --> B["Pembersihan EXIF & PII\nAnalisis AI Microservice"]
    B --> C["Administrator / Verifikator\nHuman-in-the-Loop & Cek Duplikat"]
    C --> D["Instansi OPD\nBPBD · Manggala Agni · Damkar"]
    D --> E["Posko & Penyelesaian\nGround Check & Peta Publik (/peta)"]
```

---

## Tech Stack &amp; Arsitektur

| Lapisan | Teknologi |
| :--- | :--- |
| **Backend Web** | Laravel `^13.17` • PHP `^8.3` • Laravel Fortify • Wayfinder • Inertia.js `^3.0` |
| **Frontend UI** | React `19.2` • TypeScript `^5.7` • Tailwind CSS `4` • Radix UI • Leaflet / React Leaflet `5` • Sonner |
| **AI Microservice (`ai-service/`)** | Python `3.11+` • FastAPI • Pydantic v2 • PyTorch CPU • Hugging Face (`CLIP` / `SigLIP`, `paraphrase-multilingual-MiniLM-L12-v2`) • Pillow |
| **Database** | PostgreSQL / Supabase (produksi) • SQLite (pengembangan lokal &amp; pengujian) |
| **Testing &amp; Quality** | Pest PHP `^5.3` • Larastan / PHPStan Level 7 • Laravel Pint • `vite-plus` (`vp check`, `tsc`) • Ruff &amp; Pytest |

<details>
<summary><b>Struktur Direktori &amp; Dokumentasi Kunci</b></summary>

```text
Jagain-AI/
├── app/                         # Domain Laravel, Controllers, Models, Services & Privacy redaction
├── ai-service/                  # Microservice FastAPI (triage teks/visi, similarity, benchmarks)
├── config/ & database/          # Konfigurasi Laravel, migrasi & seeders
├── resources/js/                # Komponen React 19 + TypeScript + Inertia + Leaflet
├── routes/                      # Web, Fortify auth & AI integration routes
├── tests/                       # Pest feature & unit tests
├── docs/                        # ARCHITECTURE, AI_ARCHITECTURE, AI_API, AI_SECURITY, DEMO_GUIDE, QA
├── docker-compose.ai.yml        # Orkestrasi AI microservice
├── composer.json & package.json
└── phpstan.neon & pint.json
```

</details>

---

## Cara Menjalankan

### Prasyarat
- PHP `8.3+` (ekstensi `gd`, `mbstring`, `pdo_sqlite` / `pdo_pgsql`) &amp; Composer
- Node.js `20+` / npm &amp; Python `3.11+`

### 1. Setup Laravel, AI Service &amp; Frontend
```powershell
git clone https://github.com/briandicky09/Jagain-AI.git
cd Jagain-AI

composer install
cp .env.example .env
php artisan key:generate

cd ai-service
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
```
> Isi nilai `AI_SERVICE_SECRET` yang sama (>= 32 karakter acak) di `.env` root dan `ai-service/.env`, lalu jalankan migrasi &amp; build di root:
```powershell
php artisan migrate --seed
npm install
npm run build
```

### 2. Jalankan Aplikasi (2 Terminal)
```powershell
# Terminal 1 — AI Microservice (FastAPI)
cd ai-service
.venv\Scripts\uvicorn.exe app.main:app --host 127.0.0.1 --port 8001 --reload

# Terminal 2 — Backend & Frontend Laravel
php artisan serve
```

---

## Pengujian &amp; Evaluasi

```powershell
# Backend PHP (Pint, PHPStan & Pest)
php artisan test
composer lint:check
composer types:check

# Frontend TypeScript & Production Build
npm run types:check
npm run build

# AI Microservice & Benchmark Evaluasi
cd ai-service
ruff check .
pytest -v
python evaluation/benchmarks/run_benchmarks.py
```

---

## Dokumentasi

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) &amp; [docs/AI_ARCHITECTURE.md](docs/AI_ARCHITECTURE.md) — Arsitektur web, AI microservice &amp; 4-layer separation.
- [docs/AI_API.md](docs/AI_API.md) &amp; [docs/AI_SECURITY.md](docs/AI_SECURITY.md) — Kontrak endpoint AI, redaksi PII &amp; keamanan EXIF.
- [docs/AI_EVALUATION.md](docs/AI_EVALUATION.md) &amp; [docs/AI_MODEL_CARD.md](docs/AI_MODEL_CARD.md) — Evaluasi benchmark &amp; batasan model.
- [docs/USER_GUIDE.md](docs/USER_GUIDE.md), [docs/DEMO_GUIDE.md](docs/DEMO_GUIDE.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md), &amp; [docs/FINAL_QA_REPORT.md](docs/FINAL_QA_REPORT.md).

<div align="center">
  <br />
  <img src="public/favicon.svg" alt="JAGAIN AI Icon" width="40" />
  <br />
  <sub>Built with Laravel 13, React 19 &amp; FastAPI — JAGAIN AI Wildfire Intelligence Platform</sub>
</div>
