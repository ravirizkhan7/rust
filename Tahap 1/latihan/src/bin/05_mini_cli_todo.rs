// Latihan 05 — Proyek Mini Junior: CLI Todo Tracker (100% std library + Unit Tests)

#[derive(Debug, Clone, PartialEq)]
struct TodoItem {
    id: usize,
    judul: String,
    selesai: bool,
}

#[derive(Default)]
struct TodoBoard {
    items: Vec<TodoItem>,
}

impl TodoBoard {
    fn tambah(&mut self, judul: &str) -> Result<usize, &'static str> {
        let bersih = judul.trim();
        if bersih.is_empty() {
            return Err("Judul tugas tidak boleh kosong");
        }
        let id = self.items.len() + 1;
        self.items.push(TodoItem {
            id,
            judul: bersih.to_string(),
            selesai: false,
        });
        Ok(id)
    }

    fn selesaikan(&mut self, id: usize) -> Result<(), &'static str> {
        let item = self
            .items
            .iter_mut()
            .find(|t| t.id == id)
            .ok_or("ID tugas tidak ditemukan")?;
        item.selesai = true;
        Ok(())
    }

    fn ringkasan(&self) -> (usize, usize) {
        let selesai = self.items.iter().filter(|t| t.selesai).count();
        (selesai, self.items.len())
    }
}

fn main() {
    let mut board = TodoBoard::default();
    let _ = board.tambah("Tamatkan Modul 0-3 Rust Tahap 1");
    let _ = board.tambah("Pahami Ownership & Borrow Checker");
    let _ = board.tambah("Bangun REST API pertama pakai Axum");

    let _ = board.selesaikan(1);
    let (done, total) = board.ringkasan();

    println!("=== Mini CLI Todo Board ({done}/{total} selesai) ===");
    for item in &board.items {
        let mark = if item.selesai { "x" } else { " " };
        println!("#{:<2} [{mark}] {}", item.id, item.judul);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn menolak_judul_kosong() {
        let mut b = TodoBoard::default();
        assert!(b.tambah("   ").is_err());
    }

    #[test]
    fn tambah_dan_selesaikan_tugas() {
        let mut b = TodoBoard::default();
        let id = b.tambah("Belajar Rust").unwrap();
        assert_eq!(b.ringkasan(), (0, 1));
        b.selesaikan(id).unwrap();
        assert_eq!(b.ringkasan(), (1, 1));
    }
}
