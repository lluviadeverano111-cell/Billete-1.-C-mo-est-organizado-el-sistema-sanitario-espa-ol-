import { useMemo, useState } from 'react';
import { Check, X, RotateCcw, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import type { SentenceBuildItem } from '../../data/billetes';
import { speakSpanish } from '../../utils/speech';

interface SentenceBuilderExerciseProps {
  items: SentenceBuildItem[];
}

interface Token {
  id: number;
  text: string;
}

function deterministicShuffle(chunks: string[], seed: number): Token[] {
  const arr = chunks.map((text, idx) => ({ id: idx, text }));
  let s = seed + 17;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  const isSame = arr.every((t, idx) => t.text === chunks[idx]);
  if (isSame && arr.length > 1) {
    const first = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = first;
  }
  return arr;
}

export function SentenceBuilderExercise({ items }: SentenceBuilderExerciseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedIds, setPlacedIds] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const item = items[currentIndex] ?? items[0];

  const pool = useMemo(
    () => (item ? deterministicShuffle(item.chunks, currentIndex * 31 + 7) : []),
    [item, currentIndex]
  );

  const tokenById = useMemo(() => {
    const map = new Map<number, Token>();
    for (const token of pool) map.set(token.id, token);
    return map;
  }, [pool]);

  if (!item) return null;

  const placedTokens = placedIds.map((id) => tokenById.get(id)!).filter(Boolean);
  const availableTokens = pool.filter((t) => !placedIds.includes(t.id));

  const addToken = (id: number) => {
    if (checked) return;
    setPlacedIds((prev) => [...prev, id]);
  };

  const removeToken = (id: number) => {
    if (checked) return;
    setPlacedIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  const handleCheck = () => {
    const assembled = placedTokens.map((t) => t.text).join(' ');
    const exact = assembled === item.target;
    setChecked(true);
    setIsCorrect(exact);
    if (exact) {
      speakSpanish(item.target);
    }
  };

  const handleClear = () => {
    setPlacedIds([]);
    setChecked(false);
    setIsCorrect(false);
  };

  const stepItem = (delta: number) => {
    setCurrentIndex((prev) => (prev + delta + items.length) % items.length);
    setPlacedIds([]);
    setChecked(false);
    setIsCorrect(false);
  };

  return (
    <section id="ex-sentences" className="scroll-mt-24 space-y-4">
      <div>
        <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-slate-900">
          Упражнение 2. Составление предложений
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Соберите испанское предложение из слов в правильном порядке.
        </p>
      </div>

      <div className="rounded-2xl border border-teal-200/90 bg-white p-6 md:p-7 shadow-xs">
        <p className="border-b border-teal-100 pb-4 text-base sm:text-lg font-medium text-slate-900">
          {item.translation}
        </p>

        <div
          className={`mt-5 min-h-[76px] rounded-xl border border-dashed p-4 flex flex-wrap items-center gap-2 transition-colors ${
            checked
              ? isCorrect
                ? 'border-emerald-400 bg-emerald-50/70'
                : 'border-rose-300 bg-rose-50/60'
              : 'border-teal-300 bg-teal-50/40'
          }`}
        >
          {placedTokens.length === 0 ? (
            <span className="text-sm text-teal-800/60">Нажимайте на слова ниже...</span>
          ) : (
            placedTokens.map((token) => (
              <button
                key={token.id}
                type="button"
                disabled={checked}
                onClick={() => removeToken(token.id)}
                className="min-h-[40px] rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-base font-medium text-slate-900 shadow-2xs hover:border-rose-300 hover:bg-rose-50 transition-colors disabled:hover:bg-white disabled:hover:border-teal-300"
              >
                {token.text}
              </button>
            ))
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {availableTokens.map((token) => (
            <button
              key={token.id}
              type="button"
              disabled={checked}
              onClick={() => addToken(token.id)}
              className="min-h-[42px] rounded-xl border border-teal-200/80 bg-white px-4 py-2 text-base font-medium text-slate-800 hover:border-teal-500 hover:bg-teal-50/70 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 disabled:opacity-40"
            >
              {token.text}
            </button>
          ))}
        </div>

        {checked && (
          <div
            className={`mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-sm ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
            role="status"
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
              )}
              <div>
                <p className="font-semibold">
                  {isCorrect ? 'Верно!' : 'Проверьте порядок слов.'}
                </p>
                {!isCorrect && (
                  <p className="mt-0.5 text-xs text-slate-700">
                    Эталон: <span className="font-semibold text-slate-900">{item.target}</span>
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakSpanish(item.target)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <Volume2 className="h-3.5 w-3.5 text-teal-700" />
              Озвучить
            </button>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-teal-100 pt-4">
          <div className="flex items-center gap-2">
            {!checked ? (
              <>
                <button
                  type="button"
                  disabled={placedTokens.length !== item.chunks.length}
                  onClick={handleCheck}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2 text-sm font-medium text-white hover:bg-teal-700 disabled:bg-slate-300 transition-colors whitespace-nowrap"
                >
                  <Check className="h-4 w-4" />
                  Проверить
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  Сбросить
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                Ещё раз
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepItem(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-200 bg-white text-teal-800 hover:bg-teal-50 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
              aria-label="Предыдущая фраза"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepItem(1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white hover:bg-teal-700 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
              aria-label="Следующая фраза"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
