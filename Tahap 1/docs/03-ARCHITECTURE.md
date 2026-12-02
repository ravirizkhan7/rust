# System Architecture & Decisions — Rust Tahap 1 Web Dokumentasi

## 1. Diagram Arsitektur (Component View)
```mermaid
flowchart TB
    subgraph Browser["Browser Client (Zero-Build / Offline-Ready)"]
        Entry[index.html<br/>App Shell + Native Dialog]
        Styles[css/styles.css<br/>OKLCH Tokens + Light/Dark + Layout]
        Router[js/app.js<br/>Hash Router, Renderer, Search, Theme, Progress]
        Labs[js/labs.js<br/>4 Interactive Rust Simulators]
        Highlight[js/highlight.js<br/>Lightweight Rust Syntax Tokenizer]
        Data1[data/modules-part1.js<br/>Modul 0 - Modul 3]
        Data2[data/modules-part2.js<br/>Modul 4 - Modul 7 + Error Glossary]
        Store[(localStorage<br/>rust_tahap1_state_v1)]
    end

    Entry --> Styles
    Entry --> Data1
    Entry --> Data2
    Entry --> Highlight
    Entry --> Labs
    Entry --> Router
    Router --> Store
    Router -.->|HTTPS GET query| Play[External: play.rust-lang.org]
```

## 2. Sequence Diagram Alur Kritikal

### A. Inisialisasi & Navigasi Bab
```mermaid
sequenceDiagram
    actor Learner
    participant Shell as index.html / app.js
    participant Data as window.RUST_CURRICULUM
    participant Labs as window.RUST_LABS
    participant Store as localStorage

    Learner->>Shell: Buka index.html
    Shell->>Store: getItem("rust_tahap1_state_v1")
    Store-->>Shell: JSON state (atau default aman)
    Shell->>Data: Baca daftar 8 modul (24 bab)
    Shell->>Shell: Render sidebar + progress bar + bab aktif
    opt Bab memiliki labId
        Shell->>Labs: mountLab(container, labId)
        Labs-->>Shell: Render widget interaktif + event listeners
    end
    Learner->>Shell: Jawab kuis / Tandai selesai
    Shell->>Store: setItem("rust_tahap1_state_v1", serialized)
    Shell-->>Learner: Update badge & progress bar
```

### B. Pencarian Cepat (`Ctrl+K`)
```mermaid
sequenceDiagram
    actor Learner
    participant App as app.js
    participant Dialog as Native HTML Dialog

    Learner->>App: Tekan Ctrl+K
    App->>Dialog: dialog.showModal()
    Learner->>Dialog: Ketik "E0382"
    Dialog->>App: input event
    App->>App: Filter indeks bab + kamus error (< 50ms)
    App-->>Dialog: Render daftar hasil dengan highlight cocok
    Learner->>Dialog: Klik hasil
    Dialog->>App: dialog.close() + navigateTo(lessonId, anchor)
```

## 3. Tech Stack & Architecture Decision Records (ADR)
| ID | Keputusan | Pilihan | Alasan | Konsekuensi / Risiko |
|---|---|---|---|---|
| `ADR-001` | Arsitektur Frontend | **Vite 6 + React 19 + TypeScript + Tailwind CSS v4** (disetujui user pada `OQ-01`) | Memberikan type safety penuh untuk schema kurikulum 24 bab, HMR instan saat belajar/memodifikasi UI, komponen simulator interaktif terstruktur, dan ekosistem pengujian Vitest bawaan. | Memerlukan `npm install` sekali di awal dan `npm run dev` untuk membuka web lokal. |
| `ADR-002` | Pemisahan Data Kurikulum | Pisahkan data menjadi `src/data/types.ts`, `src/data/modulesPart1.ts` (Modul 0–3), `src/data/modulesPart2.ts` (Modul 4–7 & Kamus Error), dan `src/data/index.ts` | Menjaga tiap file bersih, tervalidasi TypeScript ketat, dan mudah dikembangkan ke Tahap 2. | Perubahan schema wajib lolos `tsc -b` dan `vitest run`. |
| `ADR-003` | Syntax Highlighting Rust | Tokenizer Rust ringan khusus (`src/utils/rustHighlight.ts`) | Nol ketergantungan paket highlighter raksasa, 100% offline, menyorot keyword, tipe, lifetime `'a`, macro `println!`, string, dan komentar sebagai array token React (XSS-safe tanpa `dangerouslySetInnerHTML`). | Bukan parser AST penuh; akurat dan aman untuk seluruh kode dokumentasi. |
| `ADR-004` | Eksekusi Kode Rust & Latihan Lokal | Tautan 1-klik ke `play.rust-lang.org` + folder `latihan/` berisi file `.rs` bertahap (disetujui user pada `OQ-02`) | Pemelajar bisa langsung menjalankan kode di browser hari ini, lalu melanjutkan praktik lokal di folder `latihan/` begitu menginstal `rustup`. | Playground membutuhkan internet; seluruh materi, kuis, 4 simulator, dan file `latihan/` tetap 100% lokal/offline. |
| `ADR-005` | Modern Web Primitives | Native `<dialog>` untuk Search `Ctrl+K`, native `<details>` untuk jawaban/accordion, CSS `color-scheme` + token semantik | Mengikuti **Modern Web Guidance 1.0**: fokus trap & tombol `Esc` otomatis dari browser tanpa library modal eksternal. | Perlu styling `::backdrop` dan light-dismiss click handler untuk memastikan pengalaman klik luar dialog mulus di semua browser. |

## 4. Struktur Direktori Target
```text
D:\project\belajar\rust\Tahap 1\
├── README.md
├── index.html
├── docs/
│   ├── 01-PRD.md
│   ├── 02-USE-CASES.md
│   ├── 03-ARCHITECTURE.md
│   ├── 04-ERD-DATA-MODEL.md
│   ├── 05-API-UI-SPEC.md
│   ├── 06-TASKS-ROADMAP.md
│   └── 07-QA-TEST-PLAN.md
├── css/
│   └── styles.css
├── data/
│   ├── modules-part1.js
│   └── modules-part2.js
├── js/
│   ├── highlight.js
│   ├── labs.js
│   └── app.js
└── tests/
    └── verify.mjs
```
