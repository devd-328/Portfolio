# Progress

## Change log

### 2026-12-18: Step 0

- Approved the home page mockup: walkable street on top, normal page below.
- Created the branch `redesign/walkable-street` and this folder.
- Saved the artwork in `public/pixel/`, and the scripts that draw it in `brain/design/art/`.
- No site code changed.

**Starting point:** types pass and the build passes. Lint reports 110 errors and 90 warnings, all from before the redesign. Do not add to them.

## Known issues

| Issue | Plan |
|---|---|
| The live site shows 5 clients and 100% satisfaction | Removed in Step 3 |
| Page descriptions say "3+ years", but site settings say 1 year | Step 9. Ask Dev for the right wording |
| The blog has no published posts | Step 7 |
| Debug files are in the repository: `errors.txt`, `.git_*.txt`, `test-supabase*.js` | Step 9, after asking Dev |
| `supabase/schema.sql` is older than the live database. It lacks `slug`, for example | Check the live tables before writing SQL in Step 4 |
