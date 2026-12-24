import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  CalendarClock,
  Flame,
  NotebookPen,
  Trash2,
} from 'lucide-react';
import { READY_CHAPTER_COUNT, TOTAL_CHAPTERS } from '../data/physics';
import type { SavedItem, StudyStats } from '../utils/storage';
import { formatLastVisit, loadJournal, saveJournal } from '../utils/storage';

interface HomePageViewProps {
  stats: StudyStats;
  savedItems: SavedItem[];
  onContinuePhysics: () => void;
  onOpenPhysics: () => void;
  onOpenMath: () => void;
  onOpenSaved: () => void;
  onOpenChapter: (chapterNum: number) => void;
}

const DRAFTING_MOTIF = '/src/assets/images/physics_drafting_motif_1797947701466.jpg';

function getDaysUntilExam(): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), 0, 23); // 23 January
  if (today.getTime() > target.getTime()) {
    target = new Date(now.getFullYear() + 1, 0, 23);
  }
  const diffMs = target.getTime() - today.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

export function HomePageView({
  stats,
  savedItems,
  onContinuePhysics,
  onOpenPhysics,
  onOpenMath,
  onOpenSaved,
  onOpenChapter,
}: HomePageViewProps) {
  const [notes, setNotes] = useState<string>(() => loadJournal());
  const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved');
  const [confirmClear, setConfirmClear] = useState(false);
  const [motifFailed, setMotifFailed] = useState(false);
  const saveTimeoutRef = useRef<number | null>(null);

  const accuracy = stats.attempts > 0 ? Math.round((stats.solved / stats.attempts) * 100) : 0;
  const daysLeft = useMemo(() => getDaysUntilExam(), []);
  const lastVisit = useMemo(() => formatLastVisit(stats.prevVisitAt), [stats.prevVisitAt]);

  const savedCounts = useMemo(() => {
    let formulas = 0;
    let problems = 0;
    let practice = 0;
    for (const item of savedItems) {
      if (item.type === 'formula') formulas += 1;
      else if (item.type === 'problem') problems += 1;
      else practice += 1;
    }
    return { formulas, problems, practice };
  }, [savedItems]);

  const recentSaved = useMemo(() => savedItems.slice(0, 3), [savedItems]);

  const handleNotesChange = (val: string) => {
    setNotes(val);
    setConfirmClear(false);
    setSaveState('saving');
    saveJournal(val);
    if (saveTimeoutRef.current !== null) window.clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = window.setTimeout(() => setSaveState('saved'), 450);
  };

  const handleClearNotes = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setNotes('');
    saveJournal('');
    setSaveState('saved');
    setConfirmClear(false);
  };

  const wordsCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-8 view-enter">
      {/* Academic Hero Banner */}
      <section className="sanctuary-card relative overflow-hidden rounded-3xl border border-slate-400/15 bg-[#0D1424]">
        {!motifFailed && (
          <img
            src={DRAFTING_MOTIF}
            alt="Fizika va matematika chizmalari"
            referrerPolicy="no-referrer"
            onError={() => setMotifFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#090E1A]/85 to-[#090E1A]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/90 via-transparent to-[#090E1A]/30"
        />

        <div className="relative z-10 flex flex-col justify-between gap-8 p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-mono tracking-wide text-sky-300">
              Beyond the Boundaries of Knowledge.
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              Infinitium
            </h1>
            <p className="max-w-[60ch] text-sm leading-relaxed text-slate-300 sm:text-base">
              O‘qituvchi va talabalar uchun fizika va matematika bo‘yicha tizimli tushuntirishlar,
              formulalar, M. Usmanov to‘plami masalalari va cheksiz amaliy mashqlar.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onContinuePhysics}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Fizikani davom ettirish (§{stats.lastChapter})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenSaved}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/20 bg-slate-900/65 px-5 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-slate-200/40 hover:bg-slate-800/75 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bookmark className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span className="tabular-nums">Saqlanganlar ({savedItems.length})</span>
              </button>
            </div>
          </div>

          {/* Professional 6-Metric Academic & Activity Strip */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-300/15 pt-6 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                <CalendarClock className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>Oxirgi tashrif</span>
              </dt>
              <dd className="mt-1.5 text-lg font-semibold text-slate-50 tabular-nums leading-tight">
                {lastVisit.primary}
              </dd>
              {lastVisit.secondary && (
                <dd className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                  {lastVisit.secondary}
                </dd>
              )}
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                <Flame className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>Kunlik seriya</span>
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold text-amber-200 tabular-nums leading-tight">
                {stats.streakDays} <span className="text-sm font-normal text-slate-300">kun</span>
              </dd>
              <dd className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                Rekord: {stats.bestStreak} kun
              </dd>
            </div>

            <div>
              <dt className="text-xs text-slate-400">To‘g‘ri javob</dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold text-slate-50 tabular-nums leading-tight">
                {stats.solved}
              </dd>
              <dd className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                {stats.attempts} urinish
              </dd>
            </div>

            <div>
              <dt className="text-xs text-slate-400">Aniqlik</dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold text-emerald-300 tabular-nums leading-tight">
                {accuracy}%
              </dd>
              <dd className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                Umumiy natija
              </dd>
            </div>

            <div>
              <dt className="text-xs text-slate-400">Mavzular</dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold text-sky-300 tabular-nums leading-tight">
                {READY_CHAPTER_COUNT}
              </dd>
              <dd className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                Jami {TOTAL_CHAPTERS} dan
              </dd>
            </div>

            <div>
              <dt className="text-xs text-slate-400">Imtihongacha</dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold text-slate-100 tabular-nums leading-tight">
                {daysLeft === 0 ? 'Bugun' : `${daysLeft}`}
                {daysLeft > 0 && (
                  <span className="ml-1 text-sm font-normal text-slate-300">kun</span>
                )}
              </dd>
              <dd className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                23-yanvar
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Workspace Grid: Saved Overview + Study Notes */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-5 items-stretch">
        {/* Saved Section Summary (3 cols) */}
        <div className="sanctuary-card lg:col-span-3 flex flex-col justify-between rounded-2xl border border-slate-400/15 bg-[#101726]/85 p-6 backdrop-blur-md">
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-slate-400/12 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-slate-50">Saqlanganlar (Saved)</h2>
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  Muhim formulalar, kitob masalalari va qo‘shimcha mashqlarni keyin ko‘rish uchun
                  saqlang.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenSaved}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:border-sky-400/40 hover:bg-sky-500/10 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Barchasi</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-400/12 bg-[#090E1A]/60 p-3.5">
                <dt className="text-xs text-slate-400">Formulalar</dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-sky-300 tabular-nums">
                  {savedCounts.formulas}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-400/12 bg-[#090E1A]/60 p-3.5">
                <dt className="text-xs text-slate-400">Kitob masalalari</dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-emerald-300 tabular-nums">
                  {savedCounts.problems}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-400/12 bg-[#090E1A]/60 p-3.5">
                <dt className="text-xs text-slate-400">Qo‘shimcha mashqlar</dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-amber-200 tabular-nums">
                  {savedCounts.practice}
                </dd>
              </div>
            </dl>

            <div className="mt-5 space-y-2.5">
              {recentSaved.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-400/20 bg-[#090E1A]/45 px-5 py-7 text-center">
                  <p className="text-sm text-slate-300">
                    Hozircha saqlangan formula yoki masala yo‘q.
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Mavzu ichidagi formula yoki masala yonidagi yulduzcha / saqlash tugmasini
                    bosing.
                  </p>
                </div>
              ) : (
                recentSaved.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenChapter(item.chapterNum)}
                    className="flex w-full items-start justify-between gap-3 rounded-xl border border-slate-400/12 bg-[#090E1A]/65 px-4 py-3 text-left transition hover:border-sky-400/35 hover:bg-[#0D1526] cursor-pointer"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-xs font-mono text-sky-300">
                        {item.chapterNum}-§ ·{' '}
                        {item.type === 'formula'
                          ? 'Formula'
                          : item.type === 'problem'
                          ? 'Masala'
                          : 'Qo‘shimcha mashq'}
                      </p>
                      <p
                        className={`truncate text-sm text-slate-100 ${
                          item.type === 'formula' ? 'font-mono' : ''
                        }`}
                      >
                        {item.content}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-400/10 pt-4 text-xs text-slate-400">
            <span>Qo‘shimcha mashqlardan yechilgan</span>
            <span className="font-mono text-slate-200 tabular-nums">{stats.extraSolved} ta</span>
          </div>
        </div>

        {/* Academic Study Notes (2 cols) */}
        <div className="sanctuary-card lg:col-span-2 flex flex-col justify-between rounded-2xl border border-slate-400/15 bg-[#101726]/85 p-6 backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <NotebookPen className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-slate-50">O‘qish qaydlari</h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Dars rejasi, muhim formulalar va takrorlash eslatmalari
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-300/90 whitespace-nowrap">
              {saveState === 'saving' ? 'Saqlanmoqda...' : 'Saqlangan'}
            </span>
          </div>

          <textarea
            value={notes}
            onChange={(e) => handleNotesChange(e.target.value)}
            rows={9}
            aria-label="O‘qish qaydlari"
            placeholder="Dars mavzusi, muhim formulalar, murakkab masalalar bo‘yicha izohlar yoki uyga vazifa eslatmalarini yozing..."
            className="mt-4 flex-1 w-full resize-none rounded-xl border border-slate-400/15 bg-[#090E1A]/80 p-3.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 transition focus:border-sky-400/60 focus:outline-none"
          />

          <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-400 font-mono tabular-nums">
            <span>
              {wordsCount} so‘z · {notes.length} belgi
            </span>
            {notes.length > 0 && (
              <button
                type="button"
                onClick={handleClearNotes}
                className={`inline-flex items-center gap-1 font-sans transition cursor-pointer ${
                  confirmClear ? 'text-rose-300 hover:text-rose-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{confirmClear ? 'Tasdiqlash?' : 'Tozalash'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Subject Modules Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={onOpenPhysics}
          className="sanctuary-card group flex items-center justify-between gap-4 rounded-2xl border border-sky-400/20 bg-[#101726]/80 p-5 text-left transition hover:border-sky-400/45 hover:bg-[#131c30] cursor-pointer"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-50 group-hover:text-white">
                Fizika
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                13 bo‘lim · {TOTAL_CHAPTERS} mavzu (§1–§90) · Tushuntirish, formulalar va mashqlar
              </p>
            </div>
          </div>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-sky-300"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onOpenMath}
          className="sanctuary-card group flex items-center justify-between gap-4 rounded-2xl border border-slate-400/15 bg-[#101726]/65 p-5 text-left transition hover:border-slate-300/35 hover:bg-[#131b2c] cursor-pointer"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-500/15 text-slate-300">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-50 group-hover:text-white">
                Matematika
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Keyingi bosqichda matematika darsligi asosida to‘ldiriladi
              </p>
            </div>
          </div>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-slate-200"
            aria-hidden="true"
          />
        </button>
      </section>
    </div>
  );
}
