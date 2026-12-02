import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Edit3,
  Layers,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { ERROR_GLOSSARY } from '../data';
import type { LabId } from '../data/types';
import { evaluateBorrowRules, evaluateOwnership, type OwnershipAction } from '../utils/labEngine';
import { CodeBlock } from './CodeBlock';
import { InlineText } from './InlineText';

interface LabProps {
  labId: LabId;
  onJumpToLesson?: (lessonId: string) => void;
  onExpandToSandbox?: (code: string) => void;
  onOpenErrorGlossary?: (errorCode?: string) => void;
}

export function InteractiveLab({
  labId,
  onJumpToLesson,
  onExpandToSandbox,
  onOpenErrorGlossary,
}: LabProps) {
  switch (labId) {
    case 'ownership':
      return <OwnershipLab onExpandToSandbox={onExpandToSandbox} onOpenErrorGlossary={onOpenErrorGlossary} />;
    case 'borrow-checker':
      return <BorrowCheckerLab onExpandToSandbox={onExpandToSandbox} onOpenErrorGlossary={onOpenErrorGlossary} />;
    case 'option-result':
      return <OptionResultLab onExpandToSandbox={onExpandToSandbox} onOpenErrorGlossary={onOpenErrorGlossary} />;
    case 'framework-selector':
      return <FrameworkSelectorLab />;
    case 'error-glossary':
      return <ErrorGlossaryLab onJumpToLesson={onJumpToLesson} />;
  }
}

interface RunnableLabHooks {
  onExpandToSandbox?: (code: string) => void;
  onOpenErrorGlossary?: (errorCode?: string) => void;
}

function OwnershipLab({ onExpandToSandbox, onOpenErrorGlossary }: RunnableLabHooks) {
  const [action, setAction] = useState<OwnershipAction>('move');
  const [readS1After, setReadS1After] = useState(true);
  const outcome = evaluateOwnership(action, readS1After);

  return (
    <section
      aria-labelledby="lab-ownership-title"
      className="my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <h3 id="lab-ownership-title" className="text-sm font-semibold tracking-tight">
            Simulator Interaktif: Ownership (BPKB Motor di Memori)
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setAction('move');
            setReadS1After(true);
          }}
          className="btn-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['move', '1. Move (let s2 = s1)'],
              ['clone', '2. Clone (s1.clone())'],
              ['borrow', '3. Borrow (&s1)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setAction(key)}
              aria-pressed={action === key}
              className={`btn-press px-3 py-1.5 rounded-lg text-xs font-medium border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                action === key
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--fg-secondary)] border-[var(--border-subtle)] hover:text-[var(--fg-primary)]'
              }`}
            >
              {label}
            </button>
          ))}

          {action === 'move' && (
            <label className="ml-auto inline-flex items-center gap-2 text-xs text-[var(--fg-secondary)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={readS1After}
                onChange={(e) => setReadS1After(e.target.checked)}
                className="accent-[var(--accent)] w-4 h-4 rounded"
              />
              <span>Coba cetak s1 setelah pindah</span>
            </label>
          )}
        </div>

        {/* Visual Stack & Heap Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Stack (Variabel & Sertifikat)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div
                className={`rounded-lg border p-2.5 text-xs ${
                  outcome.s1Status === 'pindah'
                    ? 'border-dashed border-[var(--err-border)] bg-[var(--err-soft)] opacity-75'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                <div className="font-mono font-semibold">s1</div>
                <div className="text-[var(--fg-secondary)] mt-0.5">
                  {outcome.s1Status === 'pindah'
                    ? 'Invalid (BPKB pindah)'
                    : outcome.s1Status === 'dipinjam'
                      ? 'Pemilik sah (dipinjamkan)'
                      : 'Pemilik sah #1'}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-2.5 text-xs">
                <div className="font-mono font-semibold">s2</div>
                <div className="text-[var(--fg-secondary)] mt-0.5">
                  {outcome.s2Status === 'pemilik-baru'
                    ? 'Pemilik sah baru'
                    : outcome.s2Status === 'salinan-mandiri'
                      ? 'Pemilik sah #2'
                      : 'Peminjam baca (&s1)'}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Heap (Gudang Data Nyata — {outcome.heapCount} alokasi)
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="flex-1 min-w-[120px] rounded-lg border border-[var(--ok-border)] bg-[var(--ok-soft)] p-2.5 text-xs">
                <div className="font-mono font-semibold text-[var(--ok)]">Heap #1</div>
                <div className="font-mono mt-0.5">"Halo Rust"</div>
              </div>
              {outcome.heapCount === 2 && (
                <div className="flex-1 min-w-[120px] rounded-lg border border-[var(--ok-border)] bg-[var(--ok-soft)] p-2.5 text-xs">
                  <div className="font-mono font-semibold text-[var(--ok)]">Heap #2 (Clone)</div>
                  <div className="font-mono mt-0.5">"Halo Rust"</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Compiler Verdict */}
        <div
          className={`rounded-lg border p-3 flex items-start gap-2.5 text-xs leading-relaxed ${
            outcome.compiles
              ? 'border-[var(--ok-border)] bg-[var(--ok-soft)]'
              : 'border-[var(--err-border)] bg-[var(--err-soft)]'
          }`}
        >
          {outcome.compiles ? (
            <ShieldCheck className="w-4 h-4 text-[var(--ok)] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <ShieldAlert className="w-4 h-4 text-[var(--err)] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <div className="font-semibold text-[var(--fg-primary)]">{outcome.headline}</div>
            <p className="m-0 text-[var(--fg-secondary)]">
              <InlineText text={outcome.analogyText} />
            </p>
          </div>
        </div>

        <CodeBlock
          title="Kode Rust Skenario Ini"
          code={outcome.code}
          runnable
          compact
          onExpandToSandbox={onExpandToSandbox}
          onOpenErrorGlossary={onOpenErrorGlossary}
        />
      </div>
    </section>
  );
}

