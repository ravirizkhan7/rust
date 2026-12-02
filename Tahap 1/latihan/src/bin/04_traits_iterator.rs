// Latihan 04 — Modul 4: Traits, Generics, Closures, dan Iterators

trait BeriInfo {
    fn info(&self) -> String;
}

struct Tugas {
    judul: String,
    prioritas: u8,
    selesai: bool,
}

impl BeriInfo for Tugas {
    fn info(&self) -> String {
        let tanda = if self.selesai { "x" } else { " " };
        format!("[{tanda}] (P{}) {}", self.prioritas, self.judul)
    }
}

fn cetak_daftar<T: BeriInfo>(items: &[T]) {
    for item in items {
        println!("{}", item.info());
    }
}

fn main() {
    let semua = vec![
        Tugas { judul: "Install Rust".into(), prioritas: 1, selesai: true },
        Tugas { judul: "Pahami Borrow Checker".into(), prioritas: 1, selesai: false },
        Tugas { judul: "Coba Framework Axum".into(), prioritas: 2, selesai: false },
    ];

    println!("=== Semua Tugas ===");
    cetak_daftar(&semua);

    let belum_selesai: Vec<&str> = semua
        .iter()
        .filter(|t| !t.selesai)
        .map(|t| t.judul.as_str())
        .collect();

    println!("\nMasih harus dikerjakan ({}): {belum_selesai:?}", belum_selesai.len());
}
