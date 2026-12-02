export type OwnershipAction = 'move' | 'clone' | 'borrow';

export interface OwnershipOutcome {
  compiles: boolean;
  errorCode: string | null;
  headline: string;
  analogyText: string;
  s1Status: 'aktif' | 'pindah' | 'dipinjam';
  s2Status: 'pemilik-baru' | 'salinan-mandiri' | 'peminjam';
  heapCount: 1 | 2;
  code: string;
}

export function evaluateOwnership(action: OwnershipAction, readS1After: boolean): OwnershipOutcome {
  if (action === 'move') {
    const compiles = !readS1After;
    return {
      compiles,
      errorCode: compiles ? null : 'E0382',
      headline: compiles
        ? 'Compile OK — BPKB pindah ke s2, dan s1 tidak disentuh lagi'
        : 'Compiler Menolak (E0382): borrow of moved value `s1`',
      analogyText: compiles
        ? 'Motor "Halo Rust" di gudang Heap sekarang sah milik s2. Karena s1 sudah menyerahkan BPKB dan tidak mencoba memakainya lagi, Rust senang.'
        : 'BPKB motor sudah lu serahkan ke s2, tapi baris bawahnya lu masih coba nyalain motor pakai nama s1. Rust langsung cegah sebelum program jalan biar nggak ada dua pemilik yang saling menghapus memori.',
      s1Status: 'pindah',
      s2Status: 'pemilik-baru',
      heapCount: 1,
      code: readS1After
        ? `let s1 = String::from("Halo Rust");\nlet s2 = s1; // Ownership PINDAH ke s2\nprintln!("{s1}"); // ERROR E0382: s1 sudah tidak punya data!`
        : `let s1 = String::from("Halo Rust");\nlet s2 = s1; // Ownership PINDAH ke s2\nprintln!("{s2}"); // Aman, s2 pemilik sah sekarang`,
    };
  }

  if (action === 'clone') {
    return {
      compiles: true,
      errorCode: null,
      headline: 'Compile OK — Data digandakan di Heap, keduanya pemilik sah',
      analogyText:
        'Alih-alih menyerahkan BPKB, lu beli motor kembaran kedua di gudang Heap lewat `.clone()`. s1 dan s2 punya motor masing-masing — aman dipakai bareng, tapi butuh ekstra memori.',
      s1Status: 'aktif',
      s2Status: 'salinan-mandiri',
      heapCount: 2,
      code: `let s1 = String::from("Halo Rust");\nlet s2 = s1.clone(); // Gandakan isi Heap\nprintln!("s1={s1}, s2={s2}"); // Keduanya valid!`,
    };
  }

  return {
    compiles: true,
    errorCode: null,
    headline: 'Compile OK — s2 cuma meminjam referensi (&s1), nol copy memori',
    analogyText:
      'BPKB tetap di tangan s1. s2 cuma dikasih izin baca sementara (`&s1`). Hemat memori (Heap tetap 1 kotak), dan s1 masih bisa dibaca barengan.',
    s1Status: 'dipinjam',
    s2Status: 'peminjam',
    heapCount: 1,
    code: `let s1 = String::from("Halo Rust");\nlet s2 = &s1; // s2 meminjam (borrow) tanpa ambil kepemilikan\nprintln!("s1={s1}, s2={s2}"); // Keduanya bisa dibaca!`,
  };
}

export interface BorrowOutcome {
  compiles: boolean;
  errorCode: 'E0499' | 'E0502' | null;
  headline: string;
  analogyText: string;
  code: string;
}

export function evaluateBorrowRules(readers: number, writers: number): BorrowOutcome {
  const lines: string[] = ['let mut buku = String::from("Rust 101");'];
  for (let i = 1; i <= readers; i++) {
    lines.push(`let pembaca_${i} = &buku;`);
  }
  for (let i = 1; i <= writers; i++) {
    lines.push(`let penulis_${i} = &mut buku;`);
  }
  if (readers > 0 || writers > 0) {
    const vars = [
      ...Array.from({ length: readers }, (_, i) => `pembaca_${i + 1}`),
      ...Array.from({ length: writers }, (_, i) => `penulis_${i + 1}`),
    ];
    lines.push(`println!("{:?}", (${vars.join(', ')}));`);
  }

  if (writers > 1) {
    return {
      compiles: false,
      errorCode: 'E0499',
      headline: `Compiler Menolak (E0499): Tidak boleh ada ${writers} penulis (&mut) sekaligus`,
      analogyText:
        'Bayangin 2 orang pegang spidol dan nyoret halaman buku yang sama di detik yang sama — tulisannya langsung rusak (data race). Rust hanya izinkan maksimal 1 `&mut` dalam satu waktu.',
      code: lines.join('\n'),
    };
  }

  if (writers === 1 && readers > 0) {
    return {
      compiles: false,
      errorCode: 'E0502',
      headline: 'Compiler Menolak (E0502): Tidak boleh ada pembaca (&T) saat ada penulis (&mut T)',
      analogyText:
        'Satu orang sedang baca buku (`&buku`), sementara orang lain mencoret dan menghapus halamannya (`&mut buku`). Pembaca bakal kaget halamannya tiba-tiba berubah! Di Rust, pilih: banyak pembaca ATAU satu penulis saja.',
      code: lines.join('\n'),
    };
  }

  if (writers === 1) {
    return {
      compiles: true,
      errorCode: null,
      headline: 'Compile OK — 1 penulis eksklusif (&mut T) tanpa gangguan',
      analogyText:
        'Cuma 1 orang yang pegang buku dan boleh mengeditnya. Tidak ada pembaca lain yang terganggu. Aman 100% dari data race.',
      code: lines.join('\n'),
    };
  }

  if (readers > 0) {
    return {
      compiles: true,
      errorCode: null,
      headline: `Compile OK — ${readers} pembaca (&T) boleh baca barengan`,
      analogyText:
        'Seribu orang pun boleh membaca buku yang sama berbarengan karena tidak ada satu pun yang mengubah isinya.',
      code: lines.join('\n'),
    };
  }

  return {
    compiles: true,
    errorCode: null,
    headline: 'Compile OK — Buku masih di rak, belum ada yang meminjam',
    analogyText: 'Tambahkan Pembaca (&T) atau Penulis (&mut T) di atas untuk melihat reaksi Borrow Checker.',
    code: lines.join('\n'),
  };
}
