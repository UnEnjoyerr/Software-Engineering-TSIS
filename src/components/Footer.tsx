import type { SectionId, TranslationContent } from '../content/translations/types';

interface FooterProps {
  content: TranslationContent;
  sectionOrder: SectionId[];
}

export function Footer({ content, sectionOrder }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">{content.footer.copyright}</p>

        <nav className="footer-nav" aria-label={content.a11y.footerNavigation}>
          {sectionOrder.map((id) => (
            <a key={id} href={`#${id}`} className="footer-link">
              {content.header.nav[id]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
