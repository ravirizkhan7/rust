# Use Cases & Process Flows — Rust Tahap 1 Web Dokumentasi

## 1. Use Case Diagram (Overview)
```mermaid
flowchart LR
    Learner([Learner]) --> UC1((UC-001: Baca Bab & Analogi))
    Learner --> UC2((UC-002: Jalankan Simulator Lab))
    Learner --> UC3((UC-003: Kerjakan Kuis & Simpan Progres))
    Learner --> UC4((UC-004: Cari Materi / Error via Ctrl+K))
    Learner --> UC5((UC-005: Salin / Run Kode di Playground))
    UC1 -.->|extend| UC2
    UC1 -.->|extend| UC3
    UC1 -.->|extend| UC5
```

## 2. Spesifikasi Use Case Formal

### `UC-001`: Membaca Bab Materi & Navigasi Kurikulum (Terkait: `FR-001`, `FR-007`)
| Atribut | Detail |
|---|---|
| **Actor** | `learner` |
| **Preconditions** | File `index.html` dibuka di browser modern (via `file://` atau `http://localhost`). |
| **Trigger** | Aplikasi selesai dimuat atau pengguna mengklik judul bab di sidebar / tombol "Bab Berikutnya". |
| **Main Flow (Happy Path)** | 1. Sistem memuat status progres dari `localStorage` dan menentukan bab aktif (dari URL hash `#bab-id`, progres terakhir, atau default `m0-apa-itu-rust`).<br>2. Sistem merender header bab (modul, estimasi baca, level), blok Analogi, penjelasan terstruktur, blok kode Rust ter-highlight, jebakan pemula, simulator (jika ada), dan kuis bab.<br>3. Sistem memperbarui URL hash, highlight item aktif di sidebar, dan scroll area baca ke atas. |
| **Alternative Flows** | **A1 (Viewport Mobile `< 900px`):** Pengguna klik tombol menu hamburger → sidebar muncul sebagai drawer overlay; saat bab diklik, drawer otomatis tertutup. |
| **Exception Flows** | **E1 (Hash URL Tidak Valid):** Hash tidak cocok dengan ID bab mana pun → fallback otomatis ke bab pertama (`m0-apa-itu-rust`) tanpa error layar kosong. |
| **Postconditions** | Bab aktif tampil penuh dan `lastLessonId` tersimpan di `localStorage`. |

### `UC-002`: Menjalankan Simulator Visual Interaktif (Terkait: `FR-003`)
| Atribut | Detail |
|---|---|
| **Actor** | `learner` |
| **Preconditions** | Pengguna berada pada bab yang memiliki lab tertanam (Modul 2 Ownership/Borrow, Modul 3 Option/Result, Modul 6 Framework Selector) atau membuka halaman ringkasan Lab. |
| **Trigger** | Pengguna mengklik kontrol skenario (misal "Pindah Kepemilikan / Move", "+ Tambah Pembaca `&T`", "+ Tambah Penulis `&mut T`", "Simulasi `Err`", atau filter target aplikasi). |
| **Main Flow (Happy Path)** | 1. Sistem memperbarui state simulator secara deterministik.<br>2. Sistem memvalidasi aturan Rust yang disimulasikan (misal: `writers > 1` atau `writers > 0 && readers > 0` → error `E0499`/`E0502`).<br>3. Sistem memperbarui diagram memori/status (hijau `Compile OK` atau merah `Compiler Menolak`), kode Rust yang berkorespondensi, dan penjelasan analoginya secara langsung. |
| **Alternative Flows** | **A1 (Reset Lab):** Pengguna klik tombol Reset → state kembali ke kondisi awal yang bersih. |
| **Exception Flows** | **E1 (Aksi Terlarang di Rust):** Pengguna mencoba memakai variabel yang sudah di-`Move` → simulator tidak crash, melainkan menampilkan pesan error bergaya `rustc` (`E0382`) + 2 opsi perbaikan (`.clone()` atau borrow `&`). |
| **Postconditions** | Pengguna melihat hubungan sebab-akibat langsung antara kode Rust dan aturan compiler. |

