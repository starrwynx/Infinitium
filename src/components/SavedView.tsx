import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  Lightbulb,
  Search,
  Trash2,
} from 'lucide-react';
import type { SavedItem, SavedItemType } from '../utils/storage';
import { BerForHisWorksheet } from './BerForHisWorksheet';

type FilterTab = 'all' | SavedItemType;

interface SavedViewProps {
  items: SavedItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onOpenChapter: (chapterNum: number) => void;
  onOpenPhysics: () => void;
}

const TYPE_LABELS: Record<SavedItemType, string> = {
  formula: 'Formula',
  problem: 'Kitob masalasi',
  practice: 'Qo‘shimcha mashq',
};

const TYPE_STYLES: Record<SavedItemType, string> = {
  formula: 'text-sky-300',
  problem: 'text-emerald-300',
  practice: 'text-amber-200',
};

function formatSavedDate(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '';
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
  return `${dt.getDate()}-${months[dt.getMonth()]}`;
}

export function SavedView({
  items,
  onRemoveItem,
  onClearAll,
  onOpenChapter,
  onOpenPhysics,
}: SavedViewProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});
  const [expandedWorksheets, setExpandedWorksheets] = useState<Record<string, boolean>>({});
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const counts = useMemo(() => {
    const out = { all: items.length, formula: 0, problem: 0, practice: 0 };
    for (const item of items) out[item.type] += 1;
    return out;
  }, [items]);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return items.filter((item) => {
      if (filter !== 'all' && item.type !== filter) return false;
      if (!q) return true;
      return `${item.chapterNum}-§ §${item.chapterNum} ${item.chapterTitle} ${item.section} ${item.content} ${item.title}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, filter, searchQuery]);

  return (
    <div className="space-y-7 view-enter">
      {/* Header Banner */}
      <section className="sanctuary-card rounded-3xl border border-slate-400/15 bg-[#0D1424] p-7 sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">{items.length} ta saqlangan element</span>
            </div>
            <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Saqlanganlar</h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300">
              Takrorlash uchun belgilab qo‘yilgan formulalar, kitob masalalari va qo‘shimcha
              amaliy mashqlar shu yerda jamlanadi.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-[320px] lg:flex-col">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Formula yoki masala qidirish..."
                aria-label="Saqlanganlardan qidirish"
                className="w-full rounded-xl border border-slate-400/20 bg-[#090E1A]/85 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            {items.length > 0 && (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (!confirmClearAll) {
                      setConfirmClearAll(true);
                      return;
                    }
                    onClearAll();
                    setConfirmClearAll(false);
                  }}
                  className={`inline-flex items-center gap-1.5 text-xs transition cursor-pointer ${
                    confirmClearAll
                      ? 'text-rose-300 hover:text-rose-200 font-medium'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {confirmClearAll ? 'Hammasini o‘chirishni tasdiqlang' : 'Barchasini tozalash'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Saqlanganlar turi"
          className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-400/12 pt-5"
        >
          {(
            [
              ['all', `Hammasi (${counts.all})`],
              ['formula', `Formulalar (${counts.formula})`],
              ['problem', `Masalalar (${counts.problem})`],
              ['practice', `Qo‘shimcha mashqlar (${counts.practice})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={filter === id}
              onClick={() => setFilter(id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition whitespace-nowrap cursor-pointer tabular-nums ${
                filter === id
                  ? 'border-sky-400/45 bg-sky-500/20 text-sky-100'
                  : 'border-slate-400/15 bg-[#090E1A]/60 text-slate-400 hover:border-slate-300/30 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Items List */}
      {items.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-400/20 bg-[#101726]/65 px-6 py-16 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-slate-500" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-semibold text-slate-100">
            Saqlanganlar ro‘yxati bo‘sh
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            Fizika bo‘limidagi istalgan formula, kitob masalasi yoki qo‘shimcha mashqni saqlash
            tugmasi orqali bu yerga qo‘shing.
          </p>
          <button
            type="button"
            onClick={onOpenPhysics}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 cursor-pointer"
          >
            <span>Fizika bo‘limiga o‘tish</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
      ) : filtered.length === 0 ? (
        <section className="rounded-2xl border border-slate-400/15 bg-[#101726]/65 py-12 text-center">
          <p className="text-sm text-slate-300">Tanlangan filtr bo‘yicha natija topilmadi.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 text-sm font-medium text-sky-300 hover:text-sky-200 cursor-pointer"
          >
            Filtrni tozalash
          </button>
        </section>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const hintOpen = Boolean(expandedHints[item.id]);
            const wsOpen = Boolean(expandedWorksheets[item.id]);

            return (
              <article
                key={item.id}
                className="sanctuary-card rounded-2xl border border-slate-400/15 bg-[#101726]/85 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className={TYPE_STYLES[item.type]}>{TYPE_LABELS[item.type]}</span>
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-300">
                      {item.chapterNum}-§. {item.chapterTitle}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {formatSavedDate(item.savedAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(item.chapterNum)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:border-sky-400/40 hover:bg-sky-500/10 whitespace-nowrap cursor-pointer"
                    >
                      <span>Mavzuga o‘tish</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="Saqlanganlardan o‘chirish"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-400/15 text-slate-400 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {item.type === 'formula' ? (
                  <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-3 font-mono text-sm text-sky-100 whitespace-pre-line">
                    {item.content}
                  </div>
                ) : (
                  <p className="text-sm sm:text-base leading-relaxed text-slate-100 whitespace-pre-line">
                    {item.content}
                  </p>
                )}

                {(item.hint || item.worksheet) && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {item.hint && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-300/40 hover:text-slate-100 cursor-pointer"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                        <span>{hintOpen ? 'Yordamni yopish' : 'Yordam'}</span>
                      </button>
                    )}

                    {item.worksheet && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedWorksheets((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-300/40 hover:text-slate-100 cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${wsOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{wsOpen ? 'Yechimni yopish' : 'Ber | For | His yechimi'}</span>
                      </button>
                    )}
                  </div>
                )}

                {hintOpen && item.hint && (
                  <div className="rounded-xl border border-dashed border-indigo-400/40 bg-[#090E1A]/75 px-4 py-3 font-mono text-xs sm:text-sm text-indigo-200">
                    Maslahat: {item.hint}
                  </div>
                )}

                {wsOpen && item.worksheet && (
                  <BerForHisWorksheet problemText={item.content} solution={item.worksheet} />
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
