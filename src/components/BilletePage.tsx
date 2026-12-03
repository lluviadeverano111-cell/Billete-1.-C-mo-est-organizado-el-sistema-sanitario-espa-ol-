import { useState, type ReactNode } from 'react';
import {
  Volume2,
  Languages,
  Check,
  RotateCw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  VISUAL_VOCAB_SHOWCASE,
  type BilleteData,
  type TextParagraph,
  type VocabItem,
} from '../data/billetes';
import { speakSpanish } from '../utils/speech';
import { VocabIllustration } from './VocabIllustration';
import { FillBlankExercise } from './exercises/FillBlankExercise';
import { SentenceBuilderExercise } from './exercises/SentenceBuilderExercise';
import { MatchingExercise } from './exercises/MatchingExercise';
import { SortingExercise } from './exercises/SortingExercise';
import { QuestionsSection } from './QuestionsSection';

interface BilletePageProps {
  billete: BilleteData;
  masteredVocabIds: string[];
  onToggleMastered: (vocabId: string) => void;
  onRecordQuestionResult: (questionId: string, isCorrect: boolean) => void;
  onResetQuestions: () => void;
}

function renderHighlightedParagraph(
  paragraph: TextParagraph,
  selectedVocabId: string | null,
  onSelectVocab: (id: string) => void
): ReactNode[] {
  const { es, highlights } = paragraph;
  const matches: Array<{ start: number; end: number; vocabId: string; phrase: string }> = [];
  const lowerEs = es.toLowerCase();

  for (const h of highlights) {
    const idx = lowerEs.indexOf(h.phrase.toLowerCase());
    if (idx !== -1) {
      const end = idx + h.phrase.length;
      const overlaps = matches.some((m) => !(end <= m.start || idx >= m.end));
      if (!overlaps) {
        matches.push({ start: idx, end, vocabId: h.vocabId, phrase: es.slice(idx, end) });
      }
    }
  }
  matches.sort((a, b) => a.start - b.start);

  const nodes: ReactNode[] = [];
  let cursor = 0;

  matches.forEach((m, idx) => {
    if (m.start > cursor) {
      nodes.push(<span key={`t-${idx}`}>{es.slice(cursor, m.start)}</span>);
    }
    const isSelected = selectedVocabId === m.vocabId;
    nodes.push(
      <button
        key={`h-${idx}-${m.vocabId}`}
        type="button"
        onClick={() => onSelectVocab(m.vocabId)}
        className={`inline cursor-pointer rounded-md px-1 py-0.5 text-left transition-colors underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600 ${
          isSelected
            ? 'bg-amber-100 text-amber-950 decoration-amber-500 font-semibold'
            : 'bg-sky-50/80 text-blue-950 decoration-sky-400 hover:bg-amber-50 hover:decoration-amber-400'
        }`}
      >
        {m.phrase}
      </button>
    );
    cursor = m.end;
  });

  if (cursor < es.length) {
    nodes.push(<span key="tail">{es.slice(cursor)}</span>);
  }
  return nodes;
}

const OUTLINE_ITEMS = [
  { id: 'sec-text', label: 'Текст билета', accent: 'bg-sky-500' },
  { id: 'sec-vocab', label: 'Словарь и карточки', accent: 'bg-amber-500' },
  { id: 'ex-blanks', label: '1. Вставка слова', accent: 'bg-blue-600' },
  { id: 'ex-sentences', label: '2. Составление предложений', accent: 'bg-teal-500' },
  { id: 'ex-matching', label: '3. Соединение слов', accent: 'bg-orange-500' },
  { id: 'ex-sorting', label: '4. Категории', accent: 'bg-indigo-500' },
  { id: 'sec-questions', label: 'Вопросы по билету', accent: 'bg-emerald-500' },
];

