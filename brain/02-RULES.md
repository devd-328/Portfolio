# Rules

1. **No invented facts.** No made-up clients, numbers, results or quotes. Use [TBD] and ask.
2. **One step at a time.** Finish a step in `06-PLAN.md`, show Dev, and wait for a yes before the next.
3. **Work on `redesign/walkable-street`.** Never push to `main` or go live without Dev's approval.
4. **This repository is public.** Never write passwords, keys, phone numbers, private project details or unfixed security problems in it.
5. **Do not break the admin panel.** It shares the theme colours in `globals.css`, so add new names instead of changing old ones.
6. **Keep existing web addresses.** Google has indexed them.
7. **No new packages** unless the plan says so.
8. **Follow `04-DESIGN-SYSTEM.md`.** No gradients on text, neon, glass blur, or fade-in on every section.
9. **Accessible by default.** Real buttons and links, visible focus, readable contrast, and no forced motion.
10. **Database changes are reviewed first.** Write a SQL file, let Dev read it, then Dev runs it.
11. **Every step ends with a check:** `npx tsc --noEmit`, `npm test`, `npm run build`, no new lint errors in changed files, and a look at desktop and phone size.
12. **Update the brain** at the end of every session.
13. **Commit and push after every step** to `redesign/walkable-street`, once the checks pass.
