# Architecture

## Tech [CONFIRMED]

Next.js 16.5 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase, framer-motion (admin only), next-themes, nodemailer 10. Hosted on Vercel at devdas-portfolio.vercel.app.

## Where things are

| Path | What |
|---|---|
| `src/app/` | Pages. `layout.tsx` wraps both the public site and admin |
| `src/components/shared/` | Public site components |
| `src/components/admin/`, `src/components/ui/` | Admin panel and its building blocks |
| `src/lib/` | Supabase clients, security helpers, `cn` |
| `src/proxy.ts` | Session refresh and admin protection |
| `src/types/supabase.ts` | Database types |
| `src/content/` | Content kept in code: the five featured projects, project pictures, dog photos, student groups and events |
| `public/pixel/` | Pixel art |

## Data

| Table | Used for |
|---|---|
| `projects` | Project pages. The home page uses `src/content/featured-projects.ts` instead |
| `blogs` | Blog |
| `site_settings` | Photos, resume and social links. The bio and the number counters are no longer shown |
| `skill_categories`, `skills` | Skills |
| `clients` | Client logos. Empty, and not used in the redesign |

- **Projects** stay in Supabase. New ones are added through one reviewed SQL file.
- **Project pictures:** the one uploaded in admin is used first, then `src/content/project-images.ts`.
- **The live site and every preview share one database.** A change there shows on devdas-portfolio.vercel.app straight away.
- **Community and life** content lives in `src/content/` as plain TypeScript. `shortcut: Dev cannot edit it from admin; move it to Supabase if Dev wants that.`
- **Street shops** are fixed in `Street.tsx`, because each shop is drawn into the artwork.

## Keeping public pages light

- Public pages must not import `src/lib/supabase/client.ts` or framer-motion. They cost visitors about 90 KB. Use `supabaseRest` in `src/lib/supabase/rest.ts` for small requests in the browser.
- Import admin-only parts directly, not through `src/components/shared/index.ts`.

## Theme

- The public site always uses the `site` theme. `ThemeProvider.tsx` forces it on every page outside `/admin`.
- `.site` in `globals.css` gives the shared colour names new values, so pages not redesigned yet already match. Old gradients become one flat colour.
- The admin panel keeps its light and dark themes. The switch is in the admin sidebar.
- New classes: `bg-marigold`, `text-plum` and so on, `font-pixel`, `pixel-border`.
- Navbar and Footer already hide themselves on `/admin`.

## The street

- `Street.tsx` holds the places, words, links and buttons.
- `street-walk.ts` moves Dev and the dog, and turns day into night. It writes to the page directly, so React does not re-render on every frame.
- Place positions must match the drawing in `brain/design/art/street.py`.
- On the home page the header sits on top of the sky and turns cream at night.
- `npm test` checks the walking logic.
- `StreetScene.tsx` shows a still piece of the same drawing, on the Community and Life pages.

## Text from the admin editor

Project and blog text goes through `cleanRichText` in `src/lib/rich-text.ts`, which uses `sanitize-html`. It removes unsafe code and inline colours, and lets long lines wrap. Do not go back to `isomorphic-dompurify`: it broke every project page on Vercel.

## Contact form

- `Contact.tsx` posts to `/api/contact`, which emails Dev through Gmail.
- If the email cannot be sent, the visitor is told so and keeps their message. It never claims a message was sent when it was not.
- The API accepts requests from the site itself, so the form also works on preview links.

## Environment variable names

`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GMAIL_USER`, `GMAIL_PASS`. Values live only in `.env.local` and Vercel.
