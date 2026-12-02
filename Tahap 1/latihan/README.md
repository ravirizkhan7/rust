# Folder Latihan Praktik Rust (Tahap 1)

Folder ini adalah proyek Cargo siap pakai yang mendampingi web dokumentasi Rust Tahap 1.

## Cara Menjalankan (Setelah Install Rust via `rustup.rs`)
```powershell
cd "D:\project\belajar\rust\Tahap 1\latihan"

# 1. Menu utama
cargo run

# 2. Jalankan tiap file latihan sesuai modul yang sedang kamu baca:
cargo run --bin 01_dasar
cargo run --bin 02_ownership_borrowing
cargo run --bin 03_struct_enum_error
cargo run --bin 04_traits_iterator
cargo run --bin 05_mini_cli_todo

# 3. Jalankan semua unit test otomatis:
cargo test

# 4. Cek gaya penulisan kode ala Senior Dev:
cargo clippy
cargo fmt
```

> Belum install Rust di laptop? Kamu tetap bisa menyalin isi file `.rs` di `src/bin/` dan menempelkannya ke [Rust Playground](https://play.rust-lang.org/), atau klik tombol **Jalankan di Playground** langsung dari web dokumentasi!
