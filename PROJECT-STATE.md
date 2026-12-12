# Project state: Church Operations Centre

**Client:** The Blood of Jesus Family Church · **Built by:** M-Tech Business Solutions
**Backend version:** 1.0.0 (`APP.version` in Core.gs; the app expects `NEED = '1.0.0'`)
**PC folder:** `C:\M-Tech Business Solutions Projects\The Blood of Jesus Family Church`
**GitHub repo / Pages URL:** https://github.com/MATHONSIMM/The-Blood-of-Jesus-Family-Church · https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/

## Done (stage 1: Operations Centre)
- Foundation: church brand (red/gold, crest), roles and permissions, ministry scope, settings, audit.
- Membership: online registration, review (approve / link / decline), duplicate check, family links, children.
- Ministries: workspaces, dashboard with drill-down to members, ministry members.
- Bank slips & funds (12 Dec): record each deposit/payment with the slip photo, amount typed twice, who deposited, fund per ministry, rejected notes to petty cash, treasurer verifies/queries/reverses; ministry chairperson and ministry treasurer see their own fund. Roles added: Ministry Treasurer, Offering Counter / Deposit Recorder.
- Reports (12 Dec): under Overview; every report a chart by default (columns, stacked, line, bars, pie), switch to table, CSV per report.
- Bell and tour (12 Dec): bell bottom left rings and counts new items per role (slips to check, questions on your slips, expenses to approve/pay, registrations, ministry money, new ministry members, tasks due); guided tour per role on first sign-in, again from Tour / My account.
- Finance: income → journal, deposits (proof, partial, reconcile), expenses workflow, adjustments and reversals, budgets, trial balance.
- Events and tasks, documents (versions, confidential), reports, users and access.
- Public pages: welcome holding page, `/register`, `/privacy` (draft for church review).

## Tests (last run 12 Dec 2026)
- API: 130 passed, 0 failed (includes the bell alerts per role) (`node backend/dev/test-api.js` against the mock server).
- Browser: role walk-through 77 passed; workflow click-through 15 passed; bell and tour 8 passed (adds: counter records a deposit with slip photo and R50 rejected, youth chairperson sees only the youth fund, treasurer verifies) (registration → approval,
  family link, document upload, expense request → approve → pay, income → deposit, adjustment, drill-down, mobile).
- Not tested: the real Google runtime (Apps Script quotas, real Drive and Gmail).

## Open items
- Church to confirm: list of ministries and sub-structures (and which have their own money), who chairs and who keeps each ministry's money, who counts and deposits the offering, the bank account(s) and reference wording they use.
- Church to supply: contact details, the original crest file (the one supplied has a faint "WPS" watermark),
  Information Officer name, approved wording for the public site.
- Stage 2: full public website (after the pastor provides content).
- Turn on GitHub Pages (Settings > Pages > Source: GitHub Actions); set `Site:ApiUrl` after the church's Google deployment.
