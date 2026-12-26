# CLAUDE.md — SQL Server Field Guide

## Scope note

This is a **personal side project**, unrelated to `los-web` / `los-db`.

The conventions in `Claude/Code/CLAUDE.md` (ticket numbers like `[7139]`, the
`JKG DD/MM/YYYY - AFG-xxxx` changelog format, "always ask for the Jira ticket number")
are for the work codebase and **do not apply here**. No Jira ticket behind these changes.
Write normal comments and don't ask for ticket numbers in this folder. `/list` is not needed.
The access rules still apply: no git, no DB connections — sample T-SQL is teaching text only, never run.

## What it is

A static, single-page, interactive SQL Server learning guide for beginners / 15-year-olds
(loan-company examples: Loan, Borrower, Broker tables). 70 topics plus a cheat sheet, case studies, a "Fix this query" challenge mode, a Speed lab, Whodunit mysteries, a capstone project, flashcards, interview practice, a glossary and a SQL Server timeline; a quiz on every topic, animated demos, sample
T-SQL, a checklist, and green **"Why?"** lines that explain the reason behind every tip.
No build step, no dependencies — open `index.html` in a browser.

Also published as a private Claude Artifact: https://claude.ai/artifact/69BExZcdfMmarmUnoKWKp9
(version 31). Republish to that same URL so the link keeps working: publish the three files
from this folder with `publish_files` (`index.html`, `style.css`, `script.js`); since v15 the artifact is multi-file.

## Files

| File | What |
|---|---|
| `index.html` | Head (title, Google Fonts, `style.css`) + all `<section class="topic">` blocks, then `<script src="script.js">` at the end of `<body>`. |
| `style.css` | All styles. Colour tokens on `:root`, dark mode redefined under `prefers-color-scheme` and `[data-theme]`. Lesson styles follow the base styles, each block prefixed. |
| `script.js` | One IIFE. Helpers first (`$ $$ wait fmt esc hl seg fcard`, KW/FN highlighter sets), then each section's demo code in page order, then the quiz engine with `QZ_DATA`. Runs after the DOM because it loads at the end of `<body>`. |

## Lesson prefixes (ids, classes, functions)

lock (locking), sec/pm (security), bk (backup), ha (high availability), qs (Query Store),
prt (partitioning — not `pt`), cst (columnstore — not `cs`), xpl (execution plans),
sdd (statistics), ixs (indexing strategy), nul (NULL traps), cns (constraints), wfn (window
functions — `wfn`/`wgen` alone are taken by older code, so names are `wfnX…`), ctv (CTEs, views,
functions), dtm (dates — older #types code already owns `dtm`, `dtmR`, `dtmRender`, so names are
`dtmL…/dtmD…/dtmZ…`), sfx (safe data fixes), exi (EXISTS/IN/JOIN), trg (triggers), spr (stored
procedures), stc (strings and collations), xmx (XML), jsn (JSON), tcx (error handling — `err` is taken),
dlk (deadlocks), xev (Extended Events and waits), tqa (testing T-SQL — `tst` is taken), agt (SQL Agent jobs),
crv (code review checklist, placed after the cheat sheet), qz (quizzes + cheat sheet),
sop (set operators), dmd (data modelling and keys), chg (change history), sdl (soft delete and retention),
cas (case studies), fxq (Fix this query: 24 challenges in `FXQ_C`, first 12 ids fixed — no QZ entry), gls (glossary — no QZ entry; terms in `GLS_TERMS`).
cas, fxq, spd, wdn, cap, flc, ivw, gls and tml sit after the code review checklist, in that order, before Five habits.
rdb (reading a new database), dbg (debugging a wrong result), pcs (performance case studies), lup (lost updates),
sty (T-SQL style guide, between the cheat sheet and the code review checklist), tvc (VALUES as a table).
apc (SQL from app code), orm (ORM traps), akt (API and database contracts; id `contracts`) sit in that order after Dynamic SQL;
zdc (schema changes without downtime; id `schemachange`) sits after Idempotent deploys. C#/TS samples use `pre.PFX-cs`, not `pre.code`.
wdn (Whodunit mysteries; id `mysteries`, no QZ entry; cases in `WDN_C`).
obx (outbox pattern; id `outbox`) sits after API and database contracts; cde (cardinality estimation; id `cardinality`) sits after Statistics, then rgl (row goals and TOP; id `rowgoals`); upg (upgrading SQL Server safely; id `upgrade`) sits after Query Store, then plc (plan control toolbox; id `plancontrol`).
tml (SQL Server through time; id `timeline`, no QZ entry; version and feature data in `tml.js`, checker `#tmlK`).
spd (Speed lab; id `speedlab`, 10 scenarios with stackable fixes, pure model `spdState` in `spd.js`, no QZ entry), cap (capstone; id `capstone`), flc (flashcards; id `flashcards`, deck built at runtime from `GLS_TERMS` and `QZ_DATA` cheat lines) and ivw (interview practice; id `interview`, 50 questions in `IVW_Q` in `ivw.js`, plus a 5-question mock interview with a scorecard) have no QZ entry.
Page-wide polish (not lessons): pol (Mark as done, TOC progress bar, role learning paths `#polPaths` in Start here, a Print button per lesson) and ally (skip link, focus rings, aria-live, table scopes, reduced motion), srh (whole-guide search box in the TOC, index built from the DOM on first focus) and pxo (export/import every `sqlguide-` key as one JSON file), plus "Where next:" cross-links at the end of older lessons. Keep these working when adding lessons; add new lessons to the role paths where they fit.
A new lesson gets a new unique prefix.
Avoid the old generic classes `.tl .flow .part .msg .axis .dot .mk` — they already have styles.

