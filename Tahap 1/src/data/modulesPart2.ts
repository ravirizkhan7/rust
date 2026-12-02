import type { CurriculumModule, ErrorEntry } from './types';

export const ERROR_GLOSSARY: ErrorEntry[] = [
  {
    code: 'E0382',
    title: 'Borrow / Use of Moved Value',
    humanMeaning: 'Kamu mencoba memakai variabel yang kepemilikannya (Ownership) sudah pindah ke variabel atau fungsi lain.',
    analogy: 'BPKB motor sudah diserahkan ke orang lain, tapi kamu masih coba pakai motornya pakai nama kamu.',
    badCode: `let s1 = String::from("Rust");\nlet s2 = s1;\nprintln!("{s1}"); // E0382!`,
    fixCode: `let s1 = String::from("Rust");\nlet s2 = &s1; // Pinjam saja (atau .clone())\nprintln!("{s1}, {s2}");`,
    relatedLessonId: 'm2-stack-heap-ownership',
  },
  {
    code: 'E0502',
    title: 'Cannot Borrow as Mutable Because Also Borrowed as Immutable',
    humanMeaning: 'Ada referensi baca (&T) yang masih aktif, tapi kamu mencoba membuat referensi ubah (&mut T) di saat bersamaan.',
    analogy: 'Teman sedang baca halaman buku, tapi kamu mau nyoret buku itu di detik yang sama.',
    badCode: `let mut v = vec![1, 2];\nlet r = &v[0];\nv.push(3); // E0502!\nprintln!("{r}");`,
    fixCode: `let mut v = vec![1, 2];\nlet r = &v[0];\nprintln!("{r}"); // Selesaikan baca dulu\nv.push(3);`,
    relatedLessonId: 'm2-borrowing',
  },
  {
    code: 'E0499',
    title: 'Cannot Borrow as Mutable More Than Once at a Time',
    humanMeaning: 'Kamu membuat lebih dari satu referensi ubah (&mut T) untuk data yang sama pada rentang waktu yang tumpang tindih.',
    analogy: 'Dua orang memegang spidol dan mencoret buku yang sama berbarengan.',
    badCode: `let mut s = String::from("Hi");\nlet a = &mut s;\nlet b = &mut s; // E0499!\nprintln!("{a} {b}");`,
    fixCode: `let mut s = String::from("Hi");\n{ let a = &mut s; a.push('!'); }\nlet b = &mut s;\nb.push('?');`,
    relatedLessonId: 'm2-borrowing',
  },
  {
    code: 'E0308',
    title: 'Mismatched Types',
    humanMeaning: 'Tipe data yang kamu berikan tidak cocok dengan tipe yang diharapkan (misal kasih &str padahal diminta String, atau lupa hapus `;` di baris return).',
    analogy: 'Colokan kaki tiga dipaksa masuk ke lubang colokan kaki dua tanpa adaptor.',
    badCode: `fn lima() -> i32 {\n    5; // E0308: ada ';' jadi () bukan i32\n}`,
    fixCode: `fn lima() -> i32 {\n    5 // Hapus titik koma\n}`,
    relatedLessonId: 'm1-fungsi-expression',
  },
  {
    code: 'E0597',
    title: 'Borrowed Value Does Not Live Long Enough',
    humanMeaning: 'Sebuah referensi mencoba menunjuk ke variabel yang lebih cepat mati (keluar dari blok `{ }`) daripada referensi itu sendiri.',
    analogy: 'Tiket penitipan masih kamu pegang sampai besok, padahal lokernya ditutup dan dibuang sore ini.',
    badCode: `let r;\n{\n    let x = 5;\n    r = &x; // E0597: x mati di '}'\n}\nprintln!("{r}");`,
    fixCode: `let x = 5;\nlet r = &x; // x hidup sama panjang atau lebih lama dari r\nprintln!("{r}");`,
    relatedLessonId: 'm2-lifetimes',
  },
  {
    code: 'E0277',
    title: 'The Trait Bound Is Not Satisfied',
    humanMeaning: 'Tipe data yang kamu pakai belum memiliki kemampuan (Trait) yang dibutuhkan — paling sering lupa `#[derive(Debug)]` atau `#[derive(Clone)]`.',
    analogy: 'Menyuruh orang nyetir truk tapi dia belum punya SIM truk (Trait-nya belum dipasang).',
    badCode: `struct User { nama: String }\nfn main() {\n    let u = User { nama: "A".into() };\n    println!("{u:?}"); // E0277: Debug belum diimplementasi!\n}`,
    fixCode: `#[derive(Debug)]\nstruct User { nama: String }\nfn main() {\n    let u = User { nama: "A".into() };\n    println!("{u:?}");\n}`,
    relatedLessonId: 'm4-generics-traits',
  },
  {
    code: 'E0507',
    title: 'Cannot Move Out of a Shared Reference',
    humanMeaning: 'Kamu mencoba mengambil kepemilikan (Move) isi field dari sesuatu yang statusnya cuma kamu pinjam (`&T`).',
    analogy: 'Kamu cuma minjam tas teman, eh isinya malah kamu ambil permanen tanpa izin.',
    badCode: `struct Buku { judul: String }\nfn ambil(b: &Buku) -> String {\n    b.judul // E0507: b cuma pinjaman!\n}`,
    fixCode: `struct Buku { judul: String }\nfn ambil(b: &Buku) -> &str {\n    &b.judul // Kembalikan pinjaman, atau b.judul.clone()\n}`,
    relatedLessonId: 'm2-borrowing',
  },
  {
    code: 'E0106',
    title: 'Missing Lifetime Specifier',
    humanMeaning: 'Fungsi atau Struct menyimpan/mengembalikan referensi, tapi compiler tidak bisa menebak otomatis umur referensi mana yang diikuti.',
    analogy: 'Menyerahkan tiket tanpa mencantumkan tanggal kadaluwarsanya.',
    badCode: `fn pilih(a: &str, b: &str) -> &str { // E0106!\n    if a.len() > b.len() { a } else { b }\n}`,
    fixCode: `fn pilih<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() > b.len() { a } else { b }\n}`,
    relatedLessonId: 'm2-lifetimes',
  },
];

