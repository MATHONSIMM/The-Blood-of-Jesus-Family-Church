# Project state: Church Operations Centre

**Client:** The Blood of Jesus Family Church · **Built by:** M-Tech Business Solutions
**Backend version:** 1.0.0 (`APP.version` in Core.gs; the app expects `NEED = '1.0.0'`)
**PC folder:** `C:\M-Tech Business Solutions Projects\The Blood of Jesus Family Church`
**GitHub repo / Pages URL:** https://github.com/MATHONSIMM/The-Blood-of-Jesus-Family-Church · https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/

## Done (stage 1: Operations Centre)
- Foundation: church brand (red/gold, crest), roles and permissions, ministry scope, settings, audit.
- Membership: online registration, review (approve / link / decline), duplicate check, family links, children.
- Ministries: workspaces, dashboard with drill-down to members, ministry members.
- Finance: income → journal, deposits (proof, partial, reconcile), expenses workflow, adjustments and reversals, budgets, trial balance.
- Events and tasks, documents (versions, confidential), reports, users and access.
- Public pages: welcome holding page, `/register`, `/privacy` (draft for church review).

## Tests (last run 11 Dec 2026)
- API: 82 passed, 0 failed (`node backend/dev/test-api.js` against the mock server).
- Browser: role walk-through 62 passed; workflow click-through 12 passed (registration → approval,
  family link, document upload, expense request → approve → pay, income → deposit, adjustment, drill-down, mobile).
- Not tested: the real Google runtime (Apps Script quotas, real Drive and Gmail).

## Open items
- Church to supply: contact details, the original crest file (the one supplied has a faint "WPS" watermark),
  Information Officer name, approved wording for the public site.
- Stage 2: full public website (after the pastor provides content).
- Turn on GitHub Pages (Settings > Pages > Source: GitHub Actions); set `Site:ApiUrl` after the church's Google deployment.
