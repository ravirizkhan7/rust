// Latihan 01 — Modul 1: Variabel, mut, Shadowing, Fungsi, dan match

fn hitung_grade(nilai: u8) -> &'static str {
    match nilai {
        90..=100 => "A (Sangat Baik)",
        80..=89 => "B (Baik)",
        70..=79 => "C (Cukup)",
        _ => "D (Perlu Latihan Lagi)",
    }
}

fn main() {
    let nama = "Calon Rust Dev";
    let mut nilai = 75;
    nilai += 12; // Boleh berubah karena pakai 'mut'

    // Shadowing: timpa nama variabel sama sambil ubah tipe dari &str ke u8
    let bonus = "5";
    let bonus: u8 = bonus.parse().expect("bonus harus angka");

    let nilai_akhir = (nilai + bonus).min(100);
    println!("{nama} -> Nilai akhir: {nilai_akhir} -> {}", hitung_grade(nilai_akhir));

    // TANTANGAN: Ubah nilai awal di atas dan coba tambahkan loop `for` untuk 3 siswa berbeda!
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn grade_95_harus_a() {
        assert_eq!(hitung_grade(95), "A (Sangat Baik)");
    }
}
