# Implementation plan

One step at a time. Each step ends with the checks in rule 11, a look by Dev, and a yes before the next one.

| Step | What | Status |
|---|---|---|
| 0 | Branch, brain folder, saved artwork | Done |
| 1 | Foundation: colours, fonts, header, footer | Done |
| 2 | Walkable street on the home page | Done |
| 3 | Rest of the home page | Done |
| 4 | Projects: 20+ entries, list and detail pages | Done, waiting for Dev to run the SQL file |
| 5 | About, skills and contact | Done, waiting for a test message from Dev |
| 6 | Community and life | Done, event photos and hobbies can follow |
| 7 | Blog | Done, first post waiting for review |
| 8 | Small motion touches | Done |
| 9 | Speed, phones, search and accessibility | Done, leftovers wait for Dev |
| 10 | Launch | Next |

## Step 1. Foundation

- [x] Load Jersey 15 and Rubik in `layout.tsx`
- [x] Add the new colours and the pixel border to `globals.css`, leaving the admin colours alone
- [x] Stop Tailwind from scanning `brain/`
- [x] Restyle the header. On phones the menu wraps under the name, as in the mockup. Community and Life join it in Step 6
- [x] Restyle the footer

**Done when:** every public page has the new header, footer, fonts and background, and the admin panel looks the same as before. Inner pages will look half-finished until their own step.

## Step 2. Walkable street

- [x] Build `Street.tsx` from the mockup: walking, stops, day and night, dogs to pet
- [x] Support mouse, touch, keyboard and reduced motion
- [x] Take fresh screenshots for the five shops
- [x] Replace the old hero, and delete it

**Done when:** you can walk the whole street on a computer and a phone, and all links work.

## Step 3. Rest of the home page

- [x] Projects, about, community, dogs and campfire sections
- [x] Photo and resume link come from `site_settings`
- [x] Remove the client, project and satisfaction counters
- [x] Link the stage to the community section. The park links to the dogs section once there are photos

**Done when:** the home page matches the approved mockup. A section whose photos are missing stays hidden.

## Step 4. Projects

- [x] Write one SQL file that adds the missing projects. The five that exist are not touched
- [ ] Dev reviews it, then runs it in Supabase
- [x] New list page with filters, and new detail pages
- [x] Empty fields such as "result" stay hidden. Nothing is made up to fill them

**Done when:** all approved projects show, each has a working link, and old project links still open.

## Step 5. About, skills and contact

- [x] About: story, courses, achievements, resume button
- [x] Skills: grouped lists without percentages [ASSUMED]
- [x] Contact: the same form with the campfire look, and an honest error when an email fails

**Done when:** a test message arrives in Dev's inbox. Still to do by Dev, from the preview.

## Step 6. Community and life

- [x] `/community`: student groups, events and ConnectSquare
- [x] `/life`: the dog photos
- [x] Both in the menu, footer and sitemap
- [ ] Event photos, when Dev sends them
- [ ] Hobbies and other animals, when Dev sends them

Shrink photos and remove location data from them before they go in.

**Done when:** both pages are in the menu with real content. The last two items can be added at any time.

## Step 7. Blog

- [x] Restyle the list and the article page for comfortable reading
- [x] Draft a first post: [drafts/university-fees.md](drafts/university-fees.md)
- [ ] Dev fills in the two [DEV] notes and approves the text
- [ ] Publish it at launch, because its picture is not on the live site yet

**Done when:** the first post is published. If it is not ready at launch, hide Blog from the menu.

## Step 8. Small motion touches

- [x] Fire flicker, chai steam, tail wag
- [x] Petting a street dog shows Dev's real photo of one

**Done when:** nothing moves with reduced motion on.

## Step 9. Final checks

- [x] Speed test on a phone connection
- [x] Phone and desktop, plus keyboard only
- [x] Page titles, descriptions, share picture, tab icon and sitemap
- [x] A 404 page in the site's style
- [ ] Try it on a real phone (Dev)
- [ ] Delete the leftovers below, after Dev says yes

| Leftover | Why it can go |
|---|---|
| `errors.txt`, `.git_diff.txt`, `.git_diff_src.txt`, `.git_status.txt` | Old debug output |
| `test-supabase.js`, `test-supabase2.js` | One-time tests |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Came with the Next.js starter, not used |
| `public/projects/api.png`, `ecommerce.png`, `finance.png`, `fitness.png`, `portfolio.png`, `taskapp.png` | Pictures of sample projects, not used |
| `design.md` | Describes the old design. Replaced by `04-DESIGN-SYSTEM.md` |
| `src/components/ui/skeleton.tsx` | Old loading screens, not used |
| Packages `@tailwindcss/typography`, `dompurify`, `@types/dompurify`, `react-day-picker` | Not used |

## Step 10. Launch

- [ ] Update `README.md`, which still describes the old design
- [ ] Dev has answered the open questions in `05-CONTENT.md`
- [ ] The first post is published, or Blog is hidden from the menu
- [ ] Push the branch and open a pull request
- [ ] Dev checks the Vercel preview
- [ ] Merge only when Dev says yes
- [ ] Check devdas.tech, and the old links, after it goes live
