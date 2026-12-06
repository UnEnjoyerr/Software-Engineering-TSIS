import { useState } from 'react';
import type { Language, SectionId, TranslationContent } from '../content/translations/types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  content: TranslationContent;
  currentLanguage: Language;
  onChangeLanguage: (language: Language) => void;
  sectionOrder: SectionId[];
}

export function Header({
  content,
  currentLanguage,
  onChangeLanguage,
  sectionOrder,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand-link" onClick={handleNavClick}>
          {content.header.brand}
        </a>

        <nav
          className="desktop-nav"
          aria-label={content.a11y.primaryNavigation}
        >
          {sectionOrder.map((id) => (
            <a key={id} href={`#${id}`} className="nav-link">
              {content.header.nav[id]}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <LanguageSwitcher
            currentLanguage={currentLanguage}
            onChangeLanguage={onChangeLanguage}
            ariaLabel={content.a11y.languageSwitcherLabel}
          />

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isMobileMenuOpen ? content.a11y.closeMenu : content.a11y.openMenu
            }
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-label={content.a11y.mobileNavigation}
      >
        {sectionOrder.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="nav-link"
            onClick={handleNavClick}
          >
            {content.header.nav[id]}
          </a>
        ))}
      </nav>
    </header>
  );
}
