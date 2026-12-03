import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Header } from './components/Header';
import { BilletePage } from './components/BilletePage';
import { BILLETE_1 } from './data/billetes';
import {
  loadProgress,
  resetStoredProgress,
  saveProgress,
  type BilleteProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<BilleteProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleToggleMastered = (vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVocabIds.includes(vocabId);
      return {
        ...prev,
        masteredVocabIds: exists
          ? prev.masteredVocabIds.filter((id) => id !== vocabId)
          : [...prev.masteredVocabIds, vocabId],
      };
    });
  };

  const handleRecordQuestionResult = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const nextSet = new Set(prev.questionsCorrectIds);
      if (isCorrect) nextSet.add(questionId);
      else nextSet.delete(questionId);
      return { ...prev, questionsCorrectIds: Array.from(nextSet) };
    });
  };

  const handleResetQuestions = () => {
    setProgress((prev) => ({
      ...prev,
      questionsCorrectIds: [],
    }));
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/70 via-slate-50 to-amber-50/40 text-slate-900">
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-teal-500 to-amber-400" />
      <Header onJumpToSection={handleJumpToSection} />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6 md:py-10">
        <BilletePage
          billete={BILLETE_1}
          masteredVocabIds={progress.masteredVocabIds}
          onToggleMastered={handleToggleMastered}
          onRecordQuestionResult={handleRecordQuestionResult}
          onResetQuestions={handleResetQuestions}
        />
      </main>

      <footer className="mt-14 border-t border-sky-200/70 bg-white/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-600 sm:px-6">
          <span className="font-semibold text-slate-800">
            Aula Léxico · {BILLETE_1.titleEs}
          </span>

          <button
            type="button"
            onClick={() => setProgress(resetStoredProgress())}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить отметки
          </button>
        </div>
      </footer>
    </div>
  );
}
