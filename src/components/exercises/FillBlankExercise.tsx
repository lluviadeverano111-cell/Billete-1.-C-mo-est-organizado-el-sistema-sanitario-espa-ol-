import { useState } from 'react';
import {
  Check,
  X,
  Volume2,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
} from 'lucide-react';
import { SPANISH_ACCENTS, type FillBlankItem } from '../../data/billetes';
import { normalizeSpanish, speakSpanish } from '../../utils/speech';

interface FillBlankExerciseProps {
  items: FillBlankItem[];
}

export function FillBlankExercise({ items }: FillBlankExerciseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState<'bank' | 'type'>('bank');
  const [inputValue, setInputValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  if (items.length === 0) return null;

  const item = items[currentIndex] ?? items[0];
  const fullSentence = `${item.before}${item.answer}${item.after}`;

  const verifyAnswer = (candidate: string) => {
    const normalizedInput = normalizeSpanish(candidate);
    const validSet = [item.answer, ...(item.acceptedAnswers ?? [])].map(normalizeSpanish);
    const correct = validSet.includes(normalizedInput);

    setChecked(true);
    setIsCorrect(correct);

    if (correct) {
      speakSpanish(fullSentence);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (checked) return;
    setInputValue(option);
    verifyAnswer(option);
  };

  const handleSubmitTyping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    verifyAnswer(inputValue);
  };

  const stepItem = (delta: number) => {
    setCurrentIndex((prev) => (prev + delta + items.length) % items.length);
    setInputValue('');
    setChecked(false);
    setIsCorrect(false);
    setShowHint(false);
  };

  return (
    <section id="ex-blanks" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-slate-900">
            Упражнение 1. Вставка слова
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Выберите или введите пропущенное слово в предложении.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-sky-100/80 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('bank');
              setInputValue('');
              setChecked(false);
              setIsCorrect(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              mode === 'bank'
                ? 'bg-white text-blue-900 shadow-xs'
                : 'text-sky-900/70 hover:text-blue-950'
            }`}
          >
            Из вариантов
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('type');
              setInputValue('');
              setChecked(false);
              setIsCorrect(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              mode === 'type'
                ? 'bg-white text-blue-900 shadow-xs'
                : 'text-sky-900/70 hover:text-blue-950'
            }`}
          >
            С клавиатуры
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-sky-200/90 bg-white p-6 md:p-7 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
          <p className="text-sm text-slate-600">{item.translation}</p>
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap"
          >
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            {showHint ? item.hint : 'Подсказка'}
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-gradient-to-br from-sky-50 via-blue-50/50 to-white border border-sky-100 px-5 py-6 text-xl md:text-2xl leading-relaxed text-slate-900 font-medium">
          <span>{item.before}</span>
          <span
            className={`mx-1 inline-block min-w-[130px] border-b-2 px-2.5 py-0.5 text-center transition-colors ${
              checked
                ? isCorrect
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                  : 'border-rose-500 bg-rose-50 text-rose-900'
                : inputValue
                ? 'border-blue-600 bg-blue-100/70 text-blue-950'
                : 'border-sky-400 text-sky-400'
            }`}
          >
            {inputValue || '_________'}
          </span>
          <span>{item.after}</span>
        </div>

        {mode === 'bank' ? (
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {item.options.map((option) => {
              const isSelected = inputValue === option;
              const isTarget = normalizeSpanish(option) === normalizeSpanish(item.answer);

              let btnClass =
                'border-sky-200/80 bg-white text-slate-800 hover:border-blue-500 hover:bg-sky-50/70';
              if (checked) {
                if (isTarget) {
                  btnClass = 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
                } else if (isSelected && !isTarget) {
                  btnClass = 'border-rose-300 bg-rose-50 text-rose-900';
                } else {
                  btnClass = 'border-slate-200 bg-slate-50/70 text-slate-400';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={checked}
                  onClick={() => handleOptionSelect(option)}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-left text-base transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${btnClass}`}
                >
                  <span>{option}</span>
                  {checked && isTarget && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
                  {checked && isSelected && !isTarget && (
                    <X className="h-4 w-4 shrink-0 text-rose-700" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <form onSubmit={handleSubmitTyping} className="mt-5 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={inputValue}
                disabled={checked}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Введите испанское слово..."
                className="flex-1 rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50"
                autoComplete="off"
                spellCheck={false}
              />
              {!checked && (
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  <Check className="h-4 w-4" />
                  Проверить
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {SPANISH_ACCENTS.slice(0, 6).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  disabled={checked}
                  onClick={() => setInputValue((prev) => prev + ch)}
                  className="h-8 min-w-[32px] rounded-lg border border-sky-200 bg-sky-50/70 px-2 font-mono text-sm text-blue-950 hover:bg-sky-100 disabled:opacity-50"
                >
                  {ch}
                </button>
              ))}
            </div>
          </form>
        )}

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
                  {isCorrect ? 'Верно!' : `Правильный ответ: ${item.answer}`}
                </p>
                <p className="mt-0.5 text-xs text-slate-700">{fullSentence}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakSpanish(fullSentence)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <Volume2 className="h-3.5 w-3.5 text-blue-600" />
              Озвучить
            </button>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-sky-100 pt-4">
          {checked && !isCorrect ? (
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                setChecked(false);
                setIsCorrect(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              Ещё раз
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepItem(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-white text-blue-800 hover:bg-sky-50 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
              aria-label="Предыдущее предложение"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepItem(1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
              aria-label="Следующее предложение"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
