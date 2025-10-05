import type { ProcessingResult, TranscriptionHistory } from '~/types/result';

const STORAGE_KEY = 'audioscribe_history';

export function saveToHistory(fileName: string, result: ProcessingResult, fileSize: number): void {
  const history = getHistory();
  const newEntry: TranscriptionHistory = {
    id: Date.now().toString(),
    fileName,
    result,
    createdAt: new Date().toISOString(),
    fileSize,
  };
  
  history.unshift(newEntry);
  
  // Keep only the last 50 entries
  const limitedHistory = history.slice(0, 50);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(limitedHistory));
}

export function getHistory(): TranscriptionHistory[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading history:', error);
    return [];
  }
}

export function deleteFromHistory(id: string): void {
  const history = getHistory();
  const filtered = history.filter(entry => entry.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getHistoryStats() {
  const history = getHistory();
  
  const totalTranscriptions = history.length;
  const totalWords = history.reduce((sum, entry) => sum + (entry.result.words || 0), 0);
  const averageConfidence = history.length > 0
    ? history.reduce((sum, entry) => sum + (entry.result.confidence || 0), 0) / history.length
    : 0;
  
  return {
    totalTranscriptions,
    totalWords,
    averageConfidence,
  };
}