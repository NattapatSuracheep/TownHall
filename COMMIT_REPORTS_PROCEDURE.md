# COMMIT_REPORTS_PROCEDURE — Monthly TownHall Commit Summary

Reusable runbook for generating the monthly nattapat.s commit-summary HTML report and updating the
TownHall reports home page (`docs/index.html` in this repo).

Source project: **King Of Ashes**, superproject at `C:\Users\Varisoft-PC\Documents\Varisoft\king-of-ashes`.
The report covers exactly two of its repos:

| Repo (path from the superproject root) | What it is | Marked in the report as |
| --- | --- | --- |
| `king-of-ashes-unity` | Unity client | plain (no marker) |
| `king-of-ashes-unity/king-of-ashes-magic-onion` | MagicOnion realtime server | `<span class="note">· MO</span>` after the msg |

Leave out the superproject itself (openspec/docs records and gitlink bumps), `king-of-ashes-api`,
`king-of-ashes-api/king-of-ashes-data`, and every `live-service-lib-*` submodule — even when they hold
commits by the owner that month.

Read the superproject's `AGENTS.md` (and the `live-service-lib-agents/AGENTS.md` it includes) first for
project conventions — naming (`King Of Ashes`, never the fork-origin name), team boundary, the
`develop`-branch merge rule — before pulling git log.

(Reports up to 2026-09 came from `dream-runner-x-unity`; 2026-10 covered both projects during the move.)

---

## Prompt

> Summarize all commits by me this month. Follow `COMMIT_REPORTS_PROCEDURE.md` in the TownHall folder.
> Write `docs/reports/<YYYY-MM>.html` and update `docs/index.html`.

---

## Step 1 — author + month range

`git -C king-of-ashes-unity config user.email` → filter `git log --author`. Month = current date's month
unless owner names another; when run in the first days of a month while the previous month is still the
Upcoming card, do the previous full month. Range = first day of month 00:00 → first day of next month
00:00 (`--since`/`--until`).

## Step 2 — pull commits

Run from the superproject root, once per repo, after `git -C <repo> fetch origin`:

```
git -C <repo> log origin/develop --since "<YYYY-MM-01> 00:00:00" --until "<next-month-01> 00:00:00" \
  --author "<email>" --no-merges --pretty="%h|%ad|%s" --date=short
```

- `<repo>` = `king-of-ashes-unity`, then `king-of-ashes-unity/king-of-ashes-magic-onion`.
- `origin/develop`, not `HEAD` — the working copy often sits on a feature branch. Work not merged to
  `develop` yet is left out; list it with `--all --not origin/develop` (same filters) and tell the owner
  what was left out.
- `--no-merges` — merge commits carry no summary signal. The Unity repo's
  `[Mod] king-of-ashes-magic-onion merged origin/develop` lines are **not** merge commits (they only move
  the magic-onion gitlink) and stay in the pull; Step 4 collapses them.

## Step 3 — tag + count

