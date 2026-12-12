# The Blood of Jesus Family Church: Church Operations Centre

Membership, ministries, events, finances and records for The Blood of Jesus Family Church, with an online
membership registration page. Built by M-Tech Business Solutions.

- **Website and Operations Centre:** ASP.NET Core 8 MVC (`ChurchOps/`), exported to static pages for GitHub Pages.
  Open `BloodOfJesusFamilyChurch.sln` in Visual Studio.
- **Backend:** Google Apps Script + Google Sheet + private Google Drive folders (`backend/apps-script/`).
  One paste file: `backend/apps-script/dist/Church-Backend.gs`. Setup steps: `backend/SETUP.md`.
- **Without a backend** (no `Site:ApiUrl`), the same backend code runs in the browser with invented sample data,
  so the system can be demonstrated safely. Every sample row is tagged "Sample".

## Modules
| Area | What it does |
|---|---|
| Registrations | Online form (`/register`) → pending → duplicate check → approve, link to an existing member, or decline with a reason |
| Members | One central record per person, families linked, children created with the parent, sensitive fields restricted |
| Ministries | Workspace and dashboard per ministry (age groups, gender, employment, education, support, growth), tap a bar to see the members |
| Events | Services, conferences and programmes with tasks and budgets (no attendance) |
| Bank slips & funds | Every deposit and payment recorded by the person who made it: date, full name, fund (church or a ministry), type, reference, amount typed twice exactly as on the slip, photo of the slip (saved in Drive under Finance/Bank slips). Notes rejected by the machine go to petty cash. Each ministry has its own balance; its chairperson and treasurer see their fund and slips. The treasurer checks each slip against the bank statement (verify, ask a question, or reverse) |
| Finance | Income, bank deposits with private proof and partial deposits, expense requests (Draft → Submitted → Under review → Approved/Rejected → Paid), double-entry journal with reversals, reconciliation, budgets, trial balance |
| Documents | Private Drive folders, versions, confidential documents |
| Reports | Membership, growth, demographics, ministries, events, income, expenses, banking, budget, trial balance; filters, CSV and print |
| Administration | Users, church roles, ministry scopes, settings (age groups, bank accounts, approval limit), activity log |

Every rule is enforced by the backend: a ministry leader asking for another ministry's record gets
"That record no longer exists". The System Administrator does not see finances unless given a finance role.

## Run locally
```bash
python3 scripts/build_backend.py          # paste file, browser demo backend, app bundle
cd ChurchOps && dotnet run                 # http://localhost:5xxx  (demo mode)
```
Front-end source for the app is `frontend/ops-app.src.js` (built into `ChurchOps/wwwroot/js/ops-app.js`).

## Tests
```bash
node backend/dev/mock-server.js &          # in-memory Google services, runs the real .gs files
node backend/dev/test-api.js               # 119 API checks: roles, scope, registration, bank slips and funds, finance rules, documents
```
Browser walk-throughs (Playwright) per role are run with `scripts/run_local.sh "<command>"`.

## Deploy
Push to `main`: `.github/workflows/pages.yml` publishes, exports static pages and deploys to GitHub Pages.
