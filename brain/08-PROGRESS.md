# Progress

## Change log

### 2026-12-22: README recording

- The README banner pointed to `public/og-image.png`, which is not in the repository, so GitHub showed a broken image. It now shows `docs/street-walk.gif`, a recording of the walk made from Dev's screen capture.
- The GIF is in `docs/` and not `public/`, so the website does not serve it. No site code changed.

### 2026-12-20: Lighter public pages, second blog draft

- Toasts load only in admin now, and the postcard drawing code loads on the first tap. The unused ThemeToggle is deleted. Home page JavaScript went from about 250 KB to 238 KB gzipped, measured on a local production build against the live site.
- New draft `brain/drafts/walkable-street.md`, about building the street. Every fact in it is from what was built. The SQL to add it to the blog, unpublished, was given in chat, because it needs the admin email.
- The university fees draft still waits for Dev's two personal notes.

### 2026-12-20: Quality check

- Lighthouse on devdas.tech: accessibility, best practices and SEO 100 on phone and desktop. Speed 95 on desktop, 65 on a phone at night.
- All 29 sitemap pages load and 99 of 100 links work. LinkedIn answers 999 to checkers only.
- Fixed: night visitors waited for the JavaScript before the sky turned dark, so they saw a flash of day and the largest picture came late. A script in the page head now starts the night and fetches its pictures first.
- Fixed: keyboard and screen reader visitors passed 16 street stops before "The 30-second version". It is now the first stop after the header.
- Not fixed, small: one project picture is 12 KB larger than needed, and Vercel's own analytics scripts have short caching.

### 2026-12-20: Postcard

- "Take a postcard" in the street controls draws the street as it looks now (night, lights, signs, Dev, the dogs) into a 1200 x 630 pixel postcard, with a date and weather stamp, "Greetings from Dev's street" and devdas.tech. Visitors can download it, or share it where the browser allows sharing files (mostly phones).
- It repaints from the page's own pictures, in `src/lib/postcard.ts`, so there is no new dependency.
- A seventh passport stamp, "Sent a postcard".
- Checked day and night, desktop and phone. Rain and snow on a postcard were not seen, though they use the same drawing as the sky.

### 2026-12-19: Night cart and night lights

- A fried chicken cart appears by the campfire only at night. Tapping it walks Dev over and shows "Good day, bad day, deadline day: it ends at KFC."
- The winter lights use a lighter wire at night, so the strand shows on the dark sky.
- Fixed the missing space in "In a hurry? The 30-second version" on wide screens.
- Checked at night on desktop and phone sizes.

### 2026-12-19: FlyRank removed, anime added

- FlyRank AI is gone from the About page, the 30-second version and the resume scroll. Dev did not complete that internship. The uploaded resume PDF was not checked.
- The Life page has an "Anime, a lot of it" section with Dev's top eight.
- The street has an anime kiosk in the park with the same top eight, and five fan nods drawn as everyday things, not characters: a black notebook on the bench, a checkered cloth on the tea stall, a scouts poster on a lamp post, a fishing rod by the sea, and the boat sailing west. Finding all five gives the new "Anime fan" passport stamp.
- Checked on desktop and phone sizes, day and night.

### 2026-12-19: Clock sky, 30-second version, passport

- The street starts at night when the visitor's clock says 7pm to 6am. "Make it day" still works.
- "The 30-second version" button under the intro opens a card for recruiters: photo, pitch, three projects, resume and contact.
- A street passport in the controls collects five stamps in the visitor's browser: walk the street, meet every dog, find the cat, poke Dev, leave a note.
- On phones the winter lights hang a little lower, below the new button.
- Checked on desktop and phone sizes. The "Walked the street" and "Left a note" stamps were not triggered by hand.

### 2026-12-18: Street extras

- Hidden secrets: the Konami code sends a cat across the street, poking Dev five times makes him talk, and petting all five dogs gives them party hats.
- A "Now building" sign above the truck shows the public GitHub repo pushed most recently. Hide a repo by adding it to `SKIP` in `src/lib/github.ts`.
- Each project shop has a "How I built it" button to its page on this site.
- The contact form has a red post box. A letter flies into it when a message is sent.
- A "My resume" sign above the tea stall opens the resume as an unrolling scroll, with a download button.
- Each street dog has a job title in its bubble.
- A guestbook wall on the home page. Notes stay hidden until approved in admin, under Guestbook. The SQL is in `supabase/migrations/20261218_add_guestbook.sql`.
- Checked each one locally at desktop and phone sizes. Not checked: a real guestbook note end to end, so as not to leave a test note in the live queue.

### 2026-12-18: Street seasons

- The street decorates itself for the visitor's season: winter lights strung across the street, spring petals, summer butterflies, autumn leaves. The seasons flip for visitors in the southern hemisphere.
- Checked all four seasons by forcing the date locally, on desktop and phone sizes. They stop moving with reduced motion.

### 2026-12-18: Street weather

- The street shows the visitor's weather: rain, snow, storm, fog or clouds. The location comes from Vercel's IP headers and the weather from Open-Meteo (free, no key). It falls back to Karachi locally.
- A sign by the controls shows the visitor's date, temperature and city.
- Checked every weather type by forcing it locally, on desktop and phone sizes, day and night. Lightning and falling drops stop with reduced motion. Not checked on Vercel yet, where the real location is used.

### 2026-12-18: Live