## Quizzes and cheat sheet

- All quiz questions and cheat-sheet lines live in one object, `const QZ_DATA = {...}` near the end
  of `script.js`, keyed by section id: `{ quiz: [{ q, options[], answer (0-based), why }], cheat: [{ rule, why }] }`.
  Plain text only; wrap code in backticks (rendered as `<code>`).
- The quiz box is created at runtime at the end of each section that has data — no HTML needed.
  The `#cheatsheet` section (before Five habits) shows the score, topic chips, the searchable
  cheat sheet and a print button.
- Answers are saved in `localStorage` key `sqlguide-quiz` (try/catch). A topic whose quiz is all
  right gets a ✓ in the TOC.
- New lesson → add its entry to `QZ_DATA` (4 questions, 4–5 cheat lines) and have it fact-checked
  like the lesson itself.

## Adding a lesson

1. Back up the three files first (copy them somewhere outside this folder).
2. HTML: add the section to `index.html` (`      <!-- NAME -->` + `<section class="topic" id="...">`),
   plus a TOC link and a learning-path link (both lists are near the top).
3. CSS: append the lesson's prefixed styles to `style.css`.
4. JS: append the lesson's code at the end of `script.js`, **before** the final `})();`.
   New T-SQL keywords go in the `KW` set and functions in the `FN` set near the top, so the
   code highlighter colours them.
5. Fact-check the content, then test: `node --check script.js`, no duplicate ids, open
   `index.html` on desktop and at **375px** — no console errors,
   `document.documentElement.scrollWidth === 375`, demos give the expected numbers.
6. Update `memory.md` once the user confirms it's done.

## Page conventions

- Colours are tokens only, never raw colours, so dark mode keeps working.
- Phone width 375px with no page scroll: `min-width:0`, stacking grids, `select{max-width:100%}`.
  Wide tables/code may scroll inside `.tbl-wrap` / `.codewrap` — that's fine.
- Animations use `wait()` (respects reduced motion) and a generation counter so a new click cancels the old run.
- `localStorage` only for the checklist (`sqlguide-checklist`), quiz answers (`sqlguide-quiz`) and challenge progress (`sqlguide-fix`), mystery progress (`sqlguide-mystery`), speed lab stars (`sqlguide-speedlab`), lessons marked done (`sqlguide-done`) the chosen learning path (`sqlguide-path`), capstone ticks (`sqlguide-capstone`), flashcard boxes (`sqlguide-cards`) and interview self-grades (`sqlguide-interview`), always in try/catch.
- No raw apostrophe inside a single-quoted JS string — use `\x27` or a curly `’`.
- Strings passed through `esc()` can't hold HTML.
- Every tip/rule gets a why-line: `<span class="whyline"><b>Why?</b> Because …</span>` inside the
  tip's element. Plain English, 1–2 sentences, max ~35 words.
- Version-specific facts state the version (e.g. "SQL Server 2019+"); demo numbers are models, not measurements (footer says so).
- External assets: Google Fonts only.

### Before starting work here

- Read this `CLAUDE.md` first.
- In `memory.md`, read the `##` headers only; read bullets only for the area being worked on.
