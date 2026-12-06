# Privacy and Ethics Review

## 1. Avoiding Oversharing Personal Information

Publishing a student portfolio online creates permanent public exposure. To protect personal privacy, this website includes only explicitly approved details: first name (Alexandr), university (KBTU), major (Information Systems), previous school (School №89), completed course titles/codes, general interests, two project summaries, and career goals. Sensitive identifiers such as surname, date of birth, home address, phone number, and student ID are intentionally omitted.

## 2. Contact Information and Consent

The owner's email address has not yet been approved for public display. Rather than inventing a placeholder email that could mislead visitors or expose a real address prematurely, the Contact section displays clearly labelled placeholders for Email, GitHub, and LinkedIn. No fake contact form is included, avoiding deceptive UI that pretends to send messages when no backend exists.

## 3. Copyright and Image Licensing

All three image areas (profile photo, Cornerless, MMS) currently use locally generated neutral PNG placeholders stored in `public/images/`. No stock photos, copyrighted game artwork, or third-party assets were copied without permission. When real screenshots or photos are added later, they must belong to the owner or carry an appropriate license.

## 4. Avoiding Fabricated Claims

Academic and professional integrity requires strict accuracy:
- No invented work experience, awards, GPA, or semester dates are included.
- All 20 listed courses are presented strictly as completed coursework.
- **Cornerless** is described accurately as a KBTU course project without claiming commercial release.
- **MMS** is described accurately by its gameplay loop without fabricating player counts, popularity, or revenue.

## 5. Risks of AI-Generated Content

When using AI tools during software development, common risks include generic marketing language, hallucinated credentials, and incomplete translations. These risks were mitigated by locking all personal facts to the provided specification, enforcing strict TypeScript interfaces (`TranslationContent`) across `en`, `ru`, and `kz` files, and reviewing every section against the source requirements.

## 6. Bias and Misleading Descriptions

Descriptions of interests (music, playing/developing computer games, practicing aikido) and technical skills are kept factual and restrained, avoiding exaggerated claims of mastery or seniority.

## 7. Account Security

The repository contains no API keys, passwords, tokens, or `.env` secrets. Because the site is purely static, there are no authentication endpoints or administrative panels to secure in the application code itself. Hosting credentials (e.g., InfinityFree FTP/File Manager login) must remain private and never be committed to version control.

## 8. Why No Database or Personal Data Collection Is Needed

A personal portfolio for presenting static academic and project information does not require user accounts, server-side sessions, or visitor tracking. Avoiding a database eliminates risks of data breaches, SQL injection, and GDPR/privacy compliance overhead. The only client-side storage used is a single `localStorage` key (`portfolio_language`) storing `'en'`, `'ru'`, or `'kz'` solely for user convenience.
