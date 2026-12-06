# Requirements Specification

## 1. Project Purpose

This project is a personal portfolio website for Alexandr, an Information Systems student at KBTU (Kazakh-British Technical University), created for Software Engineering TSIS #01. Its purpose is to present accurate academic background, completed coursework, game development projects, personal interests, and career goals in a clean, accessible, multilingual static web application.

## 2. Target Audience

- University faculty and teaching staff reviewing TSIS #01
- Potential employers, technical recruiters, and internship coordinators
- Peers, collaborators, and visitors interested in the owner's studies and game projects

## 3. User Goals

- Quickly understand who Alexandr is, his university major, and his academic background
- Inspect all 20 completed university subjects grouped by discipline
- Review the Cornerless (Unreal Engine) and MMS (Roblox) game projects
- Read the portfolio in English, Russian, or Kazakh seamlessly
- Navigate sections easily on desktop, tablet, or mobile devices

## 4. Project Scope

- Single-page static portfolio website built with React, Vite, and TypeScript
- Six core sections: Home / Introduction, Education, Interests, Projects, Career Goals, and Contact
- Complete trilingual support (`EN`, `RU`, `KZ`) with English as the first-visit default and `localStorage` persistence
- Replaceable neutral image placeholders for profile photo and both projects
- Static deployment compatibility (InfinityFree free subdomain with HTTPS)
- Software engineering documentation, diagrams, wireframes, and test plan

## 5. Out-of-Scope Features

- Backend server, database, or user authentication
- Working contact form or third-party email API integration
- Analytics, tracking scripts, or advertising
- Blog, CMS, or admin dashboard
- Unverified personal claims, grades, awards, or fabricated project screenshots

## 6. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | The homepage loads and displays Alexandr's introduction, profile placeholder, summary, and links to Projects and Education. |
| FR-02 | Header and footer navigation links smoothly scroll to all six sections (`#home`, `#education`, `#interests`, `#projects`, `#career`, `#contact`). |
| FR-03 | A visible language switcher in the header switches the entire interface between English (`EN`), Russian (`RU`), and Kazakh (`KZ`). |
| FR-04 | English is selected by default on a visitor's first visit or when stored language data is missing or invalid. |
| FR-05 | Selecting a language persists the choice in `localStorage` and restores it on subsequent visits. |
| FR-06 | Switching languages updates `document.documentElement.lang`, `<title>`, and `<meta name="description">`, while keeping the user at their current scroll position. |
| FR-07 | The Education section displays KBTU (Information Systems), School №89, and an expandable/collapsible list of all 20 completed subjects with course codes grouped into 5 categories. |
| FR-08 | The Projects section displays distinct cards for **Cornerless** (Unreal Engine) and **MMS** (Roblox) with accurate descriptions and replaceable image placeholders. |
| FR-09 | The Contact section displays clearly labelled placeholders for Email, GitHub, and LinkedIn without pretending to submit a fake form. |
| FR-10 | Responsive mobile navigation toggles cleanly via an accessible menu button on smaller screens. |

## 7. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | **Static Deployability:** Production build (`dist/`) consists solely of static HTML, CSS, JS, and asset files using relative paths (`base: './'`). |
| NFR-02 | **Accessibility:** Semantic HTML5 landmarks, proper heading hierarchy (`h1` -> `h2` -> `h3` -> `h4`), keyboard-accessible controls, visible `:focus-visible` outlines, and `prefers-reduced-motion` support. |
| NFR-03 | **Responsiveness:** Layout adapts cleanly across desktop (`>900px`), tablet (`721px–900px`), and mobile (`<=720px`) viewports without horizontal overflow. |
| NFR-04 | **Encoding & Typography:** UTF-8 encoding and font stack supporting Latin, Cyrillic, and Kazakh-specific characters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`). |
| NFR-05 | **Maintainability:** Separation of presentation components (`src/components/`) and structured translation data (`src/content/translations/`). |
| NFR-06 | **Privacy & Security:** Zero external tracking, zero secret keys, and zero collection or transmission of personal data. |

## 8. Acceptance Criteria

- All 6 sections and all 20 completed courses are rendered accurately.
- EN, RU, and KZ translations are complete with no untranslated UI fragments.
- First visit defaults to EN; language selection persists across reloads.
- Production build succeeds cleanly with zero TypeScript or Vite errors.
- No fake contact form or fabricated personal information exists.

## 9. Agile Backlog

| Priority | Story / Task | Status |
|---|---|---|
| High | Project setup with React, Vite, TypeScript, and CSS design tokens | Done |
| High | Implement Header, Footer, and 6 content sections | Done |
| High | Add all 20 KBTU courses grouped into 5 categories | Done |
| High | Implement Cornerless and MMS project cards with placeholders | Done |
| High | Implement EN/RU/KZ translation system with localStorage persistence | Done |
| Medium | Accessibility review (skip link, ARIA labels, focus states, reduced motion) | Done |
| Medium | Complete SE documentation, Mermaid diagrams, wireframes, and test plan | In Progress |
| Low | Replace placeholders with approved personal photo, project screenshots, and public contact links | Pending Owner Input |
| Low | Deploy `dist/` to InfinityFree HTTPS subdomain and verify live site | Pending Deployment |
