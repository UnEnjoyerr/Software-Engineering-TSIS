import type { ReactNode } from 'react';
import type { SectionId } from '../content/translations/types';

interface SectionProps {
  id: SectionId;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Section({ id, title, subtitle, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <div className="section-header">
          <h2 id={headingId} className="section-title">
            {title}
          </h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
