import { useState } from 'react';
import { Check, X, RotateCcw, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import type { SortingRound } from '../../data/billetes';
import { speakSpanish } from '../../utils/speech';
import { VocabIllustration } from '../VocabIllustration';

interface SortingExerciseProps {
  rounds: SortingRound[];
}

export function SortingExercise({ rounds }: SortingExerciseProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [assignments, setAssignments] = useState<Record<string, 'A' | 'B'>>({});
  const [checked, setChecked] = useState(false);

  const page = rounds[pageIdx] ?? rounds[0];
  if (!page) return null;

  const assignedCount = Object.keys(assignments).length;

  const assignBucket = (itemId: string, bucket: 'A' | 'B') => {
    if (checked) return;
    setAssignments((prev) => ({ ...prev, [itemId]: bucket }));
  };

  const allCorrect = page.items.every((item) => assignments[item.id] === item.bucket);

  const goPage = (delta: number) => {
    setPageIdx((prev) => (prev + delta + rounds.length) % rounds.length);
    setAssignments({});
    setChecked(false);
  };

  const resetCurrent = () => {
    setAssignments({});
    setChecked(false);
  };

  return (
    <section id="ex-sorting" className="scroll-mt-24 space-y-4">
      <div>
        <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-slate-900">
          Упражнение 4. Распределение по категориям
        </h2>
        <p className="mt-1 text-sm text-slate-600">{page.instruction}</p>
      </div>

      <div className="rounded-2xl border border-indigo-200/90 bg-white p-6 md:p-7 shadow-xs">
        <div className="grid grid-cols-1 gap-3 border-b border-indigo-100 pb-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl bg-sky-50/80 border border-sky-200/70 p-3">
            {page.bucketA.illustration && (
              <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-sky-200 bg-white">
                <VocabIllustration id={page.bucketA.illustration} alt={page.bucketA.label} />
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-blue-950">{page.bucketA.label}</p>
              <p className="text-xs text-sky-800/80">{page.bucketA.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-orange-50/80 border border-orange-200/70 p-3">
            {page.bucketB.illustration && (
              <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-orange-200 bg-white">
                <VocabIllustration id={page.bucketB.illustration} alt={page.bucketB.label} />
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-orange-950">{page.bucketB.label}</p>
              <p className="text-xs text-orange-800/80">{page.bucketB.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {page.items.map((item) => {
            const chosen = assignments[item.id];
            const isItemCorrect = checked && chosen === item.bucket;
            const isItemWrong = checked && chosen !== item.bucket;

            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => speakSpanish(item.text)}
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100"
                    aria-label={`Озвучить: ${item.text}`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.text}</p>
                    <p className="text-xs text-slate-500">{item.translation}</p>
                    {isItemWrong && (
                      <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-rose-700">
                        <X className="h-3.5 w-3.5" />
                        Верно: {item.bucket === 'A' ? page.bucketA.label : page.bucketB.label}
                      </p>
                    )}
                    {isItemCorrect && (
                      <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <Check className="h-3.5 w-3.5" />
                        Верно
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={checked}
                    onClick={() => assignBucket(item.id, 'A')}
                    className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      chosen === 'A'
                        ? checked
                          ? item.bucket === 'A'
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                            : 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-sky-50/60'
                    }`}
                  >
                    {page.bucketA.label}
                  </button>
                  <button
                    type="button"
                    disabled={checked}
                    onClick={() => assignBucket(item.id, 'B')}
                    className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      chosen === 'B'
                        ? checked
                          ? item.bucket === 'B'
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                            : 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-orange-500 bg-orange-500 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50/60'
                    }`}
                  >
                    {page.bucketB.label}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {checked && (
          <div
            className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
              allCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
            role="status"
          >
            <p className="font-semibold">
              {allCorrect
                ? 'Отлично! Всё распределено верно.'
                : 'Проверьте отмеченные строки выше.'}
            </p>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-indigo-100 pt-4">
          {!checked ? (
            <button
              type="button"
              disabled={assignedCount !== page.items.length}
              onClick={() => setChecked(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-slate-300 transition-colors whitespace-nowrap"
            >
              <Check className="h-4 w-4" />
              Проверить
            </button>
          ) : (
            <button
              type="button"
              onClick={resetCurrent}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              Заново
            </button>
          )}

          {rounds.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goPage(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
                aria-label="Предыдущий набор"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goPage(1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
                aria-label="Следующий набор"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
