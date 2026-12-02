import { useEffect, useRef, useState } from 'react';
import { Code2, X } from 'lucide-react';
import { useModalDialog } from '../utils/useModalDialog';
import { RustSplitWorkbench } from './RustCodeEditor';

interface SandboxPreset {
  id: string;
  label: string;
  code: string;
}

const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'hello',
    label: 'Hello & Variabel',
    code: `fn main() {
    let nama = "Calon Rust Dev";
    let mut level = 1;
    level += 1;

    println!("Halo {nama}! Kamu sudah naik ke level {level}.");
}`,
  },
  {
    id: 'ownership',
    label: 'Coba Error E0382',
    code: `fn main() {
    let motor = String::from("Vario Rust");
    let pemilik_baru = motor; // Ownership PINDAH ke pemilik_baru

    // Coba klik Jalankan untuk lihat error E0382 asli dari rustc,
    // lalu ganti \`motor\` di baris atas menjadi \`&motor\` atau \`motor.clone()\`!
    println!("Pemilik lama: {motor}");
    println!("Pemilik baru: {pemilik_baru}");
}`,
  },
  {
    id: 'borrowing',
    label: 'Borrowing (&T vs &mut)',
    code: `fn tambah_seru(teks: &mut String) {
    teks.push_str(" — langsung jalan!");
}

fn main() {
    let mut pesan = String::from("Belajar Rust");
    let baca1 = &pesan;
    let baca2 = &pesan;
    println!("Baca bareng: {baca1} | {baca2}");

    tambah_seru(&mut pesan);
    println!("Hasil edit: {pesan}");
}`,
  },
  {
    id: 'match-option',
    label: 'Option & Match',
    code: `fn cari_user(id: u32) -> Option<&'static str> {
    match id {
        1 => Some("Ravi"),
        2 => Some("Sinta"),
        _ => None,
    }
}

fn main() {
    for id in [1, 2, 99] {
        match cari_user(id) {
            Some(nama) => println!("ID {id} -> Ketemu: {nama}"),
            None => println!("ID {id} -> Tidak ada (aman tanpa null crash)"),
        }
    }
}`,
  },
  {
    id: 'unit-test',
    label: 'Unit Test (#[test])',
    code: `fn hitung_diskon(harga: u64, persen: u64) -> u64 {
    harga - (harga * persen / 100)
}

fn main() {
    println!("Harga diskon: Rp {}", hitung_diskon(100_000, 20));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn diskon_20_persen() {
        assert_eq!(hitung_diskon(100_000, 20), 80_000);
    }
}`,
  },
];

interface FloatingEditorProps {
  open: boolean;
  seedCode: string | null;
  onOpen: () => void;
  onClose: () => void;
  onOpenErrorGlossary: (errorCode?: string) => void;
}

export function FloatingEditor({
  open,
  seedCode,
  onOpen,
  onClose,
  onOpenErrorGlossary,
}: FloatingEditorProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activePreset, setActivePreset] = useState<string>('hello');
  const [editorInitialCode, setEditorInitialCode] = useState<string>(SANDBOX_PRESETS[0].code);

  useEffect(() => {
    if (seedCode) {
      setActivePreset('custom');
      setEditorInitialCode(seedCode);
    }
  }, [seedCode]);

  useModalDialog(dialogRef, open, onClose);

  function selectPreset(preset: SandboxPreset) {
    setActivePreset(preset.id);
    setEditorInitialCode(preset.code);
  }

  return (
    <>
      {/* Floating Action Button (bottom-right) */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Buka Editor Rust Interaktif"
        data-testid="floating-editor-fab"
        className="btn-press fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 h-12 px-4 rounded-xl border border-[var(--accent-border)] bg-[var(--accent)] text-[var(--accent-fg)] shadow-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
      >
        <Code2 className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="text-xs sm:text-sm font-semibold tracking-tight">Editor Rust</span>
      </button>

      {/* Sandbox Modal Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="sandbox-dialog-title"
        style={{ ['--dialog-max-w' as string]: '1040px' }}
      >
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl overflow-hidden flex flex-col max-h-[88dvh]">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
            <div className="flex items-center gap-2 min-w-0">
              <Code2 className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
              <h2 id="sandbox-dialog-title" className="m-0 text-sm font-semibold tracking-tight truncate">
                Sandbox Editor Rust (Eksperimen Langsung)
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Editor Rust"
              className="btn-press p-1.5 rounded-md text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Preset Quick-Load Bar */}
          <div className="px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-[var(--fg-muted)] mr-1">Contoh cepat:</span>
            {SANDBOX_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => selectPreset(preset)}
                className={`btn-press px-2.5 py-1 rounded-md text-xs font-medium border ${
                  activePreset === preset.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]'
                    : 'bg-[var(--bg-surface)] text-[var(--fg-secondary)] border-[var(--border-subtle)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Split Editor + Output */}
          <div className="p-3 sm:p-4 overflow-y-auto">
            <RustSplitWorkbench
              title="Sandbox main.rs"
              initialCode={editorInitialCode}
              compact
              tall
              onOpenErrorGlossary={(code) => {
                onClose();
                onOpenErrorGlossary(code);
              }}
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
