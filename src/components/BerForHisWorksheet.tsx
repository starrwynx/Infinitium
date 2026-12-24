import type { BerForHisSolution } from '../data/types';

interface BerForHisWorksheetProps {
  problemText: string;
  solution: BerForHisSolution;
}

export function BerForHisWorksheet({ problemText, solution }: BerForHisWorksheetProps) {
  return (
    <div className="space-y-2.5">
      <h3 className="text-sm font-semibold text-slate-200">Yechim</h3>

      <div className="rounded-2xl border border-slate-400/20 bg-[#0D1322] p-5 sm:p-6">
        {/* Top Row: Masala label + problem text */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-4">
          <span className="inline-flex w-fit shrink-0 items-center rounded-lg bg-slate-400/15 px-3 py-1 font-serif text-sm font-bold italic text-slate-100">
            Masala:
          </span>
          <p className="font-serif text-base italic leading-relaxed text-slate-100/95">
            {problemText}
          </p>
        </div>

        {/* Strict 3-column Ber | For | His structure */}
        <div className="mt-6 overflow-x-auto pb-1">
          <div className="grid min-w-[540px] grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.15fr)] items-stretch">
            {/* Column 1: Ber */}
            <div className="flex flex-col border-r border-slate-300/35 pr-5">
              <div className="mb-3.5">
                <span className="inline-flex items-center rounded-lg bg-slate-400/15 px-3 py-1 font-serif text-sm font-bold italic text-slate-100">
                  Ber
                </span>
              </div>

              <div className="space-y-1.5 font-serif text-[15px] leading-snug text-slate-100 tabular-nums">
                {solution.given.map((item, idx) => (
                  <div key={idx}>{item}</div>
                ))}
              </div>

              <div className="my-2.5 border-t border-slate-300/50" aria-hidden="true" />

              <div className="font-serif text-[15px] font-medium text-slate-100 tabular-nums">
                {solution.unknown}
              </div>
            </div>

            {/* Column 2: For */}
            <div className="flex flex-col border-r border-slate-300/35 px-5">
              <div className="mb-3.5">
                <span className="inline-flex items-center rounded-lg bg-slate-400/15 px-3 py-1 font-serif text-sm font-bold italic text-slate-100">
                  For
                </span>
              </div>

              <div className="space-y-2.5 font-serif text-[15px] leading-snug text-slate-100">
                {solution.formulas.map((formula, idx) => (
                  <div key={idx} className="whitespace-pre-line">
                    {formula}
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: His */}
            <div className="flex flex-col pl-5">
              <div className="mb-3.5">
                <span className="inline-flex items-center rounded-lg bg-slate-400/15 px-3 py-1 font-serif text-sm font-bold italic text-slate-100">
                  His
                </span>
              </div>

              <div className="space-y-2 font-serif text-[15px] leading-snug text-slate-100 tabular-nums">
                {solution.calculations.map((step, idx) => (
                  <div key={idx} className="whitespace-pre-line">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Answer Bar */}
        <div className="mt-6 flex flex-wrap items-baseline gap-2.5 rounded-xl border border-slate-400/20 bg-[#090E1A]/90 px-4 py-3">
          <span className="font-serif text-sm font-bold italic text-slate-100">Javob:</span>
          <span className="font-serif text-base font-medium text-slate-50 tabular-nums">
            {solution.finalAnswer}
          </span>
        </div>
      </div>
    </div>
  );
}
