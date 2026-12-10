# psychedelicreadiness.com: Project Status

> The main project file. Read the "Current status" block at the start of every session and update
> it (plus the items you finished) at the end.

## Current status

- **Safety hold released, waiver added (2026-12-09, branch `feat/release-hold-waiver`, not merged, not live).** Owner authorization: Tony, #webmaster 2026-12-08 10:45 (thread ts 1796706922.169539), "release the safety hold today, including the ibogaine entry and all 14 medicine cards; replace the hold with a one-time waiver". The server hold in `src/app/page.tsx` (ibogaine and the 14 medicines without reviewed safety data) is gone: every `?m=` link opens the index. The hard-stop gate ("Your score is paused") is gone: results always show, and medical-check answers appear as a notice listing what to bring to a clinician. The waiver (Tony's wording, byte for byte, in `src/lib/content/pri-waiver.ts`) shows once before a medicine card or the assessment opens, single "I understand and agree" checkbox, remembered in `localStorage` key `pri-waiver-v1`; also shown when a `?m=` deep link lands. Cardiac and medication warnings on the ibogaine card are unchanged and still visible. `/disclaimer` and `/terms` are unchanged. `scripts/site-watch.sh` now expects no hold. Nothing is sent or stored on a server by the waiver (no initials; `submitPriConsent` is no longer called).
- Still open: Josh to read the waiver wording (not blocking); the same change on tonygreenberg.com (`/psychedelic-readiness-index?m=ibogaine`) is a separate task in its own repo; merge to `main` needs Chit's OK.
- Pending: production publication, visual QA, and approved images for remaining reference cards.

## Earlier status — 2026-11-23

