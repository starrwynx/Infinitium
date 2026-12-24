import type { BerForHisSolution, DifficultyLevel, GeneratedPracticeProblem } from '../../data/types';

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function roundTo(num: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * factor) / factor;
}

/** Format numbers cleanly in Uzbek style (comma for decimals, no trailing zeros) */
export function fmt(num: number, decimals = 2): string {
  const rounded = roundTo(num, decimals);
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace('.', ',');
}

export function makePractice(
  chapterNum: number,
  difficulty: DifficultyLevel,
  q: string,
  ans: number,
  unit: string,
  hint: string,
  solution: BerForHisSolution,
  tolerance?: number
): GeneratedPracticeProblem {
  const id = `gen-${chapterNum}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
  const cleanAns = roundTo(ans, 3);
  const tol = tolerance ?? Math.max(0.02, Math.abs(cleanAns) * 0.02);
  return {
    id,
    chapterNum,
    difficulty,
    q,
    ans: cleanAns,
    unit,
    tolerance: tol,
    hint,
    solution,
  };
}
