# QA Test Plan & Requirement Traceability Matrix — Rust Tahap 1

## 1. Strategi & Level Pengujian
| Level | Scope | Tools | Kriteria Lulus |
|---|---|---|---|
| Unit / Data Integrity Test | Integritas 8 modul (24 bab), validitas kunci kuis, XSS escape highlighter, URL Playground, logika aturan Borrow Checker | Node.js (`tests/verify.mjs`) | 100% assertions pass (`exit code 0`) |
| UI & E2E Test | Render halaman, navigasi bab, 4 simulator interaktif, kuis, `Ctrl+K` search dialog, toggle tema, persistensi `localStorage`, responsif mobile/desktop | Playwright MCP + local HTTP server | 0 console error, 0 broken layout, semua Happy Path & Edge Case pass |
| Accessibility & Anti-Slop Audit | Kontras warna, fokus keyboard, 0 emoji dekoratif di UI, semantik `<dialog>`/`<button>`/`<nav>` | Audit manual + inspeksi DOM Playwright | 0 temuan Critical/High |

## 2. Daftar Test Cases (`TC-*`)
| TC ID | Ref (`FR`/`UC`) | Tipe | Skenario & Langkah | Data Uji | Expected Result | Status |
|---|---|---|---|---|---|---|
| `TC-001` | `FR-001` / `UC-001` | Positive | Buka aplikasi, periksa jumlah modul & bab di sidebar, klik bab pertama, tengah, dan terakhir | 8 modul, 24 bab | Semua 24 bab terrender utuh dengan Analogi, Penjelasan, Kode, Jebakan, dan Kuis; 0 teks `TODO`/placeholder | `[x]` |
| `TC-002` | `FR-001` / `UC-001` | Negative / Edge | Buka aplikasi dengan URL hash rusak `#bab-tidak-ada` | `#bab-tidak-ada` | Tidak crash, fallback bersih ke bab pertama `m0-apa-itu-rust` | `[x]` |
| `TC-003` | `FR-002` / `UC-005` | Positive | Klik tombol "Salin" dan cek atribut href tombol "Jalankan di Playground" | Blok kode `fn main()` & snippet tanpa `fn main()` | Tombol Salin berubah label "Tersalin"; URL Playground mengarah ke `https://play.rust-lang.org/` dengan parameter `code` valid (snippet otomatis dibungkus `fn main()`) | `[x]` |
| `TC-004` | `FR-003` / `UC-002` | Positive | Uji Lab 1 (Ownership): pilih Move vs Clone vs Borrow `&` | Aksi Move lalu coba baca variabel lama | Status menunjukkan `E0382` (value borrowed after move) pada Move, dan `Compile OK` pada Clone/Borrow dengan visualisasi kepemilikan jelas | `[x]` |
| `TC-005` | `FR-003` / `UC-002` | Positive / Negative | Uji Lab 2 (Borrow Checker): (a) 2 reader `&T`, (b) 1 reader + 1 writer `&mut T`, (c) 2 writer `&mut T` | Kombinasi reader/writer | (a) `Compile OK`; (b) ditolak `E0502`; (c) ditolak `E0499` beserta penjelasan analogi | `[x]` |
| `TC-006` | `FR-003` / `UC-002` | Positive | Uji Lab 3 (`Option`/`Result`) & Lab 4 (Framework Selector) | Pilih jalur `None`/`Err` dan target "Backend REST API" | Lab 3 menyorot cabang penanganan aman tanpa panic; Lab 4 merekomendasikan Axum/Actix-web beserta alasan & `Cargo.toml` | `[x]` |
| `TC-007` | `FR-004` / `UC-003` | Positive / Negative | Jawab kuis dengan opsi salah lalu opsi benar | Soal kuis bab aktif | Opsi salah menampilkan feedback korektif + alasan; opsi benar menandai kuis lulus & menambah progres | `[x]` |
| `TC-008` | `FR-005` / `UC-003` | Positive / Edge | Tandai bab selesai, reload halaman; uji juga data `localStorage` corrupt (`"{rusak"`) | State normal & JSON rusak | Setelah reload, bab tetap tercentang & persentase akurat; saat JSON corrupt, app pulih ke default tanpa error uncaught | `[x]` |
| `TC-009` | `FR-006` / `UC-004` | Positive / Negative | Tekan `Ctrl+K`, cari `"axum"`, `"E0382"`, dan `"zzzznotfound"` | 3 query pencarian | `"axum"` & `"E0382"` menampilkan hasil relevan & navigasi berhasil saat diklik; `"zzzznotfound"` menampilkan empty state dengan chip saran | `[x]` |
| `TC-010` | `FR-007` / `UC-001` | Responsive / A11y | Toggle tema Terang/Gelap; uji viewport `375x812` (mobile) dan `1440x900` (desktop) | 2 tema × 2 viewport | Tema persisten setelah reload; di mobile sidebar menjadi drawer rapi tanpa horizontal scroll (`scrollWidth <= innerWidth`) | `[x]` |
| `TC-011` | `FR-008` / `UC-004` | Security / Content | Uji Kamus Error Compiler (`E0382`–`E0308`) & uji input kode dengan karakter `<T>`, `&'a str`, `<script>` di highlighter | String berkarakter HTML | Kamus filter bekerja akurat; semua `<` dan `>` ter-escape penuh (0 eksekusi script / 0 tag HTML liar) | `[x]` |

## 3. Requirement Traceability Matrix (RTM)
| PRD ID | Use Case | Modul / Interface | Task | Test Cases | Coverage |
|---|---|---|---|---|---|
| `FR-001` | `UC-001` | `data/modules-part1.js`, `data/modules-part2.js`, `js/app.js` | `TASK-003`, `TASK-004`, `TASK-006` | `TC-001`, `TC-002` | 100% |
| `FR-002` | `UC-005` | `js/highlight.js` (`INT-001`, `INT-002`) | `TASK-002`, `TASK-006` | `TC-003`, `TC-011` | 100% |
| `FR-003` | `UC-002` | `js/labs.js` (`INT-004`) | `TASK-005` | `TC-004`, `TC-005`, `TC-006` | 100% |
| `FR-004` | `UC-003` | `js/app.js`, `data/*` | `TASK-003`, `TASK-004`, `TASK-006` | `TC-007` | 100% |
| `FR-005` | `UC-003` | `js/app.js` (`INT-003`) | `TASK-006` | `TC-008` | 100% |
| `FR-006` | `UC-004` | `js/app.js` (`INT-005`) | `TASK-001`, `TASK-006` | `TC-009` | 100% |
| `FR-007` | `UC-001` | `css/styles.css`, `index.html` | `TASK-001`, `TASK-006` | `TC-010` | 100% |
| `FR-008` | `UC-004` | `data/modules-part2.js`, `js/app.js` | `TASK-004`, `TASK-006` | `TC-009`, `TC-011` | 100% |

## 4. Bug Severity Gate & Release Sign-Off
- **Blocker / Critical / High:** Wajib `0` terbuka sebelum selesai.
- **Medium:** Tidak boleh mengganggu alur membaca, simulator, kuis, atau persistensi progres.
