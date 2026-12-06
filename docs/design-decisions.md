# Architecture and Design Decisions

## 1. Website Architecture

The portfolio is a static single-page React + TypeScript application bundled with Vite (`base: './'`). It has no backend, database, or server-side routing, making it directly deployable to static hosts such as InfinityFree.

## 2. Page and Component Structure

- **`App.tsx`**: Root component managing the active language state, updating document metadata (`lang`, `title`, `meta[name="description"]`), and rendering the six content sections.
- **`Header.tsx`**: Sticky top bar with brand link, desktop anchor navigation, `LanguageSwitcher`, and accessible mobile menu toggle.
- **`Section.tsx`**: Reusable semantic `<section>` wrapper with consistent spacing and `aria-labelledby` heading linkage.
- **`CourseworkList.tsx`**: Expandable/collapsible container displaying all 20 completed KBTU courses grouped into 5 categories.
- **`ProjectCard.tsx`**: Structured card displaying project image (`PlaceholderImage`), engine/platform tags, summary, and key details.
- **`PlaceholderImage.tsx`**: Image wrapper that preserves aspect ratio and falls back to a neutral text container if an image file is missing.
- **`Footer.tsx`**: Copyright notice and mirrored section links.

## 3. Navigation

Navigation uses standard HTML hash anchors (`#home`, `#education`, `#interests`, `#projects`, `#career`, `#contact`) with CSS `scroll-behavior: smooth` (disabled automatically under `prefers-reduced-motion: reduce`) and `scroll-padding-top` to account for the sticky header height. Hash anchors require zero server-side URL rewrite rules.

## 4. Language-Switching Mechanism and Storage Approach

All UI strings, accessibility labels, coursework, and project descriptions are stored in `src/content/translations/{en,ru,kz}.ts`, typed against a shared `TranslationContent` interface in `types.ts`.

- On initial load, `getStoredLanguage()` reads `localStorage.getItem('portfolio_language')`. If missing or invalid, it falls back to `'en'` (English).
- When the user clicks `EN`, `RU`, or `KZ`, React updates the `language` state in place (preserving the user's current scroll position), saves the choice to `localStorage`, and updates `<html lang>`, `<title>`, and `<meta name="description">`.

## 5. Key Design Decisions

### Decision 1: Typed TypeScript Translation Modules vs. External i18n Library

- **Choice:** Use a custom, strongly typed `TranslationContent` interface with separate `en.ts`, `ru.ts`, and `kz.ts` modules instead of `i18next` or `react-intl`.
- **Rationale:** A portfolio has a fixed, well-defined content structure. TypeScript's compiler (`tsc --noEmit`) guarantees at build time that all three languages have 100% key parity and zero missing translations, while keeping the bundle small with zero extra runtime dependencies.
- **Trade-off:** Adding dynamic pluralization rules or remote translation loading later would require migrating to an i18n library, which is unnecessary for a static student portfolio.

### Decision 2: Single-Page Anchor Navigation vs. Client-Side Multi-Page Routing

- **Choice:** Use single-page hash-anchor navigation (`#section`) rather than `react-router-dom` with multi-page routes (`/projects`, `/education`).
- **Rationale:** Static shared hosting environments like InfinityFree may not be configured with `.htaccess` fallback rules for SPA history routing, causing `404` errors on page refresh. Hash anchors work reliably on any static file server and allow visitors to scan the entire portfolio smoothly.
- **Trade-off:** All six sections are rendered in a single DOM tree rather than split across separate URLs, which is well-suited for a concise portfolio.

### Decision 3: Plain CSS with Custom Properties vs. Heavy UI Framework

- **Choice:** Use a single modular stylesheet (`src/styles/global.css`) with CSS custom properties (`--accent`, `--bg-page`, `--border`) and CSS Grid/Flexbox.
- **Rationale:** Keeps the project easy to read, inspect, and maintain for a university Software Engineering assignment without build-tool complexity or unused CSS utility bloat.
- **Trade-off:** Component styles live in one shared CSS file rather than scoped CSS modules, requiring disciplined class naming.
