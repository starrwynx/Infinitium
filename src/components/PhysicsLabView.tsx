import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Infinity as InfinityIcon,
  Layers,
  Lightbulb,
  PenLine,
  RotateCcw,
  Search,
  Star,
} from 'lucide-react';
import { buildTopicExplanation } from '../data/chapterNotes';
import {
  CHAPTER_CONTENT,
  PHYSICS_ROADMAP,
  READY_CHAPTER_COUNT,
  TOTAL_CHAPTERS,
  findChapterMeta,
} from '../data/physics';
import type { DifficultyLevel, GeneratedPracticeProblem } from '../data/types';
import { checkTextAnswer } from '../utils/checkTextAnswer';
import { generatePracticeProblem } from '../utils/practiceGenerator';
import type { SavedItem, StudyStats } from '../utils/storage';
import { burstConfetti } from '../utils/storage';
import { BerForHisWorksheet } from './BerForHisWorksheet';

type PracticeTab = 'explain' | 'formulas' | 'problems' | 'extra';
type FilterMode = 'all' | 'pending';

interface PhysicsLabViewProps {
  stats: StudyStats;
  activeChapter: number | null;
  savedItems: SavedItem[];
  onToggleSaved: (item: SavedItem) => void;
  onSelectChapter: (chapterNum: number | null) => void;
  onRecordAttempt: (isCorrect: boolean, problemId?: string, isExtraPractice?: boolean) => void;
}

const DRAFTING_MOTIF = '/src/assets/images/physics_drafting_motif_1797947701466.jpg';

const DIFFICULTY_META: Record<DifficultyLevel, { label: string; desc: string }> = {
  easy: { label: 'Oson', desc: 'Tayyor formulaga qo‘yish' },
  medium: { label: 'O‘rta', desc: 'Birlik almashtirish va ketma-ket hisoblash' },
  hard: { label: 'Qiyin', desc: 'Bir nechta formula va mantiqiy tahlil' },
};

