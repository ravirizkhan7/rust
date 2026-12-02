# Entity-Relationship Diagram & Data Model — Rust Tahap 1

Meskipun aplikasi ini bersifat lokal (*client-side*, tanpa database SQL server), seluruh konten kurikulum dan status progres pengguna dimodelkan secara ketat dan tervalidasi untuk mencegah data korup atau tautan rusak.

## 1. Entity-Relationship Diagram (Konseptual)
```mermaid
erDiagram
    MODULE ||--|{ LESSON : contains
    LESSON ||--|{ CODE_EXAMPLE : includes
    LESSON ||--|{ QUIZ_QUESTION : checks
    LESSON |o--o| INTERACTIVE_LAB : embeds
    USER_PROGRESS ||--o{ LESSON_STATE : tracks
    ERROR_GLOSSARY }o--|| LESSON : links_to

    MODULE {
        string id PK
        number order
        string title
        string level
        string summary
    }
    LESSON {
        string id PK
        string moduleId FK
        string title
        number readMinutes
        string analogyTitle
        string analogyBody
        string labId
    }
    CODE_EXAMPLE {
        string title
        string code
        string explanation
        boolean runnable
    }
    QUIZ_QUESTION {
        string id PK
        string prompt
        string_array options
        number answerIndex
        string explanation
    }
    USER_PROGRESS {
        number schemaVersion
        string theme
        string lastLessonId FK
        string updatedAt
    }
    LESSON_STATE {
        string lessonId FK
        boolean completed
        number quizScore
        number quizTotal
    }
    ERROR_GLOSSARY {
        string code PK
        string title
        string analogy
        string badCode
        string fixCode
        string relatedLessonId FK
    }
```

## 2. Data Dictionary

### A. Entitas Konten Statis (`window.RustDocs.modules`)
| Field | Tipe | Wajib | Deskripsi & Constraint |
|---|---|---|---|
| `module.id` | `string` | Ya | Unik, pola `m0` s.d. `m7` |
| `module.level` | `enum` | Ya | Salah satu: `"Nol"`, `"Dasar"`, `"Inti Rust"`, `"Menengah"`, `"Junior Ready"` |
| `lesson.id` | `string` | Ya | Slug unik URL-safe, contoh `m2-ownership` |
| `lesson.analogy` | `object` | Ya | `{ title: string, story: string, mapping: [{ rust, analogi }] }` |
| `lesson.sections` | `array` | Ya | Minimal 2 seksi materi: `{ heading, body, bullets?, table?, callout?, code? }` |
| `lesson.pitfall` | `object` | Ya | Perbandingan jebakan pemula: `{ title, wrongCode, rightCode, why }` |
| `lesson.quiz` | `array` | Ya | Minimal 1 soal per bab; `answerIndex` wajib `0 <= i < options.length` |
| `lesson.labId` | `string \| null` | Opsional | Salah satu: `"ownership"`, `"borrow-checker"`, `"option-result"`, `"framework-selector"` |

### B. Entitas Persistensi (`localStorage` key: `rust_tahap1_state_v1`)
```json
{
  "schemaVersion": 1,
  "theme": "dark",
  "lastLessonId": "m0-apa-itu-rust",
  "completed": {
    "m0-apa-itu-rust": true
  },
  "quizResults": {
    "m0-apa-itu-rust": { "q1": 1 }
  },
  "updatedAt": "2026-12-02T16:00:00.000Z"
}
```

| Field | Tipe | Constraint & Fallback |
|---|---|---|
| `schemaVersion` | `number` | Harus `1`. Jika tidak cocok/corrupt saat `JSON.parse`, reset aman ke default. |
| `theme` | `"light" \| "dark"` | Default mengikuti `prefers-color-scheme`, dapat dioverride pengguna. |
| `lastLessonId` | `string` | Harus cocok dengan ID bab yang ada; fallback ke bab pertama. |
| `completed` | `Record<string, boolean>` | Kunci adalah `lesson.id`. |
| `quizResults` | `Record<string, Record<string, number>>` | Menyimpan indeks jawaban terpilih terakhir tiap soal. |

## 3. Strategi Backup & Migrasi
- Pengguna dapat menekan tombol **Export Progres** untuk mengunduh file `rust-tahap1-progress.json` dan **Import Progres** dengan validasi ketat (menolak JSON invalid tanpa merusak state berjalan).
- Perubahan struktur di Tahap 2 nanti akan menggunakan `schemaVersion: 2` dengan fungsi migrasi murni dari `v1 → v2`.
