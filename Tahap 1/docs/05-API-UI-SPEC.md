# Interface Contract & UI Screen Map — Rust Tahap 1

## 1. Kontrak Modul Internal JavaScript (`window.RustDocs`)
Karena aplikasi berjalan *client-side* tanpa backend HTTP, kontrak antarmuka didefinisikan pada batas modul JS dan integrasi eksternal Rust Playground.

| ID | Modul / Interface | Kontrak Input → Output | Error / Fallback Handling |
|---|---|---|---|
| `INT-001` | `RustDocs.highlightRust(rawCode: string): string` | Menerima string kode Rust mentah, mengembalikan HTML ter-escape (`&`, `<`, `>`) dengan `<span class="tok-*">`. | Escape HTML wajib dijalankan sebelum wrapping token agar nol risiko XSS dari karakter `<T>` / `&str`. |
| `INT-002` | `RustDocs.buildPlaygroundUrl(code: string): string` | Jika kode belum berisi `fn main`, membungkus otomatis dalam `fn main() { ... }`, lalu mengembalikan URL `https://play.rust-lang.org/?version=stable&mode=debug&edition=2024&code=<encoded>`. | Jika panjang URL berlebih (> 8000 karakter), tetap kirim kode terpotong aman + peringatan salin manual. |
| `INT-003` | `RustDocs.storage.load() / save(state)` | Membaca/menulis state ke `localStorage["rust_tahap1_state_v1"]`. | Membungkus `localStorage` dalam `try/catch`; jika diblokir, fallback ke `memoryState` + tampilkan status non-blocking. |
| `INT-004` | `RustDocs.labs.mount(el: HTMLElement, labId: string)` | Memasang simulator interaktif sesuai `labId` (`ownership`, `borrow-checker`, `option-result`, `framework-selector`). | Jika `labId` tak dikenal, log warning terstruktur dan tampilkan pesan fallback aman tanpa menghentikan render bab. |
| `INT-005` | `RustDocs.search(query: string): SearchHit[]` | Mencocokkan query case-insensitive pada judul bab, analogi, tag, nama framework, dan kode error `E0xxx`; mengembalikan maks 12 hasil berurut berdasarkan relevansi. | Query kosong mengembalikan daftar bab rekomendasi & shortcut kode error populer. |

## 2. Konvensi Error Handling UI
- **Error Import JSON Progres:** Tampilkan pesan inline yang menjelaskan penyebab (*"File bukan backup progres Rust Tahap 1 yang valid (schemaVersion tidak ditemukan)."*), state lama tidak tertimpa.
- **Error Clipboard:** Otomatis fallback ke seleksi `<textarea>` tersembunyi; jika tetap gagal, tampilkan teks *"Tekan Ctrl+C untuk menyalin"*.

## 3. Peta Layar & Komponen UI (Screen Map)
Aplikasi menggunakan **1 App Shell Dokumentasi 3-Zona** (terinspirasi Linear Docs / Rust Book modern / Stripe Docs) dengan arketipe *Human Interface Editorial + High-Precision DevTools*:

| Zona / View | Route / Trigger | Komponen Utama | Terkait |
|---|---|---|---|
| **Top Bar (Sticky, `56px`)** | Selalu tampil | Tombol drawer mobile, logo + badge `Tahap 1`, tombol Search (`Ctrl+K`), tombol Kamus Error, tombol Tema Terang/Gelap | `FR-006`, `FR-007`, `FR-008` |
| **Sidebar Kiri (`280px`)** | Desktop permanen; Mobile drawer | Ringkasan Progres (`x/24 bab` + bar tabular), daftar 8 Modul akordeon, 24 tautan Bab dengan indikator status centang, tombol Export/Import Progres | `FR-001`, `FR-005` |
| **Area Baca Utama (`max-w-760px`)** | `#<lesson-id>` | Breadcrumb modul + estimasi menit baca, Judul Bab, **Kartu Analogi Sehari-hari** (aksen Rust terracotta halus), Seksi Materi + Tabel + Blok Kode (Copy & Run Playground), Blok **Jebakan Pemula (Salah vs Benar)**, **Simulator Lab Interaktif** (pada bab terkait), **Kuis Cek Paham**, Footer navigasi Bab Sebelumnya / Tandai Selesai / Bab Berikutnya | `FR-001`–`FR-005` |
| **TOC Kanan (`210px`, Desktop `>= 1280px`)** | Otomatis dari heading bab | Daftar isi loncatan cepat dalam bab aktif (*Analogi, Materi, Jebakan, Lab, Kuis*) | `FR-001` |
| **Modal Pencarian (`<dialog>`)** | `Ctrl+K` / Klik Cari | Input fokus otomatis, filter tipe (Semua / Bab / Error Compiler), daftar hasil navigasi keyboard (`ArrowUp/Down`, `Enter`, `Esc`) | `FR-006`, `FR-008` |
| **View Kamus Error & Roadmap** | `#m7-kamus-error` / tombol header | Filter instan kode error `rustc` (`E0382`, `E0502`, `E0499`, `E0597`, `E0277`, `E0308`, `E0507`, `E0106`) dengan terjemahan bahasa manusia, analogi, dan perbaikan | `FR-008` |

## 4. Sistem Desain & Disiplin Visual (Anti-Slop)
- **Palet Warna (OKLCH):** Netral hangat kertas/batu untuk mode terang, arang matte gelap untuk mode gelap, tepat **1 warna aksen utama Rust Terracotta/Copper** (`oklch(0.62 0.17 38)`), plus warna semantik hijau (Compile OK/Benar) dan merah (Compiler Error/Salah). Nol gradien ungu-biru, nol orbe neon, nol emoji dekoratif.
- **Tipografi:** Sans-serif bersih untuk teks baca (`16px`, `line-height: 1.7`), Monospace tegas untuk kode & angka progres (`font-variant-numeric: tabular-nums`).
- **5 State Interaktif Wajib:** Seluruh tombol, tab, kartu opsi kuis, dan item navigasi memiliki style eksplisit untuk `default`, `hover`, `active` (`scale(0.98)`), `focus-visible` (ring 2px), dan `disabled`.