export function PhysicsLabView({
  stats,
  activeChapter,
  savedItems,
  onToggleSaved,
  onSelectChapter,
  onRecordAttempt,
}: PhysicsLabViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [motifFailed, setMotifFailed] = useState(false);

  // Active chapter state
  const [practiceTab, setPracticeTab] = useState<PracticeTab>('explain');
  const [expandedTheory, setExpandedTheory] = useState<Record<number, boolean>>({});

  // Book problem state
  const [problemIdx, setProblemIdx] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [textDraft, setTextDraft] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'ok' | 'bad';
    message: string;
    solution?: string;
  } | null>(null);

  // Extra infinite practice state
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
  const [genProblem, setGenProblem] = useState<GeneratedPracticeProblem | null>(null);
  const [genInput, setGenInput] = useState('');
  const [genShowHint, setGenShowHint] = useState(false);
  const [genWrongCount, setGenWrongCount] = useState(0);
  const [genSolved, setGenSolved] = useState(false);
  const [genFeedback, setGenFeedback] = useState<{
    type: 'ok' | 'bad';
    message: string;
  } | null>(null);

  const savedIdSet = useMemo(() => new Set(savedItems.map((i) => i.id)), [savedItems]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PHYSICS_ROADMAP.map((sec) => {
      const chapters = sec.chapters.filter((ch) => {
        const hasContent = Boolean(CHAPTER_CONTENT[ch.num]);
        if (filterMode === 'pending' && hasContent) return false;
        if (!q) return true;
        return `§${ch.num} ${ch.num}-§ ${ch.title} ${sec.section}`.toLowerCase().includes(q);
      });
      return { ...sec, chapters };
    }).filter((sec) => sec.chapters.length > 0);
  }, [searchQuery, filterMode]);

  const spawnNextExtra = (chapterNum: number, diff: DifficultyLevel) => {
    const next = generatePracticeProblem(chapterNum, diff);
    setGenProblem(next);
    setGenInput('');
    setGenShowHint(false);
    setGenWrongCount(0);
    setGenSolved(false);
    setGenFeedback(null);
  };

  const scrollToTopInstant = () => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  useEffect(() => {
    scrollToTopInstant();
    const raf = window.requestAnimationFrame(scrollToTopInstant);
    if (activeChapter !== null && CHAPTER_CONTENT[activeChapter]) {
      setPracticeTab('explain');
      setExpandedTheory({});
      setProblemIdx(0);
      setAnswerInput('');
      setTextDraft('');
      setShowHint(false);
      setFeedback(null);
      setGenProblem(generatePracticeProblem(activeChapter, difficulty));
      setGenInput('');
      setGenShowHint(false);
      setGenWrongCount(0);
      setGenSolved(false);
      setGenFeedback(null);
    }
    return () => window.cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapter]);

  const openChapter = (num: number) => {
    scrollToTopInstant();
    onSelectChapter(num);
  };

  if (activeChapter !== null) {
    const meta = findChapterMeta(activeChapter);
    const data = CHAPTER_CONTENT[activeChapter];
    const topicExplain = data
      ? buildTopicExplanation(activeChapter, meta.section, meta.title, data)
      : null;

    const currentProblem = data ? data.problems[problemIdx] ?? null : null;
    const isAlreadySolved = currentProblem
      ? stats.solvedProblemIds.includes(currentProblem.id)
      : false;
    const isTextProblem = Boolean(
      currentProblem && currentProblem.ans === undefined && currentProblem.textAns
    );

    const activeGen =
      genProblem && genProblem.chapterNum === activeChapter ? genProblem : null;

    const switchTab = (tab: PracticeTab) => {
      setPracticeTab(tab);
      if (tab === 'extra' && (!genProblem || genProblem.chapterNum !== activeChapter)) {
        spawnNextExtra(activeChapter, difficulty);
      }
      if (window.scrollY > 180) {
        scrollToTopInstant();
      }
    };

    const resetProblemState = (idx: number) => {
      setProblemIdx(idx);
      setAnswerInput('');
      setTextDraft('');
      setShowHint(false);
      setFeedback(null);
    };

    const handleStepProblem = (dir: number) => {
      if (!data || data.problems.length === 0) return;
      const len = data.problems.length;
      resetProblemState((problemIdx + dir + len) % len);
    };

    const handleCheckPhysics = (submitBtn?: HTMLElement | null) => {
      if (!currentProblem || currentProblem.ans === undefined) return;
      const raw = answerInput.trim().replace(/\s+/g, '').replace(',', '.');
      const val = parseFloat(raw);

      if (Number.isNaN(val)) {
        setFeedback({
          type: 'bad',
          message: 'Iltimos, sonli javob kiriting (masalan: 3,5 yoki 12).',
        });
        return;
      }

      const expected = currentProblem.ans;
      const tol =
        currentProblem.tolerance ?? Math.max(0.02, Math.abs(expected) * 0.015);
      const isCorrect = Math.abs(val - expected) <= tol;
      onRecordAttempt(isCorrect, isCorrect ? currentProblem.id : undefined, false);

      if (isCorrect) {
        const unitLabel = currentProblem.unit ? ` ${currentProblem.unit}` : '';
        setFeedback({
          type: 'ok',
          message: `Barakalla! To‘g‘ri javob: ${String(expected).replace('.', ',')}${unitLabel}`,
          solution: currentProblem.solution,
        });
        burstConfetti(submitBtn ?? null);
      } else {
        setFeedback({
          type: 'bad',
          message: 'Xato. Qaytadan urinib ko‘ring yoki “Yordam” tugmasini bosing.',
        });
      }
    };

    const handleCheckTextProblem = (submitBtn?: HTMLElement | null) => {
      if (!currentProblem || !currentProblem.textAns) return;
      if (!textDraft.trim()) {
        setFeedback({
          type: 'bad',
          message: 'Iltimos, avval javobingizni yozing.',
        });
        return;
      }

      const isCorrect = checkTextAnswer(textDraft, currentProblem.textAns);
      onRecordAttempt(isCorrect, isCorrect ? currentProblem.id : undefined, false);

      if (isCorrect) {
        setFeedback({
          type: 'ok',
          message: `Barakalla! To‘g‘ri javob: ${currentProblem.textAns}`,
          solution: currentProblem.solution,
        });
        burstConfetti(submitBtn ?? null);
      } else {
        setFeedback({
          type: 'bad',
          message: 'Xato. Qaytadan urinib ko‘ring yoki “Yordam” tugmasini bosing.',
        });
      }
    };

    const handleCheckExtra = (submitBtn?: HTMLElement | null) => {
      if (!activeGen) return;
      const raw = genInput.trim().replace(/\s+/g, '').replace(',', '.');
      const val = parseFloat(raw);

      if (Number.isNaN(val)) {
        setGenFeedback({
          type: 'bad',
          message: 'Iltimos, sonli javob kiriting (masalan: 30 yoki 3,5).',
        });
        return;
      }

      const isCorrect = Math.abs(val - activeGen.ans) <= activeGen.tolerance;
      onRecordAttempt(isCorrect, undefined, true);

      if (isCorrect) {
        setGenSolved(true);
        setGenFeedback({
          type: 'ok',
          message: `Barakalla! To‘g‘ri javob: ${activeGen.solution.finalAnswer}`,
        });
        burstConfetti(submitBtn ?? null);
      } else {
        const nextWrong = genWrongCount + 1;
        setGenWrongCount(nextWrong);
        if (nextWrong >= 2) {
          setGenFeedback({
            type: 'bad',
            message:
              'Bu safar bo‘lmadi (2 marta xato). Pastdagi Ber | For | His yechimini diqqat bilan ko‘rib chiqing.',
          });
        } else {
          setGenFeedback({
            type: 'bad',
            message:
              'Bu safar bo‘lmadi. Yana bir marta urinib ko‘ring — xohlasangiz “Yordam” tugmasidan foydalaning.',
          });
        }
      }
    };

    const toggleSaveKeyFormula = (formula: string, idx: number) => {
      const id = `keyformula:${activeChapter}:${idx}`;
      onToggleSaved({
        id,
        type: 'formula',
        chapterNum: activeChapter,
        section: meta.section,
        chapterTitle: meta.title,
        title: `${activeChapter}-§ · Asosiy formula ${idx + 1}`,
        content: formula,
        savedAt: new Date().toISOString(),
      });
    };

    const toggleSaveFormula = (formula: string, idx: number) => {
      const id = `formula:${activeChapter}:${idx}`;
      onToggleSaved({
        id,
        type: 'formula',
        chapterNum: activeChapter,
        section: meta.section,
        chapterTitle: meta.title,
        title: `${activeChapter}-§ · Formula ${idx + 1}`,
        content: formula,
        savedAt: new Date().toISOString(),
      });
    };

    const toggleSaveProblem = () => {
      if (!currentProblem) return;
      const id = `problem:${currentProblem.id}`;
      onToggleSaved({
        id,
        type: 'problem',
        chapterNum: activeChapter,
        section: meta.section,
        chapterTitle: meta.title,
        title: `${activeChapter}-§ · ${problemIdx + 1}-masala`,
        content: currentProblem.q,
        hint: currentProblem.hint,
        unit: currentProblem.unit,
        savedAt: new Date().toISOString(),
      });
    };

    const toggleSaveExtra = () => {
      if (!activeGen) return;
      const id = `practice:${activeGen.id}`;
      onToggleSaved({
        id,
        type: 'practice',
        chapterNum: activeChapter,
        section: meta.section,
        chapterTitle: meta.title,
        title: `${activeChapter}-§ · Qo‘shimcha mashq (${DIFFICULTY_META[activeGen.difficulty].label})`,
        content: activeGen.q,
        hint: activeGen.hint,
        unit: activeGen.unit,
        worksheet: activeGen.solution,
        savedAt: new Date().toISOString(),
      });
    };

    const currentProblemSaved = currentProblem
      ? savedIdSet.has(`problem:${currentProblem.id}`)
      : false;
    const currentExtraSaved = activeGen ? savedIdSet.has(`practice:${activeGen.id}`) : false;
    const showExtraSolution = genSolved || genWrongCount >= 2;

    const sidebarTabs: {
      id: PracticeTab;
      label: string;
      icon: typeof BookOpen;
    }[] = [
      { id: 'explain', label: 'Tushuntirish', icon: BookOpen },
      { id: 'formulas', label: 'Formulalar', icon: Layers },
      {
        id: 'problems',
        label: data ? `Masalalar (${data.problems.length})` : 'Masalalar',
        icon: PenLine,
      },
      { id: 'extra', label: 'Qo‘shimcha mashqlar', icon: InfinityIcon },
    ];

    const anyTheoryOpen = Object.values(expandedTheory).some(Boolean);

    return (
      <div key={activeChapter} className="space-y-6 view-enter">
        {/* Back bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectChapter(null)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#101726]/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-300/40 hover:bg-slate-800/60 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Mundarijaga qaytish</span>
          </button>

          <div className="text-xs font-mono text-slate-400">
            {meta.section} · {activeChapter}-§
          </div>
        </div>

        {/* Topic Title Header */}
        <div className="border-b border-slate-400/12 pb-4">
          <p className="text-xs font-mono text-sky-300">
            {meta.section} · {activeChapter}-§
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
            {meta.title}
          </h1>
        </div>

        {!data ? (
          <section className="rounded-2xl border border-slate-400/15 bg-[#101726]/85 py-16 px-6 text-center">
            <p className="text-lg font-medium text-slate-100">
              Bu mavzu mundarijada tayyor turibdi.
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
              Kitobning qolgan qismini (§71–§90) qo‘shganimizdan so‘ng bu mavzuning tushuntirishi,
              masalalari va cheksiz mashqlari shu yerda ochiladi.
            </p>
          </section>
        ) : (
          /* Sidebar + Main Content Layout matching visual reference */
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)] items-start">
            {/* Left Vertical Navigation Rail */}
            <aside className="flex flex-row gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0 lg:sticky lg:top-24">
              {sidebarTabs.map(({ id, label, icon: Icon }) => {
                const isActive = practiceTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => switchTab(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-left text-sm font-medium transition whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'border-sky-400/60 bg-sky-500 text-slate-950 font-semibold'
                        : 'border-slate-400/15 bg-[#101726]/85 text-slate-300 hover:border-slate-300/35 hover:text-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Right Main Panel */}
            <section className="sanctuary-card min-w-0 rounded-2xl border border-slate-400/15 bg-[#101726]/90 p-6 sm:p-8 backdrop-blur-md">
              {/* TAB 1: TUSHUNTIRISH + NAZARIY SAVOLLAR ACCORDION */}
              {practiceTab === 'explain' && topicExplain && (
                <div key="tab-explain" className="space-y-8 panel-enter">
                  <div className="space-y-5">
                    <h2 className="text-xl font-semibold text-slate-50">
                      Qisqacha tushuntirish
                    </h2>

                    <p className="text-sm sm:text-base leading-relaxed text-slate-200 max-w-3xl">
                      {topicExplain.explanation}
                    </p>

                    {/* Separate University-Style Square Formula Boxes */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Asosiy formulalar
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {topicExplain.keyFormulas.map((formula, idx) => {
                          const isSaved = savedIdSet.has(`keyformula:${activeChapter}:${idx}`);
                          return (
                            <div
                              key={idx}
                              className="formula-square flex min-h-[4.25rem] items-center justify-between gap-3 rounded-sm border-2 border-sky-400/55 bg-[#0A1629] px-4 py-3"
                            >
                              <span className="font-mono text-sm font-semibold leading-snug text-sky-100 whitespace-pre-line break-words">
                                {formula}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleSaveKeyFormula(formula, idx)}
                                aria-pressed={isSaved}
                                aria-label={
                                  isSaved
                                    ? 'Formulani saqlanganlardan olish'
                                    : 'Formulani saqlash'
                                }
                                title={isSaved ? 'Saqlangan' : 'Saqlash'}
                                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-all duration-200 active:scale-95 cursor-pointer ${
                                  isSaved
                                    ? 'border-amber-400/65 bg-amber-400/15 text-amber-300'
                                    : 'border-slate-400/20 bg-[#090E1A]/80 text-slate-400 hover:border-amber-300/55 hover:text-amber-200'
                                }`}
                              >
                                <Star
                                  className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-300' : ''}`}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* SI Units Tip Callout */}
                    <div className="flex items-start gap-3 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-3.5 text-sm text-amber-100">
                      <Lightbulb
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed">{topicExplain.tip}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => switchTab('problems')}
                        className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                      >
                        <span>Masalalarga o‘tish</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => switchTab('extra')}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#090E1A]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/45 hover:text-sky-100 whitespace-nowrap cursor-pointer"
                      >
                        <InfinityIcon className="h-4 w-4 text-sky-300" aria-hidden="true" />
                        <span>Qo‘shimcha mashqlar</span>
                      </button>
                    </div>
                  </div>

                  {/* Theory Q&A Accordion inside Tushuntirish */}
                  <div className="border-t border-slate-400/15 pt-7 space-y-4">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-50">
                          Nazariy savollar va javoblar
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">
                          Avval o‘zingiz javob berib ko‘ring, keyin savolni bosib javobni tekshiring.
                        </p>
                      </div>

                      {data.theory.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (anyTheoryOpen) {
                              setExpandedTheory({});
                            } else {
                              const all: Record<number, boolean> = {};
                              data.theory.forEach((_, idx) => {
                                all[idx] = true;
                              });
                              setExpandedTheory(all);
                            }
                          }}
                          className="text-xs font-medium text-sky-300 hover:text-sky-200 transition cursor-pointer whitespace-nowrap"
                        >
                          {anyTheoryOpen ? 'Barchasini yopish' : 'Barchasini ochish'}
                        </button>
                      )}
                    </div>

                    {data.theory.length === 0 ? (
                      <p className="text-sm text-slate-400">
                        Bu mavzu uchun nazariy savollar kiritilmagan.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {data.theory.map((card, idx) => {
                          const isOpen = Boolean(expandedTheory[idx]);
                          return (
                            <div
                              key={idx}
                              className={`rounded-xl border transition-colors ${
                                isOpen
                                  ? 'border-sky-400/35 bg-[#0B1222]'
                                  : 'border-slate-400/15 bg-[#090E1A]/80 hover:border-slate-300/30'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedTheory((prev) => ({ ...prev, [idx]: !prev[idx] }))
                                }
                                aria-expanded={isOpen}
                                className="flex w-full items-start gap-2.5 px-4 py-3.5 text-left text-sm sm:text-[15px] font-medium text-slate-100 cursor-pointer"
                              >
                                <ChevronRight
                                  className={`mt-0.5 h-4 w-4 shrink-0 text-sky-300 transition-transform duration-300 ${
                                    isOpen ? 'rotate-90' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="leading-snug">
                                  <span className="font-mono text-sky-300 mr-1.5">
                                    {idx + 1}.
                                  </span>
                                  {card.q}
                                </span>
                              </button>

                              <div className="accordion-body" data-open={isOpen ? 'true' : 'false'}>
                                <div>
                                  <div className="border-t border-slate-400/12 px-4 py-3.5 pl-10">
                                    <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/[0.06] px-3.5 py-2.5 text-sm leading-relaxed text-emerald-100/95">
                                      {card.a}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: FORMULALAR */}
              {practiceTab === 'formulas' && (
                <div key="tab-formulas" className="space-y-4 panel-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-xl font-semibold text-slate-50">Mavzu formulalari</h2>
                      <p className="mt-0.5 text-sm text-slate-400">
                        Kerakli formulani yulduzcha orqali “Saved” bo‘limiga saqlab qo‘yishingiz
                        mumkin.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {data.formulas.map((formula, idx) => {
                      const isSaved = savedIdSet.has(`formula:${activeChapter}:${idx}`);
                      return (
                        <div
                          key={idx}
                          className="flex items-start justify-between gap-3 rounded-xl border border-slate-400/15 bg-[#090E1A]/80 px-4 py-4"
                        >
                          <div className="font-mono text-sm text-sky-100 whitespace-pre-line leading-relaxed">
                            {formula}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSaveFormula(formula, idx)}
                            aria-pressed={isSaved}
                            aria-label={isSaved ? 'Saqlanganlardan olish' : 'Formulani saqlash'}
                            title={isSaved ? 'Saqlangan' : 'Saqlash'}
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition cursor-pointer ${
                              isSaved
                                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                                : 'border-slate-400/15 text-slate-400 hover:border-amber-300/45 hover:text-amber-200'
                            }`}
                          >
                            <Star
                              className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-300' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: KITOB MASALALARI (No cheat "Javobni ko'rish" button!) */}
              {practiceTab === 'problems' &&
                (data.problems.length === 0 ? (
                  <div className="py-12 text-center text-sm text-slate-400 space-y-3">
                    <p>Bu mavzuda kitob bo‘yicha faqat nazariy savollar mavjud.</p>
                    <button
                      type="button"
                      onClick={() => switchTab('extra')}
                      className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200 font-medium cursor-pointer"
                    >
                      <span>Qo‘shimcha mashqlarga o‘tish</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  currentProblem && (
                    <div key="tab-problems" className="space-y-6 panel-enter">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3 text-xs font-mono text-slate-400 tabular-nums">
                          <span className="text-sky-300">
                            Masala {problemIdx + 1} / {data.problems.length}
                          </span>
                          {isAlreadySolved && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-emerald-300">
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Yechilgan</span>
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Numbered problem selector */}
                      <div
                        className="flex max-h-28 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-slate-400/12 bg-[#090E1A]/55 p-2.5"
                        aria-label="Masala tanlash"
                      >
                        {data.problems.map((p, idx) => {
                          const solved = stats.solvedProblemIds.includes(p.id);
                          const isCurrent = idx === problemIdx;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => resetProblemState(idx)}
                              aria-label={`${idx + 1}-masala${solved ? ' (yechilgan)' : ''}`}
                              aria-current={isCurrent ? 'true' : undefined}
                              className={`h-7 min-w-[2rem] rounded-md px-1.5 text-xs font-mono tabular-nums transition cursor-pointer ${
                                isCurrent
                                  ? 'bg-sky-400 text-slate-950 font-semibold'
                                  : solved
                                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 hover:bg-emerald-500/30'
                                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700 hover:text-slate-100'
                              }`}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>

                      {/* Problem Statement Card */}
                      <div
                        key={currentProblem.id}
                        className="problem-enter rounded-xl border border-slate-400/15 bg-[#090E1A]/85 p-5"
                      >
                        <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-50 whitespace-pre-line">
                          {currentProblem.q}
                        </p>
                      </div>

                      {isTextProblem ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const submitBtn = e.currentTarget.querySelector(
                              'button[type="submit"]'
                            ) as HTMLElement | null;
                            handleCheckTextProblem(submitBtn);
                          }}
                          className="space-y-3 max-w-2xl"
                        >
                          <textarea
                            rows={3}
                            value={textDraft}
                            onChange={(e) => setTextDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                                e.preventDefault();
                                handleCheckTextProblem();
                              }
                            }}
                            placeholder="Javobingizni shu yerga yozing (masalan: Ha, 3,56·10⁻⁷ N yoki 1) ...; 2) ...)..."
                            aria-label="Javobingiz"
                            className="w-full rounded-xl border border-slate-400/20 bg-[#090E1A]/85 p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                          />

                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="submit"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                            >
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>Tekshirish</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowHint((h) => !h)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/20 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:border-slate-300/40 hover:text-slate-100 whitespace-nowrap cursor-pointer"
                            >
                              <Lightbulb className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                              <span>{showHint ? 'Yordamni yopish' : 'Yordam'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={toggleSaveProblem}
                              aria-pressed={currentProblemSaved}
                              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                                currentProblemSaved
                                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                                  : 'border-slate-400/20 text-slate-300 hover:border-amber-300/40 hover:text-amber-100'
                              }`}
                            >
                              <Star
                                className={`h-3.5 w-3.5 ${currentProblemSaved ? 'fill-amber-300' : ''}`}
                                aria-hidden="true"
                              />
                              <span>{currentProblemSaved ? 'Saqlangan' : 'Saqlash'}</span>
                            </button>
                          </div>
                        </form>
                      ) : (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const submitBtn = e.currentTarget.querySelector(
                              'button[type="submit"]'
                            ) as HTMLElement | null;
                            handleCheckPhysics(submitBtn);
                          }}
                          className="space-y-3 max-w-2xl"
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={answerInput}
                              onChange={(e) => setAnswerInput(e.target.value)}
                              placeholder={
                                currentProblem.unit
                                  ? `Javob (${currentProblem.unit})...`
                                  : 'Javob...'
                              }
                              aria-label={
                                currentProblem.unit
                                  ? `Javobni ${currentProblem.unit} birligida kiriting`
                                  : 'Sonli javob kiriting'
                              }
                              className="min-w-[200px] flex-1 rounded-xl border border-slate-400/20 bg-[#090E1A]/85 px-4 py-2.5 text-sm font-mono text-slate-50 placeholder:text-slate-500 placeholder:font-sans focus:border-sky-400 focus:outline-none"
                            />
                            {currentProblem.unit && (
                              <span className="font-mono text-sm text-slate-400">
                                {currentProblem.unit}
                              </span>
                            )}
                            <button
                              type="submit"
                              className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                            >
                              Tekshirish
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setShowHint((h) => !h)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/20 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-300/40 hover:text-slate-100 whitespace-nowrap cursor-pointer"
                            >
                              <Lightbulb className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                              <span>{showHint ? 'Yordamni yopish' : 'Yordam'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={toggleSaveProblem}
                              aria-pressed={currentProblemSaved}
                              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                                currentProblemSaved
                                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                                  : 'border-slate-400/20 text-slate-300 hover:border-amber-300/40 hover:text-amber-100'
                              }`}
                            >
                              <Star
                                className={`h-3.5 w-3.5 ${currentProblemSaved ? 'fill-amber-300' : ''}`}
                                aria-hidden="true"
                              />
                              <span>{currentProblemSaved ? 'Saqlangan' : 'Saqlash'}</span>
                            </button>
                          </div>
                        </form>
                      )}

                      {showHint && (
                        <div className="soft-reveal max-w-2xl rounded-xl border border-dashed border-indigo-400/40 bg-[#090E1A]/75 px-4 py-3 font-mono text-sm text-indigo-200">
                          Maslahat: {currentProblem.hint}
                        </div>
                      )}

                      {feedback && (
                        <div
                          role="status"
                          className={`soft-reveal max-w-2xl rounded-xl border px-4 py-3.5 text-sm ${
                            feedback.type === 'ok'
                              ? 'border-emerald-400/40 bg-emerald-500/12 text-emerald-100'
                              : 'border-rose-400/40 bg-rose-500/12 text-rose-100'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            {feedback.type === 'ok' ? (
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                                aria-hidden="true"
                              />
                            ) : (
                              <AlertCircle
                                className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                                aria-hidden="true"
                              />
                            )}
                            <div className="space-y-1">
                              <p className="font-medium">{feedback.message}</p>
                              {feedback.solution && (
                                <p className="font-mono text-xs text-emerald-200/90">
                                  Yechim: {feedback.solution}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Comfortable Oldingi / Keyingi controls directly below Yordam, Saqlash & feedback */}
                      <div className="flex flex-wrap items-center gap-3 max-w-2xl border-t border-slate-400/12 pt-4">
                        <button
                          type="button"
                          onClick={() => handleStepProblem(-1)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-[#090E1A]/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-sky-400/50 hover:bg-slate-800/75 hover:text-white active:scale-[0.97] cursor-pointer whitespace-nowrap"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Oldingi</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStepProblem(1)}
                          className="inline-flex items-center gap-2 rounded-xl bg-sky-500/90 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-sky-400 active:scale-[0.97] cursor-pointer whitespace-nowrap"
                        >
                          <span>Keyingi</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )
                ))}

              {/* TAB 4: QO'SHIMCHA MASHQLAR (Infinite Generator + 2-strike Ber | For | His) */}
              {practiceTab === 'extra' && activeGen && (
                <div key="tab-extra" className="space-y-6 panel-enter">
                  {/* Difficulty Selector */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((lvl) => {
                          const active = difficulty === lvl;
                          return (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => {
                                setDifficulty(lvl);
                                spawnNextExtra(activeChapter, lvl);
                              }}
                              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'border-sky-400 bg-sky-500 text-slate-950'
                                  : 'border-sky-400/35 bg-transparent text-slate-200 hover:border-sky-400/70 hover:bg-sky-500/10'
                              }`}
                            >
                              {DIFFICULTY_META[lvl].label}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-slate-400">
                        {DIFFICULTY_META[difficulty].desc} · Cheksiz yangi masalalar
                      </p>
                    </div>

                    {genWrongCount > 0 && !genSolved && (
                      <span className="font-mono text-xs text-amber-200 tabular-nums">
                        Urinish: {Math.min(genWrongCount, 2)} / 2
                      </span>
                    )}
                  </div>

                  {/* Generated Problem Statement */}
                  <div
                    key={activeGen.id}
                    className="problem-enter rounded-xl border border-slate-400/15 bg-[#090E1A]/90 p-5"
                  >
                    <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-50">
                      {activeGen.q}
                    </p>
                  </div>

                  {/* Answer Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const submitBtn = e.currentTarget.querySelector(
                        'button[type="submit"]'
                      ) as HTMLElement | null;
                      handleCheckExtra(submitBtn);
                    }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={genInput}
                        onChange={(e) => setGenInput(e.target.value)}
                        placeholder="Javobingiz"
                        aria-label={`Javobingiz (${activeGen.unit || 'son'})`}
                        className="min-w-[200px] flex-1 rounded-xl border border-slate-400/20 bg-[#090E1A]/85 px-4 py-2.5 text-sm font-mono text-slate-50 placeholder:text-slate-500 placeholder:font-sans focus:border-sky-400 focus:outline-none"
                      />
                      {activeGen.unit && (
                        <span className="font-mono text-sm text-slate-300">{activeGen.unit}</span>
                      )}
                      <button
                        type="submit"
                        className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                      >
                        Tekshirish
                      </button>
                    </div>

                    {/* Feedback Message */}
                    {genFeedback && (
                      <div
                        role="status"
                        className={`soft-reveal space-y-1 text-sm ${
                          genFeedback.type === 'ok' ? 'text-emerald-300' : 'text-rose-400'
                        }`}
                      >
                        <p className="font-semibold flex items-center gap-1.5">
                          {genFeedback.type === 'ok' ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{genFeedback.message}</span>
                        </p>
                        {genFeedback.type === 'bad' && (
                          <p className="text-xs text-slate-400">
                            Hech qisi yo‘q! Har bir xato mavzuni chuqurroq tushunishga yordam
                            beradi.
                          </p>
                        )}
                      </div>
                    )}

                    {/* Action Controls (NO Javobni ko'rish button!) */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setGenShowHint((h) => !h)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/20 bg-slate-800/45 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-300/40 hover:bg-slate-800/80 whitespace-nowrap cursor-pointer"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                        <span>{genShowHint ? 'Yordamni yopish' : 'Yordam'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={toggleSaveExtra}
                        aria-pressed={currentExtraSaved}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                          currentExtraSaved
                            ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                            : 'border-slate-400/20 bg-slate-800/45 text-slate-200 hover:border-amber-300/40 hover:text-amber-100'
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${currentExtraSaved ? 'fill-amber-300' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{currentExtraSaved ? 'Saqlangan' : 'Saqlash'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setGenInput('');
                          setGenFeedback(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/20 bg-slate-800/45 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-300/40 hover:bg-slate-800/80 whitespace-nowrap cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Qayta urinish</span>
                      </button>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => spawnNextExtra(activeChapter, difficulty)}
                        className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                      >
                        <span>Keyingi masala</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>

                  {/* Hint Box */}
                  {genShowHint && (
                    <div className="soft-reveal rounded-xl border border-dashed border-indigo-400/40 bg-[#090E1A]/75 px-4 py-3 font-mono text-sm text-indigo-200">
                      Maslahat: {activeGen.hint}
                    </div>
                  )}

                  {/* Strict 3-Column Ber | For | His Worksheet (revealed after 2 wrong attempts or correct answer) */}
                  {showExtraSolution && (
                    <div className="soft-reveal">
                      <BerForHisWorksheet
                        problemText={activeGen.q}
                        solution={activeGen.solution}
                      />
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 view-enter">
      {/* Fizika Module Banner */}
      <section className="sanctuary-card relative overflow-hidden rounded-3xl border border-slate-400/15 bg-[#0D1424]">
        {!motifFailed && (
          <img
            src={DRAFTING_MOTIF}
            alt="Orbital va tebranma harakat chizmalari"
            referrerPolicy="no-referrer"
            onError={() => setMotifFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#090E1A]/85 to-[#090E1A]/60"
        />

        <div className="relative z-10 flex flex-col gap-6 p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono text-slate-400 tabular-nums">
              13 bo‘lim · {TOTAL_CHAPTERS} mavzu (§1–§90) · {READY_CHAPTER_COUNT} mavzu
            </p>
            <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Fizika</h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              M. Usmanov to‘plami mundarijasi bo‘yicha xarita. Har bir mavzuni ochib tushuntirish,
              nazariy savollar, formulalar, kitob masalalari va cheksiz qo‘shimcha mashqlar bilan
              ishlashingiz mumkin.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-[340px] lg:flex-col">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mavzu qidirish (Nyuton, Erkin tushish)..."
                aria-label="Mavzu qidirish"
                className="w-full rounded-xl border border-slate-400/20 bg-[#090E1A]/85 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-400/15 bg-[#090E1A]/80 p-1 self-start">
              {(
                [
                  ['all', 'Hammasi'],
                  ['pending', 'Mundarija'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilterMode(mode)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    filterMode === mode
                      ? 'bg-sky-500/20 text-sky-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Sections */}
      {filteredSections.length === 0 ? (
        <div className="rounded-2xl border border-slate-400/15 bg-[#101726]/70 py-14 text-center">
          <p className="text-slate-300">“{searchQuery}” bo‘yicha mavzu topilmadi.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilterMode('all');
            }}
            className="mt-3 text-sm font-medium text-sky-300 hover:text-sky-200 cursor-pointer"
          >
            Filtrni tozalash
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredSections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-slate-400/12 pb-2.5">
                <h2 className="text-lg font-semibold text-slate-100">{sec.section}</h2>
                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  {sec.chapters.length} mavzu
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sec.chapters.map((ch) => {
                  const content = CHAPTER_CONTENT[ch.num];
                  const ready = Boolean(content);
                  const solvedInChapter = content
                    ? content.problems.filter((p) => stats.solvedProblemIds.includes(p.id)).length
                    : 0;

                  return (
                    <button
                      key={ch.num}
                      type="button"
                      onClick={() => openChapter(ch.num)}
                      className={`sanctuary-card group flex h-full flex-col justify-between gap-2.5 rounded-xl border p-4 text-left cursor-pointer hover:-translate-y-0.5 ${
                        ready
                          ? 'border-emerald-400/25 bg-[#101726]/90 hover:border-emerald-300/50 hover:bg-[#141d30]'
                          : 'border-slate-400/12 bg-[#101726]/55 hover:border-slate-300/30 hover:bg-[#131b2c]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2 text-xs font-mono tabular-nums">
                        <span className={ready ? 'text-sky-300' : 'text-slate-400'}>
                          {ch.num}-§
                        </span>
                        <span className={ready ? 'text-emerald-300' : 'text-slate-500'}>
                          {ready
                            ? solvedInChapter > 0
                              ? `${solvedInChapter}/${content.problems.length} yechildi`
                              : `${content.problems.length} masala`
                            : 'Mundarija'}
                        </span>
                      </div>

                      <span className="text-sm font-medium leading-snug text-slate-100 group-hover:text-white">
                        {ch.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