export function BilletePage({
  billete,
  masteredVocabIds,
  onToggleMastered,
  onRecordQuestionResult,
  onResetQuestions,
}: BilletePageProps) {
  const [selectedVocabId, setSelectedVocabId] = useState<string>(billete.vocabulary[0]?.id ?? '');
  const [showTranslations, setShowTranslations] = useState(false);

  // Flashcard state
  const [vocabView, setVocabView] = useState<'cards' | 'list'>('cards');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const selectedVocab: VocabItem | undefined =
    billete.vocabulary.find((v) => v.id === selectedVocabId) ?? billete.vocabulary[0];
  const isSelectedMastered = selectedVocab
    ? masteredVocabIds.includes(selectedVocab.id)
    : false;

  const safeCardIdx = billete.vocabulary.length > 0 ? cardIndex % billete.vocabulary.length : 0;
  const activeCard = billete.vocabulary[safeCardIdx];
  const isCardMastered = activeCard ? masteredVocabIds.includes(activeCard.id) : false;

  const fullSpanishText = billete.paragraphs.map((p) => p.es).join(' ');
  const hasAnyTranslations = billete.paragraphs.some((p) => Boolean(p.ru));

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-10">
      {/* Sunlit Mediterranean Hero */}
      <section className="overflow-hidden rounded-3xl border border-sky-200/90 bg-gradient-to-br from-sky-50 via-white to-amber-50/80 p-6 md:p-8 shadow-xs">
        <div className="grid grid-cols-1 gap-8 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
                {billete.titleEs}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                {billete.subtitleRu}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-sky-200/70 pt-4 text-xs sm:text-sm font-semibold text-blue-900/80">
              {OUTLINE_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-blue-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {billete.heroIllustration && (
            <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-sky-100 shadow-xs lg:col-span-5">
              <div className="aspect-[4/3] h-full w-full">
                <VocabIllustration
                  id={billete.heroIllustration}
                  alt="Иллюстрация испанского медицинского центра Centro de Salud"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Visual Vocabulary Strip (Illustrated Key Concepts) */}
      <section aria-label="Ключевые понятия в картинках" className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
        {VISUAL_VOCAB_SHOWCASE.map((card) => {
          const isActive = selectedVocabId === card.vocabId;
          return (
            <button
              key={card.vocabId}
              type="button"
              onClick={() => {
                setSelectedVocabId(card.vocabId);
                const found = billete.vocabulary.find((v) => v.id === card.vocabId);
                if (found) speakSpanish(found.es);
              }}
              className={`group overflow-hidden rounded-2xl border bg-white text-left transition-all shadow-xs focus-visible:outline-2 focus-visible:outline-blue-600 ${
                isActive
                  ? 'border-amber-400 ring-2 ring-amber-300/60'
                  : 'border-sky-200/80 hover:border-blue-400 hover:-translate-y-0.5'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-sky-50">
                <VocabIllustration
                  id={card.illustration}
                  alt={card.es}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                  {card.es}
                </p>
                <p className="mt-0.5 text-xs text-blue-800/90 leading-snug">{card.ru}</p>
              </div>
            </button>
          );
        })}
      </section>

      {/* Main 2-column Single-Page Study Flow */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <div className="space-y-14 lg:col-span-8">
          {/* 1. TEXT SECTION */}
          <section id="sec-text" className="scroll-mt-24 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200/80 pb-3.5">
              <h2 className="font-serif text-2xl sm:text-[28px] font-semibold text-slate-900">
                Текст билета
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                {hasAnyTranslations && (
                  <button
                    type="button"
                    onClick={() => setShowTranslations((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      showTranslations
                        ? 'border-amber-300 bg-amber-50 text-amber-950'
                        : 'border-sky-200 bg-white text-blue-900 hover:bg-sky-50'
                    }`}
                  >
                    <Languages className="h-3.5 w-3.5" />
                    {showTranslations ? 'Скрыть перевод' : 'Перевод'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => speakSpanish(fullSpanishText, 0.88)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Озвучить текст
                </button>
              </div>
            </div>

            <article className="rounded-2xl border border-sky-200/90 bg-white p-6 md:p-8 shadow-xs space-y-5">
              {billete.paragraphs.map((paragraph) => (
                <div
                  key={paragraph.id}
                  className="space-y-2 border-b border-sky-100/80 pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-sky-100 font-mono text-xs font-semibold text-blue-800 tabular-nums">
                        {String(paragraph.id).padStart(2, '0')}
                      </span>
                      <p className="text-base sm:text-[17px] leading-[1.8] text-slate-900">
                        {renderHighlightedParagraph(paragraph, selectedVocabId, (id) => {
                          setSelectedVocabId(id);
                          const found = billete.vocabulary.find((v) => v.id === id);
                          if (found) speakSpanish(found.es);
                        })}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakSpanish(paragraph.es, 0.9)}
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-sky-50/70 text-blue-700 hover:bg-sky-100 transition-colors"
                      aria-label={`Прослушать абзац ${paragraph.id}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  {showTranslations && paragraph.ru && (
                    <p className="pl-10 text-sm leading-relaxed text-slate-500">{paragraph.ru}</p>
                  )}
                </div>
              ))}
            </article>

            {/* Mobile word inspector with illustration */}
            {selectedVocab && (
              <div className="overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50/50 via-white to-sky-50/50 p-5 shadow-xs lg:hidden">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="h-32 w-full overflow-hidden rounded-xl border border-amber-200/70 bg-white sm:h-24 sm:w-32 sm:shrink-0">
                    <VocabIllustration id={selectedVocab.illustration} alt={selectedVocab.imageAlt} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-serif text-xl font-semibold text-slate-900">
                        {selectedVocab.es}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakSpanish(selectedVocab.es)}
                        className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-800"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                        Звук
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-blue-800">{selectedVocab.ru}</p>
                    <p className="mt-1 text-xs text-slate-600">{selectedVocab.note}</p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 2. VOCABULARY & FLASHCARDS SECTION */}
          {billete.vocabulary.length > 0 && (
            <section id="sec-vocab" className="scroll-mt-24 space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-amber-200/80 pb-3.5">
                <h2 className="font-serif text-2xl sm:text-[28px] font-semibold text-slate-900">
                  Словарь и карточки
                </h2>

                <div className="inline-flex items-center gap-1 rounded-xl bg-amber-100/80 p-1">
                  <button
                    type="button"
                    onClick={() => setVocabView('cards')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      vocabView === 'cards'
                        ? 'bg-white text-amber-950 shadow-xs'
                        : 'text-amber-900/75 hover:text-amber-950'
                    }`}
                  >
                    Карточки
                  </button>
                  <button
                    type="button"
                    onClick={() => setVocabView('list')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      vocabView === 'list'
                        ? 'bg-white text-amber-950 shadow-xs'
                        : 'text-amber-900/75 hover:text-amber-950'
                    }`}
                  >
                    Список слов
                  </button>
                </div>
              </div>

              {vocabView === 'cards' && activeCard ? (
                <div className="space-y-4">
                  <div
                    onClick={() => setFlipped((f) => !f)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setFlipped((f) => !f);
                      }
                    }}
                    className="cursor-pointer overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-white via-amber-50/35 to-sky-50/40 p-6 md:p-7 shadow-xs transition-all hover:border-amber-400 focus-visible:outline-2 focus-visible:outline-amber-500"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 items-center">
                      <div className="aspect-[4/3] overflow-hidden rounded-xl border border-amber-200/80 bg-white sm:col-span-5">
                        <VocabIllustration id={activeCard.illustration} alt={activeCard.imageAlt} />
                      </div>

                      <div className="flex flex-col justify-between space-y-5 sm:col-span-7">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-amber-800">
                            {flipped ? 'Перевод' : 'Español'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakSpanish(activeCard.es);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-sky-50 whitespace-nowrap"
                          >
                            <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                            Озвучить
                          </button>
                        </div>

                        <div className="min-h-[104px] flex flex-col justify-center">
                          {!flipped ? (
                            <p className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug">
                              {activeCard.es}
                            </p>
                          ) : (
                            <div className="space-y-1.5">
                              <p className="text-xl sm:text-2xl font-semibold text-blue-800">
                                {activeCard.ru}
                              </p>
                              <p className="text-sm text-slate-600">{activeCard.note}</p>
                              <p className="pt-1 text-xs sm:text-sm italic text-slate-700">
                                «{activeCard.example}»
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800/80">
                          <RotateCw className="h-3.5 w-3.5" />
                          {flipped ? 'Показать слово' : 'Перевернуть'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCardIndex(
                            (prev) => (prev - 1 + billete.vocabulary.length) % billete.vocabulary.length
                          );
                          setFlipped(false);
                        }}
                        aria-label="Предыдущая карточка"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-900 hover:bg-amber-50 transition-colors"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCardIndex((prev) => (prev + 1) % billete.vocabulary.length);
                          setFlipped(false);
                        }}
                        aria-label="Следующая карточка"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-900 hover:bg-amber-50 transition-colors"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onToggleMastered(activeCard.id);
                        if (!isCardMastered) {
                          setCardIndex((prev) => (prev + 1) % billete.vocabulary.length);
                          setFlipped(false);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                        isCardMastered
                          ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                      {isCardMastered ? 'Выучено' : 'Знаю'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-xs">
                  <div className="divide-y divide-amber-100/80">
                    {billete.vocabulary.map((item) => {
                      const mastered = masteredVocabIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 hover:bg-amber-50/40 transition-colors"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-3.5">
                            <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-amber-200/70 bg-white">
                              <VocabIllustration id={item.illustration} alt={item.imageAlt} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-slate-900">{item.es}</p>
                              <p className="text-sm font-medium text-blue-800">{item.ru}</p>
                              <p className="mt-0.5 text-xs text-slate-500">{item.note}</p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => speakSpanish(item.es)}
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-sky-50/70 text-blue-700 hover:bg-sky-100"
                              aria-label={`Озвучить ${item.es}`}
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleMastered(item.id)}
                              className={`inline-flex h-9 items-center gap-1 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap ${
                                mastered
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              {mastered ? 'Знаю' : 'Учу'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 3. EXERCISE 1: FILL IN THE BLANK */}
          <FillBlankExercise items={billete.fillBlanks} />

          {/* 4. EXERCISE 2: SENTENCE BUILDER */}
          <SentenceBuilderExercise items={billete.sentenceBuilders} />

          {/* 5. EXERCISE 3: MATCHING WORDS */}
          <MatchingExercise rounds={billete.matchingRounds} />

          {/* 6. EXERCISE 4: CATEGORY SORTING */}
          <SortingExercise rounds={billete.sortingRounds} />

          {/* 7. QUESTIONS SECTION */}
          <QuestionsSection
            questions={billete.questions}
            onRecordQuestionResult={onRecordQuestionResult}
            onResetQuestions={onResetQuestions}
          />
        </div>

        {/* Right Sticky Companion Sidebar (Desktop) */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:col-span-4 space-y-6">
          {/* Active Word Inspector with Illustration */}
          {selectedVocab && (
            <div className="overflow-hidden rounded-2xl border border-sky-200/90 bg-white shadow-xs">
              <div className="aspect-[4/3] w-full overflow-hidden bg-sky-50">
                <VocabIllustration id={selectedVocab.illustration} alt={selectedVocab.imageAlt} />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-slate-900 leading-snug">
                      {selectedVocab.es}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-blue-700">{selectedVocab.ru}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakSpanish(selectedVocab.es)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-blue-700 hover:bg-sky-100 transition-colors"
                    aria-label={`Озвучить ${selectedVocab.es}`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{selectedVocab.note}</p>
                <p className="mt-3.5 border-t border-sky-100 pt-3 text-xs italic text-slate-600">
                  «{selectedVocab.example}»
                </p>

                <button
                  type="button"
                  onClick={() => onToggleMastered(selectedVocab.id)}
                  className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelectedMastered
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-sky-200 bg-sky-50/70 text-blue-900 hover:bg-sky-100'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  {isSelectedMastered ? 'Выучено' : 'Отметить выученным'}
                </button>
              </div>
            </div>
          )}

          {/* Clean On-page Navigation */}
          <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-xs">
            <h3 className="border-b border-sky-100 pb-3 text-sm font-semibold text-slate-900">
              Разделы
            </h3>
            <nav aria-label="Разделы билета" className="mt-3 space-y-1">
              {OUTLINE_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-blue-900 transition-colors"
                >
                  <span className={`h-2 w-2 shrink-0 rounded-sm ${item.accent}`} aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
}
