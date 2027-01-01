<div align="center">
  <img src="./docs/street-walk.gif" alt="Dev and a street dog walk past pixel-art shops at night, from Umerkot Fort to a campfire by the sea in Karachi" width="100%">

  # Dev Das, portfolio

  The portfolio of a full-stack developer in Karachi. It opens with a pixel-art street you can walk, where every shop is a project I built.

  **[devdas-portfolio.vercel.app](https://devdas-portfolio.vercel.app)**
</div>

## What's on the site

- **A walkable street.** Walk with a street dog from Umerkot to a campfire by the sea in Karachi. Click the street, hold the arrows or use the arrow keys. Each shop opens one of my projects, and day turns to night as you go.
- **Small details.** Fires flicker, chai steams and tails wag. Petting a street dog shows a photo of a real dog I've met.
- **A normal page below it.** Recruiters can skip the street and scroll straight to projects, the about section and contact.
- **Pages:** projects with filters and detail pages, about, skills, community, life, blog and contact.
- **Admin panel** at `/admin`, with optional two-factor sign-in, to edit projects, blog posts, skills and settings.

It works on phones, with a keyboard, and with animations turned off. With reduced motion on, nothing moves and walking jumps straight to each stop.

## Built with

| Area | Tools |
| --- | --- |
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Jersey 15 and Rubik fonts |
| Data and sign-in | Supabase (Postgres, Auth, Storage) |
| Contact form | Nodemailer, through Gmail |
| Pixel art | Python and Pillow scripts in `brain/design/art/` |
| Hosting | Vercel |

## Run it locally

You need Node.js 20 or newer and a Supabase project.

```bash
git clone https://github.com/devd-328/Portfolio.git
cd Portfolio
npm install
cp .env.local.example .env.local
npm run dev
```

Then open http://localhost:3000.

Fill in `.env.local`:

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `GMAIL_USER` | Gmail address that sends contact form emails |
| `GMAIL_PASS` | A [Google app password](https://myaccount.google.com/apppasswords) for that address |
| `CONTACT_EMAIL` | Where messages go. Optional, defaults to `GMAIL_USER` |

Without the Gmail settings the site still runs, but the contact form tells visitors their message could not be sent.

### Database

The site reads these Supabase tables: `projects`, `blogs`, `site_settings`, `skill_categories`, `skills` and `page_views`. Admin also uses `clients`.

`supabase/schema.sql` and `supabase/migrations/add_skills_tables.sql` are older than the live database. They don't create `site_settings`, `clients` or `page_views`, or the `slug` column on `projects`, so check your tables against `src/types/supabase.ts` when setting up a new project.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm run start` | Runs the production build |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Tests the street's walking logic and the text sanitiser |

## Where things are

```text
brain/                  Plan, design system, decisions and progress. Start at brain/00-INDEX.md
  design/art/           Scripts that draw the pixel art
public/pixel/           The pixel art the site uses
src/app/                Pages, the admin panel and the contact API
src/components/shared/  Public site parts, including Street.tsx
src/lib/street-walk.ts  Walking, day and night on the street
src/content/            Content kept in code: featured projects, dog photos, community
supabase/               Database files
```

## Changing the pixel art

The art is drawn by code, so it can be changed and redrawn. You need Python and Pillow.

```bash
python brain/design/art/street.py
python brain/design/art/night.py
python brain/design/art/journey.py
```

Shop positions on the street are set in `street.py`, and must match `src/components/shared/Street.tsx`.

## Contact

[devdas-portfolio.vercel.app](https://devdas-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/dev-das-webdev/) · [GitHub](https://github.com/devd-328) · [Email](mailto:devdas.tech10@gmail.com)
