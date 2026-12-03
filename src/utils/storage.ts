export interface BilleteProgress {
  masteredVocabIds: string[];
  questionsCorrectIds: string[];
}

const STORAGE_KEY = 'aula_lexico_billete1_v3';

export function emptyBilleteProgress(): BilleteProgress {
  return {
    masteredVocabIds: [],
    questionsCorrectIds: [],
  };
}

export function loadProgress(): BilleteProgress {
  if (typeof window === 'undefined') return emptyBilleteProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyBilleteProgress();
    const parsed = JSON.parse(raw) as Partial<BilleteProgress>;
    return {
      masteredVocabIds: Array.isArray(parsed.masteredVocabIds) ? parsed.masteredVocabIds : [],
      questionsCorrectIds: Array.isArray(parsed.questionsCorrectIds) ? parsed.questionsCorrectIds : [],
    };
  } catch {
    return emptyBilleteProgress();
  }
}

export function saveProgress(progress: BilleteProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors
  }
}

export function resetStoredProgress(): BilleteProgress {
  const empty = emptyBilleteProgress();
  saveProgress(empty);
  return empty;
}
