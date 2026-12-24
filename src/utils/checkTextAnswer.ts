const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁻': '-',
  '⁺': '+',
};

const STOP_WORDS = new Set([
  'va',
  'yoki',
  'ham',
  'bu',
  'u',
  'esa',
  'ga',
  'da',
  'dan',
  'ni',
  'ning',
  'bilan',
  'uchun',
  'emas',
  'kerak',
  'mumkin',
  'bo',
  'lib',
  'juda',
  'nisbatan',
  'har',
  'bir',
  'qanday',
  'holatda',
  'tashqi',
]);

const ORDINAL_SYNONYMS: Record<string, string> = {
  birinchi: '1',
  '1-': '1',
  ikkinchi: '2',
  '2-': '2',
  uchinchi: '3',
  '3-': '3',
  tortinchi: '4',
  '4-': '4',
};

function replaceSuperscripts(s: string): string {
  return s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (seq) => {
    let out = '^';
    for (const ch of seq) out += SUPERSCRIPT_MAP[ch] ?? ch;
    return out;
  });
}

function normalizeBase(raw: string): string {
  let s = raw.trim().toLowerCase();
  s = replaceSuperscripts(s);
  s = s
    .replace(/[‘’`ʻʼ´]/g, "'")
    .replace(/[−–—]/g, '-')
    .replace(/[·×*]/g, '*')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/°/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}

function stripParentheticals(s: string): string {
  return s.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
}

function stripListIndices(s: string): string {
  return s.replace(/(^|[;,\s])\d+\s*\)\s*/g, '$1').trim();
}

function joinSpacedThousands(s: string): string {
  return s.replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1');
}

function extractNumbers(raw: string): number[] {
  let s = joinSpacedThousands(stripListIndices(normalizeBase(raw)));
  // Normalize forms like "6*10^-7", "6 * 10 ^ -7", "10^-7", "6*10-7" into e-notation
  s = s.replace(
    /([+-]?\d+(?:\.\d+)?)\s*\*\s*10\s*\^\s*([+-]?\d+)/g,
    (_, coef: string, exp: string) => `${coef}e${exp}`
  );
  s = s.replace(
    /([+-]?\d+(?:\.\d+)?)\s*\*\s*10([+-]\d+)/g,
    (_, coef: string, exp: string) => `${coef}e${exp}`
  );
  s = s.replace(/(^|[^0-9a-z.])10\s*\^\s*([+-]?\d+)/g, '$11e$2');
  // Strip unit powers such as m^2, sm^3, s^-2, mm^-3 so exponents aren't parsed as answer numbers
  s = s.replace(/[a-z]+\s*\^\s*[+-]?\d+/gi, ' ');

  const matches = s.match(/[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi);
  if (!matches) return [];
  return matches.map((m) => Number(m)).filter((n) => Number.isFinite(n));
}

function numbersClose(a: number, b: number, relTol = 0.03): boolean {
  if (a === b) return true;
  if (b === 0) return Math.abs(a) <= 1e-9;
  return Math.abs(a - b) / Math.abs(b) <= relTol;
}

function detectChangeDirection(s: string): 'up' | 'down' | 'same' | null {
  if (s.includes("o'zgar") || s.includes('ozgar') || s.includes('teng')) return 'same';
  if (s.includes('ort') || s.includes('osh') || s.includes('ko\'pay') || s.includes('kopay')) {
    return 'up';
  }
  if (s.includes('kamay') || s.includes('pasay') || s.includes('kichray')) {
    return 'down';
  }
  return null;
}

function detectPolarity(s: string): 'yes' | 'no' | null {
  if (/\b(yo'q|yoq|mumkin emas|bo'lmaydi|bolmaydi|xato)\b/.test(s)) return 'no';
  if (/^\s*ha\b/.test(s) || /\bha,\b/.test(s)) return 'yes';
  return null;
}

function compactAlgebraic(s: string): string {
  return stripParentheticals(normalizeBase(s))
    .replace(/\s+/g, '')
    .replace(/\.+$/g, '');
}

function tryEvalFractionCoeff(s: string): { coeff: number; vars: string } | null {
  const c = compactAlgebraic(s);
  const fracMatch = c.match(/^([+-]?\d+(?:\.\d+)?)([a-z]+)\/(\d+(?:\.\d+)?)$/i);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const vars = fracMatch[2].toLowerCase();
    const den = Number(fracMatch[3]);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return { coeff: num / den, vars };
    }
  }
  const fracMatch2 = c.match(/^([+-]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)([a-z]+)$/i);
  if (fracMatch2) {
    const num = Number(fracMatch2[1]);
    const den = Number(fracMatch2[2]);
    const vars = fracMatch2[3].toLowerCase();
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return { coeff: num / den, vars };
    }
  }
  const simpleMatch = c.match(/^([+-]?\d+(?:\.\d+)?)([a-z]+)$/i);
  if (simpleMatch) {
    const coeff = Number(simpleMatch[1]);
    const vars = simpleMatch[2].toLowerCase();
    if (Number.isFinite(coeff)) return { coeff, vars };
  }
  return null;
}

function tokenizeWords(s: string): string[] {
  const normalized = stripParentheticals(normalizeBase(s))
    .replace(/[^a-z0-9']+/g, ' ')
    .trim();
  if (!normalized) return [];
  return normalized
    .split(/\s+/)
    .map((w) => ORDINAL_SYNONYMS[w] ?? w)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w));
}

export function checkTextAnswer(rawInput: string, expectedRaw: string): boolean {
  const input = normalizeBase(rawInput);
  if (!input) return false;

  const expectedFull = normalizeBase(expectedRaw);
  const expectedCore = stripParentheticals(expectedFull);
  if (!expectedCore) return false;

  // 1. Exact compact match (handles algebraic like "1,3P", "5C", "17C/12", short words)
  const inputCompact = compactAlgebraic(rawInput);
  const expectedCompact = compactAlgebraic(expectedRaw);
  if (inputCompact && expectedCompact && inputCompact === expectedCompact) {
    return true;
  }

  // Also check alternative answers inside parentheses like "(yoki 5R/2)" or "(1,875R)"
  const altMatches = expectedFull.match(/\((?:yoki\s+)?([^)]+)\)/g);
  if (altMatches) {
    for (const alt of altMatches) {
      const inner = alt
        .replace(/^\((?:yoki\s+)?/, '')
        .replace(/\)$/, '')
        .trim();
      const innerCompact = inner.replace(/\s+/g, '').replace(/\.+$/g, '');
      if (innerCompact && inputCompact === innerCompact) return true;
    }
  }

  // 2. Algebraic fraction / coefficient equivalence (e.g. "15R/8" <-> "1,875R", "2,5R" <-> "5R/2")
  const expAlg = tryEvalFractionCoeff(expectedCore);
  const inpAlg = tryEvalFractionCoeff(input);
  if (expAlg && inpAlg && expAlg.vars === inpAlg.vars) {
    if (numbersClose(inpAlg.coeff, expAlg.coeff, 0.03)) return true;
  }

  // 3. Yes / No polarity questions (e.g., §3-1, §13-37, §46-1, §49-14)
  const expPolarity = detectPolarity(expectedCore);
  if (expPolarity) {
    const inpPolarity = detectPolarity(input);
    if (!inpPolarity) return false;
    return inpPolarity === expPolarity;
  }

  // 4. Directional change answers (e.g., "9 marta kamayadi", "4 marta ortadi", "O'zgarmaydi")
  const expDir = detectChangeDirection(expectedCore);
  if (expDir) {
    const inpDir = detectChangeDirection(input);
    if (inpDir !== expDir) return false;
    if (expDir === 'same') return true;
    const expNums = extractNumbers(expectedCore);
    if (expNums.length === 0) return true;
    const inpNums = extractNumbers(input);
    if (inpNums.length === 0) return false;
    return numbersClose(inpNums[0], expNums[0], 0.03);
  }

  // 5. Numeric / scientific / multi-part list answers
  const expNums = extractNumbers(expectedCore);
  const inpNums = extractNumbers(input);
  if (expNums.length > 0 && inpNums.length > 0) {
    // Multi-part list (e.g., "1) 8000 kg; 2) 500 kg; ...")
    if (expNums.length >= 2) {
      if (inpNums.length !== expNums.length) return false;
      return expNums.every((val, idx) => numbersClose(inpNums[idx], val, 0.03));
    }
    // Single number or scientific notation (e.g. "3,56·10⁻⁷ N", "1,067·10⁻²⁵ kg")
    if (inpNums.length === 1 && !expAlg) {
      return numbersClose(inpNums[0], expNums[0], 0.03);
    }
  }

  // 6. Qualitative word / phrase / Roman numeral matching (e.g., "Birinchi nuqta")
  const expTokens = tokenizeWords(expectedCore);
  const inpTokens = tokenizeWords(input);
  if (expTokens.length > 0 && inpTokens.length > 0) {
    const matches = expTokens.filter((et) =>
      inpTokens.some((it) => {
        if (it === et) return true;
        if (et.length >= 5 && it.length >= 4) {
          return it.startsWith(et.slice(0, 4)) || et.startsWith(it.slice(0, 4));
        }
        return false;
      })
    );
    // Single key token or majority match
    if (expTokens.length === 1) return matches.length === 1;
    return matches.length >= Math.min(2, expTokens.length) || matches[0] === expTokens[0];
  }

  return false;
}