function BorrowCheckerLab({ onExpandToSandbox, onOpenErrorGlossary }: RunnableLabHooks) {
  const [readers, setReaders] = useState(1);
  const [writers, setWriters] = useState(0);
  const outcome = evaluateBorrowRules(readers, writers);

  return (
    <section
      aria-labelledby="lab-borrow-title"
      className="my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <h3 id="lab-borrow-title" className="text-sm font-semibold tracking-tight">
            Simulator Interaktif: Borrow Checker Perpustakaan
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setReaders(1);
            setWriters(0);
          }}
          className="btn-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[var(--ok)]" aria-hidden="true" />
                <span>Pembaca (&amp;T)</span>
              </div>
              <div className="text-xs text-[var(--fg-muted)] mt-0.5">Hanya baca buku</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi pembaca"
                disabled={readers <= 0}
                onClick={() => setReaders((n) => Math.max(0, n - 1))}
                className="btn-press w-8 h-8 grid place-items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-semibold text-sm tabular-nums w-6 text-center" data-testid="reader-count">
                {readers}
              </span>
              <button
                type="button"
                aria-label="Tambah pembaca"
                disabled={readers >= 4}
                onClick={() => setReaders((n) => Math.min(4, n + 1))}
                className="btn-press w-8 h-8 grid place-items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Edit3 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Penulis (&amp;mut T)</span>
              </div>
              <div className="text-xs text-[var(--fg-muted)] mt-0.5">Boleh mengedit isi</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi penulis"
                disabled={writers <= 0}
                onClick={() => setWriters((n) => Math.max(0, n - 1))}
                className="btn-press w-8 h-8 grid place-items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-semibold text-sm tabular-nums w-6 text-center" data-testid="writer-count">
                {writers}
              </span>
              <button
                type="button"
                aria-label="Tambah penulis"
                disabled={writers >= 3}
                onClick={() => setWriters((n) => Math.min(3, n + 1))}
                className="btn-press w-8 h-8 grid place-items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div
          data-testid="borrow-verdict"
          className={`rounded-lg border p-3 flex items-start gap-2.5 text-xs leading-relaxed ${
            outcome.compiles
              ? 'border-[var(--ok-border)] bg-[var(--ok-soft)]'
              : 'border-[var(--err-border)] bg-[var(--err-soft)]'
          }`}
        >
          {outcome.compiles ? (
            <ShieldCheck className="w-4 h-4 text-[var(--ok)] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <ShieldAlert className="w-4 h-4 text-[var(--err)] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <div className="font-semibold text-[var(--fg-primary)]">{outcome.headline}</div>
            <p className="m-0 text-[var(--fg-secondary)]">
              <InlineText text={outcome.analogyText} />
            </p>
          </div>
        </div>

        <CodeBlock
          title="Kode Rust yang Dihasilkan"
          code={outcome.code}
          runnable
          compact
          onExpandToSandbox={onExpandToSandbox}
          onOpenErrorGlossary={onOpenErrorGlossary}
        />
      </div>
    </section>
  );
}

