# Progress

## Change log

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

**Starting point:** types pass and the build passes. Lint reports 110 errors and 90 warnings, all from before the redesign. Do not add to them.

## Known issues

| Issue | Plan |
|---|---|
| The live site still shows 5 clients and 100% satisfaction | Fixed on this branch. Goes away at launch |
| Page descriptions say "3+ years", but site settings say 1 year | Step 9. Ask Dev for the right wording |
| The blog has no published posts | Step 7 |
| The park has no link yet | Appears with the first dog photo |
| Dev has not yet said if Al Lateef Shinwari, Mamasako and Strydex can be shown | Needed before launch |
| Debug files are in the repository: `errors.txt`, `.git_*.txt`, `test-supabase*.js` | Step 9, after asking Dev |
| `supabase/schema.sql` is older than the live database. It lacks `slug`, for example | Check the live tables before writing SQL in Step 4 |
