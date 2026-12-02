# Product Requirements Document (PRD) — Rust Tahap 1 Web Dokumentasi

| Metadata | Detail |
|---|---|
| Versi / Status | `v1.0` — Draft (Menunggu Persetujuan User) |
| Lokasi Proyek | `D:\project\belajar\rust\Tahap 1` |
| Target Pengguna | Pemula pemrograman / developer pemula yang belajar Rust dari nol hingga level Junior Rust Programmer |

## 1. Ringkasan & Masalah (Problem Statement)
- **Masalah:** Belajar Rust melalui percakapan chat teks panjang membuat materi terpecah, cepat memicu kelelahan baca (*overload*), dan konsep inti Rust (Ownership, Borrowing, Lifetimes, Error Handling, Async, Ekosistem Framework) sulit dipahami tanpa analogi konkret dan visualisasi interaktif. Selain itu, mesin target belum menginstal toolchain `rustc`/`cargo`.
- **Target Pengguna:** Pemelajar mandiri berbahasa Indonesia yang membutuhkan satu portal dokumentasi lokal yang rapi, nyaman dibaca, bisa dibuka offline, dan langsung membawa dari konsep nol hingga kesiapan Junior Rust Programmer.
- **Tujuan & KPI Terukur:**
  | Tujuan | Metrik | Target |
  |---|---|---|
  | Navigasi materi terstruktur | Waktu menemukan bab/istilah via search (`Ctrl+K`) | `< 3 detik` (`< 50 ms` filter lokal) |
  | Pemahaman konsep tersulit Rust | Tersedia analogi + simulator interaktif untuk Ownership, Borrow Checker, Option/Result, dan Framework | `4` simulator aktif + `100%` bab punya analogi |
  | Kemudahan buka tanpa setup ribet | Langkah membuka aplikasi di Windows | `1 klik` (`index.html`) atau `1 perintah` server lokal |
  | Kesiapan Junior Programmer | Cakupan kurikulum inti + ekosistem + kamus error compiler | `8` modul (`24` bab) + `3` blueprint proyek mini |

## 2. Ruang Lingkup (Scope)
- **In-Scope (`v1.0` — Tahap 1):**
  - Kurikulum penuh **8 Modul (24 Bab)**: (0) Kenalan & Setup Rust/Cargo, (1) Fondasi Sintaks & Control Flow, (2) Stack/Heap, Ownership, Borrowing, Slices, Lifetimes, (3) Struct, Enum, Option/Result, Collections, (4) Generics, Traits, Closures, Iterators, Smart Pointers, (5) Modules/Workspace, Testing/Clippy, Concurrency/Async Tokio, Serde & Error Handling Produksi, (6) Ekosistem & Framework (Axum, Actix-web, Rocket, SQLx, Diesel, SeaORM, Tauri, Leptos/Yew/Dioxus, Clap, Bevy, Candle/Burn, Embassy), (7) Kamus Error Compiler Populer & Blueprint 3 Proyek Junior.
  - Setiap bab memuat: **Analogi Sehari-hari**, **Penjelasan Inti**, **Contoh Kode Rust** (dengan tombol *Copy* & tombol *Jalankan di Rust Playground*), **Perbandingan Salah vs Benar**, dan **Mini Kuis Cek Paham**.
  - **4 Simulator Interaktif** langsung di dalam halaman: (1) Ownership & Move vs Clone Visualizer, (2) Borrow Checker Rules Lab (`&T` vs `&mut T`), (3) `Option` & `Result` Flow Explorer, (4) Rust Framework Decision Selector.
  - Pencarian cepat (`Ctrl+K` dengan native `<dialog>`), pelacak progres belajar (`localStorage` + persentase + tombol Tandai Selesai + Export/Import JSON), dan saklar tema Terang/Gelap.
- **Out-of-Scope (Bukan di Tahap 1):**
  - Backend server database multi-user / sistem login akun.
  - Kompilasi Rust lokal langsung di browser via WebAssembly compiler penuh (diganti tautan 1-klik Rust Playground + panduan instalasi `rustup`).
  - Materi level Senior/Unsafe Rust mendalam (FFI C, Inline Assembly, Procedural Macros tingkat lanjut — masuk Tahap 2 jika nanti diminta).

## 3. Persona & Role Pengguna
| Role | Hak Akses Utama | Tujuan Utama |
|---|---|---|
| `learner` (Pemelajar Tunggal) | Baca seluruh 24 bab, jalankan 4 simulator, kerjakan kuis, tandai progres, cari materi, ubah tema, export/import progres | Memahami Rust dari nol hingga mampu membangun CLI & Backend API sebagai Junior Rust Programmer |