function OptionResultLab({ onExpandToSandbox, onOpenErrorGlossary }: RunnableLabHooks) {
  const [mode, setMode] = useState<'option' | 'result'>('option');
  const [scenario, setScenario] = useState<'happy' | 'empty-or-err'>('empty-or-err');

  const isOption = mode === 'option';
  const isHappy = scenario === 'happy';

  const resultBadge = isOption
    ? isHappy
      ? 'Some("Ravi")'
      : 'None (Kosong — tapi 0 crash!)'
    : isHappy
      ? 'Ok(250_000)'
      : 'Err("Saldo tidak mencukupi")';

  const explanation = isOption
    ? isHappy
      ? 'Kotak kado dibuka lewat match: cabang Some(nama) langsung berjalan dengan data yang dijamin valid.'
      : 'Di bahasa lain ini bisa jadi NullPointerException yang bikin server mati. Di Rust, compiler memaksa cabang None ditulis sehingga program tetap ramah ke pengguna.'
    : isHappy
      ? 'Transaksi sukses mengembalikan Ok(sisa_saldo). Operator `?` otomatis membongkar angka 250_000 dan lanjut ke baris berikutnya.'
      : 'Transaksi gagal mengembalikan Err(alasan). Operator `?` langsung menghentikan fungsi dengan aman dan meneruskan pesan error yang jelas ke pemanggil.';

  const code = isOption
    ? `fn cari_profil(id: u32) -> Option<&'static str> {\n    if id == 1 { Some("Ravi") } else { None }\n}\n\nfn main() {\n    let hasil = cari_profil(${isHappy ? '1' : '99'});\n    match hasil {\n        Some(nama) => println!("Selamat datang, {nama}!"),\n        None => println!("Profil belum terdaftar."), // Wajib ditangani!\n    }\n}`
    : `fn tarik_tunai(saldo: i64, tarik: i64) -> Result<i64, &'static str> {\n    if tarik > saldo {\n        return Err("Saldo tidak mencukupi");\n    }\n    Ok(saldo - tarik)\n}\n\nfn main() {\n    match tarik_tunai(500_000, ${isHappy ? '250_000' : '900_000'}) {\n        Ok(sisa) => println!("Sukses! Sisa saldo: Rp {sisa}"),\n        Err(alasan) => println!("Ditolak aman: {alasan}"),\n    }\n}`;

  return (
    <section
      aria-labelledby="lab-optres-title"
      className="my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <h3 id="lab-optres-title" className="text-sm font-semibold tracking-tight">
            Simulator Interaktif: Jalur Aman Option &amp; Result
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('option')}
            aria-pressed={isOption}
            className={`btn-press px-2.5 py-1 rounded-md text-xs font-mono border ${
              isOption
                ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                : 'bg-[var(--bg-surface)] text-[var(--fg-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            Option&lt;T&gt;
          </button>
          <button
            type="button"
            onClick={() => setMode('result')}
            aria-pressed={!isOption}
            className={`btn-press px-2.5 py-1 rounded-md text-xs font-mono border ${
              !isOption
                ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                : 'bg-[var(--bg-surface)] text-[var(--fg-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            Result&lt;T, E&gt;
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setScenario('happy')}
            aria-pressed={isHappy}
            className={`btn-press px-3 py-1.5 rounded-lg text-xs font-medium border ${
              isHappy
                ? 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)]'
            }`}
          >
            {isOption ? 'Skenario: Data Ketemu (Some)' : 'Skenario: Sukses (Ok)'}
          </button>
          <button
            type="button"
            onClick={() => setScenario('empty-or-err')}
            aria-pressed={!isHappy}
            className={`btn-press px-3 py-1.5 rounded-lg text-xs font-medium border ${
              !isHappy
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)]'
            }`}
          >
            {isOption ? 'Skenario: Data Kosong (None)' : 'Skenario: Gagal (Err)'}
          </button>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-mono px-2 py-1 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            {isOption ? (isHappy ? 'id = 1' : 'id = 99') : isHappy ? 'tarik = 250_000' : 'tarik = 900_000'}
          </span>
          <ArrowRight className="w-4 h-4 text-[var(--fg-muted)]" aria-hidden="true" />
          <span
            className={`font-mono font-semibold px-2.5 py-1 rounded border ${
              isHappy
                ? 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]'
                : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
            }`}
          >
            {resultBadge}
          </span>
          <p className="m-0 w-full text-[var(--fg-secondary)] leading-relaxed">
            <InlineText text={explanation} />
          </p>
        </div>

        <CodeBlock
          title="Jalur Penanganan di Kode Rust"
          code={code}
          runnable
          compact
          onExpandToSandbox={onExpandToSandbox}
          onOpenErrorGlossary={onOpenErrorGlossary}
        />
      </div>
    </section>
  );
}