### `UC-003`: Mengerjakan Kuis & Mencatat Progres Belajar (Terkait: `FR-004`, `FR-005`)
| Atribut | Detail |
|---|---|
| **Actor** | `learner` |
| **Preconditions** | Bab aktif memiliki minimal 1 soal kuis cek paham dan tombol "Tandai Bab Selesai". |
| **Trigger** | Pengguna memilih opsi jawaban kuis atau mengklik "Tandai Bab Selesai". |
| **Main Flow (Happy Path)** | 1. Sistem mengevaluasi opsi yang dipilih terhadap kunci jawaban.<br>2. Sistem menampilkan umpan balik instan (Benar/Salah) beserta penjelasan alasan dan analoginya.<br>3. Jika benar (atau pengguna klik Tandai Selesai), sistem memperbarui daftar `completedLessons`, menghitung ulang persentase progres (`x / 24 bab`), memperbarui progress bar di sidebar, dan menyimpan ke `localStorage`. |
| **Alternative Flows** | **A1 (Export/Import Progres):** Pengguna mengekspor progres sebagai file `.json` atau mengimpornya kembali di browser lain. |
| **Exception Flows** | **E1 (`localStorage` Diblokir/Penuh):** Sistem menangkap exception `QuotaExceededError`/`SecurityError`, tetap menjalankan progres di memori sesi aktif, dan menampilkan pemberitahuan non-destruktif. |
| **Postconditions** | Progres terbaru terlihat langsung pada sidebar dan persisten antar sesi. |

### `UC-004`: Pencarian Cepat Materi & Kamus Error (`Ctrl+K`) (Terkait: `FR-006`, `FR-008`)
| Atribut | Detail |
|---|---|
| **Actor** | `learner` |
| **Preconditions** | Aplikasi terbuka. |
| **Trigger** | Pengguna menekan pintasan `Ctrl+K` (atau `Cmd+K`) atau mengklik tombol Cari di header. |
| **Main Flow (Happy Path)** | 1. Sistem membuka elemen native `<dialog>` dengan `showModal()` dan memfokuskan input pencarian.<br>2. Setiap ketikan memfilter indeks gabungan (24 bab + analogi + kata kunci + daftar framework + kamus error compiler `E0xxx`).<br>3. Pengguna klik hasil atau tekan `Enter` → dialog tertutup dan aplikasi langsung membuka bab/section terkait. |
| **Alternative Flows** | **A1 (Batal):** Pengguna menekan `Esc` atau klik backdrop di luar dialog → dialog tertutup bersih. |
| **Exception Flows** | **E1 (Tidak Ada Hasil):** Menampilkan state kosong yang jelas (*"Tidak ditemukan materi untuk '...' — coba kata kunci lain seperti ownership, axum, atau E0382"*) dengan chip saran cepat yang bisa diklik. |
| **Postconditions** | Fokus kembali ke konten utama pada bab tujuan. |

### `UC-005`: Menyalin atau Menjalankan Kode Rust di Playground (Terkait: `FR-002`)
| Atribut | Detail |
|---|---|
| **Actor** | `learner` |
| **Preconditions** | Terdapat blok kode Rust pada bab aktif. |
| **Trigger** | Pengguna mengklik tombol "Salin" atau "Run di Playground". |
| **Main Flow (Happy Path)** | 1. Untuk "Salin": sistem menulis teks mentah kode ke `navigator.clipboard.writeText()`, mengganti label tombol ke "Tersalin" selama 1,5 detik.<br>2. Untuk "Run di Playground": sistem membungkus snippet (jika belum memiliki `fn main()`), mengenkode URI ke `https://play.rust-lang.org/?version=stable&mode=debug&edition=2024&code=...`, lalu membuka tab baru (`noopener,noreferrer`). |
| **Exception Flows** | **E1 (Clipboard API Tidak Tersedia di `file://`):** Sistem otomatis menggunakan fallback `<textarea>` + `document.execCommand('copy')` agar tombol Salin tetap berfungsi di protokol `file://`. |
| **Postconditions** | Kode tersalin atau terbuka siap eksekusi di Rust Playground. |

## 3. State Machine Siklus Belajar per Bab (`LessonProgress`)
```mermaid
stateDiagram-v2
    [*] --> UNREAD
    UNREAD --> READING : open_lesson
    READING --> QUIZ_ATTEMPTED : answer_quiz_wrong
    QUIZ_ATTEMPTED --> COMPLETED : answer_quiz_correct
    READING --> COMPLETED : answer_quiz_correct / mark_done
    COMPLETED --> READING : unmark_done
```
