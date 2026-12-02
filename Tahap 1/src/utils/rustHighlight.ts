export type TokenKind = 'plain' | 'kw' | 'type' | 'str' | 'num' | 'macro' | 'life' | 'comment';

export interface CodeToken {
  kind: TokenKind;
  text: string;
}

const RUST_KEYWORDS = new Set([
  'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn', 'else',
  'enum', 'extern', 'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop',
  'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self', 'Self',
  'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use',
  'where', 'while',
]);

const RUST_TYPES = new Set([
  'i8', 'i16', 'i32', 'i64', 'i128', 'isize',
  'u8', 'u16', 'u32', 'u64', 'u128', 'usize',
  'f32', 'f64', 'bool', 'char', 'str', 'String',
  'Option', 'Some', 'None', 'Result', 'Ok', 'Err',
  'Vec', 'HashMap', 'HashSet', 'Box', 'Rc', 'Arc', 'RefCell', 'Mutex',
]);

const TOKEN_REGEX =
  /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:static|[a-z_][a-zA-Z0-9_]*)\b|'(?:\\.|[^'\\])'|\b[a-zA-Z_][a-zA-Z0-9_]*!|\b\d+(?:_\d+)*(?:\.\d+)?(?:[iu](?:8|16|32|64|128|size)|f(?:32|64))?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function tokenizeRust(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let cursor = 0;

  for (const match of code.matchAll(TOKEN_REGEX)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      tokens.push({ kind: 'plain', text: code.slice(cursor, start) });
    }
    const text = match[0];
    let kind: TokenKind = 'plain';

    if (text.startsWith('//')) {
      kind = 'comment';
    } else if (text.startsWith('"')) {
      kind = 'str';
    } else if (text.startsWith("'")) {
      kind = text.endsWith("'") && text.length >= 3 ? 'str' : 'life';
    } else if (text.endsWith('!')) {
      kind = 'macro';
    } else if (/^\d/.test(text)) {
      kind = 'num';
    } else if (RUST_KEYWORDS.has(text)) {
      kind = 'kw';
    } else if (RUST_TYPES.has(text) || /^[A-Z][A-Za-z0-9_]*$/.test(text)) {
      kind = 'type';
    }

    tokens.push({ kind, text });
    cursor = start + text.length;
  }

  if (cursor < code.length) {
    tokens.push({ kind: 'plain', text: code.slice(cursor) });
  }
  return tokens;
}

export function buildPlaygroundUrl(rawCode: string): string {
  const trimmed = rawCode.trim();
  const hasMain = /\bfn\s+main\s*\(/.test(trimmed);
  const runnableCode = hasMain
    ? trimmed
    : `fn main() {\n${trimmed
        .split('\n')
        .map((line) => (line.trim() ? `    ${line}` : ''))
        .join('\n')}\n}`;

  const params = new URLSearchParams({
    version: 'stable',
    mode: 'debug',
    edition: '2024',
    code: runnableCode,
  });
  return `https://play.rust-lang.org/?${params.toString()}`;
}

export function legacyCopyFallback(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    return legacyCopyFallback(text);
  } catch {
    return legacyCopyFallback(text);
  }
}
