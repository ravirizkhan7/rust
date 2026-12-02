// Latihan 02 — Modul 2: Ownership (BPKB), Borrowing (&T vs &mut T), & Slices

fn cetak_panjang(teks: &str) {
    println!("'{}' punya {} byte", teks, teks.len());
}

fn tambah_label(teks: &mut String) {
    teks.push_str(" [TERVERIFIKASI]");
}

fn main() {
    // 1. Move vs Clone
    let asli = String::from("Dokumen Rust");
    let salinan = asli.clone(); // Gandakan jika memang butuh 2 pemilik
    let pindah = asli; // Ownership pindah ke 'pindah' ('asli' tidak boleh dipakai lagi)

    cetak_panjang(&pindah);
    cetak_panjang(&salinan);

    // 2. Borrow Checker: banyak pembaca (&) OK, selesai baca baru pinjam tulis (&mut)
    let mut catatan = String::from("Belajar Ownership");
    let r1 = &catatan;
    let r2 = &catatan;
    println!("Pembaca 1: {r1} | Pembaca 2: {r2}");
    // r1 & r2 selesai di sini

    tambah_label(&mut catatan);
    println!("Setelah diedit: {catatan}");

    // TANTANGAN: Coba aktifkan baris di bawah untuk melihat sendiri pesan error E0382 dari rustc:
    // println!("{asli}");
}