Bucket tags appear in either case: `[Add]` / `[add]`, `[Fix]` / `[fix]`, `[Mod]` / `[mod]`,
`[Rem]` / `[rem]` — case does not matter. Off-legend tags, fold on write:
- `[feat]` / `[Feat]` → **add**
- `[test]` → **add**
- `[perf]` / `[refactor]` → **mod**
- `[cleanup]` → **rem** (it's a removal)
- `[docs]` → **fix** (corrects something, non-functional)

**Untagged commits are common here** (feature-prefix style, e.g. `Quest window: All and Completed tabs`).
Bucket each by what it does: new behaviour → **add**; review fixes / bug fixes / test fixtures → **fix**;
rework, moves, renames, enabling an existing thing → **mod**. A pointer-only commit (see Step 4) with no
tag → **mod**. A tagged pointer-only commit keeps its tag's bucket.

Find any new off-legend tag before trusting the count:
`grep -viE '^\[(add|fix|mod|rem|feat|test|perf|refactor|docs|cleanup)\]'` over the subject list returns
only untagged subjects. A bracketed tag not in that list → ask the owner how to bucket it — don't
silently drop.

Show the folds in each tag head `cnt`: `<tagged> commits + <n> feat + <n> untagged`. Strip the bucket
tag (any case) from the shown `msg`; keep an off-legend tag (`[feat]`, `[test]`, …) in the `msg`.

Sanity check: sum of the 4 displayed bucket counts must equal the total non-merge commit count from
Step 2, both repos together.

## Step 4 — categorize per tag section

Within each tag section, group commits by theme, not chronology — e.g. quest, kingdom invasion,
barrack/soldiers, kingdom facilities/build, skills/combat, combat relation/PvP, kingdom chat,
tests/hygiene. Mix Unity and magic-onion commits of one theme in the same card: Unity commits first,
then magic-onion ones, each marked `· MO`.

Collapse routine bumps into one "Routine bumps (not itemized)" card per tag section — itemizing these
drowns the real signal. Routine bump = a pointer-only commit: `git -C <repo> show --name-only --format= <hash>`
lists only a submodule path (`king-of-ashes-magic-onion` in Unity, `live-service-lib-dotnet` in
magic-onion), plus any `[mod] update submodule` line. Count them by kind — magic-onion merged develop,
magic-onion pointer moved to a feature commit, update submodule, live-service-lib-dotnet pointer `· MO`.

## Step 5 — release tag range

```
git -C king-of-ashes-unity tag --sort=-creatordate --format='%(refname:short) %(creatordate:short)'
```

(magic-onion carries the same `v0.0.x` tags.) Find the two tags bounding the month: last tag on/before
month start → last tag within the month. Cite in the hero badge as `Releases King Of Ashes vX.Y.A → vX.Y.B`
and on the home card as `KoA vX.Y.A → vX.Y.B`.

## Step 6 — write the report file

Copy the previous month's HTML as the template. File name: `reports/<YYYY-MM>.html`, in `docs/reports/`
of the TownHall repo (site source is `docs/` — see Step 9).

Hero `sub`: `King Of Ashes · Unity Client + Magic-Onion &nbsp;·&nbsp; nattapat.s &nbsp;·&nbsp; <first commit date> → <last commit date>`.
Footer: `King Of Ashes · Generated commit report · <Month YYYY> · nattapat.s`.

Section structure, top to bottom: `back-link` (top-left, "&larr; All reports", links to `../index.html`)
→ `hero` → `stats` row (always visible, sits above the tabs, not inside either panel) → **Summary/Details
tabs** → `skyline` → `footer`. Load the shared assets (`shell`, `backdrop`, `stars`, `clouds`, `aurora`,
`comet`, `city`, `back-link`, `to-top`, `tabs`, `lang-switch` — one CSS + JS file per feature under `docs/assets/`)
instead of inlining any of this per page.

**Summary/Details tabs** (`tabs.css` / `tabs.js`):
- Two buttons, in this order: `<button class="tab active" data-tab="details">Details</button>` then
  `<button class="tab" data-tab="summary">Summary</button>` — **Details is first and active by default**,
  Summary second and initially hidden.
- `<div class="tab-panel active" data-panel="details">` holds the original full per-tag `cats` grid
  breakdown from Step 4, unchanged.
- `<div class="tab-panel" data-panel="summary">` holds the EN/TH `lang-switch` and two `.summary-note`
  boxes (`data-lang-content="en"` active, `data-lang-content="th"` a Thai translation of the same note,
  technical terms left in English). Each note:
  - One or two lead bullets: the dominant theme if the month has one, or "no single dominant theme" plus
    the top mod/fix categories, and any headline new features. Give the per-repo split (Unity / magic-onion)
    and how many Unity commits are magic-onion pointer bumps.
  - One bullet per tag that has more than a couple of categories (`[add]`, `[fix]`, `[mod]` — skip a tag
    if it's a single category, that's already covered by the lead bullet), each with a nested `<ul>`
    listing every notable category as `Category name — count: one-line description of what those commits
    actually did`. Ground the description in the real commit messages for that category — don't guess or
    invent detail that isn't backed by an actual commit subject.
  - Closing bullet: the release badge (`vX.Y.A → vX.Y.B`).

Keep styling byte-identical across months — only the content (counts, categories, commits, dates,
release badge, summary note) changes.

## Step 7 — update the home page

`docs/index.html`:
- Newest month leads the **Published** grid — reverse-chronological, not append-at-end.
- Add that month's published card: counts, date range (first → last commit date), release (`KoA vX → vY`),
  `href`.
- `href` pattern: `reports/<YYYY-MM>.html` (relative, as the existing cards use).
- Every card carries `data-project` — the project id(s) from the hero's `#project-select` dropdown:
  `koa` (King Of Ashes, the default `selected` option) or `drx` (Dream Runner X); space-separate ids for
  a month that covered both (2026-10 is `"koa drx"`). A card without it never shows. A new project means
  a new `<option>` with its `data-kicker`, `data-title` and `data-footer`; move `selected` to it only when
  the owner makes it the default.
- Keep exactly one upcoming placeholder card (next calendar month, `data-project="koa"`), in its own
  **Upcoming** section, separate from **Published** — never mix statuses in one grid.

## Step 8 — verify

- Stat-row sum of the 4 buckets equals the total non-merge commit count pulled in Step 2 (Unity +
  magic-onion), and each tag head `cnt` adds up to its stat tile.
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
