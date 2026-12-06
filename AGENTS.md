# AGENTS.md — Repository Guidelines

## Project Scope

This repository contains a static personal portfolio website for **Alexandr**, an Information Systems student at **KBTU (Kazakh-British Technical University)**, developed for Software Engineering TSIS #01.

## Coding Conventions

- Keep content strictly separated from presentation: edit text and translations in `src/content/translations/{en,ru,kz}.ts`, and UI structure in `src/components/`.
- Any change to `TranslationContent` in `src/content/translations/types.ts` must be applied across all three language files (`en.ts`, `ru.ts`, `kz.ts`) so TypeScript compilation (`npm run typecheck`) passes.
- Use semantic HTML5 elements, preserve heading hierarchy (`h1` -> `h2` -> `h3` -> `h4`), and keep all interactive controls keyboard-accessible.
- Use relative asset paths (`./images/...`) and `base: './'` in `vite.config.ts` for static hosting compatibility.

## Important Constraints

- **No fabricated personal data:** Do not invent a surname, age, GPA, semester dates, work experience, awards, or contact details.
- **No fake contact forms:** Do not add non-functional forms or pretend-working email submission.
- **No backend or paid services:** The site must remain 100% static and deployable from `dist/`.
- **Default language:** English (`en`) must be the default on first visit, with `localStorage` persistence for `en`, `ru`, and `kz`.

## Acceptance Criteria

- All 6 sections (`home`, `education`, `interests`, `projects`, `career`, `contact`) are present and navigable.
- All 20 completed KBTU courses and both projects (`Cornerless`, `MMS`) match the approved specification.
- `npm run build` succeeds without errors.
- Documentation in `docs/` accurately reflects the implemented codebase and verified test results.
