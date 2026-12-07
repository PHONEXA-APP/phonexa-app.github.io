import httpClient from './http';
import type { AlphabetCard, QuizQuestion } from '../types/alphabet';

const ALPHABET_CACHE_KEY = 'phonexa.alphabet';

export const fetchAlphabet = async (forceRefresh = false): Promise<AlphabetCard[]> => {
  if (!forceRefresh) {
    const cached = localStorage.getItem(ALPHABET_CACHE_KEY);
    if (cached) return JSON.parse(cached) as AlphabetCard[];
  }
  const { data } = await httpClient.get<{ success: boolean; data: AlphabetCard[] }>('/aeronautical-alphabet');
  if (!data.success) throw new Error('La API respondió con success=false');
  const list = data.data ?? [];
  localStorage.setItem(ALPHABET_CACHE_KEY, JSON.stringify(list));
  return list;
};

export const clearAlphabetCache = () => localStorage.removeItem(ALPHABET_CACHE_KEY);

export const fetchRandomQuestion = async (): Promise<QuizQuestion> => {
  const { data } = await httpClient.get<{ success: boolean; data: QuizQuestion }>(
    '/aeronautical-alphabet/quiz/random',
  );
  if (!data.success) throw new Error('La API respondió con success=false');
  return data.data;
};
