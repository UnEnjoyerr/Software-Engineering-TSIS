export type Language = 'en' | 'ru' | 'kz';

export type SectionId =
  | 'home'
  | 'education'
  | 'interests'
  | 'projects'
  | 'career'
  | 'contact';

export interface CourseItem {
  code: string;
  name: string;
}

export interface CourseCategory {
  id: string;
  title: string;
  courses: CourseItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  platformOrEngine: string;
  context: string;
  themeOrConcept: string;
  description: string;
  details: Array<{ label: string; value: string }>;
  imageSrc: string;
  imageAlt: string;
  imageFallbackText: string;
}

export interface InterestImage {
  src: string;
  alt: string;
  fallbackText: string;
}

export interface MusicGenreInfo {
  id: string;
  name: string;
  description: string;
}

export interface MusicBandItem {
  name: string;
  genre: string;
  genreId: string;
  songs: string[];
}

export interface GameInterestItem {
  id: 'lol' | 'tboi' | 'es';
  name: string;
  genre: string;
  hours: string;
  description: string;
  skills: string;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  musicDetails?: {
    genresLabel: string;
    genres: MusicGenreInfo[];
    bandsLabel: string;
    songsLabel: string;
    bands: MusicBandItem[];
  };
  gamesDetails?: {
    hoursLabel: string;
    skillsLabel: string;
    games: GameInterestItem[];
  };
  linkAction?: {
    label: string;
    href: string;
    note: string;
  };
  aikidoDetails?: {
    explanationLabel: string;
    explanation: string;
    experienceLabel: string;
    experienceValue: string;
    achievementsLabel: string;
    achievementsValue: string;
    associationLabel: string;
    associationLinkText: string;
    associationHref: string;
    associationNote: string;
    images: InterestImage[];
  };
}

export interface ContactChannel {
  id: string;
  label: string;
  displayText: string;
  href?: string;
  isExternal?: boolean;
  statusNote: string;
}

export interface TranslationContent {
  meta: {
    htmlLang: string;
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    primaryNavigation: string;
    mobileNavigation: string;
    openMenu: string;
    closeMenu: string;
    languageSwitcherLabel: string;
    footerNavigation: string;
  };
  header: {
    brand: string;
    nav: Record<SectionId, string>;
  };
  hero: {
    eyebrow: string;
    heading: string;
    intro: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    profileImageAlt: string;
    profileFallbackText: string;
  };
  education: {
    title: string;
    subtitle: string;
    universityLabel: string;
    universityName: string;
    universityMajor: string;
    schoolLabel: string;
    schoolName: string;
    schoolNote: string;
    courseworkTitle: string;
    courseworkMeta: string;
    expandButton: string;
    collapseButton: string;
    categories: CourseCategory[];
  };
  interests: {
    title: string;
    subtitle: string;
    expandDetailsLabel: string;
    closeOverlayLabel: string;
    items: InterestItem[];
  };
  projects: {
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  career: {
    title: string;
    subtitle: string;
    statement: string;
  };
  contact: {
    title: string;
    subtitle: string;
    invitation: string;
    channels: ContactChannel[];
  };
  footer: {
    copyright: string;
  };
}