interface StackRecommendation {
  id: string;
  label: string;
  primary: string;
  alternatives: string;
  why: string;
  cargoToml: string;
}

const STACKS: StackRecommendation[] = [
  {
    id: 'backend',
    label: 'Backend REST API',
    primary: 'Axum + Tokio + SQLx + Serde',
    alternatives: 'Actix-web (performa ekstrem), Rocket (macro ringkas), SeaORM (ORM async)',
    why: 'Stack standar industri untuk Junior Rust Backend: modular, bebas magic macro berlebihan, dan query SQL diverifikasi langsung saat compile.',
    cargoToml: `[dependencies]\naxum = "0.8"\ntokio = { version = "1", features = ["full"] }\nserde = { version = "1", features = ["derive"] }\nsqlx = { version = "0.8", features = ["runtime-tokio", "postgres"] }`,
  },
  {
    id: 'desktop',
    label: 'Aplikasi Desktop Ringan',
    primary: 'Tauri v2 + React/Tailwind (UI) + Rust (Core)',
    alternatives: 'Iced / egui / Slint (UI 100% native Rust tanpa HTML)',
    why: 'Memanfaatkan WebView bawaan OS sehingga aplikasi desktop cuma ~5–10 MB (10x lebih kecil & hemat RAM dari Electron).',
    cargoToml: `[dependencies]\ntauri = { version = "2", features = [] }\nserde = { version = "1", features = ["derive"] }\nserde_json = "1"`,
  },
  {
    id: 'cli',
    label: 'Tool Terminal (CLI)',
    primary: 'Clap + Anyhow + Colored / Ratatui',
    alternatives: 'Argh (super minimal), Indicatif (progress bar terminal)',
    why: 'Proyek terbaik pertama untuk Junior Rust: satu file .exe instan tanpa runtime, --help otomatis dari #[derive(Parser)].',
    cargoToml: `[dependencies]\nclap = { version = "4", features = ["derive"] }\nanyhow = "1"\nserde = { version = "1", features = ["derive"] }`,
  },
  {
    id: 'wasm',
    label: 'Web Frontend (WASM)',
    primary: 'Leptos atau Dioxus',
    alternatives: 'Yew (matang gaya React klasik), wasm-bindgen (modul hitung cepat untuk JS)',
    why: 'Menulis UI reaktif langsung dalam Rust yang dikompilasi ke WebAssembly — berbagi tipe struct antara frontend dan backend Rust.',
    cargoToml: `[dependencies]\nleptos = { version = "0.7", features = ["csr"] }`,
  },
  {
    id: 'game-ai',
    label: 'Game / AI / Embedded',
    primary: 'Bevy (Game) · Candle/Burn (AI) · Embassy (IoT)',
    alternatives: 'Macroquad (game 2D cepat untuk pemula), ort (ONNX Runtime)',
    why: 'Keunggulan zero-cost dan bebas pause Garbage Collector membuat Rust ideal untuk frame rate game stabil, inferensi ML cepat, dan chip mikrokontroler.',
    cargoToml: `[dependencies]\n# Pilih sesuai bidang:\nbevy = "0.15"\n# candle-core = "0.8"\n# embassy-executor = "0.7"`,
  },
];