export const MODULES_PART_2: CurriculumModule[] = [
  {
    id: 'm4',
    order: 4,
    title: 'Modul 4: Abstraksi Modern Rust',
    level: 'Menengah',
    summary: 'Menulis kode reusable tanpa duplikasi dengan Generics, Traits, Closures, Iterators, dan Smart Pointers.',
    lessons: [
      {
        id: 'm4-generics-traits',
        moduleId: 'm4',
        order: 15,
        title: 'Generics <T>, Traits & Trait Bounds',
        subtitle: 'Cara Rust melakukan polymorphism yang super cepat tanpa inheritance class yang rumit.',
        readMinutes: 7,
        tags: ['generics', 'trait', 'impl Trait', 'dyn Trait', 'derive', 'E0277'],
        analogy: {
          title: 'Analogi: Cetakan Kue (<T>) & Sertifikat Keahlian / Colokan Listrik (Trait)',
          story:
            '**Generics `<T>`** itu cetakan kue: satu cetakan `Kotak<T>` bisa dipakai untuk adonan angka `Kotak<i32>`, teks `Kotak<String>`, atau apa saja tanpa menulis ulang strukturnya.\n**Trait** itu seperti **sertifikat keahlian** atau standar colokan listrik: stopkontak tidak peduli apakah yang dicolok TV, kulkas, atau charger HP — selama punya sertifikat "Colokan 2 Kaki" (Trait `Ringkas`), pasti bisa bekerja sama! Ini jauh lebih bersih daripada pewarisan class bertingkat.',
          mapping: [
            { rust: 'struct Kotak<T> { isi: T }', analogy: 'Cetakan serbaguna yang tipe isinya ditentukan saat dipakai' },
            { rust: 'trait Ringkas { fn ringkas(&self) -> String; }', analogy: 'Kontrak / sertifikat kemampuan bersama' },
            { rust: 'fn cetak(item: &impl Ringkas)', analogy: 'Menerima tipe apa saja ASALKAN punya sertifikat Ringkas' },
            { rust: '#[derive(Debug, Clone, PartialEq)]', analogy: 'Rust otomatis menerbitkan sertifikat standar buat struct-mu' },
          ],
        },
        sections: [
          {
            heading: 'Mendefinisikan & Menerapkan Trait pada Beberapa Struct',
            body: 'Di Rust, kamu bahkan bisa memasang Trait buatanmu sendiri ke Struct yang berbeda-beda, lalu menulis satu fungsi generik yang bisa melayani semuanya tanpa overhead kecepatan (*monomorphization*).',
            code: {
              title: 'Trait Ringkas pada Artikel & Video',
              code: `trait Ringkas {
    fn ringkas(&self) -> String;
}

struct Artikel { judul: String, penulis: String }
struct Video { judul: String, durasi_menit: u32 }

impl Ringkas for Artikel {
    fn ringkas(&self) -> String {
        format!("Artikel '{}' oleh {}", self.judul, self.penulis)
    }
}

impl Ringkas for Video {
    fn ringkas(&self) -> String {
        format!("Video '{}' ({} menit)", self.judul, self.durasi_menit)
    }
}

// Satu fungsi menerima SEMUA tipe yang mengimplementasi trait Ringkas
fn tampilkan_feed(item: &impl Ringkas) {
    println!("[FEED] {}", item.ringkas());
}

fn main() {
    let a = Artikel { judul: "Ownership".into(), penulis: "Ravi".into() };
    let v = Video { judul: "Axum 101".into(), durasi_menit: 12 };
    tampilkan_feed(&a);
    tampilkan_feed(&v);
}`,
              explanation:
                'impl Ringkas (static dispatch) dikompilasi menjadi kode spesifik tercepat. Jika butuh satu Vec berisi campuran Artikel dan Video sekaligus, gunakan Vec<Box<dyn Ringkas>> (dynamic dispatch).',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Membandingkan Struct Tanpa `#[derive(PartialEq)]`',
          wrongCode: `struct Produk { id: u32 }
// if produk_a == produk_b -> ERROR E0369: binary operation '==' cannot be applied`,
          rightCode: `#[derive(Debug, Clone, PartialEq)]
struct Produk { id: u32 }
// Sekarang bisa dicetak ({:?}), di-clone, dan dibandingkan (==)!`,
          why: 'Di Rust, kemampuan dasar seperti cetak debug, clone, dan pembandingan == tidak aktif otomatis kecuali kamu tempelkan lewat #[derive(...)].',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa kegunaan `fn proses<T: Display>(data: T)`?',
            options: [
              'Hanya menerima tipe String saja',
              'Menerima tipe apa saja selama tipe tersebut mengimplementasi trait Display',
              'Membuat variabel global bernama T',
              'Menghapus trait Display dari tipe data',
            ],
            answerIndex: 1,
            explanation: 'T: Display disebut Trait Bound — ia membatasi tipe generik T hanya untuk tipe yang punya kemampuan Display.',
          },
        ],
        takeaways: [
          'Generics <T> menghilangkan duplikasi kode tanpa mengorbankan kecepatan runtime.',
          'Traits mendefinisikan perilaku bersama (mirip interface modern) sebagai pengganti class inheritance.',
          'Gunakan #[derive(Debug, Clone, PartialEq)] agar struct langsung punya kemampuan standar.',
        ],
      },
      {
        id: 'm4-closures-iterators',
        moduleId: 'm4',
        order: 16,
        title: 'Closures & Iterators (.filter().map().collect())',
        subtitle: 'Mengolah data secara deklaratif, bersih, dan secepat loop manual C (Zero-Cost).',
        readMinutes: 6,
        tags: ['closure', 'iterator', 'map', 'filter', 'collect', 'functional'],
        analogy: {
          title: 'Analogi: Ban Berjalan Pabrik (Iterator) & Resep Mini Instan (Closure)',
          story:
            '**Closure** (`|x| x * 2`) adalah fungsi mini tanpa nama yang bisa kamu tulis langsung di tempat — dan hebatnya, dia bisa "mengintip" variabel di sekitar tempat dia ditulis. **Iterator** adalah **ban berjalan pabrik**: data masuk satu per satu → disaring di pos `.filter()` → diubah bentuknya di pos `.map()` → lalu baru dikemas ke dalam dus baru di pos akhir `.collect()`. Hebatnya, ban berjalan ini bersifat *lazy*: mesin tidak menyala sebelum ada perintah pengemasan di ujungnya!',
          mapping: [
            { rust: '|x| x * 2', analogy: 'Closure: fungsi mini praktis tanpa perlu tulis fn terpisah' },
            { rust: '.iter()', analogy: 'Menaruh barang ke ban berjalan (cuma pinjam &T)' },
            { rust: '.filter(...) / .map(...)', analogy: 'Pos sortir dan pos modifikasi di sepanjang ban berjalan' },
            { rust: '.collect::<Vec<_>>() / .sum()', analogy: 'Pos akhir yang menyalakan ban berjalan & membungkus hasil' },
          ],
        },
        sections: [
          {
            heading: 'Transformasi Data Gaya Rust Profesional',
            body: 'Junior Rust Programmer sangat jarang menulis loop `for` panjang dengan variabel mutable sementara hanya untuk menyaring daftar. Rantai iterator jauh lebih mudah dibaca dan dikompilasi menjadi kode mesin yang sama cepatnya (bahkan sering lebih cepat karena bebas bounds-check!).',
            code: {
              title: 'Menyaring & Menghitung Total Harga Promo dengan Iterator',
              code: `fn main() {
    let harga_barang = vec![15_000, 45_000, 120_000, 80_000, 25_000];
    let batas_diskon = 40_000;

    // Closure menangkap 'batas_diskon' dari lingkungan sekitarnya
    let setelah_diskon: Vec<i32> = harga_barang
        .iter()
        .filter(|&&harga| harga >= batas_diskon)
        .map(|&harga| harga - (harga / 10)) // Diskon 10%
        .collect();

    let total: i32 = setelah_diskon.iter().sum();

    println!("Barang kena diskon: {setelah_diskon:?}");
    println!("Total bayar: Rp {total}");
}`,
              explanation:
                'Perhatikan bahwa batas_diskon dipakai di dalam closure filter. Ban berjalan baru berjalan saat .collect() dipanggil.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Memanggil `.map()` Tanpa Consumer (`.collect()` / `.for_each()`)',
          wrongCode: `let angka = vec![1, 2, 3];
angka.iter().map(|x| println!("{x}")); // TIDAK JALAN! Warning: iterators are lazy`,
          rightCode: `let angka = vec![1, 2, 3];
let ganda: Vec<i32> = angka.iter().map(|x| x * 2).collect();
println!("{ganda:?}");`,
          why: 'Iterator di Rust bersifat lazy (malas). Method seperti .map() dan .filter() cuma menyusun rencana; harus ditutup dengan consumer seperti .collect(), .sum(), atau loop for.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa perbedaan `.iter()` dengan `.into_iter()` pada sebuah `Vec<String>`?',
            options: [
              'Tidak ada perbedaan sama sekali',
              '.iter() hanya meminjam (&String) sehingga Vec tetap hidup, sedangkan .into_iter() memindahkan ownership isi Vec',
              '.into_iter() selalu mengurutkan data dari besar ke kecil',
              '.iter() menghapus seluruh isi Vec setelah dipakai',
            ],
            answerIndex: 1,
            explanation: 'Pilih .iter() untuk meminjam baca, .iter_mut() untuk memodifikasi di tempat, dan .into_iter() jika Vec aslinya memang sudah selesai dipakai.',
          },
        ],
        takeaways: [
          'Closure ditulis dengan sintaks |arg| ekspresi dan dapat menangkap variabel sekitar.',
          'Iterator bersifat lazy — baru dieksekusi saat bertemu consumer (.collect, .sum, .count).',
          'Iterator di Rust adalah zero-cost abstraction: rapi dibaca dan secepat loop manual.',
        ],
      },
      {
        id: 'm4-smart-pointers',
        moduleId: 'm4',
        order: 17,
        title: 'Smart Pointers Ringkas untuk Junior (Box, Rc, Arc, Mutex)',
        subtitle: 'Peta praktis: kapan pakai Box, Rc, Arc, dan Mutex tanpa perlu hafal teori rumit.',
        readMinutes: 7,
        tags: ['Box', 'Rc', 'Arc', 'Mutex', 'smart pointer', 'shared state'],
        analogy: {
          title: 'Analogi: Sewa Loker (Box), Kepemilikan Patungan (Rc/Arc), & Kunci Kamar Mandi (Mutex)',
          story:
            'Kadang aturan "1 data = 1 pemilik" terasa terlalu sempit — misalnya 3 bagian aplikasi butuh membaca konfigurasi yang sama. Untuk itulah Rust menyediakan **Smart Pointers**:\n- **`Box<T>`**: Taruh barang besar (atau struktur rekursif) ke gudang Heap, cukup pegang 1 kuncinya.\n- **`Rc<T>`** (*Reference Counted*): Sertifikat kepemilikan **patungan** (di 1 thread) — barang baru dibuang kalau pemilik terakhir sudah melepasnya.\n- **`Arc<T>`** (*Atomic Rc*): Versi `Rc` yang aman dipakai bareng lintas banyak thread (wajib di backend Axum/Tokio!).\n- **`Mutex<T>`**: Gembok kamar mandi — banyak thread boleh antre pegang `Arc<Mutex<T>>`, tapi di dalam satu waktu cuma 1 yang boleh masuk mengunci (`.lock()`) dan mengubah data!',
          mapping: [
            { rust: 'Box<T>', analogy: 'Taruh data tunggal di Heap (misal struktur pohon / trait object Box<dyn Trait>)' },
            { rust: 'Rc<T>', analogy: 'Kepemilikan bersama (patungan) khusus 1 thread' },
            { rust: 'Arc<T>', analogy: 'Kepemilikan bersama lintas banyak thread (sangat sering di web backend!)' },
            { rust: 'Arc<Mutex<T>>', analogy: 'Patungan + gembok antrean supaya banyak thread bisa mengedit data bersama dengan aman' },
          ],
        },
        sections: [
          {
            heading: 'Pola Favorit Backend Rust: `Arc<Mutex<T>>`',
            body: 'Saat nanti kamu membangun server web dengan Axum atau Actix, hampir pasti kamu akan melihat `Arc<AppState>` atau `Arc<Mutex<...>>`. Memahami pola ini sejak dini membuatmu langsung paham kode produksi di perusahaan.',
            code: {
              title: 'Berbagi Counter Secara Aman dengan Arc<Mutex<i32>>',
              code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let pengunjung = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..4 {
        let counter = Arc::clone(&pengunjung); // Tambah pemilik sah (murah, tanpa copy data!)
        let handle = thread::spawn(move || {
            let mut angka = counter.lock().unwrap(); // Kunci kamar mandi
            *angka += 1;
            // Kunci otomatis terbuka saat 'angka' keluar dari scope!
        });
        handles.push(handle);
    }

    for h in handles {
        h.join().unwrap();
    }
    println!("Total pengunjung: {}", *pengunjung.lock().unwrap());
}`,
              explanation:
                'Arc::clone hanya menaikkan penghitung referensi (super cepat), bukan menduplikasi data. Mutex otomatis melepas gembok saat guard keluar scope (RAII), sehingga tidak lupa unlock.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengirim `Rc<T>` ke Thread Lain',
          wrongCode: `use std::rc::Rc;
use std::thread;
let data = Rc::new(10);
thread::spawn(move || println!("{data}")); // ERROR! Rc tidak aman lintas thread`,
          rightCode: `use std::sync::Arc;
use std::thread;
let data = Arc::new(10);
thread::spawn(move || println!("{data}")).join().unwrap();`,
          why: 'Rc memakai penghitung biasa yang bisa kacau jika diakses dua thread barengan. Compiler Rust langsung menolak di waktu compile dan memintamu menggantinya dengan Arc.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Di server web multi-thread (seperti Axum), kamu ingin menyimpan state aplikasi yang dibaca dan sesekali diubah oleh banyak request secara bersamaan. Pembungkus standar mana yang dipakai?',
            options: ['Box<T>', 'Rc<T>', 'Arc<Mutex<T>>', '&mut T biasa'],
            answerIndex: 2,
            explanation: 'Arc mengizinkan kepemilikan bersama lintas thread, dan Mutex memastikan hanya 1 thread yang mengedit data dalam satu waktu.',
          },
        ],
        takeaways: [
          'Box<T> memindahkan nilai ke Heap dengan 1 pemilik; Rc<T> untuk multi-pemilik 1 thread.',
          'Arc<T> adalah versi thread-safe dari Rc<T> — fondasi sharing state di backend Rust.',
          'Gabungkan Arc<Mutex<T>> (atau RwLock) ketika banyak thread perlu mengubah data yang sama.',
        ],
      },
    ],
  },
  {
    id: 'm5',
    order: 5,
    title: 'Modul 5: Standar Kerja Junior Rust Dev',
    level: 'Menengah',
    summary: 'Struktur folder proyek nyata, unit testing, Clippy, Async Tokio, Serde JSON, dan error handling produksi.',
    lessons: [
      {
        id: 'm5-modules-workspace',
        moduleId: 'm5',
        order: 18,
        title: 'Modules (mod, pub, use) & Struktur Proyek Kantor',
        subtitle: 'Memecah kode ke banyak file secara rapi dan memahami privasi default Rust.',
        readMinutes: 6,
        tags: ['mod', 'pub', 'use', 'workspace', 'lib.rs', 'struktur folder'],
        analogy: {
          title: 'Analogi: Gedung Perkantoran dengan Ruang Tertutup (Private Default)',
          story:
            'Proyek Rust skala kerja tidak ditaruh semua di satu `main.rs`. Bayangkan proyekmu sebagai gedung kantor: tiap file adalah ruangan (`mod auth;`, `mod routes;`). Secara default di Rust, **semua pintu ruangan terkunci (private)** agar bagian lain tidak sembarangan mengacak-acak isi internal ruanganmu. Hanya fungsi atau struct yang kamu pasangi label **`pub`** (pintu terbuka) yang boleh diakses oleh ruangan lain lewat `use`.',
          mapping: [
            { rust: 'mod auth;', analogy: 'Mendaftarkan file src/auth.rs sebagai bagian dari gedung proyek' },
            { rust: 'pub fn login()', analogy: 'Membuka pintu agar ruangan lain boleh memanggil fungsi login' },
            { rust: 'use crate::auth::login;', analogy: 'Jalan pintas supaya tidak perlu mengetik alamat lengkap berkali-kali' },
            { rust: 'src/lib.rs + src/main.rs', analogy: 'Memisahkan otak logika (lib.rs, mudah dites) dari pintu masuk (main.rs)' },
          ],
        },
        sections: [
          {
            heading: 'Struktur Folder Standar Junior Rust Backend / CLI',
            body: 'Hampir semua repo Rust profesional memisahkan `src/lib.rs` (berisi logika utama agar bisa diuji lewat integration tests) dan `src/main.rs` (hanya urusan menyalakan aplikasi).',
            code: {
              title: 'Contoh Struktur Folder & Pemakaian mod / pub / use',
              code: `// Struktur folder umum:
// ├── Cargo.toml
// ├── src/
// │   ├── main.rs      (titik masuk binary)
// │   ├── lib.rs       (ekspor modul utama)
// │   ├── models.rs    (struct data)
// │   └── services/
// │       └── mod.rs   (atau services.rs + services/user.rs)

mod kalkulator {
    // Private: hanya bisa dipanggil di dalam mod kalkulator
    fn validasi(x: i32) -> i32 { x.max(0) }

    // Public: bisa dipanggil dari luar modul
    pub fn tambah_positif(a: i32, b: i32) -> i32 {
        validasi(a) + validasi(b)
    }
}

use kalkulator::tambah_positif;

fn main() {
    println!("Hasil: {}", tambah_positif(-5, 12));
}`,
              explanation:
                'Dengan default private, kamu bebas merombak fungsi internal validasi() di masa depan tanpa takut merusak kode di file lain.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Membuat File Baru `src/helper.rs` Tapi Tidak Didaftarkan',
          wrongCode: `// File src/helper.rs sudah dibuat, langsung pakai di main.rs:
use crate::helper::sapa; // ERROR: unresolved import \`crate::helper\``,
          rightCode: `// Di src/main.rs (atau src/lib.rs), DAFTARKAN dulu dengan 'mod':
mod helper;
use crate::helper::sapa;`,
          why: 'Berbeda dengan JS/Python yang otomatis mengenali file saat di-import, Rust mengharuskan setiap file didaftarkan eksplisit satu kali ke pohon modul menggunakan `mod nama_file;`.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Secara default, sebuah fungsi di dalam `mod layanan { fn proses() {} }` bersifat apa?',
            options: [
              'Public — langsung bisa dipanggil dari file mana saja',
              'Private — hanya bisa diakses di dalam modul layanan dan anak-anaknya kecuali diberi kata kunci pub',
              'Global untuk semua crate di internet',
              'Otomatis jadi async',
            ],
            answerIndex: 1,
            explanation: 'Rust menerapkan prinsip privasi default (encapsulation). Tambahkan `pub` hanya pada API yang memang ingin dibuka.',
          },
        ],
        takeaways: [
          'Semua item di dalam modul bersifat private secara default; gunakan pub untuk membukanya.',
          'Setiap file baru di src/ wajib didaftarkan dengan `mod nama_file;` di main.rs atau lib.rs.',
          'Pisahkan logika di lib.rs dan bootstrap aplikasi di main.rs agar mudah dites.',
        ],
      },
      {
        id: 'm5-testing-clippy',
        moduleId: 'm5',
        order: 19,
        title: 'Automated Testing (#[test]), Clippy & Rustfmt',
        subtitle: 'Tiga senjata wajib yang bikin kode Junior terlihat sebersih kode Senior Rust Dev.',
        readMinutes: 6,
        tags: ['test', 'cargo test', 'clippy', 'rustfmt', 'assert_eq', 'quality'],
        analogy: {
          title: 'Analogi: Penguji Rasa (cargo test), Mentor Pribadi (Clippy) & Tukang Rapihin (Rustfmt)',
          story:
            'Di ekosistem Rust, alat kualitas kode sudah bawaan standar — tidak perlu debat konfigurasi ESLint/Prettier berjam-jam:\n1. **`cargo test`**: Robot penguji yang mengecek semua fungsi pentingmu dalam hitungan milidetik.\n2. **`cargo clippy`**: Mentor senior gratis yang memberi saran lebih dari 700 pola idiomatik ("Hei, baris ini bisa ditulis lebih singkat dan cepat tanpa `.clone()`!").\n3. **`cargo fmt`**: Penata otomatis yang merapikan spasi, indentasi, dan kurung sesuai standar resmi dunia Rust.',
          mapping: [
            { rust: '#[cfg(test)] mod tests', analogy: 'Ruang lab pengujian di file yang sama (tidak ikut terbawa ke file rilis)' },
            { rust: 'assert_eq!(hasil, harapan)', analogy: 'Memastikan output fungsi 100% sama dengan yang diharapkan' },
            { rust: 'cargo clippy', analogy: 'Mentor otomatis yang mengkritik kode kurang idiomatik' },
            { rust: 'cargo fmt', analogy: 'Merapikan format kode seluruh proyek dalam 1 detik' },
          ],
        },
        sections: [
          {
            heading: 'Menulis Unit Test Langsung di Sebelah Kodenya',
            body: 'Atribut `#[cfg(test)]` menjamin kode test hanya dikompilasi saat kamu menjalankan `cargo test`, jadi ukuran binary produksi tetap kecil dan bersih.',
            code: {
              title: 'Unit Test Sederhana di Rust',
              code: `fn hitung_ppn(harga: u64) -> u64 {
    harga * 11 / 100
}

fn main() {
    println!("PPN Rp 100.000 = Rp {}", hitung_ppn(100_000));
}

#[cfg(test)]
mod tests {
    use super::*; // Impor semua fungsi dari atasnya

    #[test]
    fn ppn_seratus_ribu_harus_sebelas_ribu() {
        assert_eq!(hitung_ppn(100_000), 11_000);
    }

    #[test]
    fn ppn_nol_harus_nol() {
        assert_eq!(hitung_ppn(0), 0);
    }
}`,
              explanation:
                'Klik tombol "Test" di pojok kanan atas editor untuk langsung menjalankan kedua fungsi #[test] di atas tanpa keluar halaman!',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengabaikan Peringatan Clippy & Compiler Warnings',
          wrongCode: `// Menumpuk puluhan warning unused variable & clone tidak perlu`,
          rightCode: `// Kebiasaan emas sebelum git commit:
// 1. cargo fmt
// 2. cargo clippy -- -D warnings
// 3. cargo test`,
          why: 'Menjadikan `cargo fmt && cargo clippy && cargo test` sebagai kebiasaan harian akan mempercepat belajarmu 3x lipat karena Clippy langsung mengajarkan gaya Rust terbaik.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Alat bawaan Rust manakah yang bertindak sebagai linter/mentor untuk memberi saran perbaikan gaya dan performa kode?',
            options: ['cargo fmt', 'cargo clippy', 'rustup', 'cargo doc'],
            answerIndex: 1,
            explanation: 'cargo clippy menganalisis kodemu dan menyarankan penulisan yang lebih idiomatik, aman, dan cepat.',
          },
        ],
        takeaways: [
          'Unit test di Rust ditulis langsung di file yang sama dalam `#[cfg(test)] mod tests` dan dijalankan lewat `cargo test`.',
          'Integration test diletakkan di folder `tests/` di root proyek untuk menguji API publik.',
          'Jalankan triad wajib Junior Dev: `cargo fmt`, `cargo clippy`, dan `cargo test`.',
        ],
      },
      {
        id: 'm5-concurrency-async',
        moduleId: 'm5',
        order: 20,
        title: 'Concurrency, Async Tokio, Serde & Error Produksi',
        subtitle: 'Tiga pilar kode produksi dunia nyata: pemrosesan paralel/async, JSON (serde), dan error handling (thiserror/anyhow).',
        readMinutes: 8,
        tags: ['async', 'await', 'tokio', 'thread', 'serde', 'json', 'anyhow', 'thiserror'],
        analogy: {
          title: 'Analogi: Dapur Restoran — Sync vs Async vs Multi-Thread',
          story:
            'Bayangkan kamu koki yang harus merebus air (5 menit) dan memotong bawang (1 menit):\n- **Synchronous**: Kamu menatap panci selama 5 menit sampai mendidih, baru mulai potong bawang (total 6 menit — buang waktu!).\n- **Async / Await (`Tokio`)**: 1 koki gesit menaruh panci di kompor (`.await` tunggu I/O), sambil menunggu mendidih dia langsung memotong bawang dan melayani tamu lain! Sangat hemat memori untuk ribuan koneksi web/database.\n- **Multi-Thread (`std::thread` / `Rayon`)**: Menyewa koki tambahan (pakai banyak core CPU) untuk kerja berat komputasi seperti render gambar/video.',
          mapping: [
            { rust: 'async fn & .await', analogy: 'Tugas yang bisa dijeda sementara saat menunggu jaringan/database' },
            { rust: 'Tokio Runtime', analogy: 'Manajer dapur yang menjadwalkan ribuan tugas async secara efisien' },
            { rust: 'serde + serde_json', analogy: 'Penerjemah kilat Struct Rust <-> JSON (standar de-facto ekosistem Rust)' },
            { rust: 'thiserror vs anyhow', analogy: 'thiserror untuk bikin jenis error rapi (library); anyhow untuk menangkap semua error praktis (aplikasi)' },
          ],
        },
        sections: [
          {
            heading: 'Kapan Pakai Thread vs Async Tokio?',
            body: 'Aturan simpel Junior Dev: kalau tugasmu **I/O-bound** (server HTTP, query database, panggil API, WebSocket) → pakai **Async (`tokio`)**. Kalau tugasmu **CPU-bound** (enkripsi, kompresi file, pemrosesan gambar) → pakai **Thread (`std::thread` / `rayon`)**.',
            code: {
              title: 'Contoh Kode Async Tokio + Serde + Anyhow (Pola Kerja Nyata)',
              code: `// Contoh pola proyek nyata (dengan crate tokio, serde, anyhow di Cargo.toml):
// [dependencies]
// tokio = { version = "1", features = ["full"] }
// serde = { version = "1", features = ["derive"] }
// serde_json = "1"
// anyhow = "1"

// Versi Runnable Standar (Channel antar Thread tanpa crate eksternal):
use std::sync::mpsc;
use std::thread;

fn main() {
    // Channel (mpsc = Multiple Producer, Single Consumer) seperti pipa pesan
    let (pengirim, penerima) = mpsc::channel();

    thread::spawn(move || {
        let daftar = vec!["Order #101", "Order #102", "Order #103"];
        for order in daftar {
            pengirim.send(order).unwrap();
        }
    });

    for pesan in penerima {
        println!("Dapur menerima: {pesan}");
    }
}`,
              explanation:
                'Di Rust, komunikasi antar-thread paling aman menggunakan Channel (kirim pesan lewat pipa) daripada saling berebut memori bersama. Untuk web server, kamu akan menambahkan #[tokio::main] async fn main().',
              runnable: true,
            },
          },
          {
            heading: 'Tiga Crate Produksi yang Wajib Dikenal Junior Rust Dev',
            body: 'Hampir 99% lowongan Junior Rust Programmer menanyakan 3 crate standar ini:',
            table: {
              headers: ['Crate', 'Fungsi Utama', 'Contoh Pemakaian'],
              rows: [
                ['tokio', 'Runtime Async nomor 1 di Rust', '#[tokio::main] async fn main() + tokio::spawn(...)'],
                ['serde + serde_json', 'Serialize & Deserialize Struct <-> JSON/TOML/YAML', '#[derive(Serialize, Deserialize)] pada struct Request/Response'],
                ['anyhow & thiserror', 'Manajemen error bersih tanpa boilerplate', 'anyhow::Result<T> di aplikasi; #[derive(thiserror::Error)] untuk domain error'],
              ],
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Menjalankan Operasi Blocking Berat di Dalam Async Tokio',
          wrongCode: `// Di dalam async fn (Tokio):
std::thread::sleep(Duration::from_secs(5)); // MEMBEKUKAN seluruh worker thread Tokio!`,
          rightCode: `// Di dalam async fn (Tokio):
tokio::time::sleep(Duration::from_secs(5)).await; // Menyerahkan giliran ke tugas lain`,
          why: 'Di dalam fungsi async, jangan pernah memanggil std::thread::sleep atau I/O blocking biasa karena akan memblokir ratusan request lain yang berbagi thread yang sama.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Crate Rust mana yang menjadi standar utama untuk mengubah Struct Rust menjadi JSON dan sebaliknya?',
            options: ['clap', 'serde + serde_json', 'bevy', 'rustup'],
            answerIndex: 1,
            explanation: 'serde (SERialize/DEserialize) adalah standar emas ekosistem Rust untuk konversi JSON, TOML, YAML, dan format biner lainnya.',
          },
        ],
        takeaways: [
          'Async/Tokio cocok untuk ribuan operasi I/O (Web API, DB); Thread/Rayon untuk hitungan CPU berat.',
          'serde + serde_json wajib dikuasai untuk pertukaran data JSON.',
          'Gunakan thiserror untuk mendefinisikan enum error terstruktur dan anyhow untuk aplikasi cepat & rapi.',
        ],
      },
    ],
  },
  {
    id: 'm6',
    order: 6,
    title: 'Modul 6: Peta Lengkap Ekosistem & Framework Rust',
    level: 'Junior Ready',
    summary: 'Mengenal semua framework besar Rust: Web Backend (Axum/Actix/Rocket), Database (SQLx/Diesel/SeaORM), Desktop (Tauri), WASM, CLI, Game, dan AI.',
    lessons: [
      {
        id: 'm6-backend-db',
        moduleId: 'm6',
        order: 21,
        title: 'Framework Web Backend (Axum, Actix, Rocket) & Database',
        subtitle: 'Panduan memilih framework API dan driver database seperti tim engineering profesional.',
        readMinutes: 8,
        tags: ['axum', 'actix-web', 'rocket', 'sqlx', 'diesel', 'sea-orm', 'backend', 'api'],
        analogy: {
          title: 'Analogi: Memilih Kendaraan Kerja — Modular (Axum), Mobil Balap (Actix), atau Mobil Nyaman (Rocket)',
          story:
            'Saat mau bikin Backend REST API di Rust, ada 3 nama besar:\n- **Axum** (buatan tim Tokio): Seperti **LEGO profesional** — super bersih, tanpa macro sihir berlebihan, menyatu 100% dengan ekosistem Tokio & middleware Tower. Ini **rekomendasi utama** untuk Junior hari ini!\n- **Actix-web**: Mobil balap paling matang & langganan peringkat teratas benchmark kecepatan HTTP dunia.\n- **Rocket**: Mobil paling empuk untuk pemula yang suka sintaks ringkas penuh macro.\nUntuk urusan Database, **SQLx** itu unik banget: kamu tulis query SQL asli, dan dia **mengecek query SQL-mu langsung ke database saat COMPILE** — salah ketik nama kolom ketahuan sebelum aplikasi dijalankan!',
          mapping: [
            { rust: 'Axum', analogy: 'Rekomendasi #1 Junior/Industri 2025+: ergonomis, modular, satu keluarga dengan Tokio' },
            { rust: 'Actix-web', analogy: 'Raja benchmark performa & matang untuk traffic ekstrem' },
            { rust: 'SQLx', analogy: 'Query SQL murni yang dicek kebenarannya saat compile (async-first)' },
            { rust: 'Diesel / SeaORM', analogy: 'ORM kuat: Diesel (sinkron super ketat), SeaORM (async ramah developer JS/Laravel)' },
          ],
        },
        sections: [
          {
            heading: 'Perbandingan Framework Backend Web Rust',
            body: 'Jika kamu melamar kerja Junior Rust Backend Engineer, kuasai **Axum + Tokio + SQLx + Serde** terlebih dahulu — itu adalah stack paling banyak dicari di lowongan kerja saat ini.',
            table: {
              headers: ['Framework', 'Gaya & Keunggulan', 'Kapan Dipilih?'],
              rows: [
                ['Axum', 'Modular, type-safe extractor, berbasis Tokio & Tower middleware, minim magic macro', 'Default utama untuk hampir semua proyek REST API / Microservice baru'],
                ['Actix-web', 'Performa sangat tinggi, ekosistem tua & stabil, sangat kaya fitur bawaan', 'Saat butuh throughput ekstrem atau merawat codebase enterprise Actix'],
                ['Rocket', 'Sintaks super ringkas dengan atribut macro (#[get("/halo")])', 'Prototipe cepat atau developer yang suka gaya dekorator'],
              ],
            },
            code: {
              title: 'Contoh Mini REST API dengan Axum (Pola Produksi)',
              code: `// Contoh struktur handler Axum (membutuhkan crate axum, tokio, serde):
// use axum::{routing::get, Json, Router};
// use serde::Serialize;
//
// #[derive(Serialize)]
// struct StatusApi {
//     pesan: &'static str,
//     versi: &'static str,
// }
//
// async fn cek_kesehatan() -> Json<StatusApi> {
//     Json(StatusApi { pesan: "Server Rust aktif!", versi: "1.0" })
// }
//
// #[tokio::main]
// async fn main() {
//     let app = Router::new().route("/health", get(cek_kesehatan));
//     let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
//     axum::serve(listener, app).await.unwrap();
// }

// Simulasi struktur respons yang sama (bisa langsung Run di Playground):
fn main() {
    println!("GET /health -> {{\"pesan\":\"Server Rust aktif!\",\"versi\":\"1.0\"}}");
}`,
              explanation:
                'Lihat betapa bersihnya Axum: handler hanyalah fungsi async Rust biasa yang mengembalikan Json<Struct>. Tidak ada inheritance atau framework lock-in yang rumit.',
              runnable: true,
            },
          },
          {
            heading: 'Memilih Library Database (SQLx vs Diesel vs SeaORM)',
            body: 'Rust punya 3 pilihan solid untuk PostgreSQL, MySQL, dan SQLite:',
            bullets: [
              'SQLx: Bukan ORM — kamu tetap menulis SQL asli (SELECT/INSERT), tapi macro sqlx::query! memeriksa sintaks SQL dan tipe kolom saat compile. Async native, sangat disukai di stack Axum.',
              'Diesel: ORM paling matang di Rust dengan type safety ekstrem di waktu compile (query builder murni Rust).',
              'SeaORM: ORM full-async di atas SQLx dengan gaya ActiveRecord/Entity yang familier bagi pengguna Prisma/TypeORM/Eloquent.',
            ],
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Belajar Semua Framework Sekaligus Sebelum Paham Ownership',
          wrongCode: `// Baru hari ke-2 belajar Rust, langsung coba gabung Axum + Diesel + GraphQL + Kafka`,
          rightCode: `// Urutan emas Junior:
// 1. Kuasai Modul 0-4 (Ownership, Option/Result, Traits)
// 2. Bangun 1 proyek CLI kecil (Clap + Serde)
// 3. Baru masuk 1 stack web utama: Axum + Tokio + SQLx`,
          why: 'Framework Rust memanfaatkan Traits dan Generics secara intensif. Kalau fondasi Ownership & Traits sudah kokoh, belajar Axum cuma butuh beberapa hari!',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa keunikan utama library database `SQLx` di ekosistem Rust?',
            options: [
              'SQLx hanya bisa menyimpan data di file teks .txt',
              'SQLx mengecek kebenaran query SQL asli dan kecocokan tipe kolom pada waktu compile',
              'SQLx melarang penggunaan async/await',
              'SQLx adalah framework frontend browser',
            ],
            answerIndex: 1,
            explanation: 'Dengan query SQL yang diverifikasi saat compile, salah ketik nama kolom atau mismatch tipe data langsung tertangkap sebelum kode dirilis.',
          },
        ],
        takeaways: [
          'Stack backend paling direkomendasikan untuk Junior Rust Dev: Axum + Tokio + SQLx + Serde.',
          'Actix-web unggul di benchmark ekstrem dan kematangan; Rocket unggul di keringkasan macro.',
          'SQLx untuk pecinta SQL asli yang type-safe; SeaORM/Diesel jika menginginkan ORM penuh.',
        ],
      },
      {
        id: 'm6-fullstack-cli-game',
        moduleId: 'm6',
        order: 22,
        title: 'Desktop (Tauri), Web (Leptos/Yew), CLI (Clap), Game (Bevy) & AI',
        subtitle: 'Rust jauh lebih luas dari sekadar backend! Temukan framework yang tepat di Simulator Pemilih Stack.',
        readMinutes: 7,
        tags: ['tauri', 'leptos', 'yew', 'dioxus', 'clap', 'bevy', 'candle', 'embassy', 'framework'],
        analogy: {
          title: 'Analogi: Pisau Swiss Army — 1 Bahasa, Banyak Bidang Industri',
          story:
            'Setelah menguasai fondasi Rust, kamu tidak terkunci di satu jalur saja. Mau bikin aplikasi desktop yang enteng (ukuran 5 MB, bukan 150 MB seperti Electron)? Pakai **Tauri** (UI pakai HTML/React/Tailwind favoritmu, mesin belakangnya Rust!). Mau bikin tool terminal kelas dunia? **Clap**. Mau bikin game modern? **Bevy**. Mau bikin frontend full Rust di browser (WebAssembly)? **Leptos** atau **Dioxus**.',
          mapping: [
            { rust: 'Tauri', analogy: 'Aplikasi Desktop (Windows/Mac/Linux) & Mobile super ringan — UI Web + Backend Rust' },
            { rust: 'Leptos / Dioxus / Yew', analogy: 'Frontend & Fullstack Rust di browser lewat WebAssembly (WASM)' },
            { rust: 'Clap', analogy: 'Pembuat aplikasi terminal (CLI) lengkap dengan --help otomatis' },
            { rust: 'Bevy / Candle / Embassy', analogy: 'Game Engine modern (ECS), AI/ML native Rust, dan Mikrokontroler/IoT' },
          ],
        },
        sections: [
          {
            heading: 'Peta Ekosistem Lengkap Rust di Luar Backend',
            body: 'Gunakan tabel ringkas ini dan coba **Lab Pemilih Framework** di bawah untuk mendapatkan rekomendasi stack beserta potongan `Cargo.toml` siap pakai:',
            table: {
              headers: ['Bidang', 'Framework Utama', 'Kenapa Populer?'],
              rows: [
                ['Desktop App', 'Tauri v2', 'Pakai WebView bawaan OS — ukuran installer ~5–10 MB & hemat RAM jauh di atas Electron'],
                ['CLI Tools', 'Clap + Ratatui', 'Clap urus parsing argumen CLI lewat #[derive(Parser)]; Ratatui bikin UI terminal interaktif'],
                ['Web Frontend (WASM)', 'Leptos, Dioxus, Yew', 'Leptos (reaktif fine-grained seperti SolidJS), Dioxus (cross-platform gaya React), Yew (matang)'],
                ['Game Dev', 'Bevy', 'Arsitektur Entity-Component-System (ECS) murni Rust — paralel dan modular'],
                ['AI / Machine Learning', 'Candle (HuggingFace), Burn', 'Menjalankan inferensi model AI/LLM langsung di Rust tanpa dependensi Python berat'],
                ['Embedded / IoT', 'Embassy', 'Menulis firmware async yang aman memori untuk ESP32, STM32, dan Raspberry Pi Pico'],
              ],
            },
          },
        ],
        labId: 'framework-selector',
        pitfall: {
          title: 'Jebakan Pemula: Memaksa Pakai WebAssembly Rust (Yew/Leptos) untuk Web Profil Sederhana',
          wrongCode: `// Bikin landing page profil biasa pakai WASM full Rust (bundle lebih besar & tooling lebih berat)`,
          rightCode: `// Strategi realistis industri:
// - UI Web/Desktop: React/HTML/Tailwind (atau Tauri UI)
// - Mesin berat, API, CLI, & komputasi: Rust (Axum / Tauri backend / WASM modul khusus)`,
          why: 'Junior programmer yang matang tahu kapan memakai alat yang tepat: gunakan Rust di tempat kecepatannya dan keamanannya benar-benar bersinar.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Kamu sudah bisa React/Tailwind dan ingin membuat aplikasi desktop Windows yang ringan (< 15 MB) dengan mesin backend Rust yang cepat. Framework mana yang paling cocok?',
            options: ['Bevy', 'Tauri', 'Clap', 'Embassy'],
            answerIndex: 1,
            explanation: 'Tauri menggabungkan frontend web (React/HTML/Tailwind) dengan backend Rust dan WebView native OS sehingga sangat hemat RAM dan ukuran file.',
          },
        ],
        takeaways: [
          'Tauri adalah jembatan paling mulus jika kamu ingin bikin aplikasi desktop modern bermesin Rust.',
          'Clap adalah titik mulai terbaik untuk proyek nyata pertama Junior (membuat tool CLI).',
          'Pilih stack sesuai masalahnya — Rust kuat di Backend, CLI, Desktop (Tauri), Systems, Game, dan Embedded.',
        ],
      },
    ],
  },
  {
    id: 'm7',
    order: 7,
    title: 'Modul 7: Kamus Error & Roadmap Junior',
    level: 'Junior Ready',
    summary: 'Terjemahan bahasa manusia untuk 8 error compiler Rust paling sering muncul + 3 proyek portofolio bertingkat menuju Junior Rust Programmer.',
    lessons: [
      {
        id: 'm7-kamus-error',
        moduleId: 'm7',
        order: 23,
        title: 'Kamus 8 Error Compiler Rust Populer (Bahasa Manusia)',
        subtitle: 'Jangan panik ketemu kode E0382 atau E0502! Cari kodenya di sini dan langsung paham cara beresinnya.',
        readMinutes: 6,
        tags: ['E0382', 'E0502', 'E0499', 'E0308', 'E0597', 'E0277', 'E0507', 'E0106', 'error', 'debugging'],
        analogy: {
          title: 'Analogi: Lampu Indikator Dashboard Mobil',
          story:
            'Saat pertama kali nyetir, lampu kuning di dashboard bikin panik. Begitu kamu punya buku panduannya, kamu langsung tenang: "Oh, lampu ini cuma bilang pintu belakang belum rapat." Kode error `E0xxx` di Rust persis seperti itu — 8 kode di bawah mewakili hampir 90% error yang ditemui pemula selama 3 bulan pertama.',
          mapping: [
            { rust: 'E0382', analogy: 'Pakai barang yang BPKB-nya sudah pindah (Move)' },
            { rust: 'E0502 / E0499', analogy: 'Konflik pembaca & penulis buku di Borrow Checker' },
            { rust: 'E0308 / E0277', analogy: 'Tipe tidak cocok / lupa pasang #[derive(Debug)]' },
            { rust: 'E0597 / E0106', analogy: 'Referensi hidup lebih lama dari barang aslinya (Lifetime)' },
          ],
        },
        sections: [
          {
            heading: 'Cara Membaca Error `rustc` Seperti Developer Pro',
            body: 'Saat muncul error di terminal, jangan langsung pusing melihat teks merahnya. Selalu baca 3 bagian secara berurutan:',
            bullets: [
              '1. Kode & Judul (baris paling atas): misal `error[E0382]: borrow of moved value`.',
              '2. Garis panah `--> src/main.rs:12:5` dan keterangan warna biru (`move occurs here`) vs merah (`value borrowed here after move`).',
              '3. Bagian `help:` di paling bawah — 70% kasus, compiler Rust sudah menuliskan solusi persis yang bisa langsung kamu salin!',
            ],
          },
        ],
        labId: 'error-glossary',
        pitfall: {
          title: 'Jebakan Pemula: Asal Tambah `.clone()` di Mana-Mana Tanpa Baca Penyebab Error',
          wrongCode: `// Setiap kena E0382 langsung tempel .clone() membabi buta di dalam loop besar`,
          rightCode: `// Strategi bertahap:
// 1. Saat baru belajar (Minggu 1-2): .clone() BOLEH agar tetap maju!
// 2. Setelah jalan: refleksi apakah cukup pakai pinjaman (&) agar nol copy`,
          why: 'Di awal belajar, memakai .clone() agar kodemu cepat jalan itu wajar. Begitu program sudah jalan, biasakan refactor ke referensi (&) untuk melatih insting Ownership.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Kamu melihat error `E0277: User doesn\'t implement Debug` saat menjalankan `println!("{user:?}")`. Apa perbaikan tercepatnya?',
            options: [
              'Menambahkan #[derive(Debug)] di atas definisi struct User',
              'Menghapus struct User',
              'Mengganti let menjadi let mut',
              'Menginstall framework Axum',
            ],
            answerIndex: 0,
            explanation: '#[derive(Debug)] otomatis mengimplementasikan trait Debug agar struct dapat dicetak dengan {:?}.',
          },
        ],
        takeaways: [
          'Selalu baca bagian `help:` di bagian bawah pesan error compiler Rust.',
          'Kamu juga bisa menjalankan `rustc --explain E0382` di terminal untuk penjelasan lengkap resmi.',
          'Delapan kode error di kamus ini mencakup mayoritas rintangan pemula hingga Junior.',
        ],
      },
      {
        id: 'm7-roadmap-proyek',
        moduleId: 'm7',
        order: 24,
        title: 'Roadmap Junior Rust Dev & 3 Proyek Portofolio',
        subtitle: 'Langkah konkret setelah selesai membaca Tahap 1 — plus cara pakai folder latihan/ lokalmu.',
        readMinutes: 7,
        tags: ['roadmap', 'portofolio', 'junior', 'proyek', 'latihan', 'karir'],
        analogy: {
          title: 'Analogi: Belajar Berenang Tidak Cukup Membaca Buku — Harus Masuk Kolam!',
          story:
            'Membaca 24 bab ini memberi kamu peta lengkap dan pelampung konsep. Untuk resmi masuk level **Junior Rust Programmer**, kamu hanya perlu membangun **3 proyek nyata bertingkat** dari kecil ke produksi — dan folder `latihan/` di dalam direktori `Tahap 1` ini sudah berisi fondasi awalnya!',
          mapping: [
            { rust: 'Proyek 1 (Level Dasar)', analogy: 'CLI Todo / Pengelola Keuangan (Clap + Serde JSON + File I/O)' },
            { rust: 'Proyek 2 (Level Menengah)', analogy: 'REST API Catatan / Task Manager (Axum + Tokio + SQLx SQLite/Postgres)' },
            { rust: 'Proyek 3 (Level Junior Ready)', analogy: 'Concurrent URL Health Checker (Tokio + Reqwest + Channel + Unit Tests)' },
          ],
        },
        sections: [
          {
            heading: 'Blueprint 3 Proyek Portofolio Junior Rust Programmer',
            body: 'Bangun tiga proyek ini secara berurutan, taruh di GitHub lengkap dengan `README.md` dan `cargo test` hijau:',
            table: {
              headers: ['Tahap Proyek', 'Stack & Crate', 'Skill yang Dibuktikan ke Recruiter'],
              rows: [
                ['1. CLI Todo & Expense Tracker', 'std / clap, serde_json, chrono', 'Ownership, Struct/Enum, Result/?, baca-tulis file JSON, Unit Test'],
                ['2. REST API Manajemen Tugas', 'axum, tokio, sqlx (SQLite/Postgres), serde, thiserror', 'Async/Await, Routing HTTP, State Arc, Database CRUD, Error Response rapi'],
                ['3. Concurrent Website Monitor', 'tokio, reqwest, clap, mpsc channel', 'Concurrency paralel aman, Timeout handling, Graceful shutdown, Benchmark'],
              ],
            },
          },
          {
            heading: 'Cara Memakai Folder `latihan/` Lokal di Proyek Ini',
            body: 'Begitu kamu menginstal Rust (`rustup`) di Windows sesuai panduan Modul 0, buka PowerShell dan langsung jalankan 5 file latihan yang sudah disiapkan di `D:\\project\\belajar\\rust\\Tahap 1\\latihan`:',
            code: {
              title: 'Menjalankan File Latihan Lokal dengan Cargo',
              language: 'bash',
              code: `cd "D:\\project\\belajar\\rust\\Tahap 1\\latihan"
cargo run --bin 01_dasar
cargo run --bin 02_ownership_borrowing
cargo run --bin 03_struct_enum_error
cargo run --bin 04_traits_iterator
cargo run --bin 05_mini_cli_todo
cargo test`,
              explanation:
                'Setiap file di latihan/src/bin/ berisi contoh jalan sekaligus mini-tantangan bertanda // TANTANGAN untuk kamu modifikasi sendiri.',
              runnable: false,
            },
          },
          {
            heading: 'Checklist Kesiapan Junior Rust Programmer',
            body: 'Kamu siap melamar posisi Junior Rust Developer / membangun proyek produksi mandiri saat sudah nyaman dengan semua poin ini:',
            bullets: [
              'Bisa menjelaskan dengan kata sendiri beda Stack vs Heap, Move vs Clone, dan aturan Borrow Checker.',
              'Mampu merancang data memakai Struct & Enum, serta menangani error tanpa `.unwrap()` sembarangan.',
              'Terbiasa membaca dan menyelesaikan error `E0382`, `E0502`, `E0308`, `E0277`, dan `E0597`.',
              'Bisa memecah proyek ke beberapa modul, menulis `#[test]`, dan rutin memakai `cargo clippy` + `cargo fmt`.',
              'Sudah pernah menyelesaikan minimal 1 tool CLI dan 1 REST API sederhana dengan Axum + Tokio + Serde.',
            ],
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Tutorial Hell (Terus Nonton Video Tanpa Menulis Kode Sendiri)',
          wrongCode: `// Menonton 40 jam tutorial tanpa pernah membuat 1 proyek kecil dari nol`,
          rightCode: `// Aturan 30/70: 30% baca konsep & analogi di web ini, 70% utak-atik kode di Playground & folder latihan/`,
          why: 'Otak baru benar-benar memahami Borrow Checker saat kamu sendiri berhadapan dengan pesan error compiler dan memperbaikinya.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Urutan belajar paling efektif setelah menamatkan materi Tahap 1 adalah...',
            options: [
              'Langsung menulis kernel OS memakai Unsafe Rust di hari pertama',
              'Mempraktikkan 5 file di folder latihan/, lalu membangun proyek bertingkat: CLI -> REST API Axum -> Tool Concurrent',
              'Menghafal seluruh kamus dokumentasi std di luar kepala tanpa ngoding',
              'Mempelajari 6 web framework berbeda sebelum membuat 1 endpoint',
            ],
            answerIndex: 1,
            explanation: 'Progresi CLI -> REST API -> Concurrency melatih semua kemampuan inti Junior Rust Programmer secara bertahap dan langsung menghasilkan portofolio nyata.',
          },
        ],
        takeaways: [
          'Gunakan folder latihan/ begitu rustup terinstal untuk melatih refleks ngoding Rust.',
          'Tiga proyek (CLI, Axum REST API, Concurrent Monitor) sudah cukup membuktikan level Junior Rust Dev.',
          'Lanjutkan dengan kebiasaan: tulis kode kecil setiap hari, baca pesan compiler, dan jalankan cargo clippy.',
        ],
      },
    ],
  },
];
