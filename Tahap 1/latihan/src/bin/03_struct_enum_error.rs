// Latihan 03 — Modul 3: Struct, Enum, Option<T>, Result<T, E>, dan Operator '?'

#[derive(Debug)]
struct Dompet {
    pemilik: String,
    saldo: i64,
}

#[derive(Debug, PartialEq)]
enum ErrorTransaksi {
    JumlahTidakValid,
    SaldoKurang { butuh: i64, tersedia: i64 },
}

impl Dompet {
    fn new(pemilik: &str, saldo_awal: i64) -> Self {
        Self {
            pemilik: pemilik.to_string(),
            saldo: saldo_awal,
        }
    }

    fn tarik(&mut self, jumlah: i64) -> Result<i64, ErrorTransaksi> {
        if jumlah <= 0 {
            return Err(ErrorTransaksi::JumlahTidakValid);
        }
        if jumlah > self.saldo {
            return Err(ErrorTransaksi::SaldoKurang {
                butuh: jumlah,
                tersedia: self.saldo,
            });
        }
        self.saldo -= jumlah;
        Ok(self.saldo)
    }
}

fn main() {
    let mut dompet = Dompet::new("Ravi", 100_000);

    match dompet.tarik(35_000) {
        Ok(sisa) => println!("Berhasil tarik! Sisa saldo {}: Rp {sisa}", dompet.pemilik),
        Err(e) => println!("Gagal: {e:?}"),
    }

    match dompet.tarik(200_000) {
        Ok(sisa) => println!("Sisa: Rp {sisa}"),
        Err(ErrorTransaksi::SaldoKurang { butuh, tersedia }) => {
            println!("Ditolak aman: mau tarik Rp {butuh}, tapi saldo cuma Rp {tersedia}.");
        }
        Err(e) => println!("Error lain: {e:?}"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tarik_melebihi_saldo_mengembalikan_err() {
        let mut d = Dompet::new("Tes", 10_000);
        assert_eq!(
            d.tarik(50_000),
            Err(ErrorTransaksi::SaldoKurang {
                butuh: 50_000,
                tersedia: 10_000
            })
        );
    }
}