function FrameworkSelectorLab() {
  const [selectedId, setSelectedId] = useState<string>('backend');
  const active = STACKS.find((s) => s.id === selectedId) ?? STACKS[0];

  return (
    <section
      aria-labelledby="lab-fw-title"
      className="my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <Layers className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        <h3 id="lab-fw-title" className="text-sm font-semibold tracking-tight">
          Pemilih Framework Rust: Kamu Mau Bangun Apa?
        </h3>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          {STACKS.map((stack) => (
            <button
              key={stack.id}
              type="button"
              onClick={() => setSelectedId(stack.id)}
              aria-pressed={selectedId === stack.id}
              className={`btn-press px-3 py-1.5 rounded-lg text-xs font-medium border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                selectedId === stack.id
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--fg-secondary)] border-[var(--border-subtle)] hover:text-[var(--fg-primary)]'
              }`}
            >
              {stack.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5 space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            Rekomendasi Utama
          </div>
          <div className="text-sm font-semibold text-[var(--fg-primary)]">{active.primary}</div>
          <p className="m-0 text-xs text-[var(--fg-secondary)] leading-relaxed">{active.why}</p>
          <div className="text-xs text-[var(--fg-muted)] pt-1">
            <strong className="text-[var(--fg-secondary)]">Alternatif populer:</strong> {active.alternatives}
          </div>
        </div>

        <CodeBlock title="Potongan Cargo.toml Siap Pakai" language="toml" code={active.cargoToml} compact />
      </div>
    </section>
  );
}

function ErrorGlossaryLab({ onJumpToLesson }: { onJumpToLesson?: (lessonId: string) => void }) {
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();
  const filtered = ERROR_GLOSSARY.filter((e) =>
    !q ? true : `${e.code} ${e.title} ${e.humanMeaning} ${e.analogy}`.toLowerCase().includes(q),
  );

  return (
    <section
      aria-labelledby="lab-glossary-title"
      className="my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <h3 id="lab-glossary-title" className="text-sm font-semibold tracking-tight">
            Kamus Interaktif Error Compiler Rust
          </h3>
        </div>
        <div className="relative flex-1 min-w-[200px] max-w-[280px]">
          <label htmlFor="error-filter-input" className="sr-only">
            Filter kode error Rust
          </label>
          <Search className="w-3.5 h-3.5 text-[var(--fg-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="error-filter-input"
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Cari kode (misal E0382, borrow)..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          />
        </div>
      </div>

      <div className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-6 space-y-2">
            <p className="text-xs text-[var(--fg-muted)] m-0">
              Tidak ada kode error yang cocok dengan "{filter}".
            </p>
            <button
              type="button"
              onClick={() => setFilter('')}
              className="btn-press px-3 py-1.5 rounded-md border border-[var(--border-subtle)] text-xs font-medium hover:bg-[var(--bg-subtle)]"
            >
              Tampilkan semua 8 error
            </button>
          </div>
        ) : (
          filtered.map((entry) => (
            <div
              key={entry.code}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded border border-[var(--err-border)] bg-[var(--err-soft)] text-[var(--err)]">
                    {entry.code}
                  </span>
                  <span className="text-sm font-semibold">{entry.title}</span>
                </div>
                {onJumpToLesson && (
                  <button
                    type="button"
                    onClick={() => onJumpToLesson(entry.relatedLessonId)}
                    className="btn-press inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Pelajari bab terkait</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
              </div>

              <p className="m-0 text-xs leading-relaxed text-[var(--fg-primary)]">
                <strong>Bahasa manusia:</strong> {entry.humanMeaning}
              </p>
              <p className="m-0 text-xs leading-relaxed text-[var(--fg-secondary)]">
                <strong>Analogi:</strong> {entry.analogy}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-lg border border-[var(--err-border)] bg-[var(--bg-code)] p-2.5">
                  <div className="text-[11px] font-semibold text-[var(--err)] mb-1">Penyebab Error</div>
                  <pre className="m-0 text-xs overflow-x-auto leading-relaxed">
                    <code>{entry.badCode}</code>
                  </pre>
                </div>
                <div className="rounded-lg border border-[var(--ok-border)] bg-[var(--bg-code)] p-2.5">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[var(--ok)] mb-1">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    <span>Cara Perbaiki</span>
                  </div>
                  <pre className="m-0 text-xs overflow-x-auto leading-relaxed">
                    <code>{entry.fixCode}</code>
                  </pre>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
