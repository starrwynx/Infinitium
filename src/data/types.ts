export interface TheoryCard {
  q: string;
  a: string;
}

export interface PhysicsProblem {
  id: string;
  q: string;
  ans?: number;
  textAns?: string;
  unit?: string;
  hint: string;
  solution?: string;
  tolerance?: number;
}

export interface ChapterContent {
  summary?: string;
  formulas: string[];
  theory: TheoryCard[];
  problems: PhysicsProblem[];
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface BerForHisSolution {
  /** Given known values (e.g. "h = 180 m", "v₀ = 5 m/s") */
  given: string[];
  /** Unknown quantity with question mark (e.g. "L = ?") */
  unknown: string;
  /** Pure algebraic formula(s) only — NO numerical substitutions */
  formulas: string[];
  /** Step-by-step numerical substitutions and intermediate calculations */
  calculations: string[];
  /** Final formatted answer (e.g. "L = 30 m") */
  finalAnswer: string;
}

export interface GeneratedPracticeProblem {
  id: string;
  chapterNum: number;
  difficulty: DifficultyLevel;
  q: string;
  ans: number;
  unit: string;
  tolerance: number;
  hint: string;
  solution: BerForHisSolution;
}
