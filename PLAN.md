# Church Operations Centre: The Blood of Jesus Family Church

Built by M-Tech Business Solutions. Source of truth for scope: *Church Operations Centre: System Overview & Functional Description* (Dec 2026).
Stage now: **Operations Centre (backend) first**. The public website follows once the church supplies approved content.

## Stack
Same as the M-Tech Operations Centre: ASP.NET Core 8 MVC (`ChurchOps`, opens in Visual Studio) exported to static HTML on
GitHub Pages; Google Apps Script web app + Google Sheet (one tab per table) + private Google Drive folders for documents and proof.
One paste file: `backend/apps-script/dist/Church-Backend.gs`. Browser demo (no backend) uses clearly labelled sample data.

## Public pages (minimal for now)
- `/` welcome holding page, `/register` Become a Member (guided form → pending application), `/privacy` POPIA notice.

## Operations Centre modules
| Module | Tables | Notes |
|---|---|---|
| Dashboard | (all) | Leadership overview; finance figures only with finance access |
| Registrations | Applications | Public form → Pending → duplicate check → Approve (creates/links member, adds ministries) or Decline |
| Members | Members, FamilyLinks | One central record; family links; age group computed from date of birth (configurable ranges) |
| Ministries | Ministries, MinistryMembers | Workspace + dashboard per ministry; drill-down to filtered member lists; leaders see only their ministries |
| Finance | Income, Deposits, Expenses, Journal, Accounts, Budgets | Collected ≠ deposited; proof on the deposit (private Drive); expenses Draft→Submitted→Under review→Approved/Rejected→Paid; double-entry journal, reversals not edits; reconciliation |
| Events & programmes | Events, Tasks | Calendar/list/board, tasks, budget reference; not an attendance register |
| Documents | Documents | Drive repository, categories, links to member/ministry/event/expense/deposit, confidential flag |
| Reports | — | Membership, ministry, finance (income, expenses, deposits, reconciliation, budget vs actual, trial balance), events; CSV/print |
| Users & access | Users, AccessProfiles | Church roles as access profiles; ministry scope per user; MFA for privileged access |
| Settings | Settings | Church profile, age groups, categories, bank accounts, approval rules |

## Roles (access profiles)
Senior Pastor, Church Leadership, System Administrator (no finance by default), Treasurer, Finance Officer, Ministry Leader,
Ministry Assistant, Registration Administrator, Read-only. Ministry Leader/Assistant access is limited to the ministries on their account.

## Access rules (enforced by the backend)
- Every list/get/save applies the person's scope; a record outside scope answers "not found" (no IDOR).
- Ministry leaders: their ministries, their ministries' members and events only. No finance unless granted.
- Children's contact details and dates of birth, and pastoral notes, need `members.sensitive`.
- Finance needs explicit finance permissions; approver ≠ requester; posted journal entries are reversed, never edited.
- Audit log for every change, especially finance and permission changes.

## Build order
1 Foundation → 2 Membership → 3 Ministries → 4 Finance → 5 Events & documents → 6 Reports & settings → 7 Testing.
