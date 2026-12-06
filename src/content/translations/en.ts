import type { TranslationContent } from './types';

export const en: TranslationContent = {
  meta: {
    htmlLang: 'en',
    title: 'Alexandr — Information Systems Student at KBTU',
    description:
      'Personal portfolio of Alexandr, an Information Systems student at KBTU interested in technology, software development, and game development.',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    primaryNavigation: 'Primary navigation',
    mobileNavigation: 'Mobile navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageSwitcherLabel: 'Select language',
    footerNavigation: 'Footer navigation',
  },
  header: {
    brand: 'Alexandr',
    nav: {
      home: 'Home',
      education: 'Education',
      interests: 'Interests',
      projects: 'Projects',
      career: 'Career Goals',
      contact: 'Contact',
    },
  },
  hero: {
    eyebrow: 'Information Systems · KBTU',
    heading: "Hello! I'm Alexandr.",
    intro:
      "I'm an Information Systems student at KBTU (Kazakh-British Technical University). I'm interested in technology, programming, and game development. I enjoy exploring how software works and creating interactive projects.",
    summary:
      'This portfolio presents my academic background, completed university coursework, game development projects, personal interests, and career goals.',
    primaryCta: 'View Projects',
    secondaryCta: 'Education & Coursework',
    profileImageAlt: 'Profile photo of Alexandr',
    profileFallbackText: 'Profile Photo Placeholder',
  },
  education: {
    title: 'Education',
    subtitle:
      'Academic background and completed university coursework in Information Systems.',
    universityLabel: 'University',
    universityName: 'KBTU (Kazakh-British Technical University)',
    universityMajor: 'Major: Information Systems',
    schoolLabel: 'Previous Education',
    schoolName: 'School №89',
    schoolNote: 'Completed secondary education prior to entering KBTU.',
    courseworkTitle: 'Relevant Coursework',
    courseworkMeta: '20 completed subjects grouped by subject area',
    expandButton: 'Show all 20 subjects',
    collapseButton: 'Collapse coursework list',
    categories: [
      {
        id: 'programming',
        title: 'Programming and Software Development',
        courses: [
          { code: 'CSCI1103', name: 'Programming Principles I' },
          { code: 'CSCI1204', name: 'Programming Principles II' },
          { code: 'CSCI2106', name: 'Object-Oriented Programming and Design' },
        ],
      },
      {
        id: 'cs',
        title: 'Computer Science',
        courses: [
          { code: 'CSCI1102', name: 'Discrete Structures' },
          { code: 'CSCI2105', name: 'Algorithms and Data Structures' },
          { code: 'CSCI3115', name: 'Computer Systems Architecture' },
          { code: 'INFT3212', name: 'Blockchain Technologies and Applications' },
        ],
      },
      {
        id: 'infra-data',
        title: 'IT Infrastructure and Data',
        courses: [
          {
            code: 'INFT1101',
            name: 'Information and Communication Technologies',
          },
          { code: 'CSCI2104', name: 'Databases' },
          {
            code: 'INFT2102',
            name: 'IT Infrastructure and Computer Networks',
          },
        ],
      },
      {
        id: 'math-stats',
        title: 'Mathematics and Statistics',
        courses: [
          { code: 'MAT1245', name: 'Calculus I' },
          { code: 'MATH1203', name: 'Linear Algebra for Engineers' },
          { code: 'MAT1246', name: 'Calculus II' },
          { code: 'STAT2201', name: 'Statistics' },
        ],
      },
      {
        id: 'languages-gened',
        title: 'Languages and General Education',
        courses: [
          { code: 'LAN1199', name: 'English Language (Advanced C1)' },
          { code: 'LAN1175', name: 'General Kazakh Language I (A1)' },
          { code: 'LAN1115', name: 'General Kazakh Language II (A2)' },
          { code: 'HUM1101', name: 'History of Kazakhstan' },
          {
            code: 'HUM1141',
            name: 'Social and Political Knowledge Module (Political Science, Sociology, Cultural Studies, Psychology)',
          },
          { code: 'PHE108', name: 'Physical Education' },
        ],
      },
    ],
  },
  interests: {
    title: 'Interests',
    subtitle: 'Click "More details" on any card to open a detailed view.',
    expandDetailsLabel: 'More details',
    closeOverlayLabel: 'Close details',
    items: [
      {
        id: 'music',
        title: 'Listening to music',
        description:
          'Listening to music in my free time to relax and stay focused while studying.',
        musicDetails: {
          genresLabel: 'Genres',
          genres: [
            {
              id: 'maidcore',
              name: 'Maidcore',
              description:
                'An underground internet-born instrumental and electronic-rock subgenre blending atmospheric melodies, heavy guitars, and breakbeat or synth textures.',
            },
            {
              id: 'punk-rock',
              name: 'Punk-rock',
              description:
                'A raw, high-energy guitar-driven rock genre known for fast tempos, direct lyrics, and unfiltered expression.',
            },
            {
              id: 'post-rock',
              name: 'Post-rock',
              description:
                'An atmospheric, mostly instrumental rock style focused on layered guitar textures, mood, and gradual dynamic builds.',
            },
          ],
          bandsLabel: 'Favourite Bands & Songs',
          songsLabel: 'Favourite songs',
          bands: [
            {
              name: 'anyutka',
              genre: 'Maidcore',
              genreId: 'maidcore',
              songs: ['bedlam pt2', 'whisper of the wind'],
            },
            {
              name: 'Chikoi The Maid',
              genre: 'Maidcore',
              genreId: 'maidcore',
              songs: ['I Never Seen the Clouds', 'The Past'],
            },
            {
              name: 'Naite The Maid',
              genre: 'Maidcore',
              genreId: 'maidcore',
              songs: ['Narcosis', 'Existence on the Whim'],
            },
            {
              name: 'Гражданская оборона (ГрОб)',
              genre: 'Punk-rock',
              genreId: 'punk-rock',
              songs: ['Нечего терять', 'Невыносимая лёгкость бытия'],
            },
            {
              name: 'April Rain',
              genre: 'Post-rock',
              genreId: 'post-rock',
              songs: ['Anosognosia', 'The Closest, The Farthest'],
            },
          ],
        },
      },
      {
        id: 'playing-games',
        title: 'Playing computer games',
        description:
          'Playing computer games and paying attention to how their mechanics and systems are designed.',
        gamesDetails: {
          hoursLabel: 'Approximate playtime',
          skillsLabel: 'Skills improved',
          games: [
            {
              id: 'lol',
              name: 'League of Legends',
              genre: 'MOBA',
              hours: '4,300+ hours',
              description:
                'A competitive 5v5 team strategy game where two teams control unique champions to destroy the opposing base.',
              skills:
                'Fast decision-making, map awareness, team coordination, and mechanical precision under pressure.',
            },
            {
              id: 'tboi',
              name: 'The Binding of Isaac (TBOI)',
              genre: 'Roguelike / Dungeon Crawler',
              hours: '700+ hours',
              description:
                'A procedurally generated action roguelike with hundreds of interacting items and challenging boss encounters.',
              skills:
                'Adaptability, pattern recognition, risk-reward evaluation, and quick tactical reactions.',
            },
            {
              id: 'es',
              name: 'Everlasting Summer (ES)',
              genre: 'Visual Novel',
              hours: '800+ hours',
              description:
                'A story-driven branching visual novel featuring multiple routes, choices, and endings.',
              skills:
                'Attention to narrative detail, reading comprehension, and exploring branching storylines.',
            },
          ],
        },
      },
      {
        id: 'developing-games',
        title: 'Developing computer games',
        description:
          'Creating interactive game projects to practice programming, level design, and gameplay logic.',
        linkAction: {
          label: 'Go to Projects section',
          href: '#projects',
          note: 'This section will be expanded shortly with more projects and development notes.',
        },
      },
      {
        id: 'aikido',
        title: 'Practicing aikido',
        description:
          'Practicing aikido for physical activity, discipline, and balance.',
        aikidoDetails: {
          explanationLabel: 'About Aikido',
          explanation:
            'Aikido is the traditional Japanese martial art focused on defensive techniques, without using or relying on excess force.',
          experienceLabel: 'Experience',
          experienceValue: 'Practicing for more than 12 years',
          achievementsLabel: 'Rank & Achievements',
          achievementsValue: 'Black belt — 1st Dan (1 Dan)',
          associationLabel: 'Association Page',
          associationLinkText: 'instagram.com/kata.kz',
          associationHref: 'https://www.instagram.com/kata.kz/',
          associationNote: 'Instagram page (used while the main website is outdated)',
          images: [
            {
              src: './images/aikido-3.jpg',
              alt: 'Aikido dojo training with ukemi falls and instructors',
              fallbackText: 'Aikido Dojo Training',
            },
            {
              src: './images/aikido-2.jpg',
              alt: 'Aikido 1st Dan black belt certificate presentation in the dojo',
              fallbackText: 'Aikido 1st Dan Certificate',
            },
            {
              src: './images/aikido-1.jpg',
              alt: 'Aikido kanji calligraphy inside a red brushed circle',
              fallbackText: 'Aikido Emblem',
            },
          ],
        },
      },
    ],
  },
  projects: {
    title: 'Projects',
    subtitle: 'Selected game development projects created during my studies.',
    items: [
      {
        id: 'cornerless',
        title: 'Cornerless',
        type: 'Game Project',
        platformOrEngine: 'Unreal Engine',
        context: 'Developed as part of a KBTU course',
        themeOrConcept: 'Sci-fi horror',
        description:
          'A sci-fi horror game set in a partially destroyed facility with holes in its walls, floors, and ceiling. Giant eyes with red irises observe the player and can inflict damage. To escape, the player must move through the facility while avoiding the eyes, activate a generator, and operate a control panel.',
        details: [
          { label: 'Context', value: 'Developed as part of a KBTU course' },
          { label: 'Theme', value: 'Sci-fi horror' },
          {
            label: 'Objective',
            value:
              'Avoid the observing eyes, activate a generator, use a control panel, and escape.',
          },
        ],
        imageSrc: './images/cornerless-project.jpg',
        imageAlt: 'Title screen screenshot of the Cornerless Unreal Engine game project',
        imageFallbackText: 'Cornerless Project Image Placeholder',
      },
      {
        id: 'mms',
        title: 'MMS',
        type: 'Game Development Project',
        platformOrEngine: 'Roblox',
        context: 'Personal / student game project',
        themeOrConcept: 'Shop management, dungeon exploration, potion crafting',
        description:
          'A Roblox game combining exploration, resource collection, crafting, and shop management. The player controls a rat who explores troll caves, gathers ingredients and other loot, returns to a shop, crafts potions using discovered recipes, and sells them to NPC customers.',
        details: [
          { label: 'Platform', value: 'Roblox' },
          {
            label: 'Core Loop',
            value:
              'Explore troll caves, collect ingredients and loot, craft potions from recipes, and sell to NPC customers.',
          },
        ],
        imageSrc: './images/mms-project.jpg',
        imageAlt: 'Gameplay screenshot of the MMS Roblox project showing the rat character in front of the shop',
        imageFallbackText: 'MMS Project Image Placeholder',
      },
    ],
  },
  career: {
    title: 'Career Goals',
    subtitle: 'Direction after completing my university degree.',
    statement:
      'After graduation, I would like to work in the IT department of a large company, in an environment where responsibilities and workload are distributed across a team. I also want to continue developing computer games in my free time.',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Direct ways to get in touch regarding studies, internships, or projects.',
    invitation:
      'Feel free to reach out by email or explore my repositories on GitHub.',
    channels: [
      {
        id: 'email',
        label: 'Email',
        displayText: 'a_bashlanov@kbtu.kz',
        href: 'mailto:a_bashlanov@kbtu.kz',
        statusNote: 'University email address',
      },
      {
        id: 'github',
        label: 'GitHub',
        displayText: 'github.com/UnEnjoyerr',
        href: 'https://github.com/UnEnjoyerr',
        isExternal: true,
        statusNote: 'Source code and repositories',
      },
    ],
  },
  footer: {
    copyright: '© 2026 Alexandr · Information Systems Student at KBTU',
  },
};
