import { LANGUAGES } from '../content/translations';
import type { Language } from '../content/translations/types';

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onChangeLanguage: (language: Language) => void;
  ariaLabel: string;
}

export function LanguageSwitcher({
  currentLanguage,
  onChangeLanguage,
  ariaLabel,
}: LanguageSwitcherProps) {
  return (
    <div className="lang-switcher" role="group" aria-label={ariaLabel}>
      {LANGUAGES.map((lang) => {
        const isActive = lang.code === currentLanguage;
        return (
          <button
            key={lang.code}
            type="button"
            className="lang-btn"
            aria-pressed={isActive}
            onClick={() => onChangeLanguage(lang.code)}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
