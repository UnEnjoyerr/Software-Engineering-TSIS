import { en } from './en';
import { ru } from './ru';
import { kz } from './kz';
import type { Language, TranslationContent } from './types';

export const DEFAULT_LANGUAGE: Language = 'en';
export const LANGUAGE_STORAGE_KEY = 'portfolio_language';

export const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'kz', label: 'KZ' },
];

export const translations: Record<Language, TranslationContent> = {
  en,
  ru,
  kz,
};

export function isSupportedLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'ru' || value === 'kz';
}

export function getStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors when localStorage is unavailable (e.g., private browsing)
  }
}
