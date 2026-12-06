import { useEffect, useState } from 'react';
import { CourseworkList } from './components/CourseworkList';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InterestCard } from './components/InterestCard';
import { InterestOverlay } from './components/InterestOverlay';
import { PlaceholderImage } from './components/PlaceholderImage';
import { ProjectCard } from './components/ProjectCard';
import { Section } from './components/Section';
import {
  getStoredLanguage,
  saveLanguage,
  translations,
} from './content/translations';
import type { Language, SectionId } from './content/translations/types';

const SECTION_ORDER: SectionId[] = [
  'home',
  'education',
  'interests',
  'projects',
  'career',
  'contact',
];

export function App() {
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());
  const [activeInterestId, setActiveInterestId] = useState<string | null>(null);
  const content = translations[language];
  const activeInterest =
    content.interests.items.find((item) => item.id === activeInterestId) ??
    null;

  useEffect(() => {
    document.documentElement.lang = content.meta.htmlLang;
    document.title = content.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', content.meta.description);
    }
  }, [content]);

  const handleChangeLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    saveLanguage(nextLanguage);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {content.a11y.skipToContent}
      </a>

      <Header
        content={content}
        currentLanguage={language}
        onChangeLanguage={handleChangeLanguage}
        sectionOrder={SECTION_ORDER}
      />

      <main id="main-content">
        <section
          id="home"
          className="section hero-section"
          aria-labelledby="home-heading"
        >
          <div className="container hero-grid">
            <div>
              <span className="hero-eyebrow">{content.hero.eyebrow}</span>
              <h1 id="home-heading" className="hero-title">
                {content.hero.heading}
              </h1>
              <p className="hero-intro">{content.hero.intro}</p>
              <p className="hero-summary">{content.hero.summary}</p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  {content.hero.primaryCta}
                </a>
                <a href="#education" className="btn btn-secondary">
                  {content.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="hero-media">
              <div className="profile-frame">
                <PlaceholderImage
                  src="./images/profile-photo.jpg"
                  alt={content.hero.profileImageAlt}
                  fallbackText={content.hero.profileFallbackText}
                />
              </div>
            </div>
          </div>
        </section>

        <Section
          id="education"
          title={content.education.title}
          subtitle={content.education.subtitle}
        >
          <div className="two-col-grid edu-cards">
            <div className="card">
              <span className="edu-label">
                {content.education.universityLabel}
              </span>
              <h3 className="edu-title">{content.education.universityName}</h3>
              <p className="edu-detail">{content.education.universityMajor}</p>
            </div>

            <div className="card">
              <span className="edu-label">{content.education.schoolLabel}</span>
              <h3 className="edu-title">{content.education.schoolName}</h3>
              <p className="edu-detail">{content.education.schoolNote}</p>
            </div>
          </div>

          <CourseworkList
            title={content.education.courseworkTitle}
            meta={content.education.courseworkMeta}
            expandLabel={content.education.expandButton}
            collapseLabel={content.education.collapseButton}
            categories={content.education.categories}
          />
        </Section>

        <Section
          id="interests"
          title={content.interests.title}
          subtitle={content.interests.subtitle}
        >
          <div className="interests-clover-stage">
            <div className="interests-clover-grid">
              {content.interests.items.map((item) => (
                <InterestCard
                  key={item.id}
                  item={item}
                  isActive={activeInterestId === item.id}
                  expandLabel={content.interests.expandDetailsLabel}
                  onSelect={(id) => setActiveInterestId(id)}
                />
              ))}
            </div>

            {activeInterest && (
              <InterestOverlay
                item={activeInterest}
                closeLabel={content.interests.closeOverlayLabel}
                onClose={() => setActiveInterestId(null)}
              />
            )}
          </div>
        </Section>

        <Section
          id="projects"
          title={content.projects.title}
          subtitle={content.projects.subtitle}
        >
          <div className="projects-grid">
            {content.projects.items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Section>

        <Section
          id="career"
          title={content.career.title}
          subtitle={content.career.subtitle}
        >
          <div className="card career-card">
            <p className="career-text">{content.career.statement}</p>
          </div>
        </Section>

        <Section
          id="contact"
          title={content.contact.title}
          subtitle={content.contact.subtitle}
        >
          <p className="section-subtitle">{content.contact.invitation}</p>
          <div className="contact-grid">
            {content.contact.channels.map((channel) => (
              <div key={channel.id} className="contact-item">
                <span className="contact-label">{channel.label}</span>
                {channel.href ? (
                  <a
                    href={channel.href}
                    className="contact-value contact-link"
                    target={channel.isExternal ? '_blank' : undefined}
                    rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                  >
                    {channel.displayText}
                  </a>
                ) : (
                  <span className="contact-value">{channel.displayText}</span>
                )}
                <span className="contact-status">{channel.statusNote}</span>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <Footer content={content} sectionOrder={SECTION_ORDER} />
    </>
  );
}

export default App;