**Site-watch hold classification, incident record (PR #13, documentation only, pending review):**
- [x] Intentional ibogaine hold is a PASS condition: `/?m=ibogaine` shows `Temporary safety hold` and has no `Begin Assessment` button. Kanna and 14 medicines without reviewed safety data remain held. Never suppress a missing hold, because that is a genuine safety regression.
- [x] Root causes: PR #8 was merged and removed the server-side ibogaine gate; site-watch logic was reversed at that point. PR #11 fixed the monitoring expectation (merged 2026-11-23, `2c2faf2`), and PR #12 restored the production ibogaine gate (merged 2026-11-23, `979b6ae`).
- [x] Live-browser recheck after PR #12 confirmed ibogaine and mixed ibogaine deep links held without assessment buttons; kanna remained held, standard homepage and redirects loaded.
- [ ] Historical red run #4 checked older commit `6818daa` before either repair. Its job exited 1, but the complete per-URL failure summary was not confirmed; don't attribute every failed assertion solely to ibogaine. Old workflow runs remain historically red.
- [ ] A new scheduled run of GitHub Actions `site-watch.yml` against the corrected `main` is required before claiming the workflow is green. Named alert reader is still unassigned.


**2026-11-23 live site watch RED: ibogaine safety regression, recovery PR #12 under review (NOT LIVE):**
- [x] Browser checked live `/?m=ibogaine`: no `Temporary safety hold`, `Begin Assessment` visible. PR #8 had removed the server-side ibogaine gate; the separate kanna/unreviewed hold remains visible.
- [x] Prepared restoration in PR #12: server-side gate for ibogaine including mixed `?m=` URLs; preserve existing holds for 14 unreviewed medicines, scoring rules, and medical data. Added regression coverage.
- [x] Live `/`, `/medicine`, `/heroes` browsed with no visible errors; deliberately unknown route showed expected 404. Latest Netlify production build reported ready.
- [ ] PR #12 must pass checks and receive explicit publish authorization before production is corrected. Site-watch remains RED until production gate and scheduled workflow pass.
- [ ] PR #9 already merged 2026-11-23 03:09 UTC; PR #10 open, no formal GitHub review on either. Both opened by RRTONY account, descriptions attribute request to Tony; individual approval not independently established.


**Site-watch incident review, PR #11, not merged or published:**
- [x] Corrected inverted ibogaine monitor expectations: `?m=ibogaine` must show `Temporary safety hold` and must not show `Begin Assessment`. This changes only the monitoring script, not the assessment or medicine safety data.
- [ ] Confirm the third failed run's complete job summary and other failed assertions before attributing the entire run to this one bug. Commit `6818daa` is PR #9's merge commit, not evidence by itself of a site-watch cause.
- [ ] Name a person who receives and acknowledges site-watch alerts. Current GitHub Actions workflow relies on recipients' GitHub notification settings; no explicit owner is configured.
- [ ] PR #9 was merged on 2026-11-23 despite the prior hold. PR #10 remains unmerged. Do not merge or publish PR #8, #10, or this PR without explicit owner authorization. Preserve the ibogaine and 14-medicine safety holds.

**Advisor reminder wording change in review, not live (PR #9):**
- [x] Shared copy now says “Talk with your psychedelic advisors.” in the reminder and the related guidance paragraph. Updated existing wording checks.
- [x] Netlify preview and GitHub checks pass. Verified the new wording on `/disclaimer` and confirmed the medicine index loads.
- [ ] Owner approval to publish is pending.

## Current status — 2026-11-22

**Assessment availability change in review, not live (PR #8):**
- [ ] The page-wide hold on `?m=ibogaine` is removed so the informational index opens. No scoring threshold, cardiac hard-stop, or medicine safety data is changed. Links to 14 substances without reviewed safety data remain held.
- [x] Preview checked: `?m=ibogaine` loads the Index and shows “Begin Assessment”; Netlify build and GitHub checks pass. Existing automated cardiac test still asserts score, matches, save and referral are paused for a negative cardiac answer.
- [ ] Independent mobile visual check and owner approval to publish are pending.

## Current status — 2026-11-20

**Ready to merge (pushed 2026-11-20; pushing to `main` from here is blocked by Claude Code's
permission check, so a person merges on GitHub):**
- [ ] `fix/heroes-medicine-redirects`: `/heroes` → tonygreenberg.com/the-territory, `/medicine`
  and `/medicines` → `/` (were 404). Checked on a build (`next start` on 3007; 3000 is another app).
- [ ] tonyg-site `fix/heroes-and-medicine-redirect`: `/heroes` → `/the-territory`, `/medicine` one
  hop to psychedelicreadiness.com. PR #51 open (checked 2026-11-20): all checks green, mergeable,
  preview deploy-preview-51 verified (both redirects right, PRI 307s, `/pri-research` 200, 404 ok).
- [ ] `feat/site-watch`: `scripts/site-watch.sh` + daily GitHub Action (07:00 IST, plus a "Run
  workflow" button). Checks both sites' redirects, 404s, that `?m=ibogaine` opens the assessment,
  `?m=kanna` stays held and `?m=psilocybin` is not held, plus every sitemap page; reports noindex
  as info. Run live 2026-11-20: everything ok except the 4 checks for the two unmerged fixes above.
  Failure emails go to whoever GitHub notifies for this repo's Actions; a named owner is still needed.
- [ ] `feat/analytics`: GA4 behind `NEXT_PUBLIC_GA_MEASUREMENT_ID` (off when unset). On: tag only
  on the live domain, page address without query string, Privacy page and its description switch
  to the Google Analytics wording (`buildPrivacy` in `site-pages.ts`). Verified: typecheck, lint,
  `test:changed` (22 passed, 100% lines), builds with the id unset (no tag, "no analytics") and set
  (tag, GA text); route table unchanged. **Going live = Tony's yes + setting the id in Netlify**
  (which GA4 property: a new stream, or tonygreenberg.com's G-4GVW40S47N). Then bump
  `LAST_REVIEWED` on the Privacy page.
- [ ] `release/lift-noindex` (Sam): still merges cleanly with main and with the heroes fix.
- [ ] Darryl: the 14 cards' review doc already exists
  (https://claude.ai/artifact/WdVZmDfs1A1fXDNcKiFUVN); they stay on the safety hold until he ticks.
- [ ] Outside links not answering 2026-11-20 (Tony's content): clearskyrecovery.com (no DNS),
  ibogainealliance.org (GITA guidelines, no response), tabularasaretreat.com (times out).

## Earlier — 2026-11-20 (recheck)

**Nov 19 site-watch report (RED, same five findings as Nov 18) rechecked live 2026-11-20, curl:**
nothing changed since the Nov 18 check below. Iboga `/api/img/` 404, `/heroes` 404 (both sites),
`/medicine` 308 → `/psychedelic-readiness-index` 307 → psychedelicreadiness.com/ 200, sitemap 533
(+14 here). Crawled all 547 sitemap URLs on both sites: all 200, zero `api/img`/`manuscdn`/
`iboga-hero` references (the tonyg-site source hits are code comments only). The 8 PRI pages +
disclaimer 307 here and are out of tonyg's sitemap; `/pri-research` 200; `?m=ibogaine` still lands
on the safety hold; noindex still on. No code change needed. Open items are still the four
decisions below (redirect keep/revert, analytics, 14 unreviewed cards, site-watch owner).
- [ ] tonyg-site branch `fix/heroes-and-medicine-redirect` (pushed 2026-11-20, PR to open and
  merge after the user's yes): `/heroes` 308 → `/the-territory`; `/medicine` one hop 307 →
  psychedelicreadiness.com/ (was 308 → 307 chain). Verified: typecheck, lint, next.config tests
  (6 passed), build, `next start` (both redirect; `/pri-research` 200, unknown page 404,
  `?m=ibogaine` still carried over). PRI pages kept at 307, not 301: this site is still noindex.
- [ ] This site, branch `fix/heroes-medicine-redirects` (pushed 2026-11-20, waiting to merge):
  `/heroes` 308 → https://tonygreenberg.com/the-territory, `/medicine` and `/medicines` 308 → `/`
  (all three were 404 here). Verified: typecheck, lint, `next-config` tests (3 passed), build,
  `next start` on port 3007 (3000 is held by another app, pid 17881): redirects right,
  `?m=ibogaine` hold intact, unknown page 404, noindex on. Pushing to `main` directly was blocked
  by Claude Code's permission check; merge on GitHub.
- [ ] Outside links not answering 2026-11-20 (Tony's content, needs the right address from him):
  clearskyrecovery.com (no DNS; `iboga-ibogaine/page.tsx`, `pri-iboga-facility-data.ts`),
  ibogainealliance.org (no response; GITA guideline in `pri-iboga-compass-data.ts`),
  tabularasaretreat.com (times out). experienceibogaine.com is 403 to bots only.

## Status — 2026-11-18

**Site-watch report (RED, pasted 2026-11-18) checked item by item, live with curl:**
- [x] **Real safety gap found and fixed: LIVE 2026-11-18 (PR #3, merged by the user).**
  Tony's emergency holds on tonygreenberg.com
  (#44 `?m=ibogaine`, #48 the 14 medicines with no reviewed safety data: hold page + kept out of
  matches) were never copied here, and tonygreenberg.com's 307s (#49) sent those links here,
  around the holds. Ported Tony's code and wording to `src/app/page.tsx` and
  `computeScores` in `pri-shared.ts`, plus tests. `/` is now dynamic (same as Tony's version);
  every other route still static. Verified: typecheck, lint, `test:changed` (93 passed), build,
  `pnpm start` (ibogaine, kanna, vls01, mixed `?m=psilocybin&m=mm120` held; `?m=psilocybin`,
  plain `/`, unknown ids not held; 404 still 404). Checked live after merge: ibogaine, kanna, vls01, mixed links held; `/`, `?m=psilocybin` not;
  tonygreenberg.com's ibogaine link lands on the hold; 404 still 404; noindex still on.
  Checked visually 2026-11-18 at 375 (Chrome
  device emulation, no sideways scroll), 820 and 1280px: readable, centered, menu works.
- Not a fault (evidence): sitemap 541 → 533 is exactly the 8 PRI pages #49 removed on purpose.
  `/heroes` was never a real page (legacy rendered the homepage; tonyg `project_go_live_record`).
  `/api/img/iboga-hero-KSMG...` is the old Manus image proxy, removed on purpose (zero-Manus rule);
  no live page references it (checked both sites' HTML). `/medicine` → `/psychedelic-readiness-index`
  (308) → `psychedelicreadiness.com/` (307) is documented in tonyg `next.config.ts` /
  `pri-moved.ts`; there is no CMS by owner decision.
- [ ] Decision: the reporter says "no cutover is approved", but the tonygreenberg.com → here
  redirect (#49) is live (user approved A1 on 2026-11-13 on behalf of Tony/Darryl/Sam). Keep or
  revert is the owner's call.
- [ ] Analytics: this site has no analytics tag at all (tonygreenberg.com has GA4 G-4GVW40S47N).
  Adding one changes the Privacy page and needs Tony's yes.
- [ ] 14 (not 16) cards still unreviewed; Darryl's sign-off doc unchanged. "Public legacy
  assessment exposure": couldn't match it to a live URL (legacy PRI 404, `/pri-research` gated,
  tonyg PRI pages redirect); need the Nov 10 report's exact URL.
- [ ] Nobody owns the site-watch process; that's a staffing decision, not code.

## Status — 2026-11-17

**MCP access, 2026-11-17:** Ben (ben@ramprate.com, `write`) added to `MCP_ADMIN_USERS` in the local
env files of this repo, ramprate-ui (`.env`) and tonyg-site (`.env.local`); the three lists are
identical (10 people). Login on the RampRate MCP server checked (works, as Chitraket).
- [x] psychedelicreadiness.com: `MCP_ADMIN_USERS` updated on Netlify via API (user said yes),
  redeployed (deploy `6afb5895612cb3cb40d40fa4`, ready). Verified live: Ben's token is accepted
  (`tools/list` returns 22 tools). Empty `MCP_PUBLIC_ORIGIN` / `MCP_OAUTH_REDIRECT_HOSTS` removed
  from local `.env.local` (live metadata already advertises https://psychedelicreadiness.com).
- [x] Live MCP server was broken for everyone (Netlify's `GITHUB_TOKEN` got 401 Bad credentials).
  User said yes: Netlify `GITHUB_TOKEN` replaced with the working local one and `MCP_SITE_ORIGIN`
  set to https://psychedelicreadiness.com (was the jolly-salamander netlify.app URL), locally and
  on Netlify. Redeployed (`6afb5e98187f360dd9718e8c`, ready). Verified live: `get_project_rules`
  as Ben returns `{name: Ben, role: write}`.
- [x] ramprate.com and tonygreenberg.com: `MCP_ADMIN_USERS` with Ben set on Netlify (both live
  lists matched the local ones minus Ben), both redeployed. All four lists are now identical.
- [x] Git remote URL no longer carries the GitHub token; git signs in through the macOS keychain
  (push dry-run OK). The token itself was exposed in a chat log, so it should still be rotated on
  GitHub (owner of the token), then updated in the keychain.
- Note: "VCOS" is a separate Netlify site, vcos.ramprate.com (Supabase + `AUTH_SECRET`, no
  `MCP_ADMIN_USERS`). Ben's login there is managed in that app, not in these lists.

## Earlier status — 2026-11-13

**QA pass received 2026-11-13 (tester, Chrome, 11 Nov), checked against the code.**
- Confirmed passing: A2 hard-stop pause, A3 Next disabled until answered, A4 council line, A5 QR,
  C10 Peyote table gone, D13 internal links.
- Tester's "site is indexable" is not right: robots.txt allows crawling, but every live page sends
  `X-Robots-Tag: noindex, nofollow` (checked with curl). Lifting it is `release/lift-noindex` (Sam).

**Fixed 2026-11-13 (user approved all four, on behalf of Tony / Darryl / Sam), branch `fix/qa-2026-11-13`, live 2026-11-13:**
- [x] C12: every MAO-B matrix row is Hard Stop (psilocybin, LSD, mescaline were Caution), so it
  agrees with the MAO-B Inhibitors label. New line under both tables (`HARD_STOP_MEANING`): "Hard
  Stop means never combine it with a psychedelic while you are taking it. Only stop or taper a
  medicine with your prescriber."
- [x] D14 wording: share text no longer says "find your medicine match ... hard-stop screening";
  ImpactSoul box no longer says "tells you which medicine fits your biology"; Peyote's Latuda
  one-liner removed, outcomes renamed "Self-Reported Outcomes" with a "not a clinical trial" note;
  the medicine card's Peyote blurb no longer mentions the removed pharma table.
- [x] D14 referral: the results page's "connect you with a vetted facility" card removed; Privacy
  no longer mentions PRI introduction requests.
- [x] A1: on tonygreenberg.com (`RRTONY/tonygreenberg-website`, branch
  `fix/pri-redirect-to-psychedelicreadiness`) the 8 PRI pages + its disclaimer redirect here
  (307, temporary, query kept), and leave its sitemap. `/pri-research` stays.
- Verified: typecheck, lint, `test:changed` (137 passed, 98.7% statements), `pnpm build` (all
  static), the real pages on `pnpm start` (server HTML). Not checked visually at 375/820/1280px.
- [x] Peyote: the 9 supplement "Buy" links removed (Sam's held item; user said yes 2026-11-13).
  Same branch. Iboga's "Find on Amazon" links removed too (user: "fix all", published and checked
  live 2026-11-13, branch `fix/iboga-buy-links`).
- [x] Tester's "Psilocybin / Ayahuasca not reviewed": they saw "Psilocin (Synthetic)" and
  "VLS-01 (DMT Buccal Film)". Psilocybin Mushrooms and Ayahuasca have reviewed data.
- [ ] 14 cards with no reviewed safety data: AI-drafted lists for Darryl to correct and sign off,
  in the Claude doc "PRI safety data draft for clinical review"
  (https://claude.ai/artifact/WdVZmDfs1A1fXDNcKiFUVN). Nothing goes on the site until he ticks a card.
- [x] Published 2026-11-13 (user: "Yes, publish both"): `fix/qa-2026-11-13` merged to main, checked
  live (Hard Stop line on, referral/Latuda/Amazon links gone, noindex still on).
- [ ] tonygreenberg.com redirect: built and checked locally (307s, `?m=` kept, `/pri-research` 200),
  but its main branch is protected and using the stored GitHub key from here was blocked: a person
  signed in to GitHub must open and merge
  https://github.com/RRTONY/tonygreenberg-website/pull/new/fix/pri-redirect-to-psychedelicreadiness
- [ ] Lifting noindex: still waiting on Sam.

## Status — 2026-11-11

**Done 2026-11-11 (user: "don't wait for anyone"), on `feat/review-completion`:**
- New pages /about, /contact, /privacy, /terms (footer "About" group, sitemap), each with a "last
  reviewed" date (also on /disclaimer). Privacy describes how the site works, checked against the
  code; Terms and About re-use Tony's approved disclaimer text. **Josh should still review them.**
- Interaction guide: MAOIs and MAO-B inhibitors now Hard Stop, matching their own text (the cautious
  direction). Datura, Brugmansia, Sassafras/MDA and Nitrous Oxide show a warning built only from
  sentences already on their cards. **Darryl should still confirm both.**
- Iboga page: the 8-row pharma-alternatives table removed (component and data deleted), like Peyote.
- Not done on purpose: lifting noindex (Sam's approval), tonygreenberg.com → here redirects (would
  move visitors off the fixed tool onto a site on hold), Sam's held items.

**Live 2026-11-11:** noindex on the live domain (00:55 IST); review fixes, PR #1 (merged 01:07 IST).
**Follow-up (branch `fix/deep-link-hydration`):** `?m=` medicine links no longer fail hydration
(React #418 on every `?m=` visit).

**Review from Sam / Darryl (2026-11-11, night): site B on hold, everything below is on branches, not live.**
- The site is public (my pushes to main on 2026-11-11 at 00:10, 00:21, 00:24 IST went live, at the
  user's request). Branch `hold/site-b-noindex` adds noindex to every page of the live domain
  (the Netlify URL already had it). Pushing it to main was blocked here: needs a person to merge.
- Branch `preview/site-b-review` (preview only): Peyote "Pharma to Plant" table removed (component
  and data deleted), "39 substances" everywhere, og:url on every page, alt text on the hero and
  medicine photos, labels + aria-pressed on the 39 save buttons, QR on the share card, explicit
  Hard Stop / Caution field on the interaction guide (values unchanged). 789 tests pass.
- Checked end to end at 390px: 50 questions, consent, results, a match, Compare Medicines.
- Visitor data: answers stay in the browser tab; consent and saved medicines in session/local
  storage; initials are checked, not saved or sent; the correction form emails Tony; the
  introduction request opens the visitor's own email app. `/api/` and `/oauth/` are the admin
  editing server, not visitor data.

**Waiting on a decision (review):**
- [ ] Clinical reviewer (Darryl): the correct label for SSRIs / SNRIs, non-selective MAOIs and
  MAO-B inhibitors (`label` in `MEDICATION_INTERACTIONS`), and warnings for Datura, Brugmansia,
  Sassafras/MDA and Nitrous Oxide (their safety warning is still "Safety data is being compiled").
- [ ] Iboga page has a similar 8-row pharma-alternatives table: remove too?
- [ ] 301 from tonygreenberg.com's PRI pages: not added. It conflicts with Sam's plan to patch
  the tool on tonygreenberg.com, and site B is on hold.
- [ ] Waiting for text: Privacy, Terms, Contact, About (Josh); held: Evidence page, Buy buttons,
  investment disclosure, Facilitator Index, Iboga Compass intro.

**Done this session (2026-11-11):** PRI scoring safety fixes from the 7 Nov 2026 scoring review
(PRI-Scoring-Review.pdf; the "patch" it mentions was never received, so this was built here):
- Every readiness question needs an explicit answer: sliders start unanswered and Next stays
  disabled until moved, clicked or set with the arrow keys (tabbing onto it doesn't count).
- Accepting the disclaimer to browse a medicine now opens that medicine only; it used to show a
  personal result built from untouched sliders.
- Any of the 14 `hard_stop` statements answered below "Often true" (`HARD_STOP_CLEAR_MIN` = 7 in
  `src/lib/content/pri-shared.ts`) pauses the overall score, dimensions, matches, sequence, Save
  My Results and the referral form. The visitor sees the existing "Any Red"/"Multiple Red"
  guidance and the statements to bring to a clinician. The audit profile (cardiac answer 1,
  everything else 10) used to get 99/100 overall and 87/100 ibogaine.
- Verified: typecheck, lint, `test:changed` (79 passed, 98% statements), `pnpm build`, and the real
  page on `pnpm start` at 375 / 820 / 1280px.

- Later the same day, the rest of the review (owner: Tony approved all of it, 2026-11-11):
  - "Talk to your psychedelic council" reminder (`src/components/pri/council-reminder.tsx`) on
    every assessment screen, the medicine profile, the printed report (address written out) and
    the share image.
  - New page `/disclaimer` (full disclaimer, in the footer and sitemap); the review's QR path
    `/psychedelic-readiness-index/disclaimer` 308-redirects to it.
  - Disclaimer text moved to `src/lib/content/pri-disclaimer.ts` (pop-up and page share it). Added
    "What the score can tell you"; the second "What This Is" bullet is the rewritten evidence line.
  - Verified: typecheck, lint, tests, `pnpm build` (`/disclaimer` static), the real page at
    375 / 820 / 1280px, the redirect and the share image.
  - Hard-stop threshold (7) and the paused-score wording: approved by Tony (owner, 2026-11-11).

**Waiting on a decision (scoring review):**
- [ ] The review's links and QR point to **tonygreenberg.com**/psychedelic-readiness-index, where
  the same PRI pages still run. Those pages probably have the same scoring gaps: fix them in
  `RRTONY/tonygreenberg-website` too?
- [x] Printed report QR code to `/disclaimer` (2026-11-11): a fixed SVG in
  `src/components/pri/disclaimer-qr.tsx`, generated once and decoded back from a real print
  screenshot, so no new npm package.

## Status — 2026-10-23

**Overall:** built from tonygreenberg.com's PRI pages. Code is on GitHub
(https://github.com/RRTONY/psychedelicreadiness, public). Netlify site: `jolly-salamander-f658bb`
(https://jolly-salamander-f658bb.netlify.app); its first build failed (publish folder, fixed in
`netlify.toml`, needs a push). No custom domain yet.

**Done this session (2026-10-23):**
- New Next.js 16 project at `~/Desktop/psychedelicreadiness`, same stack and packages as
  tonygreenberg.com (owner asked).
- 8 pages ported: the Index (now the homepage; `/psychedelic-readiness-index` redirects to `/`),
  Deep Calibration, Efficacy Report, Medicine Sequencing, Iboga & Ibogaine, Iboga Compass,
  Peyote & Mescaline, Facilitator Index.
- No database (owner): forms email Tony instead of saving; calibration's research opt-in and the
  efficacy "Live Calibrations" tab are left out; the admin-only `/pri-research` page isn't ported.
- New icon (readiness gauge), header with phone menu, footer, share image, sitemap, robots, 404.
- Printable reports are React components now (owner): Save My Results and the Facilitator
  question sheet print through `window.print()`, no pop-up HTML strings.
- MCP server ported (no Sanity; change records on an `mcp-state` branch). Google, email/report and
  ClickUp tools left out for now (owner).
- Rules from tonygreenberg.com and ramprate-ui: `AGENTS.md`, `CONTRIBUTING.md`, `docs/ai/`, the
  `pri-task-planner` agent, the `verify-change` skill, the pull-request lint/type-check workflow.
- Tests (Vitest + Testing Library) copied and updated, plus new ones for the new files.

- Later the same day: GitHub repo and Netlify site created (owner). `GITHUB_REPO` env var removed:
  the repo is fixed in `src/lib/admin/site-config.ts` (owner). `.env.local` filled from
  tonyg-site (same MCP team, Resend key; new `MCP_OAUTH_SECRET`) and the Netlify site's name/ID.
  GitHub token checked: read/write on this repo only. (Re-checked 2026-11-21: GitHub reports no expiry date for the
  current token; see the 2026-12-02 note below.)

**Waiting on a decision:**
- [x] Create the GitHub repo and Netlify site (2026-10-23, owner).
- [ ] Netlify environment variables (none set yet): `GITHUB_TOKEN`, `MCP_ADMIN_USERS`,
  `MCP_LOGIN_PASSWORD`, `MCP_OAUTH_SECRET`, `NETLIFY_AUTH_TOKEN`, `RESEND_API_KEY`,
  `MCP_SITE_ORIGIN` (the netlify.app URL until the domain is pointed). `NETLIFY_SITE_NAME` only if
  the site isn't renamed to `psychedelicreadiness`.
- [x] GitHub token: re-checked 2026-11-21, the current fine-grained token has no expiry date. If it ever lapses,
  only the editing server (`/api/mcp`: start_change, publish) can't read or write the repo; the site itself stays up.
  2026-12-02: no GitHub errors in the function logs for 7 days. Sam told the same day.
- [ ] Point psychedelicreadiness.com's DNS at Netlify.
- [ ] Email sender: tonygreenberg.com's Resend sender for now (Resend key copied); verify psychedelicreadiness.com later?
- [ ] tonygreenberg.com's PRI pages: keep both, or 301-redirect them here (affects Google rankings).
- [ ] Footer line "For education only. Not medical advice." is new wording: Tony to approve.
- [ ] Google Analytics / Search Console for the new domain (and the MCP Google tools).

**Next up:** the decisions above, then a deploy preview check at 375 / 820 / 1280px.

## Open items

- [ ] MCP server: test one change end to end against the real repo and a deploy preview.
- [ ] When the domain points at Netlify: set `MCP_PUBLIC_ORIGIN` and `MCP_SITE_ORIGIN` to
  `https://psychedelicreadiness.com` on Netlify (leave `MCP_PUBLIC_ORIGIN` empty in `.env.local`).
  `MCP_OAUTH_REDIRECT_HOSTS` stays empty (Claude/ChatGPT hosts are built in). `EMAIL_FROM` is
  "Only Time Buys Trust <trust@tonygreenberg.com>" (owner, 2026-10-23; verified in Resend).