## 4. Functional Requirements (MoSCoW + User Stories + AC)
| ID | Prioritas | Fitur / User Story | Acceptance Criteria (Given–When–Then) |
|---|---|---|---|
| `FR-001` | Must | Sebagai `learner`, saya ingin membaca 8 modul (24 bab) Rust terstruktur dari nol ke junior lengkap dengan analogi sehari-hari | **Given** aplikasi dibuka, **When** pengguna memilih bab mana pun di sidebar, **Then** konten bab tampil lengkap mencakup bagian Analogi, Penjelasan Inti, Contoh Kode Rust, Jebakan Pemula, dan Ringkasan tanpa teks terpotong (`TODO`/stub = 0). |
| `FR-002` | Must | Sebagai `learner`, saya ingin menyalin kode Rust atau langsung menjalankannya di Rust Playground | **Given** sebuah blok kode Rust pada bab aktif, **When** klik "Salin", **Then** kode tersalin ke clipboard dan label tombol berubah sementara menjadi "Tersalin". **When** klik "Jalankan di Playground", **Then** tab baru terbuka menuju `play.rust-lang.org` berisi kode yang sudah ter-encode. |
| `FR-003` | Must | Sebagai `learner`, saya ingin mencoba simulator visual interaktif untuk Ownership, Borrow Checker, Option/Result, dan pemilih Framework | **Given** pengguna berada pada bab terkait (atau tab Lab Interaktif), **When** pengguna memanipulasi kontrol (aksi Move/Clone/Borrow, tambah Reader/Writer, pilih skenario Ok/Err/Some/None, atau pilih jenis proyek), **Then** visualisasi status memori/compiler/rekomendasi berubah secara deterministik dan menjelaskan *alasan* hasil tersebut. |
| `FR-004` | Must | Sebagai `learner`, saya ingin mengerjakan kuis cek paham di setiap bab agar memastikan saya benar-benar mengerti | **Given** kuis di bagian akhir bab, **When** pengguna memilih jawaban, **Then** sistem langsung menampilkan status benar/salah beserta penjelasan analogi mengapa opsi itu benar/salah, dan menyimpan skor kuis bab tersebut. |
| `FR-005` | Must | Sebagai `learner`, saya ingin melacak progres belajar yang tetap tersimpan meski browser ditutup/di-refresh | **Given** pengguna menandai bab selesai atau menjawab kuis benar, **When** halaman di-refresh, **Then** status centang bab, persentase progres keseluruhan, dan terakhir dibaca tetap persisten dari `localStorage`. |
| `FR-006` | Must | Sebagai `learner`, saya ingin mencari istilah, kode error compiler (`E0382`, `E0502`), atau framework secara instan | **Given** pengguna menekan `Ctrl+K` atau tombol Cari, **When** mengetik kata kunci (misal `"borrowing"`, `"axum"`, `"E0382"`), **Then** modal pencarian native `<dialog>` menampilkan hasil cocok (judul bab, tag, kamus error) secara real-time dan berpindah langsung ke bagian target saat diklik. |
| `FR-007` | Should | Sebagai `learner`, saya ingin mengganti tema Terang/Gelap dan membaca nyaman di layar laptop maupun HP | **Given** pengguna mengklik tombol tema, **When** mode berubah antara Terang dan Gelap, **Then** seluruh permukaan, teks, dan blok kode berubah kontras secara konsisten (WCAG AA) dan preferensi tersimpan. Pada viewport `< 900px`, sidebar berubah menjadi drawer responsif. |
| `FR-008` | Should | Sebagai `learner`, saya ingin membaca Kamus Error Compiler Populer & Roadmap Proyek Junior Rust | **Given** pengguna membuka Modul 7 atau menu Kamus Error, **When** pengguna memfilter kode error (misal `E0382`), **Then** tampil arti bahasa manusia, analogi penyebab, kode yang error, dan cara memperbaikinya. |

## 5. Non-Functional Requirements (NFR)
| Kategori | Target Terukur |
|---|---|
| Performa | Initial render `LCP < 500 ms` secara lokal; perpindahan bab `< 30 ms`; pencarian real-time `< 50 ms` |
| Portabilitas & Offline | Berjalan 100% lokal tanpa `npm install`, tanpa bundler, kompatibel saat dibuka langsung via `file:///.../index.html` maupun `http://localhost` |
| Estetika & Anti-Slop | Mengikuti arketipe *Human Interface & High-Precision DevTools*: 0 emoji dekoratif di UI, ikon SVG garis konsisten, border solid 1px, kontras teks WCAG 2.2 AA (`>= 4.5:1`), 5 state interaktif lengkap |
| Aksesibilitas & Responsif | Navigasi keyboard penuh (`Ctrl+K`, `Esc`, panah bab sebelumnya/berikutnya, `focus-visible` ring), responsif `360px` hingga `1440px+`, menghormati `prefers-reduced-motion` |
| Reliabilitas Data | Validasi schema `localStorage` defensif (tidak crash jika storage corrupt atau diblokir browser) |

## 6. Asumsi & Keputusan Terkonfirmasi (Resolved Open Questions)
- **Asumsi:** Pengguna menggunakan Windows dengan browser modern (Chrome/Edge/Firefox) dan belum menginstal `rustc`, sehingga tautan 1-klik ke Rust Playground dan panduan instalasi `rustup` di Windows disertakan sejak Modul 0.
- [x] **[OQ-01] Arsitektur File (Approved):** **Vite + React 19 + TypeScript + Tailwind CSS v4** dijalankan lokal melalui `npm run dev` (`http://localhost:4173`).
- [x] **[OQ-02] Pendamping File Latihan `.rs` (Approved):** Menyertakan tombol 1-klik Rust Playground sekaligus folder `latihan/` berisi proyek/file `.rs` siap pakai untuk praktik lokal setelah menginstal Rust.
