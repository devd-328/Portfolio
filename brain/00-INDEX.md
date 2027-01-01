---
last_updated: 2026-12-18
---

# Brain index: Dev Das portfolio

This folder is the single source of truth for the redesign. If something is not here or in the code, it is not a fact.

**Right now:** The redesign is live since 2026-12-18, now at devdas-portfolio.vercel.app (devdas.tech expired on 2026-12-29). What is left is in Step 10 of [06-PLAN.md](06-PLAN.md).

## Files in this folder

| File | What it holds |
|---|---|
| [00-INDEX.md](00-INDEX.md) | This map, and which site files the redesign touches |
| [01-OVERVIEW.md](01-OVERVIEW.md) | Goal, audience, pages, what is in and out |
| [02-RULES.md](02-RULES.md) | Rules for every work session |
| [03-ARCHITECTURE.md](03-ARCHITECTURE.md) | Tech, folders, data, routes |
| [04-DESIGN-SYSTEM.md](04-DESIGN-SYSTEM.md) | Colours, type, buttons, artwork, motion |
| [05-CONTENT.md](05-CONTENT.md) | Project list, copy, and what Dev still needs to send |
| [06-PLAN.md](06-PLAN.md) | The implementation plan, step by step |
| [07-DECISIONS.md](07-DECISIONS.md) | What was decided and why |
| [08-PROGRESS.md](08-PROGRESS.md) | Change log and known issues |
| [drafts/](drafts/) | Blog posts waiting for review |
| [design/home.dc.html](design/home.dc.html) | Source of the approved home page mockup, including the street's walking logic |
| [design/share-image.html](design/share-image.html) | Source of the picture shown when the site is shared |
| [design/art/](design/art/) | Python scripts that draw all the pixel art |

The finished images live in [public/pixel/](../public/pixel/).

## Status tags

| Tag | Meaning |
|---|---|
| [CONFIRMED] | Dev said it, or it exists in the code |
| [ASSUMED] | A guess that needs Dev's approval |
| [TBD] | Unknown, ask Dev |

## Site files the redesign touches

| Area | Files | Step |
|---|---|---|
| Fonts, colours, frame | `src/app/layout.tsx`, `src/app/globals.css` | 1 |
| Header and footer | `src/components/shared/Navbar.tsx`, `Footer.tsx`, `ThemeProvider.tsx` | 1 |
| Street | `src/components/shared/Street.tsx`, `src/lib/street-walk.ts` and its test | 2 |
| Home | `src/app/page.tsx`, `src/app/loading.tsx`, `Projects.tsx`, `About.tsx`, `Community.tsx`, `Dogs.tsx`, `Campfire.tsx`, `src/content/` | 2, 3 |
| Projects | `src/app/projects/**`, `ProjectListing.tsx`, `ProjectGallery.tsx`, `src/content/project-images.ts`, `supabase/migrations/20261218_add_projects.sql` | 4 |
| About, skills, contact | `src/app/about/`, `skills/`, `contact/`, `Contact.tsx`, `src/app/api/contact/route.ts`, `src/lib/security/cors.ts` | 5 |
| Community and life | `src/app/community/`, `src/app/life/`, `StreetScene.tsx` (all new) | 6 |
| Blog | `src/app/blog/**`, `src/lib/rich-text.ts` | 7 |
| Search and sharing | `src/app/sitemap.ts`, page `metadata`, `public/og-street.png`, `src/app/icon.jpg`, `src/app/not-found.tsx` | 9 |

Not touched: `src/app/admin/**` (except the theme switch, moved into its sidebar in Step 1), `src/components/admin/**`, `src/components/ui/**`, and sign-in.

## Session routine

- **Start:** read this file, `02-RULES.md`, the current step in `06-PLAN.md`, and `08-PROGRESS.md`.
- **During:** log decisions in `07-DECISIONS.md`. Tag guesses [ASSUMED].
- **End:** tick the plan, update `08-PROGRESS.md`, and change the "Right now" line above.