- Pull request #3 merged. All 21 project pages, the blog and every other page load on devdas.tech.
- Public sign-ups in Supabase are off.

### 2026-12-18: Launch, and a fix

- Dev merged the redesign into `main` (pull request #2), together with Vercel's analytics pull request (#1). devdas.tech now runs the redesign.
- On Vercel, every project page and blog post showed an error 500. Other pages were fine. Vercel's logs were not available, but only the pages that load `isomorphic-dompurify` failed, even for a post that does not exist.
- Replaced it with `sanitize-html`, which does not need jsdom. Added 3 tests. In a Vercel-style build, all 21 project pages and the blog load.

### 2026-12-18: Security updates

- Next.js 16.1.6 to 16.5.3, nodemailer 7 to 10, and fixes for the packages they use. Known problems went from 12 (1 critical, 8 high) to 1 low. The live site, on the old versions, has 14.
- The one left is in Quill, the admin blog editor. Only signed-in admins use it. No fix exists yet.
- Rechecked: types, tests, build, every page, the Gmail login, sending through a fake mail server, the street with mouse, keyboard and touch-style holding, and admin.

### 2026-12-18: Step 9

- Public pages load a third less code: 273 KB down to 181 KB. The tab icon went from 103 KB to 8 KB, and the share picture from 503 KB to 16 KB.
- New share picture, clearer page titles and descriptions, and a 404 page in the site's style.
- Speed on a simulated slow phone, middle of five runs out of 100: home 83, projects 87, contact 91, about 97.
- Accessibility: no problems found by axe on 12 pages at two sizes, or on the home page at night. Every control can be reached with the keyboard and shows where you are.
- Not checked: a real phone, a screen reader used by a person, and the admin pages behind the login.
- Deleted 19 leftover files and 4 unused packages. Lint now reports 74 problems, down from 99, all in code from before the redesign.

### 2026-12-18: Step 8

- Fires flicker, chai steams, and dogs wag their tails. The new images add about 16 KB.
- Petting a street dog shows one of Dev's real dog photos.
- Checked: every animation, nothing moving with reduced motion on, and phone size.

### 2026-12-18: Step 7

- New blog list and article pages, with clear messages when there are no posts or they cannot be loaded.
- Drafted the first post from Dev's own research paper. It is not published.
- Checked with stand-in posts: headings, lists, quotes, unsafe code, long words, desktop and phone size.

### 2026-12-18: Step 6

- New Community and Life pages, each opening with a piece of the pixel street.
- The menu now has Projects, About, Community, Life, Blog and Contact.
- Checked: phone, desktop and extra-wide screens, links, menu and sitemap.

### 2026-12-18: Step 5

- New About, Skills and Contact pages, with facts from Dev's LinkedIn. Student groups added to the community section.
- Fixed the contact form: it said "sent" even when the email failed. It also no longer writes visitors' messages to the server log, and text in a message can no longer add code to the email.
- Page descriptions for these three pages no longer claim "3+ years" or a 24-hour reply.
- Checked: sending and failing with a fake mail server, other sites being blocked, desktop and phone size. No real email was sent.

### 2026-12-18: Step 4

- New project list with filters, and new project pages.
- Wrote the SQL file that adds 16 projects. Tested on a private local database: it adds 16, leaves the five existing ones alone, and adds nothing when run twice.
- Added five dog photos. The dogs section and the park button on the street now show.
- Checked with all 21 projects in a stand-in database: every page, filters, screenshot viewer, a missing project, desktop and phone size.

### 2026-12-18: Step 3

- New home sections: projects, about, community and campfire. The dogs section is built but hidden until there are photos.
- The client, project and satisfaction numbers are gone from the home and about pages.
- `/about` shows the same short section for now. Its full version comes in Step 5.
- Checked: every link, desktop and phone size, and the dogs section with stand-in pictures.

### 2026-12-18: Step 2

- The walkable street replaced the old hero, which is deleted. The loading screen is now plain.
- Added `npm test`, with 6 tests for the walking logic.
- Checked: all 11 stops and their links, clicking the street, arrow keys, petting all five dogs, day and night, desktop and phone size. Reduced motion is covered by a test, not by eye. Not tried on a real phone yet.

### 2026-12-18: Step 1

- New colours, Jersey 15 and Rubik fonts, and the pixel border.
- New header and footer. The footer still reads social links from `site_settings`.
- The public site has one fixed look. Admin keeps light and dark.
- Checked: types, build, no new lint errors, desktop and phone size, moving between admin and the public site. The admin pages behind the login were not opened.

### 2026-12-18: Step 0

- Approved the home page mockup: walkable street on top, normal page below.
- Created the branch `redesign/walkable-street` and this folder.
- Saved the artwork in `public/pixel/`, and the scripts that draw it in `brain/design/art/`.
- No site code changed.

**Starting point:** types pass and the build passes. Lint reported many problems in code from before the redesign. Do not add to them.

## Known issues

| Issue | Plan |
|---|---|
| Supabase is missing from the skills list, although Dev uses it most | Add it in admin |
| The blog has no published posts | The first draft is waiting for review |
| Quill, the admin editor, has a low security warning with no fix yet | Check `npm audit` again before launch |
| `supabase/schema.sql` is older than the live database. It lacks `slug`, for example | Update it when the database next changes |
| Some older project texts make claims that are hard to prove, such as "100% Follow-up Capture" in FollowSpace | Dev to reword in admin |
