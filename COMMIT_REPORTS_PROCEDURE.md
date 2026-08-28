# COMMIT_REPORTS_PROCEDURE — Monthly TownHall Commit Summary

Reusable runbook for generating the monthly nattapat.s commit-summary HTML report and updating the
TownHall reports home page (`COMMIT_REPORTS_HOME.html`, this folder).

Source repo: `dream-runner-x-unity` (Unity client). Read `AGENTS.md` there first for repo conventions
(commit-tag meanings, coding standards) before pulling git log.

---

## Prompt

> Summarize all commits by me this month. Follow `COMMIT_REPORTS_PROCEDURE.md` in the TownHall folder.
> Write `COMMIT_SUMMARY_<YYYY-MM>_nattapat.html` and update `COMMIT_REPORTS_HOME.html`.

---

## Step 1 — author + month range

`git config user.email` → filter `git log --author`. Month = current date's month unless owner names
another. Range = first day of month 00:00 → first day of next month 00:00 (`--since`/`--until`).

## Step 2 — pull commits

```
git log --since "<YYYY-MM-01> 00:00:00" --until "<next-month-01> 00:00:00" --author "<email>" \
  --no-merges --pretty="%h|%ad|%s" --date=short
```

`--no-merges` — merge commits carry no summary signal.

## Step 3 — tag + count

Repo convention: subject starts with `[add]` `[fix]` `[mod]` `[rem]`. Occasional `[docs]` / `[cleanup]`
show up too — not part of the 4-bucket legend, fold on write:
- `[cleanup]` → **rem** bucket (it's a removal)
- `[docs]` → **fix** bucket (corrects something, non-functional)

Verify no untagged stragglers before trusting the count: `grep -vE '^\[(add|fix|mod|rem|docs|cleanup)\]'`
over the subject list should return nothing. If it does, ask the owner how to bucket them — don't
silently drop.

Sanity check: sum of the 4 displayed bucket counts must equal the total non-merge commit count from
Step 2.

## Step 4 — categorize per tag section

Within each tag section, group commits by theme, not chronology — e.g. character/movement, camera,
networking/match, avatar, skill/notify, stage/material, addressable/activity, minigame, misc/hygiene.
Collapse routine bumps (submodule update, app-version bump, localization sync) into one
"Routine bumps (not itemized)" row per tag section — itemizing these drowns the real signal.

## Step 5 — release tag range

```
git tag --sort=-creatordate
```

Find the two tags bounding the month: first tag on/before month start → last tag within the month.
Cite as a badge: `vX.Y.A → vX.Y.B`.

## Step 6 — write the report file

Copy the previous month's HTML as the template. File name: `reports/<YYYY-MM>.html`, in `docs/reports/`
of the TownHall repo (site source is `docs/` — see Step 9).

Section structure, top to bottom: `back-link` (top-left, "&larr; All reports", links to `../index.html`)
→ `hero` → `stats` row (always visible, sits above the tabs, not inside either panel) → **Summary/Details
tabs** → `skyline` → `footer`. Load the shared assets (`shell`, `backdrop`, `stars`, `clouds`, `aurora`,
`comet`, `city`, `back-link`, `to-top`, `tabs` — one CSS + JS file per feature under `docs/assets/`)
instead of inlining any of this per page.

**Summary/Details tabs** (`tabs.css` / `tabs.js`):
- Two buttons, in this order: `<button class="tab active" data-tab="details">Details</button>` then
  `<button class="tab" data-tab="summary">Summary</button>` — **Details is first and active by default**,
  Summary second and initially hidden.
- `<div class="tab-panel active" data-panel="details">` holds the original full per-tag `cats` grid
  breakdown from Step 4, unchanged.
- `<div class="tab-panel" data-panel="summary">` holds a `.summary-note` box:
  - One or two lead bullets: the dominant theme if the month has one, or "no single dominant theme" plus
    the top mod/fix categories, and any headline new features.
  - One bullet per tag that has more than a couple of categories (`[add]`, `[fix]`, `[mod]` — skip a tag
    if it's a single category, that's already covered by the lead bullet), each with a nested `<ul>`
    listing every notable category as `Category name — count: one-line description of what those commits
    actually did`. Ground the description in the real commit messages for that category — don't guess or
    invent detail that isn't backed by an actual commit subject.
  - Closing bullet: the release badge (`vX.Y.A → vX.Y.B`).

Keep styling byte-identical across months — only the content (counts, categories, commits, dates,
release badge, summary note) changes.

## Step 7 — update the home page

`COMMIT_REPORTS_HOME.html`:
- Newest month leads the **Published** grid — reverse-chronological, not append-at-end.
- Flip that month's card from upcoming → published: counts, date range, release badge, `href`.
- `href` pattern: `https://sites.google.com/varisoft.com/pintownhall/home/<YYYY-MM>` — this is an
  unverified guess following the existing URL pattern, not a confirmed live page. Flag it to the owner
  each time; don't claim the Sites page is actually published.
- Keep exactly one upcoming placeholder card (next calendar month), in its own **Upcoming** section,
  separate from **Published** — never mix statuses in one grid.

## Step 8 — verify

- Stat-row sum of the 4 buckets equals the total non-merge commit count pulled in Step 2.
- Every commit hash shown in a `cats` grid actually appears in the Step 2 git log pull — no fabricated
  hashes.
- Home page has exactly one Published section (reverse-chron) and one Upcoming section.

## Step 9 — host on Google Sites

Platform: Google Sites, site `pintownhall` (varisoft.com Workspace domain).

Structure — one Sites page per artifact, path matches the `href` convention used in Step 7:
- Home page (card grid) → Sites page `home`.
- Each month's report → Sites sub-page `home/<YYYY-MM>` (e.g. `home/2026-07`).

Publish method: on each Sites page, insert an **Embed** block → **Embed code** → paste the file's full
raw HTML (open the `.html` file, copy everything, paste as-is — don't re-author it in the Sites editor).
Size the embed block to fill the page.

**Known limitation — cards must open in a new tab.** Sites' Embed-code element runs the pasted HTML in
a cross-origin sandboxed iframe that blocks real same-document navigation to another URL. Tried removing
`target="_blank"` and the popup script once — links still forced a new tab (or silently no-op'd), because
the sandbox can't do same-frame navigation to a different origin. Keep `target="_blank" rel="noopener"`
on each `.card` anchor, plus the bottom `<script>` that intercepts clicks and calls
`window.open(href, '_blank', 'noopener')` — that's the only way that reliably works inside this embed.
Don't try to remove it again without changing the hosting method first (see below).

The only real fix for true same-page navigation would be merging every month's report into
`COMMIT_REPORTS_HOME.html` itself (hidden sections, JS show/hide instead of navigating), so no
cross-document navigation happens at all. Owner declined this restructure (2026-07-31) — new tab stays.

After publishing, re-check the `href` on the just-flipped month's card actually resolves (Step 7 flags
it as an unverified guess until this step confirms it live).
