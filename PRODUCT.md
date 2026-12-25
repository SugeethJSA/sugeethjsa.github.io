# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: recruiters, hiring managers, and potential collaborators evaluating Sugeeth for opportunities (internships, roles, projects). Secondary: peers and students in the VIT Chennai / Chennai tech community, and readers of his technical writing. Situation: they arrive from a link, search, or referral and need to quickly understand who Sugeeth is, what he has built, and how to contact him.

## Product Purpose
A personal portfolio for Sugeeth Jayaraj S A (sugeethjsa.com) that showcases his projects, experience, achievements, and skills, and hosts his writing (blog, docs, stories). Success means a visitor can assess his fit/opportunity quickly and reach out, and returning peers can find his writing and resources.

## Positioning
A student developer-innovator portfolio that combines shipped projects, community/leadership work, and practical writing/resources in one place - not just a resume page, but a living hub for Sugeeth's work and notes.

## Operating Context
Used on desktop and mobile browsers, typically via direct links shared on resumes, LinkedIn/GitHub, or peer networks. Content includes project demos/repos, experience/education, achievements, blog posts, docs, stories, RSS, and search.

## Capabilities and Constraints
- Must preserve all existing site sections/content areas: home, about, projects, achievements, blog, docs, stories, RSS, and search-index.
- Existing content lives in the repo (e.g. `src/data/portfolio.json`, `src/content/`, public assets) and should remain the source of truth unless the user changes it.
- Deployed as a web portfolio at sugeethjsa.com (Next.js app in this repo).
- Terminology/content voice should remain Sugeeth's (no invented testimonials, metrics, or claims).

## Brand Commitments
- Name: Sugeeth Jayaraj S A. Domain: sugeethjsa.com.
- Existing content, profile, projects, and writing are canonical.
- User-requested binding reference for the redesign: adapt the Ubuntu-desktop OS portfolio concept from Anas Arfeen's portfolio (cloned locally at `../../AnasPortfolio`, source https://github.com/Anasarfeen123/portfolio) for Sugeeth's site. (Visual treatment to be defined in the redesign flow; this records the reference, not a design spec.)

## Evidence on Hand
- Profile, bio, stats, skills, experience, education, projects: `src/data/portfolio.json`.
- About copy: `sugeeth_about.txt`.
- Blog/docs/stories content: `src/content/`.
- Public assets/images: `public/`.
- Resume: `public/Profile.pdf` (referenced as `/Profile.pdf`).
- Reference portfolio (external, for design reference): `../../AnasPortfolio`.

## Product Principles
1. **Credible over flashy** - real projects, roles, and writing lead; no fabricated proof.
2. **Fast to scan, easy to contact** - a first-time evaluator gets the essentials within seconds.
3. **A living hub** - portfolio and writing/resources coexist without one burying the other.
4. **Carry the full body of work** - preserve the breadth of Sugeeth's content while changing the presentation.
5. **Respect the person behind it** - keep Sugeeth's voice and identity; the reference inspires the form, it doesn't replace the owner.

## Accessibility & Inclusion
No specific accessibility standard stated beyond good web practice; the site should remain usable on mobile and desktop and keyboard/screen-reader friendly.
