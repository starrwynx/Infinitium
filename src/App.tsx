import { useState } from 'react';
import { Bookmark, Home } from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { CursorGlow } from './components/CursorGlow';
import { HomePageView } from './components/HomePageView';
import { MathArenaView } from './components/MathArenaView';
import { PhysicsAmbientCanvas } from './components/PhysicsAmbientCanvas';
import { PhysicsLabView } from './components/PhysicsLabView';
import { SavedView } from './components/SavedView';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import type { SavedItem, StudyStats } from './utils/storage';
import {
  loadSavedItems,
  loadStats,
  saveSavedItems,
  saveStats,
} from './utils/storage';

type ViewId = 'home' | 'physics' | 'math' | 'saved';

export default function App() {
  const [view, setView] = useState<ViewId>('home');
  const [activeChapter, setActiveChapter] = useState<number | null>(null);
  const [stats, setStats] = useState<StudyStats>(() => loadStats());
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => loadSavedItems());

  const updateStats = (updater: (prev: StudyStats) => StudyStats) => {
    setStats((prev) => {
      const next = updater(prev);
      saveStats(next);
      return next;
    });
  };

  const handleToggleSaved = (item: SavedItem) => {
    setSavedItems((prev) => {
      const exists = prev.some((s) => s.id === item.id);
      const next = exists ? prev.filter((s) => s.id !== item.id) : [item, ...prev];
      saveSavedItems(next);
      return next;
    });
  };

  const handleRemoveSaved = (id: string) => {
    setSavedItems((prev) => {
      const next = prev.filter((s) => s.id !== id);
      saveSavedItems(next);
      return next;
    });
  };

  const handleClearSaved = () => {
    setSavedItems([]);
    saveSavedItems([]);
  };

  const handleSelectChapter = (chapterNum: number | null) => {
    setActiveChapter(chapterNum);
    if (chapterNum !== null) {
      updateStats((prev) => ({ ...prev, lastChapter: chapterNum }));
    }
  };

  const handleOpenChapterFromAnywhere = (chapterNum: number) => {
    setView('physics');
    handleSelectChapter(chapterNum);
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const handleContinuePhysics = () => {
    const target = stats.lastChapter || 6;
    handleOpenChapterFromAnywhere(target);
  };

  const handleRecordPhysicsAttempt = (
    isCorrect: boolean,
    problemId?: string,
    isExtraPractice = false
  ) => {
    updateStats((prev) => {
      const solvedIds =
        isCorrect && problemId && !isExtraPractice && !prev.solvedProblemIds.includes(problemId)
          ? [...prev.solvedProblemIds, problemId]
          : prev.solvedProblemIds;
      return {
        ...prev,
        attempts: prev.attempts + 1,
        solved: isCorrect ? prev.solved + 1 : prev.solved,
        solvedProblemIds: solvedIds,
        extraSolved: isCorrect && isExtraPractice ? prev.extraSolved + 1 : prev.extraSolved,
      };
    });
  };

  const navItems: {
    id: ViewId;
    label: string;
    icon?: 'home' | 'saved';
  }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'physics', label: 'Fizika' },
    { id: 'math', label: 'Matematika' },
    { id: 'saved', label: 'Saved', icon: 'saved' },
  ];

  return (
    <div className="relative min-h-screen bg-[#090E1A] text-slate-100 sanctuary-ambient">
      <StarfieldCanvas />
      {view === 'physics' && <PhysicsAmbientCanvas />}
      <CursorGlow />

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-400/12 bg-[#090E1A]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
          {/* Zone 1: Brand Emblem, Wordmark & Quiet Creator Watermark */}
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-slate-50 whitespace-nowrap shrink-0 cursor-pointer hover:text-sky-200 transition"
          >
            <BrandMark size="md" />
            <span>Infinitium</span>
            <span
              aria-hidden="true"
              className="hidden lg:inline-block h-3.5 w-px bg-slate-500/35"
            />
            <span className="hidden lg:inline-block font-mono text-[11px] font-normal tracking-wide text-slate-400/70 transition-colors duration-150 group-hover:text-slate-200">
              Malika Vafoyeva
            </span>
          </button>

          {/* Zone 2: Primary Navigation */}
          <nav
            aria-label="Asosiy bo‘limlar"
            className="flex h-full items-center gap-4 sm:gap-7 overflow-x-auto"
          >
            {navItems.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setView(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex h-full items-center gap-1.5 text-sm font-medium transition whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-slate-50' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {item.icon === 'home' && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                  {item.icon === 'saved' && (
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                  {item.id === 'saved' && savedItems.length > 0 && (
                    <span className="font-mono text-[11px] text-amber-300 tabular-nums">
                      {savedItems.length}
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="nav-indicator absolute inset-x-0 bottom-0 h-0.5 bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Quick Continue CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={handleContinuePhysics}
              className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            >
              §{stats.lastChapter} davom etish
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <div key={view} className="view-enter">
          {view === 'home' && (
          <HomePageView
            stats={stats}
            savedItems={savedItems}
            onContinuePhysics={handleContinuePhysics}
            onOpenPhysics={() => {
              setView('physics');
              setActiveChapter(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenMath={() => {
              setView('math');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenSaved={() => {
              setView('saved');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenChapter={handleOpenChapterFromAnywhere}
          />
        )}

        {view === 'physics' && (
          <PhysicsLabView
            stats={stats}
            activeChapter={activeChapter}
            savedItems={savedItems}
            onToggleSaved={handleToggleSaved}
            onSelectChapter={handleSelectChapter}
            onRecordAttempt={handleRecordPhysicsAttempt}
          />
        )}

        {view === 'math' && <MathArenaView />}

        {view === 'saved' && (
          <SavedView
            items={savedItems}
            onRemoveItem={handleRemoveSaved}
            onClearAll={handleClearSaved}
            onOpenChapter={handleOpenChapterFromAnywhere}
            onOpenPhysics={() => {
              setView('physics');
              setActiveChapter(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        </div>
      </main>

      {/* Minimal Engineering Footer */}
      <footer className="relative z-10 mt-10 border-t border-slate-400/12 bg-[#090E1A]/75">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 text-left transition hover:text-slate-100 cursor-pointer"
            >
              <BrandMark size="sm" />
              <span className="flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                <span className="font-display text-sm font-semibold text-slate-100">
                  Infinitium
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>Beyond the Boundaries of Knowledge.</span>
              </span>
            </button>

            <nav aria-label="Footer navigation" className="flex items-center gap-5 text-xs text-slate-400">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setView(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`transition whitespace-nowrap cursor-pointer ${
                    view === item.id ? 'text-sky-300' : 'hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-5 border-t border-slate-400/10 pt-4">
            <p className="font-mono text-xs text-slate-400 tabular-nums">
              © 2026 Malika Vafoyeva
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
