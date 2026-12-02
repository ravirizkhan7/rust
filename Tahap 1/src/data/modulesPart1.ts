import type { CurriculumModule } from './types';

export const MODULES_PART_1: CurriculumModule[] = [
  {
    id: 'm0',
    order: 0,
    title: 'Modul 0: Kenalan Rust & Setup',
    level: 'Nol',
    summary: 'Pahami kenapa Rust dipakai perusahaan besar, cara mulai tanpa install dulu, sampai menjalankan proyek Cargo pertamamu.',
    lessons: [
      {
        id: 'm0-apa-itu-rust',
        moduleId: 'm0',
        order: 1,
        title: 'Apa Itu Rust & Kenapa Cepat tapi Aman?',
        subtitle: 'Gambaran besar Rust sebelum menyentuh satu baris kode pun.',
        readMinutes: 5,
        tags: ['pengenalan', 'compiler', 'memory safety', 'performa', 'dasar'],
        analogy: {
          title: 'Analogi: Mobil Sport F1 dengan Inspektor Pabrik Super Ketat',
          story:
            'Bayangkan bahasa pemrograman seperti kendaraan. Python/JavaScript itu seperti mobil matic yang punya supir otomatis (Garbage Collector): gampang dikendarai, tapi sesekali supirnya berhenti mendadak buat bersihin kabin jadi agak lebih lambat. C/C++ itu mobil F1 tanpa rem otomatis: super ngebut, tapi salah pencet sedikit langsung nabrak (memory leak / crash). Rust itu mobil F1 yang diperiksa ketat oleh inspektor (Compiler) SEBELUM keluar dari garasi. Begitu lolos inspeksi dan turun ke jalan, dia melesat secepat C/C++ tanpa supir tambahan dan tanpa takut mesinnya meledak di tengah jalan.',
          mapping: [
            { rust: 'Compiler Rust (rustc)', analogy: 'Inspektor pabrik cerewet yang cek baut sebelum mobil jalan' },
            { rust: 'Zero-Cost Abstraction', analogy: 'Fitur canggih yang tidak bikin mobil jadi berat saat balapan' },
            { rust: 'Tanpa Garbage Collector', analogy: 'Tidak perlu jeda berhenti tengah jalan untuk bersih-bersih sampah memori' },
            { rust: 'Compile-time Safety', analogy: 'Salah pasang kabel ketahuan di garasi, bukan pas sudah di jalan tol' },
          ],
        },
        sections: [
          {
            heading: 'Kenapa Banyak Perusahaan (Discord, Cloudflare, AWS, Linux) Pakai Rust?',
            body: 'Biasanya programmer dipaksa memilih dua kutub: mau cepat (C/C++) tapi rawan bug keamanan memori, ATAU mau aman & nyaman (Python/JS/Go/Java) tapi makan RAM lebih banyak dan sesekali kena jeda Garbage Collector. Rust mematahkan pilihan itu: dia memberi kecepatan setara C++ sekaligus jaminan keamanan memori yang dicek saat compile.',
            table: {
              headers: ['Bahasa', 'Kecepatan & RAM', 'Cara Urus Memori', 'Karakteristik Pemula'],
              rows: [
                ['Python / JS', 'Sedang, RAM lebih besar', 'Garbage Collector (otomatis saat jalan)', 'Cepat nulis kode, bug sering baru ketahuan saat aplikasi dipakai user'],
                ['C / C++', 'Sangat cepat, hemat RAM', 'Manual (programmer atur sendiri)', 'Rawan crash / celah keamanan jika lupa bebaskan memori'],
                ['Rust', 'Sangat cepat, hemat RAM', 'Aturan Ownership (dicek saat compile)', 'Awal terasa ketat, tapi begitu lolos compile aplikasinya sangat stabil'],
              ],
            },
          },
          {
            heading: 'Rust Bisa Dipakai Bikin Apa Saja?',
            body: 'Rust adalah bahasa serbaguna (*systems & general-purpose*). Sebagai Junior Rust Programmer nanti, kamu bisa masuk ke berbagai jalur industri:',
            bullets: [
              'Backend Web API super cepat & hemat server (Axum, Actix-web) — sering dipakai menggantikan service Node.js/Python yang boros RAM.',
              'Aplikasi Desktop ringan pengganti Electron (Tauri) — ukuran aplikasi bisa < 10 MB.',
              'Command-Line Tools (CLI) ngebut seperti ripgrep, bat, uv, ruff, dan alat developer modern.',
              'WebAssembly (WASM) untuk menjalankan kode ngebut di browser, Game Engine (Bevy), Blockchain, hingga Embedded/IoT.',
            ],
            code: {
              title: 'Program Rust Pertamamu (Cukup 3 Baris)',
              code: `fn main() {
    println!("Halo dunia, gua siap jadi Rust programmer!");
}`,
              explanation:
                'fn main() adalah pintu masuk setiap program Rust. Tanda seru (!) pada println! menandakan itu adalah Macro (bukan fungsi biasa) yang bisa menerima jumlah argumen fleksibel.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengira Compiler Rust "Musuh"',
          wrongCode: `fn main() {
    println("Halo Rust"); // Lupa tanda seru '!'
}`,
          rightCode: `fn main() {
    println!("Halo Rust"); // Pakai tanda seru '!' karena println! adalah macro
}`,
          why: 'Jangan takut kalau terminal merah saat belajar Rust. Pesan error compiler Rust justru terkenal paling ramah di dunia programming: dia menunjuk baris yang salah sekaligus memberi saran cara membenarkannya.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa keunggulan utama Rust dibanding bahasa ber-Garbage Collector seperti Python/Java?',
            options: [
              'Rust tidak perlu dikompilasi sama sekali sebelum dijalankan',
              'Rust menjaga keamanan memori saat compile tanpa jeda Garbage Collector saat runtime',
              'Rust membiarkan program tetap jalan walaupun ada error tipe data',
              'Rust hanya bisa dijalankan di dalam browser',
            ],
            answerIndex: 1,
            explanation:
              'Tepat! Seperti analogi inspektor pabrik, Rust memeriksa aturan memori sebelum aplikasi berjalan, sehingga saat runtime tidak perlu Garbage Collector.',
          },
        ],
        takeaways: [
          'Rust menggabungkan kecepatan setara C/C++ dengan keamanan memori tanpa Garbage Collector.',
          'Compiler Rust ketat di awal justru untuk mencegah crash saat aplikasi sudah dipakai user.',
          'Titik awal setiap aplikasi Rust adalah fungsi fn main().',
        ],
      },
      {
        id: 'm0-install-playground',
        moduleId: 'm0',
        order: 2,
        title: 'Setup Rust di Windows & Mulai via Playground',
        subtitle: 'Cara langsung praktik hari ini tanpa install, plus panduan instalasi lengkap di Windows.',
        readMinutes: 6,
        tags: ['install', 'rustup', 'windows', 'playground', 'vs code', 'rust-analyzer'],
        analogy: {
          title: 'Analogi: Dapur Percobaan vs Dapur Pribadi di Rumah',
          story:
            'Kalau baru mau belajar masak telur dadar, kamu tidak wajib langsung renovasi dapur rumah hari ini juga. Rust Playground itu seperti dapur demo gratis di browser: tinggal buka, ketik kode, klik Run. Kalau sudah mantap mau bikin proyek nyata, baru pasang dapur sendiri di laptop Windows menggunakan `rustup` (manajer versi Rust) dan VS Code + ekstensi `rust-analyzer` (asisten koki yang otomatis kasih tau bahan mana yang kurang).',
          mapping: [
            { rust: 'Rust Playground', analogy: 'Dapur demo online — langsung masak tanpa beli kompor' },
            { rust: 'rustup', analogy: 'Manajer alat — yang menginstall dan meng-update versi Rust' },
            { rust: 'rustc', analogy: 'Kompor / penerjemah kode Rust menjadi file .exe' },
            { rust: 'rust-analyzer', analogy: 'Asisten di VS Code yang memberi petunjuk tipe data & saran perbaikan real-time' },
          ],
        },
        sections: [
          {
            heading: 'Opsi 1 (Tercepat Hari Ini): Editor Rust Langsung di Web Ini!',
            body: 'Di web dokumentasi ini, setiap kotak kode Rust sudah dilengkapi **Editor Interaktif dua sisi** (kiri: kode yang bisa langsung kamu edit, kanan: hasil output compiler Rust nyata). Kamu juga bisa klik tombol melayang **Editor Rust** di pojok kanan bawah kapan saja untuk bereksperimen bebas tanpa pernah keluar dari halaman ini!',
          },
          {
            heading: 'Opsi 2 (Wajib untuk Praktik Folder latihan/): Install di Windows',
            body: 'Untuk menjalankan kode di laptop sendiri (termasuk folder latihan/ yang sudah disiapkan di proyek ini), ikuti 3 langkah resmi di Windows:',
            bullets: [
              'Langkah 1: Install Microsoft C++ Build Tools (pilih workload "Desktop development with C++") karena di Windows Rust memerlukan linker MSVC untuk merakit file .exe.',
              'Langkah 2: Download dan jalankan rustup-init.exe dari https://rustup.rs/ — pilih opsi default (ketik 1 lalu Enter).',
              'Langkah 3: Tutup dan buka ulang PowerShell, lalu jalankan perintah verifikasi di bawah. Setelah itu pasang ekstensi "rust-analyzer" di VS Code.',
            ],
            code: {
              title: 'Cek Instalasi Rust di PowerShell Windows',
              language: 'bash',
              code: `rustc --version
cargo --version
rustup update`,
              explanation: 'Jika muncul nomor versi (misal rustc 1.85.0), berarti Rust dan Cargo sudah siap tempur di laptopmu.',
              runnable: false,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula di Windows: Error "linker link.exe not found"',
          wrongCode: `// Error saat cargo run di Windows:
// error: linker \`link.exe\` not found`,
          rightCode: `// Solusi:
// 1. Buka Visual Studio Installer
// 2. Centang "Desktop development with C++"
// 3. Restart terminal PowerShell lalu ulangi: cargo run`,
          why: 'Ini error paling sering dialami pengguna Windows baru. Rust butuh linker C++ bawaan Windows SDK untuk membungkus kode jadi aplikasi .exe.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa fungsi ekstensi rust-analyzer di VS Code?',
            options: [
              'Menggantikan browser untuk membuka web',
              'Memberi autocomplete, info tipe data inline, dan peringatan error secara real-time saat mengetik',
              'Menghapus semua file Cargo.toml secara otomatis',
              'Mengubah kode Rust menjadi Python',
            ],
            answerIndex: 1,
            explanation: 'rust-analyzer adalah Language Server resmi Rust yang membuat pengalaman ngoding jauh lebih mudah bagi pemula.',
          },
        ],
        takeaways: [
          'Kamu bisa langsung praktik lewat tombol Jalankan di Playground sebelum menginstal Rust.',
          'Di Windows, Rust membutuhkan rustup + Microsoft C++ Build Tools (MSVC).',
          'Ekstensi wajib di VS Code untuk Rust adalah rust-analyzer.',
        ],
      },
      {
        id: 'm0-cargo-proyek',
        moduleId: 'm0',
        order: 3,
        title: 'Cargo, Cargo.toml & Anatomi Proyek Pertama',
        subtitle: 'Mengenal Cargo: manajer paket, build tool, sekaligus test runner serba bisa di Rust.',
        readMinutes: 6,
        tags: ['cargo', 'cargo.toml', 'crates', 'build', 'check', 'run'],
        analogy: {
          title: 'Analogi: Cargo = Koki Kepala + Daftar Belanja (Cargo.toml)',
          story:
            'Kalau di JavaScript kamu butuh npm + bundler + test runner terpisah, di Rust semuanya sudah satu paket bernama Cargo. Bayangkan `Cargo.toml` seperti buku resep yang mencatat nama masakan dan bahan-bahan (library/crates) yang dibutuhkan. `Cargo.lock` adalah struk belanja yang mengunci merek & versi bahan persis sama supaya besok atau di laptop teman hasilnya tidak berubah.',
          mapping: [
            { rust: 'Cargo', analogy: 'Koki kepala yang mengurus belanja library, masak (build), dan cicipi (test)' },
            { rust: 'Cargo.toml', analogy: 'Daftar belanja & identitas proyek (seperti package.json di JS)' },
            { rust: 'Cargo.lock', analogy: 'Struk kunci versi persis agar proyek selalu konsisten' },
            { rust: 'Crate (crates.io)', analogy: 'Paket library siap pakai buatan komunitas Rust' },
          ],
        },
        sections: [
          {
            heading: '5 Perintah Cargo yang Dipakai Setiap Hari oleh Junior Dev',
            body: 'Hafalkan 5 perintah ini dan kamu sudah menguasai 90% alur kerja harian programmer Rust:',
            table: {
              headers: ['Perintah', 'Fungsi', 'Kapan Dipakai'],
              rows: [
                ['cargo new nama_app', 'Membuat folder proyek Rust baru lengkap dengan Cargo.toml & src/main.rs', 'Saat mulai proyek baru'],
                ['cargo check', 'Mengecek error kode TANPA bikin file .exe (super cepat!)', 'Sering-sering saat sedang ngoding'],
                ['cargo run', 'Compile lalu langsung jalankan program', 'Saat mau lihat hasil program'],
                ['cargo build --release', 'Compile dengan optimasi maksimal (lebih lama compile, tapi aplikasi super ngebut)', 'Saat siap rilis ke produksi'],
                ['cargo test', 'Menjalankan seluruh automated unit & integration test', 'Sebelum commit kode'],
              ],
            },
          },
          {
            heading: 'Contoh Isi File Cargo.toml',
            body: 'Semua pengaturan proyek dan daftar library (dependencies) diletakkan rapi di dalam Cargo.toml:',
            code: {
              title: 'Cargo.toml',
              language: 'toml',
              code: `[package]
name = "halo_rust"
version = "0.1.0"
edition = "2024"

[dependencies]
# Library tambahan cukup didaftarkan di sini, contoh:
# rand = "0.9"
# serde = { version = "1.0", features = ["derive"] }`,
              explanation:
                'edition = "2024" menentukan edisi bahasa Rust modern yang dipakai. Saat kamu menambah baris di [dependencies] lalu menjalankan cargo run, Cargo otomatis mengunduh library dari crates.io.',
              runnable: false,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Pakai cargo build Biasa untuk Benchmark Kecepatan',
          wrongCode: `// Menjalankan versi debug (belum dioptimasi, bisa 10x lebih lambat)
cargo run`,
          rightCode: `// Menjalankan versi produksi yang sudah dioptimasi penuh
cargo run --release`,
          why: 'Mode debug memang sengaja tidak dioptimasi supaya proses compile cepat saat kamu belajar. Untuk kecepatan Rust sesungguhnya, selalu pakai flag --release.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Perintah Cargo mana yang paling cepat untuk sekadar mengecek apakah kodemu bebas error tanpa membuat file binary?',
            options: ['cargo build --release', 'cargo check', 'cargo publish', 'cargo new'],
            answerIndex: 1,
            explanation: 'cargo check melewati tahap pembuatan file executable sehingga jauh lebih cepat untuk umpan balik saat ngoding.',
          },
        ],
        takeaways: [
          'Cargo menyatukan package manager, compiler runner, dan test runner dalam satu alat.',
          'Gunakan cargo check saat menulis kode agar lebih cepat, dan --release saat butuh performa penuh.',
          'Cargo.toml mencatat identitas proyek dan daftar crates (library) yang digunakan.',
        ],
      },
    ],
  },
  {
    id: 'm1',
    order: 1,
    title: 'Modul 1: Fondasi Sintaks & Logika',
    level: 'Dasar',
    summary: 'Menguasai variabel immutable vs mutable, tipe data ketat, fungsi, expression, percabangan, dan match dasar.',
    lessons: [
      {
        id: 'm1-variabel-mut',
        moduleId: 'm1',
        order: 4,
        title: 'Variabel, mut, Constants & Shadowing',
        subtitle: 'Kenapa variabel di Rust secara default tidak bisa diubah, dan kapan pakai mut atau shadowing.',
        readMinutes: 6,
        tags: ['let', 'mut', 'const', 'shadowing', 'immutable'],
        analogy: {
          title: 'Analogi: Kertas Tinta Permanen vs Papan Tulis Spidol',
          story:
            'Di kebanyakan bahasa lain, variabel itu seperti papan tulis: siapa saja di mana saja bisa menghapus dan mengubah isinya, sering kali tidak sengaja dan memicu bug aneh. Di Rust, `let` secara default adalah kertas bertinta permanen (immutable) — aman dan pasti tidak berubah diam-diam. Kalau kamu memang berniat mengubah angkanya (seperti skor game), kamu harus secara sadar menulis `let mut` (pakai papan tulis spidol). Sementara Shadowing itu seperti mencetak kartu nama baru dengan nama sama yang menimpa kartu lama, bahkan boleh ganti warna/tipe data!',
          mapping: [
            { rust: 'let x = 5;', analogy: 'Ditulis pakai pulpen permanen (tidak bisa diubah)' },
            { rust: 'let mut skor = 0;', analogy: 'Ditulis di papan tulis (sengaja diizinkan berubah)' },
            { rust: 'const MAX_USER: u32 = 100;', analogy: 'Aturan tertulis di batu (selalu tetap, wajib sebut tipe)' },
            { rust: 'let x = x.len();', analogy: 'Shadowing — buat kartu baru bernama x, boleh ganti tipe data' },
          ],
        },
        sections: [
          {
            heading: 'Immutable Default, mut, dan Shadowing dalam Aksi',
            body: 'Menjadikan variabel immutable sebagai standar membuat pembaca kode langsung tahu: "Oh, nilai ini pasti tetap dari atas sampai bawah, cuma yang ada kata mut yang bakal berubah."',
            code: {
              title: 'Beda let, let mut, dan Shadowing',
              code: `const BATAS_NYAWANYA: u32 = 3;

fn main() {
    let nama = "Ravi"; // Immutable: tidak bisa diubah

    let mut skor = 10; // Mutable: sengaja boleh diubah
    skor += 5;

    // Shadowing: pakai nama variabel sama, bahkan ubah dari teks ke angka!
    let input = "  42  ";
    let input = input.trim();
    let input: i32 = input.parse().expect("harus angka");

    println!("{nama} punya skor {skor}, nyawa maks {BATAS_NYAWANYA}, input={input}");
}`,
              explanation:
                'Perhatikan teknik shadowing pada variabel input: kita tidak perlu bikin nama aneh seperti input_str, input_trimmed, input_num. Cukup timpa dengan let input baru.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengubah Tipe Data pada Variabel mut',
          wrongCode: `let mut umur = "20";
umur = 20; // ERROR! mut boleh ubah nilai, TAPI tidak boleh ubah tipe data`,
          rightCode: `let umur = "20";
let umur: u32 = 20; // Shadowing pakai 'let' lagi: BOLEH ganti tipe data`,
          why: 'Kata kunci mut hanya mengizinkan mengubah nilai dengan tipe yang SAMA. Kalau mau mengubah tipe data (misal dari &str ke u32), gunakan shadowing dengan menulis let lagi.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Kamu ingin membuat variabel `jumlah_klik` yang akan terus bertambah setiap kali tombol ditekan. Deklarasi mana yang benar?',
            options: [
              'let jumlah_klik = 0;',
              'let mut jumlah_klik = 0;',
              'const jumlah_klik = 0;',
              'var jumlah_klik = 0;',
            ],
            answerIndex: 1,
            explanation: 'Karena nilainya akan berubah-ubah, kamu wajib menambahkan kata kunci mut: let mut jumlah_klik = 0;',
          },
        ],
        takeaways: [
          'Semua variabel Rust immutable (tidak bisa diubah) secara default demi keamanan.',
          'Tambahkan mut hanya jika nilai tersebut memang perlu dimodifikasi.',
          'Shadowing (menulis let lagi dengan nama sama) boleh mengubah tipe data; mut tidak boleh.',
        ],
      },
      {
        id: 'm1-tipe-data',
        moduleId: 'm1',
        order: 5,
        title: 'Tipe Data Scalar & Compound',
        subtitle: 'Mengenal i32, u8, f64, bool, char, Tuple, dan Array dengan ukuran memori yang jelas.',
        readMinutes: 6,
        tags: ['tipe data', 'integer', 'float', 'tuple', 'array', 'u8', 'i32', 'usize'],
        analogy: {
          title: 'Analogi: Laci Lemari dengan Ukuran Pas & Kotak Bekal',
          story:
            'Rust suka kejelasan ukuran. Angka bulat di Rust punya laci berbeda: `u8` (unsigned 8-bit) itu laci kecil yang cuma muat angka positif 0–255 (cocok buat umur atau warna RGB), sedangkan `i32` itu laci standar yang muat minus sampai plus 2 miliar. `Tuple` itu kotak bekal campur (isi nasi, ayam, sambal — tipenya beda-beda, jumlah sekatnya tetap). `Array` itu rak telur: semua isinya WAJIB bertipe sama dan jumlah lubangnya tetap.',
          mapping: [
            { rust: 'i32 / i64', analogy: 'Angka bulat bisa minus & plus (i = integer bertanda)' },
            { rust: 'u8 / u32 / usize', analogy: 'Angka bulat khusus 0 ke atas (u = unsigned, tidak mungkin negatif)' },
            { rust: 'f64 / bool / char', analogy: 'Desimal (3.14), saklar (true/false), satu huruf Unicode' },
            { rust: 'Tuple (i32, &str)', analogy: 'Kotak bekal campur berbagai tipe, jumlah tetap' },
            { rust: 'Array [i32; 4]', analogy: 'Rak telur: semua tipe sama, jumlah slot tetap' },
          ],
        },
        sections: [
          {
            heading: 'Tipe Angka, Tuple, dan Array',
            body: 'Rust punya Type Inference (tebak tipe otomatis), jadi kamu tidak selalu harus menulis tipenya manual. Namun jika ada potensi ambigu (misal mengubah teks jadi angka), compiler akan meminta kamu menyebut tipenya secara jelas.',
            code: {
              title: 'Eksperimen Tipe Data Scalar & Compound',
              code: `fn main() {
    let suhu: i32 = -12;
    let umur: u8 = 21;
    let harga: f64 = 19_500.50; // Garis bawah '_' bikin angka mudah dibaca
    let aktif: bool = true;

    // Tuple: tipe boleh campur
    let profil: (&str, u8, bool) = ("Budi", 22, true);
    let (nama, usia, _) = profil; // Destructuring tuple

    // Array: tipe WAJIB seragam, ukuran tetap
    let nilai_ujian: [i32; 4] = [80, 90, 85, 95];

    println!("Suhu={suhu}, Umur={umur}, Harga={harga}, Aktif={aktif}");
    println!("Nama={nama} ({usia}), Nilai pertama={}", nilai_ujian[0]);
}`,
              explanation:
                'Underscore pada 19_500.50 diabaikan compiler dan hanya membantu mata manusia membaca ribuan. Index array dan tuple selalu dimulai dari 0.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Menggabungkan Tipe Angka Berbeda Langsung',
          wrongCode: `let a: u8 = 10;
let b: i32 = 20;
let total = a + b; // ERROR E0308: tidak boleh tambah u8 dengan i32 langsung!`,
          rightCode: `let a: u8 = 10;
let b: i32 = 20;
let total = i32::from(a) + b; // Konversi eksplisit & aman`,
          why: 'Rust melarang konversi tipe diam-diam karena sering menyembunyikan bug overflow. Gunakan Tipe::from(nilai) atau as untuk mengonversi secara sadar.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Kamu butuh menyimpan data 1 pengguna berupa (nama teks, umur angka, status aktif boolean) dalam satu bungkus tetap. Tipe mana yang cocok?',
            options: ['Array [&str; 3]', 'Tuple (&str, u8, bool)', 'u64', 'char'],
            answerIndex: 1,
            explanation: 'Tuple mengizinkan gabungan tipe data yang berbeda-beda dalam satu grup tetap, sedangkan Array mewajibkan semua elemen bertipe sama.',
          },
        ],
        takeaways: [
          'Huruf i berarti signed (bisa negatif), u berarti unsigned (selalu >= 0), f berarti desimal.',
          'Tuple bisa menampung tipe campuran; Array wajib seragam dan panjangnya tetap.',
          'Rust tidak melakukan konversi tipe angka diam-diam — selalu eksplisit.',
        ],
      },
      {
        id: 'm1-fungsi-expression',
        moduleId: 'm1',
        order: 6,
        title: 'Fungsi, Parameter & Expression vs Statement',
        subtitle: 'Rahasia kenapa baris terakhir fungsi Rust sering tidak pakai titik koma (;).',
        readMinutes: 6,
        tags: ['fn', 'return', 'expression', 'statement', 'titik koma'],
        analogy: {
          title: 'Analogi: Mesin Blender Jus & Tutup Corong (;)',
          story:
            'Fungsi itu seperti mesin blender: kamu masukkan bahan (parameter dengan tipe jelas), mesin bekerja, lalu mengeluarkan jus (nilai return setelah tanda panah `->`). Nah, di Rust ada aturan unik soal titik koma (`;`): sebuah baris TANPA `;` adalah **Expression** (corong terbuka — nilainya langsung keluar sebagai hasil!). Begitu kamu pasang `;` di belakangnya, dia berubah jadi **Statement** (corong ditutup — cuma menjalankan aksi tanpa mengeluarkan nilai).',
          mapping: [
            { rust: 'fn hitung(a: i32, b: i32) -> i32', analogy: 'Mesin menerima 2 bahan i32 dan wajib menghasilkan 1 i32' },
            { rust: 'a + b (tanpa ;)', analogy: 'Expression: corong terbuka, hasil langsung dikembalikan' },
            { rust: 'let x = 5; (pakai ;)', analogy: 'Statement: melakukan perintah, tidak menghasilkan nilai keluar' },
            { rust: '() (unit type)', analogy: 'Fungsi tanpa hasil (kosong), mirip void di bahasa lain' },
          ],
        },
        sections: [
          {
            heading: 'Menulis Fungsi Idiomatik di Rust',
            body: 'Parameter fungsi di Rust WAJIB diberi anotasi tipe. Nilai kembalian ditulis setelah tanda panah `->`. Di Rust, programmer jarang menulis kata `return` di baris terakhir fungsi — cukup tulis ekspresinya tanpa titik koma.',
            code: {
              title: 'Fungsi & Block Expression',
              code: `fn hitung_diskon(harga: i32, persen: i32) -> i32 {
    let potongan = harga * persen / 100;
    harga - potongan // Tanpa ';', otomatis jadi nilai return!
}

fn main() {
    // Blok { ... } juga adalah expression yang menghasilkan nilai
    let harga_final = {
        let dasar = 100_000;
        hitung_diskon(dasar, 20)
    };

    println!("Total bayar: Rp {harga_final}");
}`,
              explanation:
                'Karena blok { ... } bisa mengembalikan nilai, kita dapat menghitung variabel secara rapi dan terisolasi lalu langsung menyimpannya ke harga_final.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Tidak Sengaja Menaruh Titik Koma di Baris Return',
          wrongCode: `fn tambah_satu(x: i32) -> i32 {
    x + 1; // ERROR! Ada ';', jadi mengembalikan () bukan i32
}`,
          rightCode: `fn tambah_satu(x: i32) -> i32 {
    x + 1 // Hapus ';', sekarang mengembalikan i32
}`,
          why: 'Tanda titik koma mengubah expression `x + 1` menjadi statement yang mengembalikan `()` (kosong), sehingga tidak cocok dengan kontrak `-> i32`.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa yang terjadi jika baris terakhir fungsi `fn kali_dua(n: i32) -> i32` ditulis `n * 2;` (pakai titik koma)?',
            options: [
              'Berjalan normal dan mengembalikan n * 2',
              'Error compile karena titik koma mengubahnya jadi statement yang mengembalikan () bukan i32',
              'Program tetap compile tapi hasilnya selalu 0',
              'Rust otomatis menghapus titik komanya saat runtime',
            ],
            answerIndex: 1,
            explanation: 'Titik koma menutup nilai kembalian expression menjadi unit type (), sehingga compiler menolak karena fungsi berjanji mengembalikan i32.',
          },
        ],
        takeaways: [
          'Semua parameter fungsi dan nilai return (-> Tipe) wajib ditulis tipenya.',
          'Baris terakhir tanpa titik koma otomatis menjadi nilai return fungsi.',
          'Gunakan kata kunci return hanya jika ingin keluar lebih awal di tengah fungsi (early return).',
        ],
      },
      {
        id: 'm1-control-flow',
        moduleId: 'm1',
        order: 7,
        title: 'Control Flow: if/else, Loop & match Dasar',
        subtitle: 'Mengambil keputusan tanpa celah menggunakan if-expression, for range, dan match.',
        readMinutes: 6,
        tags: ['if', 'else', 'loop', 'while', 'for', 'match', 'pattern matching'],
        analogy: {
          title: 'Analogi: Resepsionis yang Wajib Tangani SEMUA Tamu (match)',
          story:
            'Di bahasa lain, `switch` sering lupa menangani 1 kemungkinan lalu bug lolos begitu saja. `match` di Rust itu seperti resepsionis disiplin yang memeriksa daftar tamu: kalau ada 5 kemungkinan kode status dan kamu baru mengurus 4, resepsionis (compiler) langsung melarang pintu dibuka sebelum kamu mengurus yang ke-5 (atau memberi jalur cadangan `_`).',
          mapping: [
            { rust: 'if kondisi { ... } else { ... }', analogy: 'Persimpangan jalan — kondisi WAJIB boolean sejati' },
            { rust: 'for i in 1..=5', analogy: 'Mengulang hitungan rapi dari 1 sampai 5 inklusif' },
            { rust: 'loop { break nilai; }', analogy: 'Putaran tak terbatas yang bisa berhenti sambil bawa oleh-oleh nilai' },
            { rust: 'match nilai { ... _ => ... }', analogy: 'Resepsionis disiplin: semua kemungkinan WAJIB tertangani (exhaustive)' },
          ],
        },
        sections: [
          {
            heading: 'if sebagai Expression, Perulangan for, dan match',
            body: 'Perhatikan bahwa `if` di Rust adalah expression — artinya bisa langsung dipakai di sebelah kanan `let` untuk mengisi variabel. Dan untuk perulangan angka atau daftar, `for` hampir selalu lebih aman dan cepat daripada `while`.',
            code: {
              title: 'if-expression, for range, dan match',
              code: `fn main() {
    let nilai = 82;

    // if langsung mengembalikan nilai ke variabel
    let status = if nilai >= 75 { "Lulus" } else { "Remedial" };

    // match memetakan rentang nilai dengan sangat rapi
    let grade = match nilai {
        90..=100 => "A",
        80..=89 => "B",
        70..=79 => "C",
        _ => "D", // '_' menangani semua sisa kemungkinan
    };

    println!("Status: {status}, Grade: {grade}");

    // for dengan range 1..=3 (inklusi 3)
    for ronde in 1..=3 {
        println!("Latihan ronde ke-{ronde}");
    }
}`,
              explanation:
                'Pada if-expression, semua cabang (if dan else) harus menghasilkan tipe data yang SAMA. Pola 80..=89 di match sangat bersih dibanding banyak if-else bertumpuk.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengisi Kondisi if dengan Angka (Seperti di JS/C)',
          wrongCode: `let angka = 1;
if angka { // ERROR! Rust tidak punya konsep "truthy/falsy"
    println!("Ada isinya");
}`,
          rightCode: `let angka = 1;
if angka != 0 { // Kondisi WAJIB bertipe bool (true/false)
    println!("Ada isinya");
}`,
          why: 'Rust menolak "truthy/falsy" otomatis agar tidak ada bug tersembunyi saat membandingkan angka atau teks. Kondisi if harus murni bool.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa fungsi tanda garis bawah `_` di cabang terakhir sebuah blok `match`?',
            options: [
              'Menghapus variabel yang sedang diperiksa',
              'Menangkap semua sisa kemungkinan yang belum ditangani di cabang atasnya',
              'Membuat program langsung crash',
              'Mengulang match dari awal',
            ],
            answerIndex: 1,
            explanation: 'match di Rust wajib exhaustive (menangani semua kasus). Pola _ bertindak sebagai penangkap semua sisa kemungkinan (default).',
          },
        ],
        takeaways: [
          'Kondisi if wajib bertipe bool — tidak ada auto-konversi angka ke boolean.',
          'if dan match adalah expression, sehingga bisa langsung dipakai mengisi variabel let.',
          'match memaksa seluruh kemungkinan ditangani saat compile, menghilangkan bug kasus terlewat.',
        ],
      },
    ],
  },
  {
    id: 'm2',
    order: 2,
    title: 'Modul 2: Jantung Rust — Ownership & Borrowing',
    level: 'Inti Rust',
    summary: 'Bagian paling penting di seluruh Rust! Pahami Stack vs Heap, Ownership, Borrow Checker, Slices, dan Lifetimes dengan analogi & lab interaktif.',
    lessons: [
      {
        id: 'm2-stack-heap-ownership',
        moduleId: 'm2',
        order: 8,
        title: 'Stack, Heap, Ownership & Move vs Clone',
        subtitle: 'Kenapa Rust tidak butuh Garbage Collector, dan kenapa variabel String bisa "pindah tangan".',
        readMinutes: 8,
        tags: ['ownership', 'move', 'clone', 'copy', 'stack', 'heap', 'E0382'],
        analogy: {
          title: 'Analogi: Sertifikat BPKB Motor (1 Barang = 1 Pemilik Sah)',
          story:
            'Bayangkan memori punya dua tempat: **Stack** itu saku celana yang super cepat (buat benda kecil beraturan seperti angka `i32` — gampang disalin/Copy). **Heap** itu gudang luas untuk barang yang ukurannya bisa membesar seperti `String` atau daftar `Vec`. Nah, di Rust setiap barang di gudang Heap punya **1 BPKB (Owner)**. Kalau kamu menulis `let s2 = s1;`, Rust TIDAK fotokopi gudangnya (karena mahal), melainkan **menyerahkan BPKB** ke `s2` (disebut **Move**). Otomatis `s1` tidak lagi berhak menyentuh barang itu! Saat pemilik keluar dari blok `{ }`, barang di gudang otomatis dibersihkan (Drop) — nol sampah, nol double-free!',
          mapping: [
            { rust: 'Stack (i32, bool, f64)', analogy: 'Saku celana — kecil & cepat, otomatis Copy saat di-assign' },
            { rust: 'Heap (String, Vec)', analogy: 'Gudang luas — dikelola lewat 1 sertifikat pemilik (Owner)' },
            { rust: 'let s2 = s1; (Move)', analogy: 'Serahkan BPKB ke s2; s1 tidak boleh dipakai lagi' },
            { rust: 'let s2 = s1.clone();', analogy: 'Beli barang kembaran baru di gudang — keduanya sah, tapi ekstra memori' },
            { rust: 'Drop saat akhir scope }', analogy: 'Pemilik keluar ruangan -> gudang otomatis dikosongkan' },
          ],
        },
        sections: [
          {
            heading: '3 Hukum Besi Ownership Rust',
            body: 'Seluruh sistem keamanan memori Rust dibangun hanya dari 3 aturan sederhana ini:',
            bullets: [
              'Aturan 1: Setiap nilai di Rust punya tepat SATU pemilik (owner).',
              'Aturan 2: Dalam satu waktu, hanya boleh ada SATU pemilik untuk nilai tersebut.',
              'Aturan 3: Saat pemilik keluar dari scope ({ ... }), nilainya langsung dihapus (drop) dari memori secara otomatis.',
            ],
            code: {
              title: 'Perbedaan Copy (Angka) vs Move (String) vs Clone',
              code: `fn main() {
    // 1. Tipe kecil di Stack (i32) -> otomatis COPY
    let x = 10;
    let y = x;
    println!("Stack Copy: x={x}, y={y}"); // Keduanya tetap hidup

    // 2. Tipe Heap (String) -> default MOVE
    let s1 = String::from("Motor Rust");
    let s2 = s1; // BPKB pindah ke s2, s1 sekarang invalid
    println!("Pemilik baru: {s2}");

    // 3. Jika benar-benar butuh salinan terpisah -> .clone()
    let s3 = s2.clone();
    println!("Salinan mandiri: s2={s2}, s3={s3}");
}`,
              explanation:
                'Kalau baris println!("{s1}") ditambahkan setelah let s2 = s1;, compiler langsung mengeluarkan error terkenal E0382 (borrow of moved value). Coba rasakan sendiri di Simulator di bawah!',
              runnable: true,
            },
          },
        ],
        labId: 'ownership',
        pitfall: {
          title: 'Jebakan Pemula: Mengirim String ke Fungsi Lalu Memakainya Lagi',
          wrongCode: `fn cetak(teks: String) {
    println!("{teks}");
}
fn main() {
    let nama = String::from("Ravi");
    cetak(nama);      // Ownership PINDAH masuk ke fungsi cetak()!
    println!("{nama}"); // ERROR E0382: nama sudah pindah dan di-drop
}`,
          rightCode: `fn cetak(teks: &String) { // Terima pinjaman (&), bukan ambil kepemilikan
    println!("{teks}");
}
fn main() {
    let nama = String::from("Ravi");
    cetak(&nama);     // Pinjamkan saja sementara
    println!("{nama}"); // Aman! nama masih pemilik sah
}`,
          why: 'Mengirim variabel Heap ke fungsi tanpa tanda & akan memindahkan kepemilikannya. Solusi idiomatik Rust: pinjamkan saja pakai referensi (&) yang kita dalami di bab berikutnya.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Setelah menjalankan `let a = String::from("Halo"); let b = a;`, apa status variabel `a`?',
            options: [
              'a dan b keduanya menunjuk teks yang sama dan bebas dipakai bersamaan',
              'Kepemilikan pindah (Move) ke b, sehingga a tidak boleh dipakai lagi (akan error E0382)',
              'a otomatis dikopi menjadi String baru di Heap',
              'a berubah menjadi null',
            ],
            answerIndex: 1,
            explanation: 'String menyimpan datanya di Heap, sehingga let b = a memindahkan kepemilikan (Move) ke b agar tidak ada 2 pemilik yang menghapus memori yang sama dua kali.',
          },
        ],
        takeaways: [
          '1 data Heap = 1 pemilik sah (Owner). Keluar scope = otomatis bersih tanpa Garbage Collector.',
          'Angka/bool kecil di Stack otomatis di-Copy; String/Vec di Heap default-nya di-Move.',
          'Gunakan .clone() jika memang butuh salinan independen, atau & (Borrowing) jika cuma mau meminjam.',
        ],
      },
      {
        id: 'm2-borrowing',
        moduleId: 'm2',
        order: 9,
        title: 'References & Borrow Checker (&T vs &mut T)',
        subtitle: 'Cara meminjamkan data tanpa melepas kepemilikan, dan aturan emas anti data-race.',
        readMinutes: 8,
        tags: ['borrowing', 'reference', '&T', '&mut T', 'borrow checker', 'E0502', 'E0499'],
        analogy: {
          title: 'Analogi: Pinjam Buku di Perpustakaan',
          story:
            'Kamu punya buku catatan (`let mut buku`). Ada 2 cara meminjamkannya ke teman tanpa menyerahkan hak milik:\n1. **Pinjam Baca (`&buku`)**: Kamu boleh kasih 100 teman membaca halaman yang sama barengan — aman, tidak ada yang merusak tulisan.\n2. **Pinjam Edit (`&mut buku`)**: Kalau ada teman yang mau mencoret/mengedit buku itu, hanya BOLEH 1 orang saja yang memegangnya, dan TIDAK BOLEH ada orang lain yang sedang membaca di waktu bersamaan (nanti pembacanya kaget halamannya tiba-tiba berubah!). Inilah seluruh rahasia **Borrow Checker**!',
          mapping: [
            { rust: '&T (Immutable Reference)', analogy: 'Izin baca — boleh banyak pembaca sekaligus' },
            { rust: '&mut T (Mutable Reference)', analogy: 'Izin edit eksklusif — maksimal 1 orang, pembaca lain harus selesai dulu' },
            { rust: 'Error E0499', analogy: 'Dua orang berebut spidol mau ngedit buku yang sama barengan' },
            { rust: 'Error E0502', analogy: 'Ada yang sedang baca, tapi ada yang mau mencoret di detik yang sama' },
          ],
        },
        sections: [
          {
            heading: 'Aturan Emas Borrow Checker (Hafalkan 1 Kalimat Ini)',
            body: 'Dalam satu waktu yang sama pada satu data, kamu hanya boleh memilih SALAH SATU: **(A) Banyak referensi baca `&T`**, ATAU **(B) Tepat satu referensi ubah `&mut T`**. Tidak pernah keduanya bersamaan.',
            callout: {
              title: 'Kabar Baik: Non-Lexical Lifetimes (NLL)',
              text: 'Pinjaman di Rust otomatis berakhir pada baris TERAKHIR kali referensi itu digunakan — bukan harus menunggu sampai kurung kurawal tutup `}`. Jadi kamu bisa buat `&buku`, pakai di `println!`, lalu langsung buat `&mut buku` di baris bawahnya!',
            },
            code: {
              title: 'Pinjam Baca (&) dan Pinjam Ubah (&mut) yang Benar',
              code: `fn tambah_seru(teks: &mut String) {
    teks.push_str(" — mantap!");
}

fn main() {
    let mut pesan = String::from("Belajar Rust");

    // 1. Banyak pembaca barengan -> BOLEH!
    let r1 = &pesan;
    let r2 = &pesan;
    println!("Pembaca 1: {r1} | Pembaca 2: {r2}");
    // r1 & r2 tidak dipakai lagi setelah baris ini, jadi pinjaman baca SELESAI.

    // 2. Sekarang boleh bikin 1 penulis (&mut)
    tambah_seru(&mut pesan);
    println!("Setelah diedit: {pesan}");
}`,
              explanation:
                'Karena r1 dan r2 selesai digunakan sebelum tambah_seru(&mut pesan) dipanggil, Borrow Checker tahu tidak ada konflik pembaca dan penulis.',
              runnable: true,
            },
          },
        ],
        labId: 'borrow-checker',
        pitfall: {
          title: 'Jebakan Pemula: Masih Memakai Referensi Baca Setelah Membuat &mut',
          wrongCode: `let mut s = String::from("Halo");
let baca = &s;
let ubah = &mut s; // ERROR E0502!
ubah.push_str(" dunia");
println!("{baca}"); // 'baca' masih hidup melewati baris 'ubah'`,
          rightCode: `let mut s = String::from("Halo");
let baca = &s;
println!("{baca}"); // 'baca' selesai dipakai di sini

let ubah = &mut s; // Sekarang aman!
ubah.push_str(" dunia");
println!("{ubah}");`,
          why: 'Pindahkan pemakaian referensi baca selesai sebelum kamu meminjam secara &mut.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Manakah kombinasi peminjaman simultan pada variabel `let mut x` yang DIIZINKAN oleh Borrow Checker Rust?',
            options: [
              '2 mutable reference (&mut x) bersamaan',
              '1 immutable reference (&x) dan 1 mutable reference (&mut x) bersamaan',
              '3 immutable reference (&x) bersamaan',
              'Tidak boleh ada reference sama sekali',
            ],
            answerIndex: 2,
            explanation: 'Banyak pembaca (&T) secara bersamaan selalu aman karena tidak ada yang mengubah isi data.',
          },
        ],
        takeaways: [
          'Borrowing (&) meminjam data tanpa memindahkan Ownership.',
          'Aturan emas: Banyak pembaca (&T) ATAU 1 penulis (&mut T) — tidak boleh bentrok di rentang pemakaian yang sama.',
          'Aturan ini otomatis mencegah data race bahkan sebelum program dijalankan.',
        ],
      },
      {
        id: 'm2-slices-string',
        moduleId: 'm2',
        order: 10,
        title: 'Slices, String vs &str (Misteri Teks di Rust)',
        subtitle: 'Membedah tuntas perbedaan String dan &str agar tidak bingung lagi saat menulis fungsi.',
        readMinutes: 6,
        tags: ['slice', 'String', '&str', '&[T]', 'teks'],
        analogy: {
          title: 'Analogi: Buku Milik Sendiri (String) vs Jendela Pembatas Buku (&str)',
          story:
            'Pemula Rust selalu bertanya: "Kenapa teks di Rust ada dua tipe, `String` dan `&str`?" Bayangkan `String` itu **buku catatan milikmu sendiri** di gudang Heap: kamu bebas menambah halaman (`push_str`), menghapus, atau memilikinya penuh. Sedangkan `&str` (string slice) itu seperti **jendela transparan / pembatas buku** yang cuma mengintip sebagian atau seluruh isi buku (misal huruf ke-0 sampai ke-4) tanpa harus memfotokopi bukunya!',
          mapping: [
            { rust: 'String', analogy: 'Buku catatan pribadi di Heap — dimiliki sendiri, bisa tumbuh & diedit' },
            { rust: '&str', analogy: 'Jendela intip (slice) — hanya baca, super hemat, tanpa alokasi Heap baru' },
            { rust: '"Halo" (string literal)', analogy: 'Teks permanen yang sudah tercetak di dalam file program -> tipenya &' + 'static str' },
            { rust: '&[i32] (array/vec slice)', analogy: 'Jendela intip ke potongan isi Array atau Vec tanpa copy' },
          ],
        },
        sections: [
          {
            heading: 'Aturan Praktis Junior Dev: Kapan Pakai String vs &str?',
            body: 'Ikuti 2 aturan emas ini dan 95% kebingunganmu soal teks di Rust langsung selesai:',
            bullets: [
              'Di PARAMETER FUNGSI (jika cuma membaca teks): selalu pakai `&str`, bukan `&String`! Karena `&str` bisa menerima KEDUANYA — baik `&String` maupun literal `"Halo"`.',
              'Di FIELD STRUCT atau NILAI RETURN fungsi yang merakit teks baru: pakai `String` agar struct/pemanggil menjadi pemilik sah data tersebut.',
            ],
            code: {
              title: 'Slice Teks & Slice Angka',
              code: `// Terima &str: bisa dipanggil dengan String MAUPUN literal "..."
fn sapa(nama: &str) {
    println!("Halo, {nama}!");
}

fn main() {
    let kalimat = String::from("Belajar Rust Cepat");
    let kata_pertama: &str = &kalimat[0..7]; // Intip byte 0..7 -> "Belajar"

    sapa(&kalimat);     // String otomatis berubah jadi &str (Deref coercion)
    sapa(kata_pertama); // &str langsung masuk
    sapa("Pemula");     // Literal &str langsung masuk

    // Slice juga berlaku untuk angka (Array / Vec)
    let angka = [10, 20, 30, 40, 50];
    let tengah: &[i32] = &angka[1..4]; // [20, 30, 40]
    println!("Potongan angka: {tengah:?}");
}`,
              explanation:
                'Slice [0..7] tidak menyalin memori baru; ia hanya menyimpan pointer awal dan panjang (len) ke data asli.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengambil 1 Karakter String dengan Index `s[0]`',
          wrongCode: `let s = String::from("Halo");
let huruf = s[0]; // ERROR! Rust melarang indexing langsung pada String`,
          rightCode: `let s = String::from("Halo");
let huruf = s.chars().next(); // Aman untuk semua huruf UTF-8!
println!("{huruf:?}"); // Some('H')`,
          why: 'String di Rust memakai encoding UTF-8 di mana 1 huruf bisa memakan 1 sampai 4 byte (misal huruf Arab, Jepang, atau simbol). Mengambil byte ke-0 bisa memotong huruf di tengah-tengah. Gunakan .chars().',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Kamu membuat fungsi `hitung_kata` yang HANYA membaca isi teks tanpa mengubah atau mengambil kepemilikannya. Tipe parameter mana yang paling fleksibel?',
            options: ['teks: String', 'teks: &str', 'teks: char', 'teks: &mut String'],
            answerIndex: 1,
            explanation: 'Parameter &str paling idiomatik karena bisa menerima &String, slice teks, maupun string literal "..." tanpa alokasi baru.',
          },
        ],
        takeaways: [
          'String = teks milik sendiri di Heap yang bisa berubah; &str = jendela pinjaman baca-saja.',
          'Untuk parameter fungsi yang hanya membaca teks, utamakan &str.',
          'Karena UTF-8, iterasi huruf selalu lewat .chars(), bukan s[0].',
        ],
      },
      {
        id: 'm2-lifetimes',
        moduleId: 'm2',
        order: 11,
        title: "Lifetimes ('a) Tanpa Pusing",
        subtitle: "Membongkar simbol aneh `'a` yang sering bikin pemula kabur — ternyata cuma soal kadaluwarsa tiket!",
        readMinutes: 7,
        tags: ['lifetime', "'a", 'dangling reference', 'E0597', 'E0106'],
        analogy: {
          title: 'Analogi: Tanggal Kadaluwarsa Tiket Penitipan Barang',
          story:
            'Bayangkan kamu meminjamkan referensi (`&data`). Compiler Rust cuma punya satu ketakutan: **"Jangan sampai tiket pinjamannya masih dipakai padahal barang aslinya sudah dibuang!"** (itu disebut *dangling reference* — sumber crash parah di C/C++). Biasanya Rust bisa menebak otomatis umur tiketnya. Tapi ketika sebuah fungsi menerima 2 pinjaman sekaligus (`x: &str`, `y: &str`) lalu mengembalikan 1 pinjaman (`-> &str`), Rust bingung: "Tiket hasil ini ikut umur `x` atau umur `y`?" Label `\'a` bukan mengubah umur variabel — dia cuma **stiker penanda** untuk bilang ke compiler: "Hasil keluarannya dijamin masih valid selama KEDUA input `\'a` masih hidup."',
          mapping: [
            { rust: "Dangling Reference (E0597)", analogy: 'Megang tiket loker padahal lokernya sudah dibongkar' },
            { rust: "fn terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str", analogy: "Stiker 'a: tiket hasil hanya berlaku selama a dan b sama-sama masih hidup" },
            { rust: "Lifetime Elision", analogy: 'Kalau cuma 1 input referensi, Rust cukup pintar menebak otomatis tanpa tulis ' + "'a" },
            { rust: "'static", analogy: 'Tiket berlaku seumur hidup program (contoh: teks literal "Halo")' },
          ],
        },
        sections: [
          {
            heading: "Kapan Kamu Benar-Benar Perlu Menulis `'a`?",
            body: 'Kabar lega untuk Junior Rust Dev: 90% waktu ngoding kamu TIDAK perlu menulis lifetime manual karena Rust punya aturan *Lifetime Elision* otomatis. Kamu hanya butuh menulis `<\'a>` pada 2 situasi utama: (1) Fungsi yang menerima ≥2 referensi dan mengembalikan referensi, atau (2) Struct yang menyimpan referensi di dalamnya.',
            code: {
              title: "Contoh Nyata Lifetime 'a pada Fungsi",
              code: `// 'a memberi tahu compiler: hasil &str terikat pada umur terpendek antara a dan b
fn pilih_terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let kalimat1 = String::from("Rust aman dan cepat");
    let kalimat2 = String::from("Halo");

    let hasil = pilih_terpanjang(&kalimat1, &kalimat2);
    println!("Yang paling panjang: {hasil}");
}`,
              explanation:
                "Ingat: 'a tidak memperpanjang umur variabel! Ia hanya menjelaskan hubungan masa hidup referensi kepada Borrow Checker agar bisa diverifikasi.",
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengembalikan Referensi ke Variabel Lokal Fungsi',
          wrongCode: `fn buat_sapaan() -> &str {
    let lokal = String::from("Halo");
    &lokal // ERROR E0515! 'lokal' langsung mati saat fungsi selesai!
}`,
          rightCode: `fn buat_sapaan() -> String {
    let lokal = String::from("Halo");
    lokal // Pindahkan (Move) kepemilikannya ke pemanggil — aman 100%!
}`,
          why: 'Jika data dibuat di dalam fungsi, kembalikan nilai aslinya (String), jangan referensinya (&str), karena variabel lokal langsung dihancurkan saat fungsi berakhir.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: "Apa fungsi sebenarnya dari anotasi lifetime `'a` di Rust?",
            options: [
              'Memperpanjang umur variabel agar tidak pernah dihapus dari RAM',
              'Menjelaskan hubungan masa hidup antar referensi ke compiler agar tidak terjadi dangling reference',
              'Mengaktifkan Garbage Collector di fungsi tersebut',
              'Membuat fungsi berjalan secara asynchronous',
            ],
            answerIndex: 1,
            explanation: "Anotasi 'a tidak mengubah runtime sama sekali — ia hanya kontrak bagi compiler untuk memastikan referensi keluaran tidak hidup melebihi data aslinya.",
          },
        ],
        takeaways: [
          'Lifetime bertujuan mencegah dangling reference (menunjuk ke data yang sudah dihapus).',
          "Anotasi `'a` tidak memperpanjang umur data, hanya menghubungkan relasi umur input & output referensi.",
          'Jika data dibuat di dalam fungsi, kembalikan tipe owned (seperti String), bukan referensi (&str).',
        ],
      },
    ],
  },
  {
    id: 'm3',
    order: 3,
    title: 'Modul 3: Struct, Enum & Error Anti-Crash',
    level: 'Inti Rust',
    summary: 'Merakit tipe data kustom dengan Struct & Enum, lalu membasmi null-pointer crash selamanya dengan Option<T> dan Result<T, E>.',
    lessons: [
      {
        id: 'm3-struct-method',
        moduleId: 'm3',
        order: 12,
        title: 'Struct, Method (impl) & Associated Functions',
        subtitle: 'Membungkus data terkait menjadi satu entitas rapi plus aksi-aksinya.',
        readMinutes: 6,
        tags: ['struct', 'impl', 'self', '&self', '&mut self', 'derive'],
        analogy: {
          title: 'Analogi: Formulir KTP (Struct) + Buku Panduan Aksi (impl)',
          story:
            'Di Rust tidak ada `class` seperti Java/Python. Sebagai gantinya, Rust memisahkan **Data** dan **Perilaku** agar super rapi. `struct` adalah formulir data (misal data `RekeningBank` punya nama dan saldo). Blok `impl` adalah buku panduan aksi yang menempel pada formulir itu: ada yang cukup melihat saldo (`&self`), ada yang mengubah saldo (`&mut self`), dan ada fungsi pembuat rekening baru (`Self::new(...)`).',
          mapping: [
            { rust: 'struct Rekening { ... }', analogy: 'Cetak biru formulir data dengan field bernama jelas' },
            { rust: 'impl Rekening { ... }', analogy: 'Kumpulan tombol aksi yang menempel pada Struct tersebut' },
            { rust: '&self vs &mut self', analogy: 'Aksi hanya baca data vs aksi yang memodifikasi data' },
            { rust: '#[derive(Debug)]', analogy: 'Stempel otomatis supaya struct bisa dicetak pakai {:?}' },
          ],
        },
        sections: [
          {
            heading: 'Membangun Struct Lengkap dengan Constructor & Method',
            body: 'Perhatikan betapa jelasnya niat setiap method hanya dari parameter pertamanya: `new` tidak punya `self` (dipanggil dengan `Rekening::new`), `cek_saldo` memakai `&self` (hanya baca), dan `setor` memakai `&mut self` (mengubah isi).',
            code: {
              title: 'Struct Rekening + impl Method',
              code: `#[derive(Debug)]
struct Rekening {
    pemilik: String,
    saldo: u64,
}

impl Rekening {
    // Associated function (constructor konvensi Rust: ::new)
    fn new(pemilik: &str, saldo_awal: u64) -> Self {
        Self {
            pemilik: pemilik.to_string(),
            saldo: saldo_awal,
        }
    }

    fn cek_saldo(&self) -> u64 {
        self.saldo
    }

    fn setor(&mut self, jumlah: u64) {
        self.saldo += jumlah;
    }
}

fn main() {
    let mut akun = Rekening::new("Ravi", 50_000);
    akun.setor(25_000);
    println!("Rekening {}: Rp {}", akun.pemilik, akun.cek_saldo());
    println!("Debug penuh: {akun:?}");
}`,
              explanation:
                'Self (S kapital) adalah singkatan dari nama struct di dalam blok impl (Rekening). #[derive(Debug)] otomatis membuatkan fitur cetak debug {:?}.',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Memanggil Method `&mut self` pada Variabel Immutable',
          wrongCode: `let akun = Rekening::new("Ravi", 50_000); // Lupa 'mut'!
akun.setor(10_000); // ERROR: cannot borrow \`akun\` as mutable`,
          rightCode: `let mut akun = Rekening::new("Ravi", 50_000); // Tandai mut
akun.setor(10_000); // Berhasil!`,
          why: 'Di Rust, hak mutasi selalu dikontrol di sisi pemilik variabel (let mut akun), bukan tersembunyi di dalam class.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Jika sebuah method di dalam `impl` hanya ingin membaca field struct tanpa mengubahnya dan tanpa mengambil ownership struct tersebut, parameter pertamanya harus apa?',
            options: ['self', '&self', '&mut self', 'mut self'],
            answerIndex: 1,
            explanation: '&self meminjam struct secara read-only sehingga struct tetap bisa dipakai berulang kali setelah method dipanggil.',
          },
        ],
        takeaways: [
          'Rust memisahkan data (struct) dan perilaku (impl).',
          'Konvensi constructor di Rust adalah associated function bernama ::new(...) -> Self.',
          '&self = baca saja, &mut self = ubah data, self = konsumsi/ambil ownership.',
        ],
      },
      {
        id: 'm3-enum-option-result',
        moduleId: 'm3',
        order: 13,
        title: 'Enum, Option<T>, Result<T, E> & Operator ?',
        subtitle: 'Kenapa Rust tidak punya null dan tidak punya try/catch — tapi jauh lebih tahan banting.',
        readMinutes: 8,
        tags: ['enum', 'Option', 'Some', 'None', 'Result', 'Ok', 'Err', 'operator ?'],
        analogy: {
          title: 'Analogi: Kotak Kado Misteri (Option) & Resi Kurir (Result)',
          story:
            'Di bahasa lain, `null` adalah ranjau darat: kamu mengira variabel berisi data user, ternyata `null`, lalu aplikasi meledak di HP pengguna! Rust MENGHAPUS `null` dan menggantinya dengan dua kotak eksplisit:\n1. **`Option<T>`** = Kotak kado yang PASTI berisi `Some(barang)` ATAU `None` (kosong). Kamu dipaksa membuka dan memeriksa isinya sebelum dipakai.\n2. **`Result<T, E>`** = Paket kurir yang hasilnya PASTI `Ok(barang)` ATAU `Err(alasan_gagal)`. Dan operator `?` itu seperti staf yang bilang: "Kalau paketnya `Ok`, lanjut kerja; kalau `Err`, langsung teruskan laporannya ke bos!"',
          mapping: [
            { rust: 'Enum (Algebraic Data Type)', analogy: 'Status dengan variasi yang masing-masing boleh membawa data berbeda' },
            { rust: 'Option<T> (Some / None)', analogy: 'Kotak kado: ada isi atau kosong — pengganti null yang 100% aman' },
            { rust: 'Result<T, E> (Ok / Err)', analogy: 'Hasil transaksi: sukses bawa data ATAU gagal bawa alasan jelas' },
            { rust: 'Operator ? (tanda tanya)', analogy: 'Shortcut rapi: lanjut jika Ok, langsung return error jika Err' },
          ],
        },
        sections: [
          {
            heading: 'Enum Kaya Data + Option + Result + Operator ?',
            body: 'Enum di Rust jauh lebih sakti daripada enum bahasa lain karena setiap variannya bisa membawa tipe data yang berbeda-beda. Option dan Result sendiri sebenarnya hanyalah Enum bawaan standar Rust!',
            code: {
              title: 'Enum, Option, Result, dan Operator ?',
              code: `enum StatusPaket {
    Diproses,
    Dikirim { resi: String },
    Gagal(String),
}

fn cari_user(id: u32) -> Option<&'static str> {
    match id {
        1 => Some("Ravi"),
        2 => Some("Sinta"),
        _ => None,
    }
}

fn bagi(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        return Err(String::from("Tidak bisa membagi dengan nol"));
    }
    Ok(a / b)
}

fn hitung_rata(total: f64, jumlah: f64) -> Result<f64, String> {
    let hasil = bagi(total, jumlah)?; // '?' otomatis teruskan Err jika gagal!
    Ok(hasil)
}

fn main() {
    let paket = StatusPaket::Dikirim { resi: String::from("JNE-991") };
    if let StatusPaket::Dikirim { resi } = paket {
        println!("Paket meluncur dengan resi {resi}");
    }

    match cari_user(99) {
        Some(nama) => println!("Ketemu: {nama}"),
        None => println!("User tidak ditemukan — aman tanpa crash!"),
    }

    println!("Pembagian valid: {:?}", hitung_rata(100.0, 4.0));
    println!("Pembagian nol: {:?}", hitung_rata(100.0, 0.0));
}`,
              explanation:
                'Dengan Option & Result, potensi ketiadaan data atau error terlihat langsung di signature fungsi dan dipaksa ditangani saat compile.',
              runnable: true,
            },
          },
        ],
        labId: 'option-result',
        pitfall: {
          title: 'Jebakan Pemula: Kebiasaan Pakai `.unwrap()` di Kode Produksi',
          wrongCode: `let angka: i32 = "bukan_angka".parse().unwrap();
// PANIC! Aplikasi langsung crash total saat input user salah`,
          rightCode: `match "bukan_angka".parse::<i32>() {
    Ok(angka) => println!("Valid: {angka}"),
    Err(_) => println!("Input harus berupa angka!"),
}`,
          why: '.unwrap() hanya boleh untuk prototipe cepat atau di dalam unit test. Di kode produksi Junior Dev, tangani dengan match, unwrap_or(), if let, atau operator ?.',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Kapan kamu sebaiknya mengembalikan `Result<T, E>` dibanding `Option<T>`?',
            options: [
              'Saat kamu tidak peduli kenapa operasinya gagal',
              'Saat operasi bisa gagal dan pemanggil perlu tahu ALASAN kegagalannya (misal file tidak ada, koneksi timeout)',
              'Saat nilainya pasti selalu ada',
              'Saat menyimpan daftar angka',
            ],
            answerIndex: 1,
            explanation: 'Option hanya menyatakan ada/kosong (Some/None), sedangkan Result menyertakan detail error (Err(E)) tentang kenapa proses gagal.',
          },
        ],
        takeaways: [
          'Rust tidak punya null; ketiadaan nilai direpresentasikan secara aman lewat Option<T>.',
          'Operasi yang bisa gagal mengembalikan Result<T, E> — error adalah nilai biasa yang wajib ditangani.',
          'Operator ? membuat penanganan Result berantai jadi bersih tanpa nested match panjang.',
        ],
      },
      {
        id: 'm3-collections',
        moduleId: 'm3',
        order: 14,
        title: 'Collections Wajib Junior: Vec, String & HashMap',
        subtitle: 'Tiga struktur data Heap yang akan kamu pakai di hampir setiap aplikasi Rust nyata.',
        readMinutes: 6,
        tags: ['Vec', 'HashMap', 'collections', 'entry', 'get'],
        analogy: {
          title: 'Analogi: Gerbong Kereta Elastis (Vec) & Loker Berlabel (HashMap)',
          story:
            'Kalau Array `[i32; 3]` itu rak telur yang jumlah lubangnya mati dari awal, **`Vec<T>`** itu rangkaian gerbong kereta elastis: kamu bebas nambah gerbong di belakang (`.push()`) atau melepasnya (`.pop()`) kapan saja. Sementara **`HashMap<K, V>`** itu lemari loker berlabel kunci-nilai: daripada mencari barang satu-satu dari depan, kamu langsung sebut kuncinya (misal `"username"`) dan langsung dapat isinya dalam sekejap (`O(1)`).',
          mapping: [
            { rust: 'Vec<T> (vec![1, 2, 3])', analogy: 'Daftar dinamis yang bisa memanjang/memendek di Heap' },
            { rust: 'vec.get(idx)', analogy: 'Cek gerbong secara aman -> mengembalikan Option (tidak pernah crash!)' },
            { rust: 'HashMap<K, V>', analogy: 'Kamus kunci -> nilai untuk pencarian instan' },
            { rust: '.entry(k).or_insert(0)', analogy: 'Kalau loker belum ada, buat baru isi 0; kalau sudah ada, langsung ambil' },
          ],
        },
        sections: [
          {
            heading: 'Menggunakan Vec dan HashMap Secara Aman',
            body: 'Biasakan menggunakan `.get(index)` pada `Vec` jika indeks berasal dari input user, karena mengakses `v[99]` di luar batas akan memicu panic, sementara `v.get(99)` dengan tenang mengembalikan `None`.',
            code: {
              title: 'Vec & HashMap Penghitung Frekuensi Kata',
              code: `use std::collections::HashMap;

fn main() {
    // 1. Vec: daftar tugas dinamis
    let mut tugas = vec!["Install Rust", "Pahami Ownership"];
    tugas.push("Bikin API pakai Axum");

    match tugas.get(5) {
        Some(item) => println!("Tugas ke-6: {item}"),
        None => println!("Total baru ada {} tugas.", tugas.len()),
    }

    // 2. HashMap: hitung jumlah kemunculan kata
    let teks = "rust cepat rust aman belajar rust";
    let mut hitung: HashMap<&str, u32> = HashMap::new();

    for kata in teks.split_whitespace() {
        let jumlah = hitung.entry(kata).or_insert(0);
        *jumlah += 1; // '*' membuka referensi &mut untuk menambah nilainya
    }

    println!("Frekuensi kata: {hitung:?}");
}`,
              explanation:
                'Pola .entry(kata).or_insert(0) adalah idiom Rust paling populer untuk mengupdate HashMap dalam sekali pencarian (tanpa cek contains_key lalu insert terpisah).',
              runnable: true,
            },
          },
        ],
        pitfall: {
          title: 'Jebakan Pemula: Mengubah Vec Saat Sedang Meminjam Elemennya',
          wrongCode: `let mut v = vec![1, 2, 3];
let pertama = &v[0]; // Pinjam baca elemen pertama
v.push(4);           // ERROR E0502! push() bisa memindahkan memori Vec!
println!("{pertama}");`,
          rightCode: `let mut v = vec![1, 2, 3];
let pertama = v[0]; // Copy angka i32-nya, atau pakai &v[0] sebelum push
v.push(4);
println!("{pertama}, len={}", v.len());`,
          why: 'Saat Vec penuh lalu kamu .push(), Rust memindahkan seluruh isi Vec ke lokasi Heap baru yang lebih luas. Kalau referensi lama &v[0] masih dipakai, dia akan menunjuk alamat kosong — Borrow Checker menyelamatkanmu dari bug memori parah ini!',
        },
        quiz: [
          {
            id: 'q1',
            prompt: 'Apa perbedaan `v[10]` dibanding `v.get(10)` pada sebuah `Vec` berisi 3 elemen?',
            options: [
              'Keduanya sama-sama mengembalikan 0',
              'v[10] membuat program panic (crash), sedangkan v.get(10) mengembalikan None dengan aman',
              'v.get(10) otomatis menambahkan 7 elemen baru',
              'v[10] lebih aman daripada v.get(10)',
            ],
            answerIndex: 1,
            explanation: 'v.get() mengembalikan Option<&T>, sehingga kamu bisa menangani index di luar batas tanpa crash.',
          },
        ],
        takeaways: [
          'Vec<T> adalah koleksi urutan dinamis paling sering dipakai di Rust.',
          'Gunakan .get() untuk akses indeks aman (Option), bukan [] langsung pada input tak pasti.',
          'HashMap::entry().or_insert() adalah cara bersih & cepat untuk update-atau-insert.',
        ],
      },
    ],
  },
];
