# Personal Portfolio Website — Alexandr (KBTU)

A clean, responsive, multilingual personal portfolio website built for **Software Engineering TSIS #01**. It presents Alexandr's academic background at KBTU (Information Systems), all 20 completed university subjects, game development projects (**Cornerless** and **MMS**), personal interests, career goals, and contact placeholders.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Semantic HTML5 + modular CSS (`src/styles/global.css`) with CSS custom properties
- **Internationalization:** Strongly typed translation modules (`EN`, `RU`, `KZ`) with `localStorage` persistence
- **Deployment Target:** Static file hosting (InfinityFree free subdomain with HTTPS)

## Project Structure

```text
/
├── public/
│   ├── images/
│   │   ├── profile-placeholder.png
│   │   ├── cornerless-placeholder.png
│   │   └── mms-placeholder.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CourseworkList.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   ├── PlaceholderImage.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Section.tsx
│   ├── content/
│   │   └── translations/
│   │       ├── en.ts
│   │       ├── ru.ts
│   │       ├── kz.ts
│   │       ├── types.ts
│   │       └── index.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── docs/
│   ├── requirements.md
│   ├── privacy-and-ethics.md
│   ├── design-decisions.md
│   ├── sitemap.mmd
│   ├── sequence-diagram.mmd
│   ├── component-diagram.mmd
│   ├── wireframes.md
│   └── test-plan.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── AGENTS.md
```

## Setup and Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
3. **Run TypeScript typecheck:**
   ```bash
   npm run typecheck
   ```

## Production Build

To compile TypeScript and generate the static production bundle:

```bash
npm run build
```

The production output is written to the **`dist/`** directory. You can preview the built static site locally with:

```bash
npm run preview
```

## Static Deployment (InfinityFree)

1. Run `npm run build` to generate the `dist/` folder.
2. Log in to your InfinityFree Control Panel and open **Online File Manager** (or connect via FTP to `htdocs/`).
3. Upload **all contents** inside `dist/` (such as `index.html`, `favicon.svg`, `assets/`, and `images/`) directly into `htdocs/`.
4. Ensure your InfinityFree subdomain has SSL/HTTPS enabled and visit the live URL to verify all assets, translations, and navigation links.
