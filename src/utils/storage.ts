import type { BerForHisSolution } from '../data/types';

export interface StudyStats {
  solved: number;
  attempts: number;
  solvedProblemIds: string[];
  lastChapter: number;
  mathStreak: number;
  streakDays: number;
  bestStreak: number;
  lastVisitDate: string; // YYYY-MM-DD local date
  lastVisitAt: string; // ISO timestamp of current visit
  prevVisitAt: string | null; // ISO timestamp of previous visit
  extraSolved: number;
}

export type SavedItemType = 'formula' | 'problem' | 'practice';

export interface SavedItem {
  id: string;
  type: SavedItemType;
  chapterNum: number;
  section: string;
  chapterTitle: string;
  title: string;
  content: string;
  hint?: string;
  unit?: string;
  worksheet?: BerForHisSolution;
  savedAt: string;
}

const STATS_KEY = 'kvant_stats_v2';
const JOURNAL_KEY = 'kvant_journal';
const SAVED_KEY = 'kvant_saved_v1';

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function diffDaysBetweenKeys(olderKey: string, newerKey: string): number {
  const [oy, om, od] = olderKey.split('-').map(Number);
  const [ny, nm, nd] = newerKey.split('-').map(Number);
  if ([oy, om, od, ny, nm, nd].some(Number.isNaN)) return 0;
  const older = new Date(oy, om - 1, od);
  const newer = new Date(ny, nm - 1, nd);
  return Math.round((newer.getTime() - older.getTime()) / (1000 * 60 * 60 * 24));
}

const DEFAULT_STATS: StudyStats = {
  solved: 0,
  attempts: 0,
  solvedProblemIds: [],
  lastChapter: 6,
  mathStreak: 0,
  streakDays: 1,
  bestStreak: 1,
  lastVisitDate: getLocalDateKey(),
  lastVisitAt: new Date().toISOString(),
  prevVisitAt: null,
  extraSolved: 0,
};

export function loadStats(): StudyStats {
  const now = new Date();
  const todayKey = getLocalDateKey(now);
  const nowIso = now.toISOString();

  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      const legacy = localStorage.getItem('kvant_stats');
      if (legacy) {
        const parsed = JSON.parse(legacy) as Partial<{ solved: number; attempts: number }>;
        const migrated: StudyStats = {
          ...DEFAULT_STATS,
          solved: typeof parsed.solved === 'number' ? parsed.solved : 0,
          attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
          lastVisitDate: todayKey,
          lastVisitAt: nowIso,
          prevVisitAt: null,
        };
        saveStats(migrated);
        return migrated;
      }
      const initial: StudyStats = {
        ...DEFAULT_STATS,
        lastVisitDate: todayKey,
        lastVisitAt: nowIso,
        prevVisitAt: null,
      };
      saveStats(initial);
      return initial;
    }

    const parsed = JSON.parse(raw) as Partial<StudyStats>;
    const prevDate = typeof parsed.lastVisitDate === 'string' ? parsed.lastVisitDate : '';
    const prevStreak = typeof parsed.streakDays === 'number' && parsed.streakDays >= 1 ? parsed.streakDays : 1;
    const prevBest = typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 1 ? parsed.bestStreak : prevStreak;
    const prevVisitIso = typeof parsed.lastVisitAt === 'string' ? parsed.lastVisitAt : null;

    let streakDays = prevStreak;
    let prevVisitAt = typeof parsed.prevVisitAt === 'string' ? parsed.prevVisitAt : null;

    if (!prevDate) {
      streakDays = 1;
      prevVisitAt = prevVisitIso;
    } else if (prevDate === todayKey) {
      // Keep existing streak; track previous timestamp only if from earlier session (>2 min ago)
      if (prevVisitIso) {
        const deltaMs = now.getTime() - new Date(prevVisitIso).getTime();
        if (deltaMs > 2 * 60 * 1000) {
          prevVisitAt = prevVisitIso;
        }
      }
    } else {
      const daysDiff = diffDaysBetweenKeys(prevDate, todayKey);
      streakDays = daysDiff === 1 ? prevStreak + 1 : 1;
      prevVisitAt = prevVisitIso;
    }

    const bestStreak = Math.max(prevBest, streakDays);

    const updated: StudyStats = {
      solved: typeof parsed.solved === 'number' ? parsed.solved : 0,
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
      solvedProblemIds: Array.isArray(parsed.solvedProblemIds) ? parsed.solvedProblemIds : [],
      lastChapter: typeof parsed.lastChapter === 'number' ? parsed.lastChapter : 6,
      mathStreak: typeof parsed.mathStreak === 'number' ? parsed.mathStreak : 0,
      streakDays,
      bestStreak,
      lastVisitDate: todayKey,
      lastVisitAt: nowIso,
      prevVisitAt,
      extraSolved: typeof parsed.extraSolved === 'number' ? parsed.extraSolved : 0,
    };
    saveStats(updated);
    return updated;
  } catch {
    return {
      ...DEFAULT_STATS,
      lastVisitDate: todayKey,
      lastVisitAt: nowIso,
      prevVisitAt: null,
    };
  }
}

export function saveStats(stats: StudyStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

export function formatLastVisit(iso: string | null): { primary: string; secondary: string } {
  if (!iso) {
    return { primary: 'Birinchi tashrif', secondary: 'Bugun boshlandi' };
  }
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) {
    return { primary: 'Bugun', secondary: '' };
  }

  const now = new Date();
  const dtKey = getLocalDateKey(dt);
  const todayKey = getLocalDateKey(now);
  const days = diffDaysBetweenKeys(dtKey, todayKey);

  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  const timeStr = `${hh}:${mm}`;

  const months = [
    'yan',
    'fev',
    'mar',
    'apr',
    'may',
    'iyn',
    'iyl',
    'avg',
    'sen',
    'okt',
    'noy',
    'dek',
  ];

  if (days === 0) {
    return { primary: 'Bugun', secondary: `soat ${timeStr}` };
  }
  if (days === 1) {
    return { primary: 'Kecha', secondary: `soat ${timeStr}` };
  }
  return {
    primary: `${dt.getDate()}-${months[dt.getMonth()]}`,
    secondary: `soat ${timeStr}`,
  };
}

export function loadJournal(): string {
  try {
    return localStorage.getItem(JOURNAL_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveJournal(text: string): void {
  try {
    localStorage.setItem(JOURNAL_KEY, text);
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSavedItems(): SavedItem[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedItem[]) : [];
  } catch {
    return [];
  }
}

export function saveSavedItems(items: SavedItem[]): void {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function burstConfetti(target: HTMLElement | null): void {
  if (!target) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = target.getBoundingClientRect();
  const colors = ['#38bdf8', '#34d399', '#a5b4fc', '#fbbf24'];
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark-particle';
    spark.style.left = `${cx}px`;
    spark.style.top = `${cy}px`;
    spark.style.backgroundColor = colors[i % colors.length];
    const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
    const distance = 42 + Math.random() * 72;
    spark.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(spark);
    window.setTimeout(() => spark.remove(), 820);
  }
}
