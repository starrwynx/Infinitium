import { DINAMIKA_CHAPTERS } from './chapters/dinamika';
import { ELEKTROSTATIKA_PART1 } from './chapters/elektrostatika1';
import { ELEKTROSTATIKA_PART2 } from './chapters/elektrostatika2';
import { KINEMATIKA_CHAPTERS } from './chapters/kinematika';
import { MOLEKULYAR_PART1 } from './chapters/molekulyar1';
import { MOLEKULYAR_PART2 } from './chapters/molekulyar2';
import { OZGARMAS_TOK_CHAPTERS } from './chapters/ozgarmasTok';
import { STATIKA_CHAPTERS } from './chapters/statika';
import { SUYUQLIK_GAZ_CHAPTERS } from './chapters/suyuqlikGaz';
import { TEBRANISH_CHAPTERS } from './chapters/tebranish';
import type { ChapterContent, PhysicsProblem, TheoryCard } from './types';

export type { ChapterContent, PhysicsProblem, TheoryCard };

export interface ChapterItem {
  num: number;
  title: string;
}

export interface PhysicsSection {
  id: string;
  section: string;
  accent: string;
  chapters: ChapterItem[];
}

export const PHYSICS_ROADMAP: PhysicsSection[] = [
  {
    id: 'kinematika',
    section: 'Kinematika',
    accent: '#38bdf8',
    chapters: [
      { num: 1, title: 'Uzunlik va uning birliklari' },
      { num: 2, title: 'Vaqt va uning birliklari' },
      { num: 3, title: 'Kirish. Mexanikadagi asosiy tushunchalar' },
      { num: 4, title: 'To‘g‘ri chiziqli tekis harakat' },
      { num: 5, title: 'Notekis harakat haqida umumiy tushuncha' },
      { num: 6, title: 'To‘g‘ri chiziqli tekis o‘zgaruvchan harakat' },
      { num: 7, title: 'Jismlarning erkin tushishi' },
      { num: 8, title: 'Aylana bo‘ylab tekis harakat' },
      { num: 9, title: 'Gorizontal otilgan jism harakati' },
      { num: 10, title: 'Standart shakldagi sonlar ustida amallar. Sonlarni yaxlitlash' },
      { num: 11, title: 'Yuza va hajm birliklari' },
    ],
  },
  {
    id: 'dinamika',
    section: 'Dinamika',
    accent: '#fb923c',
    chapters: [
      { num: 12, title: 'Massa va zichlik' },
      { num: 13, title: 'Nyutonning I, II, III qonunlari' },
      { num: 14, title: 'Butun olam tortishish qonuni. Og‘irlik kuchi' },
      { num: 15, title: 'Og‘irlik va yuklanish' },
      { num: 16, title: 'Elastlik kuchi. Guk qonuni' },
      { num: 17, title: 'Ishqalanish kuchlari' },
      { num: 18, title: 'Jism va kuch impulsi. Jismlar sistemasining impulsi' },
      { num: 19, title: 'Impulsning saqlanish qonuni. Reaktiv harakat' },
      { num: 20, title: 'Mexanik ish' },
      { num: 21, title: 'Kinetik va potensial energiya' },
      { num: 22, title: 'Mexanik energiyaning saqlanish qonuni' },
      { num: 23, title: 'Quvvat. Foydali ish koeffitsiyenti (FIK)' },
    ],
  },
  {
    id: 'statika',
    section: 'Statika',
    accent: '#a78bfa',
    chapters: [{ num: 24, title: 'Kuch momenti. Richag' }],
  },
  {
    id: 'suyuqlik-gaz',
    section: 'Suyuqlik va gaz mexanikasi',
    accent: '#2dd4bf',
    chapters: [
      { num: 25, title: 'Bosim va uning o‘lchov birliklari' },
      { num: 26, title: 'Suyuqlik va gazlar uchun Paskal qonuni. Gidravlik press' },
      { num: 27, title: 'Suyuqlikning idish tubiga gidrostatik bosimi' },
      { num: 28, title: 'Atmosfera bosimi' },
      { num: 29, title: 'Arximed kuchi' },
      { num: 30, title: 'Suyuqliklarning trubadagi harakati' },
    ],
  },
  {
    id: 'tebranish',
    section: 'Mexanik tebranish va to‘lqinlar',
    accent: '#f472b6',
    chapters: [
      { num: 31, title: 'Tebranma harakat. Matematik mayatnik' },
      { num: 32, title: 'Prujinali mayatnik' },
      { num: 33, title: 'To‘lqinlar. Tovush to‘lqinlari' },
    ],
  },
  {
    id: 'molekulyar',
    section: 'Molekulyar fizika va termodinamika asoslari',
    accent: '#fbbf24',
    chapters: [
      { num: 34, title: 'Molekulyar kinetik nazariya asoslari' },
      { num: 35, title: 'Ideal gaz molekulyar kinetik nazariyaning asosiy tenglamasi' },
      { num: 36, title: 'Temperatura. Temperaturaning bosimga bog‘liqligi' },
      { num: 37, title: 'Gazlarda temperatura va molekulalar tezligi orasidagi bog‘liqlik' },
      { num: 38, title: 'Klapeyron tenglamasi' },
      { num: 39, title: 'Gaz qonunlari' },
      { num: 40, title: 'Ideal gaz holat tenglamasi' },
      { num: 41, title: 'Bir atomli gazning ichki energiyasi' },
      { num: 42, title: 'Issiqlik miqdori' },
      { num: 43, title: 'Yonilg‘ining yonish issiqligi' },
      { num: 44, title: 'Termodinamikaning birinchi qonuni va uni izojarayonlarga tatbiqi' },
      { num: 45, title: 'Issiqlik dvigatellari. Issiqlik mashinasining FIKi' },
      { num: 46, title: 'Bug‘lanish va kondensatsiya. To‘yingan va to‘yinmagan bug‘' },
      { num: 47, title: 'Havoning nisbiy va absolyut namligi' },
      { num: 48, title: 'Qaynash. Solishtirma bug‘ hosil bo‘lish issiqligi' },
      { num: 49, title: 'Suyuqliklarda sirt taranglik. Xo‘llash' },
      { num: 50, title: 'Kapillyar hodisalar' },
      { num: 51, title: 'Qattiq jismlarning erishi' },
      { num: 52, title: 'Qattiq jismlarning mexanik xossalari' },
    ],
  },
  {
    id: 'elektrostatika',
    section: 'Elektrostatika',
    accent: '#60a5fa',
    chapters: [
      { num: 53, title: 'Atom va uning tarkibi' },
      { num: 54, title: 'Elektr zaryadi. Zaryadning saqlanish qonuni. Zaryadning karraliylik qonuni' },
      { num: 55, title: 'Kulon qonuni. Muhitning nisbiy dielektrik sindiruvchanligi' },
      { num: 56, title: 'Zaryadning sirt zichligi' },
      { num: 57, title: 'Elektr maydon kuchlanganligi. Nuqtaviy zaryadning elektr maydon kuchlanganligi' },
      { num: 58, title: 'Bir jinsli tekis zaryadlangan cheksiz tekislikning elektr maydon kuchlanganligi' },
      { num: 59, title: 'Zaryadlarning o‘zaro ta’sir potensial energiyasi' },
      { num: 60, title: 'Potensial. Nuqtaviy zaryadning potensiali' },
      { num: 61, title: 'Potensiallar ayirmasi. Potensiallar ayirmasi va kuchlanganlik orasidagi bog‘liqlik' },
      { num: 62, title: 'O‘tkazgichning elektr sig‘imi' },
      { num: 63, title: 'Kondensator va uning elektr sig‘imi' },
      { num: 64, title: 'Kondensatorlarni parallel va ketma-ket ulash' },
      { num: 65, title: 'Kondensatorning elektr maydon energiyasi' },
    ],
  },
  {
    id: 'ozgarmas-tok',
    section: 'O‘zgarmas elektr toki',
    accent: '#34d399',
    chapters: [
      { num: 66, title: 'Elektr toki. Tok kuchi va tok zichligi' },
      { num: 67, title: 'Zanjirning bir qismi uchun Om qonuni' },
      { num: 68, title: 'O‘tkazgichning elektr qarshiligi' },
      { num: 69, title: 'O‘tkazgichlarni ketma-ket va parallel ulash' },
      { num: 70, title: 'Joul-Lens qonuni. Elektr tokining ishi va quvvati' },
      { num: 71, title: 'Butun zanjir uchun Om qonuni' },
    ],
  },
  {
    id: 'turli-muhitlar',
    section: 'Turli muhitlarda elektr toki',
    accent: '#c084fc',
    chapters: [
      { num: 72, title: 'Metallarda elektr toki' },
      { num: 73, title: 'Elektrolitlarda elektr toki. Faradeyning birinchi qonuni' },
      { num: 74, title: 'Termoelektron emissiya. Vakuumda elektr toki' },
    ],
  },
  {
    id: 'optika',
    section: 'Geometrik optika',
    accent: '#facc15',
    chapters: [
      { num: 75, title: 'Yorug‘likning to‘g‘ri chiziq bo‘ylab tarqalishi. Yorug‘lik tezligi' },
      { num: 76, title: 'Yorug‘likning qaytish va sinish qonuni. Ko‘zgu' },
      { num: 77, title: 'Yorug‘likning to‘la ichki qaytishi' },
      { num: 78, title: 'Linzalar va ularning optik kuchi' },
      { num: 79, title: 'Linzalarda tasvir yasash' },
      { num: 80, title: 'Linza formulasi' },
    ],
  },
  {
    id: 'nisbiylik',
    section: 'Nisbiylik nazariyasi',
    accent: '#f97316',
    chapters: [
      { num: 81, title: 'Klassik mexanikada tezliklarni qo‘shish' },
      { num: 82, title: 'Relyativistik mexanikada tezliklarni qo‘shish' },
      { num: 83, title: 'Relyativistik mexanikada vaqt va uzunlik qonuni' },
      { num: 84, title: 'Relyativistik mexanikada massa va zichlik qonuni' },
    ],
  },
  {
    id: 'yoruglik-kvanti',
    section: 'Yorug‘lik kvanti',
    accent: '#fb7185',
    chapters: [
      { num: 85, title: 'Fotoeffekt. Fotonlar' },
      { num: 86, title: 'Fotoeffekt uchun Eynshteyn tenglamasi' },
    ],
  },
  {
    id: 'atom-yadro',
    section: 'Atom va yadro fizikasi',
    accent: '#38bdf8',
    chapters: [
      { num: 87, title: 'Atom yadrosining tarkibi. Yadroviy kuchlar' },
      { num: 88, title: 'Radioaktivlik. Radioaktiv aylanishlar' },
      { num: 89, title: 'Radioaktiv yemirilish qonuni' },
      { num: 90, title: 'Yadro reaksiyalari' },
    ],
  },
];

export const CHAPTER_CONTENT: Record<number, ChapterContent> = {
  ...KINEMATIKA_CHAPTERS,
  ...DINAMIKA_CHAPTERS,
  ...STATIKA_CHAPTERS,
  ...SUYUQLIK_GAZ_CHAPTERS,
  ...TEBRANISH_CHAPTERS,
  ...MOLEKULYAR_PART1,
  ...MOLEKULYAR_PART2,
  ...ELEKTROSTATIKA_PART1,
  ...ELEKTROSTATIKA_PART2,
  ...OZGARMAS_TOK_CHAPTERS,
};

export const TOTAL_CHAPTERS = PHYSICS_ROADMAP.reduce(
  (sum, sec) => sum + sec.chapters.length,
  0
);

export const READY_CHAPTER_COUNT = Object.keys(CHAPTER_CONTENT).length;

export function findChapterMeta(num: number): { section: string; title: string; accent: string } {
  for (const sec of PHYSICS_ROADMAP) {
    const found = sec.chapters.find((c) => c.num === num);
    if (found) {
      return { section: sec.section, title: found.title, accent: sec.accent };
    }
  }
  return { section: 'Fizika', title: `Mavzu ${num}`, accent: '#38bdf8' };
}
