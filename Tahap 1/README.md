# Rust Tahap 1 — Web Dokumentasi Belajar Rust (Nol ke Junior)

Aplikasi web dokumentasi belajar bahasa pemrograman Rust berbahasa Indonesia yang ramah pemula, terstruktur dari dasar nol hingga kesiapan Junior Rust Programmer, dilengkapi analogi sehari-hari, simulator visual interaktif (Ownership, Borrow Checker, Option/Result, Framework Selector), kuis cek paham, dan pelacakan progres lokal.

## Tech Stack
- **Frontend:** Vite 6 + React 19 + TypeScript + Tailwind CSS v4 (OKLCH tokens, `color-scheme` Terang/Gelap, ikon SVG `lucide-react`)
- **Penyimpanan Data:** Browser `localStorage` (schema berversi `v1` + Export/Import JSON)
- **Eksekusi Kode Rust:** Integrasi tautan 1-klik ke [Rust Playground](https://play.rust-lang.org/) + folder pendamping [`latihan/`](latihan/README.md) berisi file `.rs` siap pakai
- **Pengujian:** Vitest unit test (`npm test`) + TypeScript check & production build (`npm run build`) + Playwright E2E UI verification

## Arsitektur Ringkas
```mermaid
flowchart LR
    Learner([Pemelajar Rust]) --> UI[Vite + React + Tailwind App]
    UI --> Content[(Kurikulum TypeScript<br/>8 Modul / 24 Bab)]
    UI --> Labs[4 Simulator Interaktif<br/>& Kuis per Bab]
    UI --> Storage[(localStorage v1<br/>Progres & Tema)]
    UI -.->|1-Klik Run Code| Playground[Rust Playground<br/>play.rust-lang.org]
    Learner -.->|Praktik Lokal| Latihan[latihan/*.rs]
```

## Quick Start
```powershell
cd "D:\project\belajar\rust\Tahap 1"
npm install
npm run dev
# Buka http://localhost:4173 di browser

# Jalankan test & build produksi:
npm test
npm run build
```

## Dokumentasi Proyek (SDLC Index)
| Tahap | Dokumen | Ringkasan |
|---|---|---|
| 1. Brief & PRD | [01-PRD.md](docs/01-PRD.md) | Masalah, KPI, Persona, Scope, MoSCoW (`FR-001`–`FR-008`), AC, NFR, Open Questions |
| 2. Use Cases & Flows | [02-USE-CASES.md](docs/02-USE-CASES.md) | Use Case Diagram, Spec Formal (`UC-001`–`UC-005`), User Flow, State Machine |
| 3. Architecture & ADR | [03-ARCHITECTURE.md](docs/03-ARCHITECTURE.md) | Diagram Komponen, Sequence Diagram, Tech Stack & `ADR-001`–`ADR-004` |
| 4. Data Model | [04-ERD-DATA-MODEL.md](docs/04-ERD-DATA-MODEL.md) | ERD Konseptual Kurikulum & Progres, Schema `localStorage` & Data Dictionary |
| 5. Interface & UI Spec | [05-API-UI-SPEC.md](docs/05-API-UI-SPEC.md) | Kontrak Modul JS, Kontrak Storage/Error, Screen Map & Wireframe Layout |
| 6. Roadmap & Tasks | [06-TASKS-ROADMAP.md](docs/06-TASKS-ROADMAP.md) | Milestone (`M1`–`M4`), WBS Task Breakdown (`TASK-001`–`TASK-009`), DoD |
| 7. QA Test Plan & RTM | [07-QA-TEST-PLAN.md](docs/07-QA-TEST-PLAN.md) | Strategi Uji, Test Cases (`TC-001`–`TC-011`), Traceability Matrix (RTM 100%) |
