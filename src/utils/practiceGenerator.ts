import type { DifficultyLevel, GeneratedPracticeProblem } from '../data/types';
import { generateMechanicsProblem } from './practice/mechanicsGen';
import { generateMktElectroProblem } from './practice/mktElectroGen';

export function generatePracticeProblem(
  chapterNum: number,
  difficulty: DifficultyLevel
): GeneratedPracticeProblem | null {
  if (chapterNum <= 33) {
    return generateMechanicsProblem(chapterNum, difficulty);
  }
  return generateMktElectroProblem(chapterNum, difficulty);
}
