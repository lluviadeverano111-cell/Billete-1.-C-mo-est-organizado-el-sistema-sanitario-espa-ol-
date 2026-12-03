import { useMemo, useState } from 'react';
import { Check, X, RotateCcw, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import type { MatchingPair, MatchingRound } from '../../data/billetes';
import { speakSpanish } from '../../utils/speech';

interface MatchingExerciseProps {
  rounds: MatchingRound[];
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 41;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function MatchingExercise({ rounds }: MatchingExerciseProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [mismatchPair, setMismatchPair] = useState<{ left: string; right: string } | null>(null);

  const page = rounds[pageIdx] ?? rounds[0];

  const leftItems = useMemo(
    () => (page ? shuffleWithSeed(page.pairs, pageIdx * 13 + 3) : []),
    [page, pageIdx]
  );
  const rightItems = useMemo(
    () => (page ? shuffleWithSeed(page.pairs, pageIdx * 29 + 11) : []),
    [page, pageIdx]
  );

  if (!page) return null;

  const attemptMatch = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      const pair = page.pairs.find((p) => p.id === leftId);
      if (pair) {
        speakSpanish(pair.audioText);
      }
      const nextMatched = new Set(matchedIds);
      nextMatched.add(leftId);
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setMismatchPair(null);
    } else {
      setMismatchPair({ left: leftId, right: rightId });
      window.setTimeout(() => {
        setMismatchPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 550);
    }
  };

  const handleSelectLeft = (pair: MatchingPair) => {
    if (matchedIds.has(pair.id) || mismatchPair) return;
    setSelectedLeft(pair.id);
    if (selectedRight) {
      attemptMatch(pair.id, selectedRight);
    }
  };

  const handleSelectRight = (pair: MatchingPair) => {
    if (matchedIds.has(pair.id) || mismatchPair) return;
    setSelectedRight(pair.id);
    if (selectedLeft) {
      attemptMatch(selectedLeft, pair.id);
    }
  };

  const goPage = (delta: number) => {
    setPageIdx((prev) => (prev + delta + rounds.length) % rounds.length);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds(new Set());
    setMismatchPair(null);
  };

  const resetCurrent = () => {
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds(new Set());
    setMismatchPair(null);
  };

  const allMatched = matchedIds.size === page.pairs.length;

  return (
    <section id="ex-matching" className="scroll-mt-24 space-y-4">
      <div>
        <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-slate-900">
          Упражнение 3. Соединение слов
        </h2>
        <p className="mt-1 text-sm text-slate-600">{page.subtitle}</p>
      </div>

      <div className="rounded-2xl border border-amber-200/90 bg-white p-6 md:p-7 shadow-xs">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-amber-800">{page.leftLabel}</p>
            {leftItems.map((pair) => {
              const isMatched = matchedIds.has(pair.id);
              const isSelected = selectedLeft === pair.id;
              const isMismatch = mismatchPair?.left === pair.id;

              let style =
                'border-amber-200/80 bg-white text-slate-900 hover:border-amber-500 hover:bg-amber-50/70';
              if (isMatched) {
                style = 'border-emerald-300 bg-emerald-50 text-emerald-900';
              } else if (isMismatch) {
                style = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (isSelected) {
                style = 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-400/30';
              }

              return (
                <div key={pair.id} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectLeft(pair)}
                    className={`flex min-h-[46px] flex-1 items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-amber-500 ${style}`}
                  >
                    <span>{pair.left}</span>
                    {isMatched && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
                    {isMismatch && <X className="h-4 w-4 shrink-0 text-rose-700" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => speakSpanish(pair.audioText)}
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200/70 bg-amber-50/60 text-amber-800 hover:bg-amber-100 transition-colors"
                    aria-label={`Озвучить ${pair.audioText}`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">{page.rightLabel}</p>
            {rightItems.map((pair) => {
              const isMatched = matchedIds.has(pair.id);
              const isSelected = selectedRight === pair.id;
              const isMismatch = mismatchPair?.right === pair.id;

              let style =
                'border-slate-200 bg-white text-slate-800 hover:border-amber-500 hover:bg-amber-50/50';
              if (isMatched) {
                style = 'border-emerald-300 bg-emerald-50 text-emerald-900';
              } else if (isMismatch) {
                style = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (isSelected) {
                style = 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-400/30';
              }

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(pair)}
                  className={`flex min-h-[46px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-amber-500 ${style}`}
                >
                  <span>{pair.right}</span>
                  {isMatched && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
                  {isMismatch && <X className="h-4 w-4 shrink-0 text-rose-700" />}
                </button>
              );
            })}
          </div>
        </div>

        {allMatched && (
          <div
            className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
            role="status"
          >
            <div className="flex items-center gap-2 font-semibold">
              <Check className="h-4 w-4 text-emerald-700" />
              Готово! Все пары соединены.
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-amber-100 pt-4">
          <button
            type="button"
            onClick={resetCurrent}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            Заново
          </button>

          {rounds.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goPage(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-900 hover:bg-amber-50 transition-colors focus-visible:outline-2 focus-visible:outline-amber-500"
                aria-label="Предыдущий набор пар"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goPage(1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white hover:bg-amber-600 transition-colors focus-visible:outline-2 focus-visible:outline-amber-500"
                aria-label="Следующий набор пар"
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
