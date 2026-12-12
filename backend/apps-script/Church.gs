/**
 * Church Operations Centre: The Blood of Jesus Family Church.
 * One generic record engine (list / get / save / delete with validation, permissions AND scope) for every table,
 * plus the church workflows: online registration → review → central member record; ministry workspaces with
 * scoped dashboards; finance (income, deposits with proof, expense approvals, double-entry journal, reconciliation);
 * events and programmes; dashboard, reports and search.
 *
 * Scope rule (enforced here, never only in the browser): a record outside what the person may see answers
 * "That record no longer exists" exactly like a missing one, so IDs cannot be probed.
 */

/* =====================================================================
 * Lists of values (most can be extended in Settings)
 * ===================================================================== */

const GENDERS = ['Female', 'Male'];
const MARITAL = ['Single', 'Married', 'Engaged', 'Divorced', 'Widowed', 'Separated'];
const EDUCATION = ['Primary school', 'High school (no matric)', 'Matric', 'Certificate', 'Diploma', 'Degree', 'Honours', 'Masters', 'Doctorate', 'Still at school', 'Prefer not to say'];
const EMPLOYMENT = ['Employed', 'Self-employed', 'Unemployed', 'Student', 'Retired', 'Prefer not to say'];
const SUPPORT_INTERESTS = ['Career guidance', 'Job opportunities', 'Education support', 'Mentorship', 'Business support', 'Counselling', 'Bursaries'];
const MEMBER_STATUSES = ['Active', 'Inactive', 'Transferred', 'Deceased'];
const APP_STATUSES = ['Pending', 'Approved', 'Linked', 'Declined'];
const RELATIONS = ['Spouse', 'Parent', 'Child', 'Guardian', 'Sibling'];
const RELATION_BACK = { Spouse: 'Spouse', Parent: 'Child', Child: 'Parent', Guardian: 'Child', Sibling: 'Sibling' };
const MINISTRY_STATUSES = ['Active', 'Paused'];
const MINISTRY_ROLES = ['Member', 'Leader', 'Assistant', 'Coordinator', 'Secretary'];
const LINK_STATUSES = ['Active', 'Left'];
const INCOME_CATEGORIES = ['Tithes', 'Offerings', 'Donations', 'Thanksgiving', 'Special contributions', 'Fundraising', 'Building fund', 'Other income'];
const PAY_METHODS = ['Cash', 'EFT', 'Card', 'SnapScan / QR', 'Cheque', 'Other'];
const CASH_METHODS = ['Cash', 'Cheque'];
const INCOME_STATUSES = ['Recorded', 'Deposited', 'Banked', 'Reversed'];
const DEPOSIT_STATUSES = ['Recorded', 'Reconciled', 'Difference'];
const EXPENSE_CATEGORIES = ['Ministry activities', 'Events and conferences', 'Building and maintenance', 'Utilities', 'Equipment', 'Outreach and welfare', 'Transport', 'Catering', 'Stationery and printing', 'Salaries and honoraria', 'Bank charges', 'Other expenses'];
const EXPENSE_STATUSES = ['Draft', 'Submitted', 'Under review', 'Approved', 'Rejected', 'Paid'];
const JOURNAL_STATUSES = ['Posted', 'Reversed'];
const ACCOUNT_TYPES = ['Asset', 'Liability', 'Equity', 'Income', 'Expense'];
const EVENT_CATEGORIES = ['Service', 'Conference', 'Seminar', 'Youth programme', 'Outreach', 'Fundraiser', 'Meeting', 'Training', 'Celebration', 'Other'];
const EVENT_STATUSES = ['Planned', 'Confirmed', 'Completed', 'Cancelled'];
const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const DOC_CATEGORIES = ['Church administration', 'Leadership', 'Ministries', 'Finance', 'Events', 'Policies', 'Meeting minutes', 'Reports', 'Members', 'Other'];
const DOC_LINKS = ['', 'members', 'ministries', 'events', 'expenses', 'deposits'];

/** The chart of accounts created at setup (the Treasurer can add more). Income/expense categories post to these. */
const DEFAULT_ACCOUNTS = [
  ['1000', 'Cash on hand (collections)', 'Asset', ''], ['1010', 'Bank: main account', 'Asset', ''], ['2000', 'Payables', 'Liability', ''], ['3000', 'Accumulated funds', 'Equity', ''],
  ['4000', 'Tithes', 'Income', 'Tithes'], ['4010', 'Offerings', 'Income', 'Offerings'], ['4020', 'Donations', 'Income', 'Donations'], ['4030', 'Thanksgiving', 'Income', 'Thanksgiving'],
  ['4040', 'Special contributions', 'Income', 'Special contributions'], ['4050', 'Fundraising', 'Income', 'Fundraising'], ['4060', 'Building fund', 'Income', 'Building fund'], ['4090', 'Other income', 'Income', 'Other income'],
  ['5000', 'Ministry activities', 'Expense', 'Ministry activities'], ['5010', 'Events and conferences', 'Expense', 'Events and conferences'], ['5020', 'Building and maintenance', 'Expense', 'Building and maintenance'],
  ['5030', 'Utilities', 'Expense', 'Utilities'], ['5040', 'Equipment', 'Expense', 'Equipment'], ['5050', 'Outreach and welfare', 'Expense', 'Outreach and welfare'], ['5060', 'Transport', 'Expense', 'Transport'],
  ['5070', 'Catering', 'Expense', 'Catering'], ['5080', 'Stationery and printing', 'Expense', 'Stationery and printing'], ['5090', 'Salaries and honoraria', 'Expense', 'Salaries and honoraria'],
  ['5100', 'Bank charges', 'Expense', 'Bank charges'], ['5900', 'Other expenses', 'Expense', 'Other expenses']];
const ACC_CASH = '1000', ACC_BANK = '1010';

/* =====================================================================
 * Record engine
 * ===================================================================== */

/** f(type, options): text | long | email | phone | url | num | money | pct | date | enum | multi | ref | staff | color | json
 *  view: one permission or a list (any of them). scope(user) → null (everything) or a row predicate. */
const ENTITIES = {
  applications: { tab: 'Applications', id: 'AppID', prefix: 'REG-', view: 'applications.view', edit: 'applications.review', title: r => r.FirstName + ' ' + r.Surname,
    fields: { FirstName: ['text', { req: 1, max: 60 }], Surname: ['text', { req: 1, max: 60 }], PreferredName: ['text', { max: 60 }], DOB: ['date'], Gender: ['enum', { opts: GENDERS }],
      Phone: ['phone'], Email: ['email'], Address: ['long', { max: 300 }], MaritalStatus: ['enum', { opts: MARITAL }], SpouseName: ['text', { max: 80 }], Children: ['json'],
      Education: ['enum', { opts: EDUCATION }], Qualification: ['text', { max: 120 }], Institution: ['text', { max: 120 }], Employment: ['enum', { opts: EMPLOYMENT }],
      Occupation: ['text', { max: 120 }], JobSeeking: ['enum', { opts: ['Yes', 'No'] }], Skills: ['long', { max: 500 }], MinistryInterests: ['multi', { ref: 'ministries' }],
      SupportInterests: ['multi', { opts: SUPPORT_INTERESTS }], ReviewNote: ['long', { max: 1000 }] } },
  members: { tab: 'Members', id: 'MemberID', prefix: 'M-', view: ['members.view', 'ministry.lead'], edit: 'members.edit', title: r => fullName_(r),
    scope: u => can_(u, 'members.view') ? null : (ids => r => ids[r.MemberID])(scopeMemberIds_(u)),
    fields: { FirstName: ['text', { req: 1, max: 60 }], Surname: ['text', { req: 1, max: 60 }], PreferredName: ['text', { max: 60 }], DOB: ['date'], Gender: ['enum', { opts: GENDERS }],
      Phone: ['phone'], Email: ['email'], Address: ['long', { max: 300 }], MaritalStatus: ['enum', { opts: MARITAL }], Education: ['enum', { opts: EDUCATION }],
      Qualification: ['text', { max: 120 }], Institution: ['text', { max: 120 }], Employment: ['enum', { opts: EMPLOYMENT }], Occupation: ['text', { max: 120 }],
      JobSeeking: ['enum', { opts: ['Yes', 'No'] }], Skills: ['long', { max: 500 }], SupportInterests: ['multi', { opts: SUPPORT_INTERESTS }],
      Status: ['enum', { opts: MEMBER_STATUSES, def: 'Active' }], Joined: ['date'], Notes: ['long', { max: 2000 }], PastoralNotes: ['long', { max: 4000, sensitive: 1 }] } },
  familyLinks: { tab: 'FamilyLinks', id: 'LinkID', prefix: 'FL-', view: ['members.view', 'ministry.lead'], edit: 'members.edit', title: r => r.Relation,
    scope: u => can_(u, 'members.view') ? null : (ids => r => ids[r.MemberID] && ids[r.RelatedID])(scopeMemberIds_(u)),
    fields: { MemberID: ['ref', { to: 'members', req: 1 }], RelatedID: ['ref', { to: 'members', req: 1 }], Relation: ['enum', { opts: RELATIONS, req: 1 }], Notes: ['text', { max: 200 }] } },
  ministries: { tab: 'Ministries', id: 'MinistryID', prefix: 'MIN-', view: ['ministries.view', 'ministry.lead'], edit: 'ministries.manage', title: r => r.Name,
    scope: u => can_(u, 'ministries.view') ? null : (m => r => m.indexOf(r.MinistryID) !== -1)(ministriesOf_(u)),
    fields: { Name: ['text', { req: 1, max: 80 }], Description: ['long', { max: 1000 }], Leader: ['staff'], MinAge: ['num'], MaxAge: ['num'],
      Status: ['enum', { opts: MINISTRY_STATUSES, def: 'Active' }], Color: ['color'] } },
  ministryMembers: { tab: 'MinistryMembers', id: 'LinkID', prefix: 'MM-', view: ['ministries.view', 'ministry.lead', 'members.view'], edit: 'ministry.members', title: r => r.Role,
    scope: u => can_(u, 'ministries.view') || can_(u, 'members.view') ? null : (m => r => m.indexOf(r.MinistryID) !== -1)(ministriesOf_(u)),
    fields: { MinistryID: ['ref', { to: 'ministries', req: 1, scoped: 1 }], MemberID: ['ref', { to: 'members', req: 1, any: 1 }], Role: ['enum', { opts: MINISTRY_ROLES, def: 'Member' }],
      Status: ['enum', { opts: LINK_STATUSES, def: 'Active' }], Joined: ['date'], Left: ['date'] } },
  income: { tab: 'Income', id: 'IncomeID', prefix: 'INC-', view: 'finance.view', edit: 'income.record', title: r => r.Category + ' ' + zar_(r.Amount),
    fields: { Date: ['date', { req: 1, lock: 1 }], Category: ['enum', { opts: INCOME_CATEGORIES, req: 1, lock: 1 }], Amount: ['money', { req: 1, lock: 1 }], Method: ['enum', { opts: PAY_METHODS, def: 'Cash', lock: 1 }],
      Service: ['text', { max: 120 }], EventID: ['ref', { to: 'events' }], MemberID: ['ref', { to: 'members', any: 1 }], Description: ['long', { max: 500 }] } },
  deposits: { tab: 'Deposits', id: 'DepositID', prefix: 'DEP-', view: 'finance.view', edit: 'deposits.record', title: r => r.DepositID + ' ' + zar_(r.Amount),
    fields: { Date: ['date', { req: 1, lock: 1 }], BankAccount: ['text', { max: 80, lock: 1 }], Amount: ['money', { req: 1, lock: 1 }], Reference: ['text', { max: 80 }],
      IncomeIDs: ['multi', { ref: 'income', lock: 1 }], Notes: ['long', { max: 1000 }] } },
  expenses: { tab: 'Expenses', id: 'ExpenseID', prefix: 'EXP-', view: ['finance.view', 'expenses.request'], edit: 'expenses.request', title: r => r.Description,
    scope: u => can_(u, 'finance.view') ? null : r => String(r.Requester).toLowerCase() === u.Email,
    fields: { Date: ['date', { req: 1 }], Category: ['enum', { opts: EXPENSE_CATEGORIES, req: 1 }], Description: ['text', { req: 1, max: 200 }], Amount: ['money', { req: 1 }],
      MinistryID: ['ref', { to: 'ministries' }], EventID: ['ref', { to: 'events' }], BudgetRef: ['ref', { to: 'budgets' }], Notes: ['long', { max: 1000 }] } },
  journal: { tab: 'Journal', id: 'EntryID', prefix: 'JE-', view: 'finance.view', edit: 'finance.reconcile', title: r => r.Description, fields: {} },
  accounts: { tab: 'Accounts', id: 'Code', prefix: '', view: 'finance.view', edit: 'finance.reconcile', title: r => r.Code + ' ' + r.Name,
    fields: { Code: ['text', { req: 1, max: 10 }], Name: ['text', { req: 1, max: 80 }], Type: ['enum', { opts: ACCOUNT_TYPES, req: 1 }], Category: ['text', { max: 80 }], Status: ['enum', { opts: ['Active', 'Closed'], def: 'Active' }] } },
  budgets: { tab: 'Budgets', id: 'BudgetID', prefix: 'BUD-', view: 'finance.view', edit: 'finance.reconcile', title: r => r.Year + ' ' + r.Category,
    fields: { Year: ['num', { req: 1 }], Category: ['enum', { opts: EXPENSE_CATEGORIES.concat(INCOME_CATEGORIES), req: 1 }], MinistryID: ['ref', { to: 'ministries' }], Amount: ['money', { req: 1 }], Notes: ['text', { max: 200 }] } },
  events: { tab: 'Events', id: 'EventID', prefix: 'EV-', view: ['events.view', 'ministry.lead'], edit: 'events.edit', title: r => r.Title,
    scope: u => can_(u, 'events.edit') || can_(u, 'ministries.view') ? null : (m => r => !r.MinistryID || m.indexOf(r.MinistryID) !== -1)(ministriesOf_(u)),
    fields: { Title: ['text', { req: 1, max: 140 }], Category: ['enum', { opts: EVENT_CATEGORIES, def: 'Service' }], MinistryID: ['ref', { to: 'ministries', scoped: 1 }], Coordinator: ['staff'],
      Start: ['date', { req: 1 }], End: ['date'], Time: ['text', { max: 40 }], Venue: ['text', { max: 120 }], Status: ['enum', { opts: EVENT_STATUSES, def: 'Planned' }],
      Description: ['long', { max: 3000 }], Budget: ['money'] } },
  tasks: { tab: 'Tasks', id: 'TaskID', prefix: 'T-', view: ['events.view', 'ministry.lead'], edit: 'events.edit', title: r => r.Title,
    scope: u => { if (can_(u, 'events.edit') || can_(u, 'ministries.view')) return null; const ev = scopedIds_('events', u); return r => (r.EventID && ev[r.EventID]) || String(r.Owner).toLowerCase() === u.Email; },
    fields: { EventID: ['ref', { to: 'events', scoped: 1 }], Title: ['text', { req: 1, max: 160 }], Owner: ['staff'], Due: ['date'], Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }],
      Status: ['enum', { opts: TASK_STATUSES, def: 'To do' }], Notes: ['long', { max: 2000 }] } },
  documents: { tab: 'Documents', id: 'DocID', prefix: 'DOC-', view: 'documents.view', edit: 'documents.edit', title: r => r.Title,
    scope: u => { const conf = can_(u, 'documents.confidential'), allMin = can_(u, 'ministries.view'), m = ministriesOf_(u), fin = can_(u, 'finance.view');
      return r => (conf || r.Confidential !== 'yes') && (fin || ['expenses', 'deposits'].indexOf(r.LinkType) === -1 && r.Category !== 'Finance') && (allMin || r.LinkType !== 'ministries' || m.indexOf(r.LinkID) !== -1); },
    fields: { Title: ['text', { req: 1, max: 140 }], Category: ['enum', { opts: DOC_CATEGORIES, def: 'Other' }], LinkType: ['enum', { opts: DOC_LINKS }], LinkID: ['text', { max: 20 }],
      Confidential: ['enum', { opts: ['yes', 'no'], def: 'no' }], Owner: ['staff'], Notes: ['long', { max: 1000 }] } },
};

function entity_(name) {
  const e = ENTITIES[String(name || '')];
  if (!e) throw userError_('Unknown record type.');
  return e;
}
function canView_(user, e) { return [].concat(e.view).some(p => can_(user, p)); }
function requireView_(token, e) { const u = requireUser_(token); if (!canView_(u, e)) throw userError_('You do not have access to this.', 'forbidden'); return u; }
/** Row predicate for what this person may see in a table (null = everything). */
function scopeFn_(user, e) { return e.scope ? e.scope(user) : null; }
function inScope_(user, e, row) { const f = scopeFn_(user, e); return !f || !!f(row); }
/** IDs of a table that the person may see, as a lookup object. */
function scopedIds_(name, user) { const e = entity_(name), f = scopeFn_(user, e), m = {}; readTable_(e.tab).forEach(r => { if (!f || f(r)) m[r[e.id]] = 1; }); return m; }
/** Members a ministry leader/assistant may see: active members of their ministries. */
function scopeMemberIds_(u) {
  const mins = ministriesOf_(u), m = {};
  if (!can_(u, 'ministry.lead') || !mins.length) return m;
  readTable_('MinistryMembers').forEach(l => { if (l.Status === 'Active' && mins.indexOf(l.MinistryID) !== -1) m[l.MemberID] = 1; });
  return m;
}
function fullName_(r) { return (String(r.PreferredName || r.FirstName || '').replace(/^'/, '') + ' ' + String(r.Surname || '').replace(/^'/, '')).trim(); }

/** Next readable ID per prefix (M-1001, INC-1001 …), kept in the Counters tab. */
function nextId_(prefix) {
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + 1); }
    else sh.appendRow([prefix, n + 1]);
    return prefix + n;
  });
}

function findRow_(e, id) { return readTable_(e.tab).find(r => String(r[e.id]) === String(id)) || null; }
function mustFind_(e, id) { const r = findRow_(e, String(id || '')); if (!r) throw userError_('That record no longer exists.', 'notfound'); return r; }
/** Find a record the person may see; outside their scope it looks exactly like a missing record. */
function mustFindScoped_(user, e, id) { const r = mustFind_(e, id); if (!inScope_(user, e, r)) throw userError_('That record no longer exists.', 'notfound'); return r; }

/** Validates and cleans one field value from the browser. */
function cleanField_(name, def, v, user) {
  const [type, o] = def; const opt = o || {};
  if (v === undefined || v === null) v = '';
  if (typeof v === 'string') v = v.trim();
  if ((v === '' || (Array.isArray(v) && !v.length)) && opt.req) throw userError_(fieldLabel_(name) + ' is required.');
  if (v === '' || (Array.isArray(v) && !v.length)) return opt.def !== undefined && type === 'enum' ? opt.def : '';
  switch (type) {
    case 'text': case 'long': return safe_(v, opt.max || 200);
    case 'email': return cleanEmail_(v);
    case 'phone': { const s = String(v).replace(/[^\d+ ()-]/g, '').slice(0, 25); if (s.replace(/\D/g, '').length < 9) throw userError_(fieldLabel_(name) + ' does not look like a phone number.'); return "'" + s; }
    case 'url': { const s = String(v).slice(0, 300); if (!/^https?:\/\/[^\s]+$/i.test(s)) throw userError_(fieldLabel_(name) + ' must be a web address starting with https://'); return s; }
    case 'num': case 'money': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be a number.'); return type === 'money' ? Math.round(n * 100) / 100 : n; }
    case 'pct': { const n = Math.round(Number(v)); if (!isFinite(n) || n < 0 || n > 100) throw userError_(fieldLabel_(name) + ' is a percentage from 0 to 100.'); return n; }
    case 'date': { const s = String(v).slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(new Date(s).getTime())) throw userError_(fieldLabel_(name) + ' must be a date.'); return s; }
    case 'enum': if (opt.opts.indexOf(v) === -1) throw userError_(fieldLabel_(name) + ': choose one of the options.'); return v;
    case 'multi': {
      const arr = (Array.isArray(v) ? v : String(v).split(',')).map(x => String(x).trim()).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 40);
      if (opt.opts) arr.forEach(x => { if (opt.opts.indexOf(x) === -1) throw userError_(fieldLabel_(name) + ': choose from the options.'); });
      if (opt.ref) { const t = entity_(opt.ref); arr.forEach(x => { if (!findRow_(t, x)) throw userError_(fieldLabel_(name) + ': ' + x + ' was not found.'); }); }
      return arr.join(',');
    }
    case 'staff': { const email = String(v).toLowerCase(); const u = findUser_(email); if (!u || !isStaff_(u)) throw userError_('Choose a person with an Operations Centre account.'); return email; }
    case 'ref': {
      const t = entity_(opt.to), r = findRow_(t, String(v));
      if (!r) throw userError_(fieldLabel_(name) + ' was not found.');
      if (opt.scoped && user && !inScope_(user, t, r)) throw userError_(fieldLabel_(name) + ' was not found.');
      return String(v);
    }
    case 'color': { const s = String(v).toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(s)) throw userError_('Choose a colour from the list.'); return s; }
    case 'json': {
      let arr = v; if (typeof v === 'string') { try { arr = JSON.parse(v || '[]'); } catch (e) { arr = []; } }
      if (!Array.isArray(arr)) arr = [];
      return JSON.stringify(arr.slice(0, 12).map(c => ({ name: safe_(String(c.name || ''), 80).replace(/^'/, ''), dob: /^\d{4}-\d{2}-\d{2}$/.test(String(c.dob || '')) ? String(c.dob) : '' })).filter(c => c.name));
    }
  }
  return safe_(v);
}
function fieldLabel_(n) { return { DOB: 'Date of birth', MinAge: 'Minimum age', MaxAge: 'Maximum age' }[n] || String(n).replace(/ID$/, '').replace(/IDs$/, ' records').replace(/([a-z])([A-Z])/g, '$1 $2'); }

/* ---------- age groups (from date of birth, never stored) ---------- */
function ageOf_(dob) {
  const d = dob ? new Date(dob) : null; if (!d || isNaN(d.getTime())) return null;
  const t = new Date(); let a = t.getFullYear() - d.getFullYear();
  if (t.getMonth() < d.getMonth() || (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())) a--;
  return a;
}
/** "Children:0-12, Teenagers:13-17, Youth:18-35, Adults:36-59, Seniors:60-130" from Settings. */
function ageGroups_() {
  return String(setting_('age_groups')).split(',').map(x => { const m = /^\s*([^:]+):\s*(\d+)\s*-\s*(\d+)\s*$/.exec(x); return m ? { name: m[1].trim(), min: +m[2], max: +m[3] } : null; }).filter(Boolean);
}
function ageGroup_(dob) { const a = ageOf_(dob); if (a === null) return 'Unknown'; const g = ageGroups_().find(x => a >= x.min && a <= x.max); return g ? g.name : 'Unknown'; }

/** Plain object for the browser: dates as yyyy-mm-dd, phone without the text marker, plus derived fields.
 *  Sensitive details (children's contact details and birth dates, pastoral notes) need members.sensitive. */
function view_(name, r, user) {
  const e = entity_(name), o = {};
  TABS[e.tab].forEach(h => {
    let v = r[h];
    if (v instanceof Date) v = h === 'Created' || h === 'Updated' || /At$/.test(h) ? iso_(v) : ymd_(v);
    if (typeof v === 'string' && v[0] === "'") v = v.slice(1);
    o[h] = v;
  });
  o.id = String(r[e.id]);
  const sens = !user || can_(user, 'members.sensitive');
  if (name === 'members' || name === 'applications') {
    o.Age = ageOf_(r.DOB); o.AgeGroup = ageGroup_(r.DOB); o.Minor = o.Age !== null && o.Age < 18; o.Name = fullName_(r);
    if (!sens) { if (o.Minor) { o.DOB = ''; o.Phone = ''; o.Email = ''; o.Address = ''; o.Hidden = true; } if ('PastoralNotes' in o) o.PastoralNotes = ''; }
  }
  if (name === 'applications') { try { o.ChildrenList = JSON.parse(String(r.Children || '[]')); } catch (x) { o.ChildrenList = []; } if (!sens) o.ChildrenList = o.ChildrenList.map(c => ({ name: c.name })); }
  if (name === 'journal') { try { o.LinesList = JSON.parse(String(r.Lines || '[]')); } catch (x) { o.LinesList = []; } }
  if (name === 'deposits') Object.assign(o, depositMoney_(r));
  if (name === 'tasks') o.Overdue = o.Status !== 'Done' && !!o.Due && day_(o.Due) < startOfToday_();
  if (name === 'expenses') o.Mine = !!user && String(r.Requester).toLowerCase() === user.Email;
  if (name === 'banking') { o.Mine = !!user && String(r.RecordedBy).toLowerCase() === user.Email; o.Fund = r.MinistryID ? '' : GENERAL_FUND; o.HasProof = !!r.ProofFileID; }
  return o;
}
function startOfToday_() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

/** May this person change this record (or create one when row is null)? */
function canEditRecord_(user, name, row) {
  const e = entity_(name);
  if (row && !inScope_(user, e, row)) return false;
  if (name === 'events' || name === 'tasks') {
    if (can_(user, 'events.edit')) return true;
    if (!can_(user, 'ministry.members')) return name === 'tasks' && !!row && String(row.Owner).toLowerCase() === user.Email;
    if (!row) return true; // new: the ministry it belongs to is checked as a scoped reference
    const ev = name === 'events' ? row : (row.EventID ? findRow_(entity_('events'), row.EventID) : null);
    return ev ? !!ev.MinistryID && ministriesOf_(user).indexOf(ev.MinistryID) !== -1 : String(row.Owner).toLowerCase() === user.Email;
  }
  if (name === 'ministryMembers') return can_(user, 'ministries.manage') || can_(user, 'ministry.members');
  if (name === 'ministries' && row && can_(user, 'ministry.members') && ministriesOf_(user).indexOf(row.MinistryID) !== -1 && !can_(user, 'ministries.manage')) return false;
  if (name === 'expenses') {
    if (!can_(user, 'expenses.request')) return false;
    if (!row) return true;
    const mine = String(row.Requester).toLowerCase() === user.Email;
    return ['Draft', 'Rejected'].indexOf(row.Status) !== -1 && (mine || can_(user, 'finance.reconcile'));
  }
  return can_(user, e.edit);
}

/** List: everything the person may see in one table (newest first). */
function listRecords_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const f = scopeFn_(user, e);
  let rows = readTable_(e.tab).filter(r => !f || f(r)).slice().reverse();
  if (b.filter && typeof b.filter === 'object') Object.keys(b.filter).forEach(k => { if (TABS[e.tab].indexOf(k) !== -1 && b.filter[k] !== '') rows = rows.filter(r => String(r[k]) === String(b.filter[k])); });
  if (name === 'members' && b.ministry) {
    const min = mustFindScoped_(user, entity_('ministries'), b.ministry), ids = {};
    readTable_('MinistryMembers').forEach(l => { if (l.MinistryID === min.MinistryID && l.Status === 'Active') ids[l.MemberID] = 1; });
    rows = rows.filter(r => ids[r.MemberID]);
  }
  let out = rows.map(r => view_(name, r, user));
  if (b.derived && typeof b.derived === 'object') Object.keys(b.derived).forEach(k => { if (['AgeGroup'].indexOf(k) !== -1) out = out.filter(r => String(r[k]) === String(b.derived[k])); });
  return { rows: out, canEdit: canEditRecord_(user, name, null), names: namesMap_(user), colors: colorsMap_() };
}

/** One record with what is linked to it (each linked table filtered by the person's own scope). */
function getRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const r = mustFindScoped_(user, e, b.id);
  const out = { record: view_(name, r, user), canEdit: canEditRecord_(user, name, r), names: namesMap_(user), colors: colorsMap_(), related: {} };
  const rel = (ent, key, val) => { const t = entity_(ent); if (!canView_(user, t)) return; const f = scopeFn_(user, t); out.related[ent] = readTable_(t.tab).filter(x => String(x[key]) === String(val) && (!f || f(x))).reverse().map(x => view_(ent, x, user)); };
  if (name === 'members') {
    rel('ministryMembers', 'MemberID', r.MemberID);
    rel('familyLinks', 'MemberID', r.MemberID);
    if (can_(user, 'documents.view')) out.related.documents = readTable_('Documents').filter(d => d.LinkType === 'members' && d.LinkID === r.MemberID && inScope_(user, entity_('documents'), d)).map(d => view_('documents', d, user));
    if (can_(user, 'finance.view')) rel('income', 'MemberID', r.MemberID);
  }
  if (name === 'ministries') { rel('ministryMembers', 'MinistryID', r.MinistryID); rel('events', 'MinistryID', r.MinistryID); if (canView_(user, entity_('expenses'))) rel('expenses', 'MinistryID', r.MinistryID); }
  if (name === 'events') { rel('tasks', 'EventID', r.EventID); if (can_(user, 'finance.view')) rel('income', 'EventID', r.EventID); if (canView_(user, entity_('expenses'))) rel('expenses', 'EventID', r.EventID); }
  if (name === 'deposits') { const ids = String(r.IncomeIDs || '').split(',').filter(Boolean); out.related.income = readTable_('Income').filter(i => ids.indexOf(i.IncomeID) !== -1).map(i => view_('income', i, user)); }
  if (name === 'applications') out.duplicates = possibleDuplicates_(r).map(m => view_('members', m, user));
  if (name === 'income' || name === 'deposits' || name === 'expenses') out.related.journal = readTable_('Journal').filter(j => j.Source === r[e.id] || String(j.Description).indexOf(r[e.id]) !== -1).map(j => view_('journal', j, user));
  if (['events', 'ministries', 'expenses', 'deposits'].indexOf(name) !== -1 && can_(user, 'documents.view')) out.related.documents = readTable_('Documents').filter(d => d.LinkType === name && d.LinkID === r[e.id] && inScope_(user, entity_('documents'), d)).map(d => view_('documents', d, user));
  out.activity = readTable_('Activity').filter(a => a.Target === r[e.id]).slice(-30).reverse().map(a => ({ time: iso_(a.Time), actor: out.names[a.Actor] || a.Actor, action: a.Action, details: a.Details }));
  return out;
}

/** Create or update. Only fields defined for the table are written; system fields are set here. */
function saveRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to change this.', 'forbidden');
  if (name === 'journal') throw userError_('Journal entries are posted by income, deposits and expenses, or as an adjustment. They are never edited.');
  const d = b.data || {};
  const id = String(d.id || (e.prefix ? d[e.id] : '') || '');
  if (name === 'banking' && !id) throw userError_('Record bank deposits and payments with the slip, using "Record a deposit or payment".');
  const existing = id ? mustFindScoped_(user, e, id) : null;
  if (!canEditRecord_(user, name, existing)) throw userError_('You do not have access to change this.', 'forbidden');
  const clean = {};
  const sens = can_(user, 'members.sensitive');
  Object.keys(e.fields).forEach(f => {
    const def = e.fields[f];
    if (!(f in d) && existing) return;
    if (existing && def[1] && def[1].lock) { if (f in d && String(cleanField_(f, def, d[f], user)) !== String(existing[f] instanceof Date ? ymd_(existing[f]) : existing[f])) throw userError_(fieldLabel_(f) + ' cannot be changed once recorded. Reverse the entry and record it again.'); return; }
    if (def[1] && def[1].sensitive && !sens) return;
    clean[f] = cleanField_(f, def, d[f], user);
  });
  if (name === 'members' && !sens && existing && ageOf_(existing.DOB) !== null && ageOf_(existing.DOB) < 18) ['DOB', 'Phone', 'Email', 'Address'].forEach(k => delete clean[k]);
  beforeSave_(name, clean, existing, user, d);
  const now = new Date();
  let recId = id;
  withLock_(() => {
    const sh = sheet_(e.tab);
    const head = TABS[e.tab];
    if (!existing) {
      recId = e.prefix ? nextId_(e.prefix) : clean[e.id];
      if (!e.prefix && findRow_(e, recId)) throw userError_('That code is already in use.');
      const row = head.map(h => (h === e.id ? recId : h === 'Created' ? now : h === 'Updated' ? now : h === 'CreatedBy' ? user.Email : h === 'Demo' ? (d.Demo ? 'yes' : '') : (h in clean ? clean[h] : '')));
      sh.appendRow(row);
    } else {
      const rows = sh.getDataRange().getValues();
      const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === id);
      if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
      const row = rows[idx];
      head.forEach((h, c) => { if (h in clean) row[c] = clean[h]; if (h === 'Updated') row[c] = now; });
      sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
    }
  });
  const changed = existing ? Object.keys(clean).filter(k => String(clean[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])) : [];
  const shown = k => (k === 'PastoralNotes' ? '(updated)' : String(clean[k]).replace(/^'/, '').slice(0, 60));
  log_(user.Email, existing ? name + '_updated' : name + '_created', recId, existing ? changed.map(k => k + ': ' + shown(k)).join('; ') : e.title(Object.assign({}, clean, { [e.id]: recId })));
  afterSave_(name, recId, clean, existing, user);
  return { id: recId, record: view_(name, findRow_(e, recId), user) };
}

/** Per-table rules applied before writing. */
function beforeSave_(name, c, existing, user, d) {
  if (name === 'members' && !existing) { if (!c.Joined) c.Joined = ymd_(new Date()); }
  if (name === 'familyLinks' && c.MemberID === c.RelatedID) throw userError_('A person cannot be linked to themselves.');
  if (name === 'ministryMembers') {
    const min = c.MinistryID || (existing && existing.MinistryID), mem = c.MemberID || (existing && existing.MemberID);
    if (!existing && readTable_('MinistryMembers').some(l => l.MinistryID === min && l.MemberID === mem && l.Status === 'Active')) throw userError_('This person is already in that ministry.');
    if (!existing && !c.Joined) c.Joined = ymd_(new Date());
    if (c.Status === 'Left' && !c.Left) c.Left = ymd_(new Date());
    if ((c.Role === 'Leader' || c.Role === 'Assistant') && !can_(user, 'ministries.manage') && !(existing && existing.Role === c.Role)) throw userError_('Only someone who sets up ministries can appoint leaders and assistants.');
  }
  if (name === 'ministries' && c.MinAge !== '' && c.MaxAge !== '' && c.MinAge !== undefined && c.MaxAge !== undefined && Number(c.MaxAge) < Number(c.MinAge)) throw userError_('Maximum age must be more than the minimum age.');
  if (name === 'income' && !existing) {
    c.CapturedBy = user.Email;
    c.Status = CASH_METHODS.indexOf(c.Method) !== -1 ? 'Recorded' : 'Banked';
    if (day_(c.Date) > startOfToday_() + 864e5) throw userError_('Income cannot be dated in the future.');
  }
  if (name === 'deposits' && !existing) {
    c.RecordedBy = user.Email; c.Status = 'Recorded';
    const ids = String(c.IncomeIDs || '').split(',').filter(Boolean);
    if (!ids.length) throw userError_('Link the collections (cash income) this deposit is for.');
    const inc = readTable_('Income').filter(i => ids.indexOf(i.IncomeID) !== -1);
    inc.forEach(i => {
      if (CASH_METHODS.indexOf(i.Method) === -1) throw userError_(i.IncomeID + ' was not cash, so it is already in the bank.');
      if (i.Status !== 'Recorded') throw userError_(i.IncomeID + ' is already deposited or reversed.');
    });
    if (!c.BankAccount) c.BankAccount = String(setting_('bank_accounts')).split(',')[0].trim() || 'Main account';
  }
  if (name === 'expenses') {
    if (!existing) { c.Requester = user.Email; c.Status = 'Draft'; }
    if (existing && existing.Status === 'Rejected') { c.Status = 'Draft'; c.RejectReason = ''; }
  }
  if (name === 'events' && c.End && c.Start && c.End < c.Start) throw userError_('The end date is before the start date.');
  if (name === 'tasks') {
    if ('Status' in c) c.Completed = c.Status === 'Done' ? (existing && existing.Completed ? existing.Completed : new Date()) : '';
    if (!existing && !c.Owner) c.Owner = user.Email;
  }
  if (name === 'documents' && 'LinkType' in c && !c.LinkType) c.LinkID = '';
  if (name === 'documents' && c.Confidential === 'yes' && !can_(user, 'documents.confidential')) throw userError_('Only people with access to confidential documents can mark a document confidential.');
  if (name === 'accounts') { if (existing && 'Code' in c && c.Code !== existing.Code) throw userError_('Account codes cannot be changed.'); if (!/^\d{3,6}$/.test(String(c.Code || (existing && existing.Code)))) throw userError_('Account codes are 3 to 6 digits.'); }
}

function afterSave_(name, id, c, existing, user) {
  if (name === 'income' && !existing) {
    const acc = accountFor_(c.Category, 'Income');
    postJournal_({ date: c.Date, source: id, description: c.Category + ' ' + id + (c.Service ? ' (' + String(c.Service).replace(/^'/, '') + ')' : ''),
      lines: [{ a: c.Status === 'Banked' ? ACC_BANK : ACC_CASH, dr: c.Amount, cr: 0 }, { a: acc, dr: 0, cr: c.Amount }] }, user);
  }
  if (name === 'deposits' && !existing) {
    const ids = String(c.IncomeIDs).split(',').filter(Boolean);
    ids.forEach(x => { writeCell_(entity_('income'), x, 'Status', 'Deposited'); writeCell_(entity_('income'), x, 'DepositID', id); });
    postJournal_({ date: c.Date, source: id, description: 'Bank deposit ' + id + (c.Reference ? ' ref ' + String(c.Reference).replace(/^'/, '') : ''), lines: [{ a: ACC_BANK, dr: c.Amount, cr: 0 }, { a: ACC_CASH, dr: 0, cr: c.Amount }] }, user);
  }
  if (name === 'ministries' && c.Leader && (!existing || String(existing.Leader) !== c.Leader)) giveMinistryAccess_(c.Leader, id, user);
}

/** Appointing a ministry leader adds that ministry to their account access. */
function giveMinistryAccess_(email, ministryId, actor) {
  const u = findUser_(email); if (!u) return;
  const mins = ministriesOf_(u); if (mins.indexOf(ministryId) !== -1) return;
  mins.push(ministryId);
  setUserFields_(email, { Ministries: mins.join(',') });
  revokeSessions_(email);
  log_(actor.Email, 'user_updated', email, 'ministry access added: ' + ministryId);
}

function deleteRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to delete records.', 'forbidden');
  const r = mustFindScoped_(user, e, b.id);
  if (['income', 'deposits', 'journal', 'banking'].indexOf(name) !== -1) throw userError_('Finance records are never deleted. Reverse the entry instead, so the history stays complete.');
  if (name === 'expenses' && ['Approved', 'Paid'].indexOf(r.Status) !== -1) throw userError_('Approved and paid expenses stay on record.');
  const ownDraft = (name === 'expenses' && r.Status === 'Draft' && String(r.Requester).toLowerCase() === user.Email) || (name === 'tasks' && String(r.CreatedBy) === user.Email);
  const leaderLink = name === 'ministryMembers' && canEditRecord_(user, name, r);
  if (!can_(user, 'data.erase') && !ownDraft && !leaderLink) throw userError_('You do not have access to delete records.', 'forbidden');
  if (name === 'members' && readTable_('Income').some(i => i.MemberID === r.MemberID)) throw userError_('This member is linked to finance records. Set their status to Inactive instead.');
  withLock_(() => deleteRowsWhere_(sheet_(e.tab), row => String(row[0]) === String(r[e.id])));
  if (name === 'members') withLock_(() => { deleteRowsWhere_(sheet_('MinistryMembers'), row => row[TABS.MinistryMembers.indexOf('MemberID')] === r.MemberID); deleteRowsWhere_(sheet_('FamilyLinks'), row => row[2] === r.MemberID || row[3] === r.MemberID); });
  log_(user.Email, name + '_deleted', r[e.id], name === 'members' ? 'member record removed' : e.title(r));
  return { deleted: true };
}

function writeCell_(e, id, col, value) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === String(id));
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    sh.getRange(idx + 1, TABS[e.tab].indexOf(col) + 1).setValue(value);
    const u = TABS[e.tab].indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}
function writeCells_(e, id, obj) { Object.keys(obj).forEach(k => writeCell_(e, id, k, obj[k])); }

/** ID → display name for what the UI links to. Member names only for members the person may see. */
let NAMES_ = null;
function namesMap_(user) {
  const key = user ? user.Email : '';
  if (NAMES_ && NAMES_.ver === TABLE_CACHE_ && NAMES_.key === key) return NAMES_.m;
  const m = {};
  readTable_('Ministries').forEach(r => { m[r.MinistryID] = String(r.Name).replace(/^'/, ''); });
  readTable_('Events').forEach(r => { m[r.EventID] = String(r.Title).replace(/^'/, ''); });
  const memScope = user ? scopeFn_(user, entity_('members')) : null;
  readTable_('Members').forEach(r => { if (!memScope || memScope(r)) m[r.MemberID] = fullName_(r); });
  if (!user || can_(user, 'finance.view')) { readTable_('Budgets').forEach(r => { m[r.BudgetID] = r.Year + ' ' + r.Category; }); readTable_('Accounts').forEach(r => { m['acc:' + r.Code] = r.Code + ' ' + r.Name; }); }
  readTable_('Users').forEach(u => { m[u.Email] = u.Name || u.Email; });
  NAMES_ = { m, ver: TABLE_CACHE_, key };
  return m;
}
/** Colour per ministry; events, tasks, expenses and ministry links show their ministry's colour. */
let COLORS_ = null;
function colorsMap_() {
  if (COLORS_ && COLORS_.ver === TABLE_CACHE_) return COLORS_.m;
  const m = {};
  readTable_('Ministries').forEach(r => { if (r.Color) m[r.MinistryID] = r.Color; });
  readTable_('Events').forEach(r => { if (m[r.MinistryID]) m[r.EventID] = m[r.MinistryID]; });
  COLORS_ = { m, ver: TABLE_CACHE_ };
  return m;
}
/** Members the person may pick (e.g. a leader adding someone to their ministry): name search, minimal details. */
function memberLookup_(b) {
  const user = requireUser_(b.token);
  if (!can_(user, 'members.view') && !can_(user, 'ministry.members') && !can_(user, 'income.record')) throw userError_('You do not have access to this.', 'forbidden');
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 3) return { results: [] };
  return { results: readTable_('Members').filter(r => r.Status === 'Active' && (fullName_(r) + ' ' + r.FirstName + ' ' + r.MemberID).toLowerCase().indexOf(q) !== -1).slice(0, 12)
    .map(r => ({ id: r.MemberID, name: fullName_(r), group: ageGroup_(r.DOB) })) };
}

/* =====================================================================
 * Registration (public) and review
 * ===================================================================== */

/** Public: the "Become a member" form. Saves a pending application; never touches member records. */
function submitRegistration_(b) {
  if (b.website || b.hp) return { received: true, ref: 'REG-0000' }; // honeypot: pretend success
  publicRateLimit_();
  const d = b.data || {};
  if (d.Consent !== true && d.Consent !== 'yes') throw userError_('Please tick the consent box so we may keep your details.');
  if (!d.Phone && !d.Email) throw userError_('Give a phone number or an email address so we can contact you.');
  if (!d.DOB) throw userError_('Date of birth is required.');
  if (!d.Gender) throw userError_('Please choose your gender.');
  const e = entity_('applications'), clean = {};
  const active = readTable_('Ministries').filter(m => m.Status === 'Active').map(m => m.MinistryID);
  d.MinistryInterests = (Array.isArray(d.MinistryInterests) ? d.MinistryInterests : String(d.MinistryInterests || '').split(',')).map(String).filter(x => active.indexOf(x) !== -1);
  ['FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'SpouseName', 'Children', 'Education', 'Qualification', 'Institution',
    'Employment', 'Occupation', 'JobSeeking', 'Skills', 'MinistryInterests', 'SupportInterests'].forEach(f => { clean[f] = cleanField_(f, e.fields[f], d[f]); });
  if (ageOf_(clean.DOB) < 0 || ageOf_(clean.DOB) > 120) throw userError_('Please check the date of birth.');
  const id = nextId_(e.prefix), now = new Date();
  withLock_(() => sheet_(e.tab).appendRow(TABS[e.tab].map(h => h === 'AppID' ? id : h === 'Created' || h === 'Updated' ? now : h === 'Status' ? 'Pending' : h === 'Consent' ? 'yes'
    : h === 'ConsentAt' ? now : h === 'Source' ? 'Website' : (h in clean ? clean[h] : ''))));
  log_('website', 'registration_received', id, clean.FirstName.replace(/^'/, '') + ' ' + String(clean.Surname).replace(/^'/, ''));
  try {
    const to = readTable_('Users').filter(u => u.Status !== 'disabled' && can_(u, 'applications.review')).map(u => u.Email);
    if (to.length) sendMail_(to.join(','), 'New membership registration ' + id, '<p>A new membership application arrived from the website and is waiting for review.</p>' + siteLink_('/portal/#/applications/' + id, 'Review ' + id));
  } catch (x) { /* saved either way */ }
  return { received: true, ref: id };
}

/** Members who might be the same person (same email or phone, or same name and date of birth). */
function possibleDuplicates_(a) {
  const phone = String(a.Phone || '').replace(/\D/g, '').slice(-9), email = String(a.Email || '').toLowerCase(), nm = (String(a.FirstName) + String(a.Surname)).replace(/^'|'/g, '').toLowerCase().replace(/\s/g, '');
  return readTable_('Members').filter(m => (email && String(m.Email).toLowerCase() === email) || (phone.length === 9 && String(m.Phone).replace(/\D/g, '').slice(-9) === phone)
    || ((String(m.FirstName) + String(m.Surname)).replace(/'/g, '').toLowerCase().replace(/\s/g, '') === nm && ymd_(m.DOB) === ymd_(a.DOB))).slice(0, 5);
}

/** Approve (new member), link (existing member) or decline an application. */
function reviewApplication_(b) {
  const user = requirePerm_(b.token, 'applications.review');
  const e = entity_('applications'), a = mustFind_(e, b.id);
  if (a.Status !== 'Pending') throw userError_('This application has already been ' + String(a.Status).toLowerCase() + '.');
  const action = String(b.decision || ''), note = safe_(String(b.note || ''), 1000);
  if (action === 'decline') {
    if (!note) throw userError_('Add a short note why the application is declined.');
    writeCells_(e, a.AppID, { Status: 'Declined', ReviewedBy: user.Email, ReviewedAt: new Date(), ReviewNote: note });
    log_(user.Email, 'registration_declined', a.AppID, note.replace(/^'/, ''));
    return { status: 'Declined' };
  }
  const ministries = (Array.isArray(b.ministries) ? b.ministries : String(a.MinistryInterests || '').split(',')).map(String).filter(Boolean)
    .filter(x => findRow_(entity_('ministries'), x));
  let memberId;
  if (action === 'link') {
    const m = mustFind_(entity_('members'), b.memberId);
    memberId = m.MemberID;
    const upd = {}; ['Phone', 'Email', 'Address', 'MaritalStatus', 'Education', 'Qualification', 'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills', 'SupportInterests']
      .forEach(k => { if (a[k] && b.update) upd[k] = a[k]; });
    upd.AppID = a.AppID; writeCells_(entity_('members'), memberId, upd);
  } else if (action === 'approve') {
    memberId = nextId_('M-');
    const now = new Date(), copy = ['FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'Education', 'Qualification', 'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills', 'SupportInterests'];
    withLock_(() => sheet_('Members').appendRow(TABS.Members.map(h => h === 'MemberID' ? memberId : h === 'Created' || h === 'Updated' ? now : h === 'Status' ? 'Active' : h === 'Joined' ? ymd_(now)
      : h === 'Consent' ? 'yes' : h === 'AppID' ? a.AppID : h === 'Demo' ? a.Demo : h === 'Notes' ? (a.SpouseName ? "'Spouse (from registration): " + String(a.SpouseName).replace(/^'/, '') : '') : copy.indexOf(h) !== -1 ? a[h] : '')));
    // children named on the form become their own member records, linked to the parent
    if (b.children !== false) {
      let kids = []; try { kids = JSON.parse(String(a.Children || '[]')); } catch (x) { kids = []; }
      kids.forEach(k => {
        const cid = nextId_('M-'), parts = String(k.name).trim().split(/\s+/), first = parts[0], sur = parts.length > 1 ? parts.slice(1).join(' ') : String(a.Surname).replace(/^'/, '');
        withLock_(() => sheet_('Members').appendRow(TABS.Members.map(h => h === 'MemberID' ? cid : h === 'Created' || h === 'Updated' ? now : h === 'FirstName' ? safe_(first, 60) : h === 'Surname' ? safe_(sur, 60)
          : h === 'DOB' ? k.dob : h === 'Status' ? 'Active' : h === 'Joined' ? ymd_(now) : h === 'Consent' ? 'yes (parent)' : h === 'AppID' ? a.AppID : h === 'Demo' ? a.Demo : '')));
        linkFamily_(memberId, cid, 'Parent', a.Demo);
      });
    }
  } else throw userError_('Choose approve, link or decline.');
  ministries.forEach(mid => {
    if (readTable_('MinistryMembers').some(l => l.MinistryID === mid && l.MemberID === memberId && l.Status === 'Active')) return;
    const lid = nextId_('MM-'), now = new Date();
    withLock_(() => sheet_('MinistryMembers').appendRow(TABS.MinistryMembers.map(h => h === 'LinkID' ? lid : h === 'Created' || h === 'Updated' ? now : h === 'MinistryID' ? mid : h === 'MemberID' ? memberId
      : h === 'Role' ? 'Member' : h === 'Status' ? 'Active' : h === 'Joined' ? ymd_(now) : h === 'Demo' ? a.Demo : '')));
  });
  writeCells_(e, a.AppID, { Status: action === 'link' ? 'Linked' : 'Approved', ReviewedBy: user.Email, ReviewedAt: new Date(), ReviewNote: note, MemberID: memberId });
  log_(user.Email, action === 'link' ? 'registration_linked' : 'registration_approved', a.AppID, 'member ' + memberId + (ministries.length ? '; ministries ' + ministries.join(', ') : ''));
  return { status: action === 'link' ? 'Linked' : 'Approved', memberId };
}
function linkFamily_(a, b2, relation, demo) {
  [[a, b2, relation], [b2, a, RELATION_BACK[relation]]].forEach(x => {
    const id = nextId_('FL-');
    withLock_(() => sheet_('FamilyLinks').appendRow(TABS.FamilyLinks.map(h => h === 'LinkID' ? id : h === 'Created' ? new Date() : h === 'MemberID' ? x[0] : h === 'RelatedID' ? x[1] : h === 'Relation' ? x[2] : h === 'Demo' ? (demo || '') : '')));
  });
}
/** Staff: link two members (both directions). */
function familyLink_(b) {
  const user = requirePerm_(b.token, 'members.edit');
  const m = entity_('members'), a = mustFindScoped_(user, m, b.memberId), r = mustFindScoped_(user, m, b.relatedId);
  if (RELATIONS.indexOf(b.relation) === -1) throw userError_('Choose the relationship.');
  if (a.MemberID === r.MemberID) throw userError_('A person cannot be linked to themselves.');
  if (readTable_('FamilyLinks').some(l => l.MemberID === a.MemberID && l.RelatedID === r.MemberID)) throw userError_('These two are already linked.');
  linkFamily_(a.MemberID, r.MemberID, b.relation, '');
  log_(user.Email, 'family_linked', a.MemberID, b.relation + ' of ' + r.MemberID);
  return { linked: true };
}

/* =====================================================================
 * Ministry dashboards (statistics with drill-down; scope enforced)
 * ===================================================================== */

function ministryStats_(b) {
  const user = requireUser_(b.token);
  const e = entity_('ministries');
  if (!canView_(user, e)) throw userError_('You do not have access to this.', 'forbidden');
  const min = mustFindScoped_(user, e, b.id);
  const links = readTable_('MinistryMembers').filter(l => l.MinistryID === min.MinistryID);
  const active = links.filter(l => l.Status === 'Active'), ids = {}; active.forEach(l => { ids[l.MemberID] = l; });
  const members = readTable_('Members').filter(m => ids[m.MemberID] && m.Status === 'Active');
  const count = (field, opts) => { const o = {}; (opts || []).forEach(k => { o[k] = 0; }); members.forEach(m => { const v = String(m[field] || '').replace(/^'/, '') || 'Not given'; o[v] = (o[v] || 0) + 1; }); return o; };
  const ages = {}; ageGroups_().forEach(g => { ages[g.name] = 0; }); members.forEach(m => { const g = ageGroup_(m.DOB); ages[g] = (ages[g] || 0) + 1; });
  const support = {}; SUPPORT_INTERESTS.forEach(s => { support[s] = 0; }); members.forEach(m => String(m.SupportInterests || '').split(',').filter(Boolean).forEach(s => { support[s] = (support[s] || 0) + 1; }));
  const monthAgo = Date.now() - 30 * 864e5;
  const months = monthKeys_(6), growth = months.map(k => ({ k, label: monthLabel_(k), joined: links.filter(l => period_(l.Joined) === k).length, left: links.filter(l => l.Left && period_(l.Left) === k).length }));
  const upcoming = readTable_('Events').filter(ev => ev.MinistryID === min.MinistryID && day_(ev.Start) >= startOfToday_() && ev.Status !== 'Cancelled').sort((x, y) => day_(x.Start) - day_(y.Start)).slice(0, 5)
    .map(ev => ({ id: ev.EventID, title: String(ev.Title).replace(/^'/, ''), start: ymd_(ev.Start), venue: String(ev.Venue || '').replace(/^'/, '') }));
  return {
    ministry: view_('ministries', min, user), total: members.length, newThisMonth: active.filter(l => day_(l.Joined) >= monthAgo).length,
    leaders: active.filter(l => l.Role !== 'Member').map(l => ({ id: l.MemberID, role: l.Role, name: fullName_(members.find(m => m.MemberID === l.MemberID) || {}) })),
    gender: count('Gender', GENDERS), ageGroups: ages, marital: count('MaritalStatus', MARITAL), education: count('Education'), employment: count('Employment', EMPLOYMENT),
    jobSeeking: members.filter(m => m.JobSeeking === 'Yes').length, support, growth, upcoming,
    canManage: can_(user, 'ministry.members') || can_(user, 'ministries.manage'),
    fund: (() => {
      if (visibleFunds_(user).ids.indexOf(min.MinistryID) === -1) return null;
      const f = fundBalances_({ token: b.token }).funds.find(x => x.id === min.MinistryID);
      const recent = readTable_('BankTransactions').filter(t => t.MinistryID === min.MinistryID).sort((x, y) => day_(y.Date) - day_(x.Date)).slice(0, 8)
        .map(t => ({ id: t.TxID, date: ymd_(t.Date), dir: t.Direction, type: t.Type, amount: num_(t.Amount), ref: String(t.Reference).replace(/^'/, ''), by: String(t.DepositedBy).replace(/^'/, ''), status: t.Status }));
      return Object.assign({}, f, { recent });
    })(),
  };
}

/* =====================================================================
 * Finance: journal, deposits, expenses, reconciliation
 * ===================================================================== */

function accountFor_(category, type) {
  const acc = readTable_('Accounts').find(a => a.Type === type && String(a.Category) === String(category) && a.Status !== 'Closed');
  if (acc) return String(acc.Code);
  const d = DEFAULT_ACCOUNTS.find(a => a[2] === type && a[3] === category);
  return d ? d[0] : (type === 'Income' ? '4090' : '5900');
}
/** Writes one balanced journal entry (debits must equal credits). Returns the entry ID. */
function postJournal_(j, user) {
  const lines = (j.lines || []).map(l => ({ a: String(l.a), dr: Math.round(num_(l.dr) * 100) / 100, cr: Math.round(num_(l.cr) * 100) / 100 })).filter(l => l.dr || l.cr);
  const dr = Math.round(lines.reduce((s, l) => s + l.dr, 0) * 100) / 100, cr = Math.round(lines.reduce((s, l) => s + l.cr, 0) * 100) / 100;
  if (!lines.length || dr !== cr || dr <= 0) throw userError_('A journal entry must balance: debits ' + zar_(dr) + ' vs credits ' + zar_(cr) + '.');
  const known = readTable_('Accounts').map(a => String(a.Code));
  lines.forEach(l => { if (known.length && known.indexOf(l.a) === -1) throw userError_('Account ' + l.a + ' is not in the chart of accounts.'); });
  const id = nextId_('JE-'), now = new Date();
  withLock_(() => sheet_('Journal').appendRow(TABS.Journal.map(h => h === 'EntryID' ? id : h === 'Created' ? now : h === 'Date' ? (j.date || ymd_(now)) : h === 'Source' ? (j.source || '')
    : h === 'Description' ? safe_(j.description || '', 200) : h === 'Lines' ? JSON.stringify(lines) : h === 'Debit' ? dr : h === 'Credit' ? cr : h === 'Status' ? 'Posted'
    : h === 'Reverses' ? (j.reverses || '') : h === 'PostedBy' ? (user ? user.Email : 'system') : h === 'Demo' ? (j.demo || '') : '')));
  return id;
}
/** Reverse a posted entry with its mirror image; the original stays, marked Reversed. */
function reverseJournal_(entryId, reason, user) {
  const e = entity_('journal'), j = mustFind_(e, entryId);
  if (j.Status === 'Reversed') throw userError_('This entry has already been reversed.');
  if (j.Reverses) throw userError_('This entry is itself a reversal.');
  let lines = []; try { lines = JSON.parse(String(j.Lines)); } catch (x) { lines = []; }
  const rid = postJournal_({ date: ymd_(new Date()), source: j.Source, reverses: j.EntryID, description: 'Reversal of ' + j.EntryID + ': ' + String(reason).replace(/^'/, ''), lines: lines.map(l => ({ a: l.a, dr: l.cr, cr: l.dr })) }, user);
  writeCells_(e, j.EntryID, { Status: 'Reversed', ReversedBy: rid });
  return rid;
}
function reverseIncome_(b) {
  const user = requirePerm_(b.token, 'income.record');
  const reason = safe_(String(b.reason || ''), 200); if (!reason) throw userError_('Give a reason for the reversal.');
  const e = entity_('income'), i = mustFind_(e, b.id);
  if (i.Status === 'Reversed') throw userError_('Already reversed.');
  if (i.Status === 'Deposited') throw userError_('This collection is in deposit ' + i.DepositID + '. Correct the deposit first.');
  const je = readTable_('Journal').find(j => j.Source === i.IncomeID && j.Status === 'Posted' && !j.Reverses);
  if (je) reverseJournal_(je.EntryID, reason, user);
  writeCell_(e, i.IncomeID, 'Status', 'Reversed');
  log_(user.Email, 'income_reversed', i.IncomeID, reason.replace(/^'/, ''));
  return { status: 'Reversed' };
}
/** Collected (linked collections) vs deposited, and statement difference after reconciliation. */
function depositMoney_(dep) {
  const ids = String(dep.IncomeIDs || '').split(',').filter(Boolean);
  const linked = Math.round(readTable_('Income').filter(i => ids.indexOf(i.IncomeID) !== -1).reduce((s, i) => s + num_(i.Amount), 0) * 100) / 100;
  const amt = num_(dep.Amount);
  return { Linked: linked, Shortfall: Math.round((linked - amt) * 100) / 100, Kind: amt < linked ? 'Partial' : amt > linked ? 'Over' : 'Full',
    StatementDiff: dep.StatementAmount === '' || dep.StatementAmount === undefined ? null : Math.round((num_(dep.StatementAmount) - amt) * 100) / 100, HasProof: !!dep.ProofFileID };
}
function reconcileDeposit_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const e = entity_('deposits'), dep = mustFind_(e, b.id);
  const amt = Number(String(b.statementAmount).replace(/[\s,R]/g, ''));
  if (!isFinite(amt) || amt < 0) throw userError_('Enter the amount on the bank statement.');
  const date = cleanField_('StatementDate', ['date', { req: 1 }], b.statementDate);
  const status = Math.round(amt * 100) === Math.round(num_(dep.Amount) * 100) ? 'Reconciled' : 'Difference';
  writeCells_(e, dep.DepositID, { StatementDate: date, StatementAmount: Math.round(amt * 100) / 100, Status: status, ReconciledBy: user.Email, ReconciledAt: new Date() });
  log_(user.Email, 'deposit_' + status.toLowerCase(), dep.DepositID, 'statement ' + zar_(amt) + ' vs deposit ' + zar_(dep.Amount));
  return { status };
}

/** Expense workflow: Draft → Submitted → Under review → Approved / Rejected → Paid. Approver is never the requester. */
function expenseAction_(b) {
  const user = requireUser_(b.token);
  const e = entity_('expenses'), x = mustFindScoped_(user, e, b.id);
  const to = String(b.to || ''), mine = String(x.Requester).toLowerCase() === user.Email;
  const need = p => { if (!can_(user, p)) throw userError_('You do not have access to do this.', 'forbidden'); };
  const from = x.Status, upd = {};
  if (to === 'Submitted') { if (from !== 'Draft' && from !== 'Rejected') throw userError_('Only drafts and rejected requests can be submitted.'); if (!mine && !can_(user, 'finance.reconcile')) throw userError_('Only the person who asked can submit this.', 'forbidden'); upd.SubmittedAt = new Date(); }
  else if (to === 'Under review') { need('expenses.approve'); if (from !== 'Submitted') throw userError_('Only submitted requests can be put under review.'); upd.ReviewedBy = user.Email; }
  else if (to === 'Approved' || to === 'Rejected') {
    need('expenses.approve');
    if (['Submitted', 'Under review'].indexOf(from) === -1) throw userError_('Only submitted requests can be approved or rejected.');
    if (mine) throw userError_('Someone else must approve or reject your own request.', 'forbidden');
    const limit = num_(setting_('second_approval_above'));
    if (to === 'Approved' && limit && num_(x.Amount) > limit && !can_(user, 'finance.reconcile') && !can_(user, 'members.sensitive')) throw userError_('Expenses above ' + zar_(limit) + ' need the Senior Pastor or Treasurer to approve.', 'forbidden');
    if (to === 'Approved') { upd.ApprovedBy = user.Email; upd.ApprovedAt = new Date(); upd.RejectReason = ''; }
    else { const r = safe_(String(b.reason || ''), 300); if (!r) throw userError_('Give a reason for rejecting.'); upd.RejectReason = r; upd.ReviewedBy = user.Email; }
  } else if (to === 'Paid') {
    need('expenses.pay');
    if (from !== 'Approved') throw userError_('Only approved expenses can be paid.');
    upd.PaidBy = user.Email; upd.PaidAt = new Date(); upd.PayMethod = PAY_METHODS.indexOf(b.method) !== -1 ? b.method : 'EFT'; upd.PayRef = safe_(String(b.reference || ''), 80);
  } else throw userError_('Unknown step.');
  upd.Status = to;
  writeCells_(e, x.ExpenseID, upd);
  if (to === 'Paid') postJournal_({ date: ymd_(new Date()), source: x.ExpenseID, description: 'Expense ' + x.ExpenseID + ': ' + String(x.Description).replace(/^'/, ''),
    lines: [{ a: accountFor_(x.Category, 'Expense'), dr: x.Amount, cr: 0 }, { a: upd.PayMethod === 'Cash' ? ACC_CASH : ACC_BANK, dr: 0, cr: x.Amount }], demo: x.Demo }, user);
  log_(user.Email, 'expense_' + to.toLowerCase().replace(/\s/g, '_'), x.ExpenseID, from + ' → ' + to + (upd.RejectReason ? ': ' + String(upd.RejectReason).replace(/^'/, '') : '') + ' (' + zar_(x.Amount) + ')');
  if (to === 'Submitted') { try { const ap = readTable_('Users').filter(u => u.Status !== 'disabled' && u.Email !== user.Email && can_(u, 'expenses.approve')).map(u => u.Email); if (ap.length) sendMail_(ap.join(','), 'Expense request ' + x.ExpenseID + ' needs approval', '<p>' + esc_(user.Name || user.Email) + ' asked for ' + esc_(zar_(x.Amount)) + ': ' + esc_(String(x.Description).replace(/^'/, '')) + '.</p>' + siteLink_('/portal/#/expenses/' + x.ExpenseID, 'Review the request')); } catch (y) { /* noted in the app */ } }
  return { status: to };
}

/** Manual adjustment entry (balanced), for corrections the treasurer makes. */
function journalAdjust_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const desc = safe_(String(b.description || ''), 200); if (!desc) throw userError_('Describe the adjustment.');
  const id = postJournal_({ date: cleanField_('Date', ['date', { req: 1 }], b.date), source: 'ADJ', description: 'Adjustment: ' + desc.replace(/^'/, ''), lines: b.lines || [] }, user);
  log_(user.Email, 'journal_adjusted', id, desc.replace(/^'/, ''));
  return { id };
}
function journalReverse_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const reason = safe_(String(b.reason || ''), 200); if (!reason) throw userError_('Give a reason for the reversal.');
  const j = mustFind_(entity_('journal'), b.id);
  if (j.Source && j.Source !== 'ADJ') throw userError_('Reverse this from its ' + (String(j.Source).indexOf('INC-') === 0 ? 'income record' : 'source record') + ' so both stay in step.');
  const rid = reverseJournal_(j.EntryID, reason, user);
  log_(user.Email, 'journal_reversed', j.EntryID, reason.replace(/^'/, ''));
  return { id: rid };
}
/** Balances per account (trial balance). Debits always equal credits. */
function balances_(to) {
  const acc = {}; readTable_('Accounts').forEach(a => { acc[a.Code] = { code: String(a.Code), name: String(a.Name), type: a.Type, dr: 0, cr: 0 }; });
  readTable_('Journal').filter(j => !to || ymd_(j.Date) <= to).forEach(j => { let ls = []; try { ls = JSON.parse(String(j.Lines)); } catch (x) { ls = []; }
    ls.forEach(l => { const a = acc[l.a] = acc[l.a] || { code: l.a, name: l.a, type: '', dr: 0, cr: 0 }; a.dr += num_(l.dr); a.cr += num_(l.cr); }); });
  return Object.values(acc).map(a => Object.assign(a, { dr: Math.round(a.dr * 100) / 100, cr: Math.round(a.cr * 100) / 100 }));
}

/* =====================================================================
 * Settings
 * ===================================================================== */

const SETTING_KEYS = { company_name: 'Church name', church_address: 'Church address', company_email: 'Church email', company_phone: 'Church phone', church_whatsapp: 'WhatsApp number (with country code)',
  age_groups: 'Age groups (name:from-to, comma separated)', bank_accounts: 'Bank accounts (comma separated)', bank_name: 'Main bank', bank_account_no: 'Main account number',
  second_approval_above: 'Expenses above this need the Senior Pastor or Treasurer (rand, blank = none)', financial_year_start: 'Financial year starts (month 1–12)',
  retention_note: 'Data retention rule (shown to administrators)', privacy_officer: 'Information officer (POPIA)', notify_email: 'Who gets new registrations (emails, comma separated; blank = reviewers)' };
const SETTING_DEFAULTS = { company_name: 'The Blood of Jesus Family Church', age_groups: 'Children:0-12, Teenagers:13-17, Youth:18-35, Adults:36-59, Seniors:60-130',
  bank_accounts: 'Main account', financial_year_start: '1', second_approval_above: '' };

let SETTINGS_CACHE_ = null;
function setting_(k) {
  if (!SETTINGS_CACHE_) { SETTINGS_CACHE_ = {}; readTable_('Settings').forEach(r => { SETTINGS_CACHE_[r.Key] = String(r.Value).replace(/^'/, ''); }); }
  return SETTINGS_CACHE_[k] !== undefined && SETTINGS_CACHE_[k] !== '' ? SETTINGS_CACHE_[k] : (SETTING_DEFAULTS[k] || '');
}
function getSettings_(b) {
  const user = requireUser_(b.token);
  const fin = can_(user, 'finance.view'), values = {};
  Object.keys(SETTING_KEYS).forEach(k => { if (['bank_name', 'bank_account_no'].indexOf(k) === -1 || fin || can_(user, 'settings.manage')) values[k] = setting_(k); });
  return { labels: SETTING_KEYS, values, canEdit: can_(user, 'settings.manage'), version: APP.version, lists: lists_(), ageGroups: ageGroups_() };
}
function saveSettings_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  const v = b.values || {};
  if ('age_groups' in v) { const ok = String(v.age_groups).split(',').every(x => /^\s*[^:]+:\s*\d+\s*-\s*\d+\s*$/.test(x)); if (!ok) throw userError_('Age groups look like: Children:0-12, Teenagers:13-17, Youth:18-35'); }
  withLock_(() => {
    const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues();
    Object.keys(SETTING_KEYS).forEach(k => {
      if (!(k in v)) return;
      const val = safe_(v[k], 500);
      if (['second_approval_above', 'financial_year_start'].indexOf(k) !== -1 && val !== '' && !(Number(val) >= 0)) throw userError_(SETTING_KEYS[k] + ' must be a number.');
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
      if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[val, new Date(), user.Email]]); else sh.appendRow([k, val, new Date(), user.Email]);
    });
  });
  SETTINGS_CACHE_ = null;
  log_(user.Email, 'settings_saved', 'Settings', Object.keys(v).filter(k => k in SETTING_KEYS).join(', '));
  return { saved: true };
}
function lists_() {
  const ministries = readTable_('Ministries').filter(m => m.Status === 'Active').map(m => ({ id: m.MinistryID, name: String(m.Name).replace(/^'/, ''), color: m.Color || '' }));
  return { genders: GENDERS, marital: MARITAL, education: EDUCATION, employment: EMPLOYMENT, support: SUPPORT_INTERESTS, memberStatuses: MEMBER_STATUSES, appStatuses: APP_STATUSES,
    relations: RELATIONS, ministryStatuses: MINISTRY_STATUSES, ministryRoles: MINISTRY_ROLES, linkStatuses: LINK_STATUSES, incomeCategories: INCOME_CATEGORIES, payMethods: PAY_METHODS,
    incomeStatuses: INCOME_STATUSES, depositStatuses: DEPOSIT_STATUSES, expenseCategories: EXPENSE_CATEGORIES, expenseStatuses: EXPENSE_STATUSES, accountTypes: ACCOUNT_TYPES,
    eventCategories: EVENT_CATEGORIES, eventStatuses: EVENT_STATUSES, taskStatuses: TASK_STATUSES, priorities: PRIORITIES, docCategories: DOC_CATEGORIES, journalStatuses: JOURNAL_STATUSES,
    bankInTypes: BANK_IN_TYPES, bankOutTypes: BANK_OUT_TYPES, bankStatuses: BANK_STATUSES,
    bankAccounts: String(setting_('bank_accounts')).split(',').map(x => x.trim()).filter(Boolean), ministries };
}

/** For the public registration form: choices only. Ministry names and descriptions, never people or numbers. */
function publicLists_() {
  const ministries = readTable_('Ministries').filter(m => m.Status === 'Active')
    .map(m => ({ id: m.MinistryID, name: String(m.Name).replace(/^'/, ''), about: String(m.Description || '').replace(/^'/, '').slice(0, 160) }));
  return { church: setting_('company_name'), genders: GENDERS, marital: MARITAL, education: EDUCATION, employment: EMPLOYMENT, support: SUPPORT_INTERESTS, ministries };
}

/* =====================================================================
 * Dashboard, reports and search
 * ===================================================================== */

function period_(d) { const t = new Date(d); return isNaN(t.getTime()) ? '' : t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2); }
function monthKeys_(n) { const out = [], d = new Date(); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(period_(x)); } return out; }
function monthLabel_(k) { const [y, m] = k.split('-').map(Number); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + (m === 1 ? ' ' + String(y).slice(2) : ''); }

/** Leadership overview; each block only when the person may see it. Ministry leaders get their ministries. */
function dashboard_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p), out = { kpis: {}, charts: {}, attention: [], activity: [] };
  const months = monthKeys_(6), today = startOfToday_(), monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  if (C('members.view') || C('dashboard.view')) {
    const mem = C('members.view') ? readTable_('Members') : [];
    const act = mem.filter(m => m.Status === 'Active');
    if (C('members.view')) {
      out.kpis.members = act.length; out.kpis.newMembers = act.filter(m => day_(m.Joined) >= monthStart).length;
      const g = {}; GENDERS.forEach(x => { g[x] = 0; }); act.forEach(m => { if (m.Gender) g[m.Gender] = (g[m.Gender] || 0) + 1; }); out.charts.gender = g;
      const a = {}; ageGroups_().forEach(x => { a[x.name] = 0; }); act.forEach(m => { const k = ageGroup_(m.DOB); a[k] = (a[k] || 0) + 1; }); out.charts.ages = a;
      out.charts.growth = months.map(k => ({ k, label: monthLabel_(k), joined: mem.filter(m => period_(m.Joined) === k).length }));
    }
  }
  if (C('applications.view')) { const p = readTable_('Applications').filter(x => x.Status === 'Pending'); out.kpis.pending = p.length; if (p.length) out.attention.push({ kind: 'applications', text: p.length + ' membership registration' + (p.length === 1 ? '' : 's') + ' waiting for review', href: '#/applications' }); }
  if (canView_(user, entity_('ministries'))) {
    const f = scopeFn_(user, entity_('ministries')), mins = readTable_('Ministries').filter(m => m.Status === 'Active' && (!f || f(m))), links = readTable_('MinistryMembers').filter(l => l.Status === 'Active');
    out.ministries = mins.map(m => ({ id: m.MinistryID, name: String(m.Name).replace(/^'/, ''), color: m.Color || '', members: links.filter(l => l.MinistryID === m.MinistryID).length }));
    out.kpis.ministries = mins.length;
  }
  if (canView_(user, entity_('events'))) {
    const f = scopeFn_(user, entity_('events'));
    out.upcoming = readTable_('Events').filter(ev => (!f || f(ev)) && ev.Status !== 'Cancelled' && day_(ev.End || ev.Start) >= today).sort((x, y) => day_(x.Start) - day_(y.Start)).slice(0, 6)
      .map(ev => ({ id: ev.EventID, title: String(ev.Title).replace(/^'/, ''), start: ymd_(ev.Start), venue: String(ev.Venue || '').replace(/^'/, ''), ministry: ev.MinistryID, color: colorsMap_()[ev.MinistryID] || '' }));
    out.kpis.upcomingEvents = out.upcoming.length;
    const tf = scopeFn_(user, entity_('tasks')), mine = readTable_('Tasks').filter(t => String(t.Owner).toLowerCase() === user.Email && t.Status !== 'Done' && (!tf || tf(t)));
    out.kpis.myTasks = mine.length;
    const late = mine.filter(t => t.Due && day_(t.Due) < today).length; if (late) out.attention.push({ kind: 'tasks', text: late + ' of your tasks ' + (late === 1 ? 'is' : 'are') + ' overdue', href: '#/tasks' });
  }
  if (C('finance.view')) {
    const inc = readTable_('Income').filter(i => i.Status !== 'Reversed'), exp = readTable_('Expenses');
    out.kpis.incomeMonth = Math.round(inc.filter(i => day_(i.Date) >= monthStart).reduce((s, i) => s + num_(i.Amount), 0) * 100) / 100;
    out.kpis.expensesMonth = Math.round(exp.filter(x => x.Status === 'Paid' && day_(x.PaidAt) >= monthStart).reduce((s, x) => s + num_(x.Amount), 0) * 100) / 100;
    const bal = balances_(); const bank = bal.filter(a => a.code === ACC_BANK).reduce((s, a) => s + a.dr - a.cr, 0), cash = bal.filter(a => a.code === ACC_CASH).reduce((s, a) => s + a.dr - a.cr, 0);
    out.kpis.bank = Math.round(bank * 100) / 100; out.kpis.cashNotDeposited = Math.round(cash * 100) / 100;
    out.charts.money = months.map(k => ({ k, label: monthLabel_(k), income: Math.round(inc.filter(i => period_(i.Date) === k).reduce((s, i) => s + num_(i.Amount), 0)), expenses: Math.round(exp.filter(x => x.Status === 'Paid' && period_(x.PaidAt) === k).reduce((s, x) => s + num_(x.Amount), 0)) }));
    const byCat = {}; exp.filter(x => x.Status === 'Paid' && day_(x.PaidAt) >= new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1).getTime()).forEach(x => { byCat[x.Category] = (byCat[x.Category] || 0) + num_(x.Amount); });
    out.charts.expenseCats = byCat;
    const waiting = exp.filter(x => ['Submitted', 'Under review'].indexOf(x.Status) !== -1); if (waiting.length && C('expenses.approve')) out.attention.push({ kind: 'expenses', text: waiting.length + ' expense request' + (waiting.length === 1 ? '' : 's') + ' to approve', href: '#/expenses' });
    const toPay = exp.filter(x => x.Status === 'Approved'); if (toPay.length && C('expenses.pay')) out.attention.push({ kind: 'expenses', text: toPay.length + ' approved expense' + (toPay.length === 1 ? '' : 's') + ' to pay', href: '#/expenses' });
    const undeposited = inc.filter(i => i.Status === 'Recorded' && day_(i.Date) < today - 3 * 864e5); if (undeposited.length) out.attention.push({ kind: 'deposits', text: undeposited.length + ' cash collection' + (undeposited.length === 1 ? '' : 's') + ' not yet deposited (older than 3 days)', href: '#/income' });
    const noProof = readTable_('Deposits').filter(d => !d.ProofFileID); if (noProof.length) out.attention.push({ kind: 'deposits', text: noProof.length + ' deposit' + (noProof.length === 1 ? '' : 's') + ' without proof attached', href: '#/deposits' });
    const diff = readTable_('Deposits').filter(d => d.Status === 'Difference'); if (diff.length) out.attention.push({ kind: 'deposits', text: diff.length + ' deposit' + (diff.length === 1 ? '' : 's') + ' differ from the bank statement', href: '#/deposits' });
  } else if (C('expenses.request')) {
    const mine = readTable_('Expenses').filter(x => String(x.Requester).toLowerCase() === user.Email);
    out.myExpenses = EXPENSE_STATUSES.map(s => ({ status: s, n: mine.filter(x => x.Status === s).length })).filter(x => x.n);
  }
  if (C('finance.view') || C('ministry.finance') || C('banking.record')) {
    const fb = fundBalances_({ token: b.token });
    if (fb.funds.length) { out.funds = fb.funds.map(f => ({ id: f.id, name: f.name, color: f.color, balance: f.balance, moneyIn: f.moneyIn, moneyOut: f.moneyOut, pending: f.pending, last: f.last })); out.fundTotal = fb.total; }
    const txs = readTable_('BankTransactions');
    if (C('finance.reconcile')) { const toCheck = txs.filter(t => t.Status === 'Submitted' && String(t.RecordedBy).toLowerCase() !== user.Email); if (toCheck.length) out.attention.push({ kind: 'banking', text: toCheck.length + ' bank slip' + (toCheck.length === 1 ? '' : 's') + ' to check against the bank statement', href: '#/banking' }); }
    const myQ = txs.filter(t => t.Status === 'Queried' && String(t.RecordedBy).toLowerCase() === user.Email); if (myQ.length) out.attention.push({ kind: 'banking', text: 'The treasurer has a question about ' + myQ.length + ' of your bank slips', href: '#/banking' });
    if (C('banking.record') && !C('finance.view')) out.kpis.mySlips = txs.filter(t => String(t.RecordedBy).toLowerCase() === user.Email && t.Status !== 'Reversed').length;
  }
  if (C('audit.view')) out.activity = readTail_('Activity', 12).reverse().map(a => ({ time: iso_(a.Time), actor: namesMap_(user)[a.Actor] || a.Actor, action: a.Action, target: a.Target, details: a.Details }));
  return out;
}

/** Reports: each section only for people who may see the records behind it. */
function report_(b) {
  const user = requirePerm_(b.token, 'reports.view');
  const C = p => can_(user, p);
  const from = String(b.from || ymd_(new Date(new Date().getFullYear(), 0, 1)));
  const to = String(b.to || ymd_(new Date()));
  const inRange = d => { const s = ymd_(d); return s && s >= from && s <= to; };
  const out = { from, to, generated: iso_(new Date()), sections: [] };
  const months = []; { let d = new Date(from); d.setDate(1); const end = new Date(to); while (d <= end && months.length < 36) { months.push(period_(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); } }
  const minFilter = String(b.ministry || '');
  if (C('members.view')) {
    const mem = readTable_('Members'), act = mem.filter(m => m.Status === 'Active');
    out.sections.push({ id: 'membership', title: 'Membership by status', columns: ['Status', 'Members'], rows: MEMBER_STATUSES.map(s => [s, mem.filter(m => m.Status === s).length]), totals: ['Total', mem.length] });
    out.sections.push({ id: 'growth', title: 'New members by month', columns: ['Month', 'Joined'], rows: months.map(k => [monthLabel_(k) + ' ' + k.slice(0, 4), mem.filter(m => period_(m.Joined) === k).length]) });
    const groups = ageGroups_().map(g => g.name).concat(['Unknown']);
    out.sections.push({ id: 'demographics', title: 'Active members by age group and gender', columns: ['Age group'].concat(GENDERS).concat(['Total']),
      rows: groups.map(g => { const x = act.filter(m => ageGroup_(m.DOB) === g); return [g].concat(GENDERS.map(s => x.filter(m => m.Gender === s).length)).concat([x.length]); }).filter(r => r[r.length - 1]) });
    out.sections.push({ id: 'marital', title: 'Active members by marital status', columns: ['Marital status', 'Members'], rows: MARITAL.map(s => [s, act.filter(m => m.MaritalStatus === s).length]).concat([['Not given', act.filter(m => !m.MaritalStatus).length]]) });
  }
  const minE = entity_('ministries');
  if (canView_(user, minE)) {
    const f = scopeFn_(user, minE), links = readTable_('MinistryMembers'), mem = readTable_('Members'), byId = {}; mem.forEach(m => { byId[m.MemberID] = m; });
    const mins = readTable_('Ministries').filter(m => (!f || f(m)) && (!minFilter || m.MinistryID === minFilter));
    out.sections.push({ id: 'ministries', title: 'Members per ministry', columns: ['Ministry', 'Active members', 'Female', 'Male', 'Joined in period', 'Left in period', 'Seeking work'],
      rows: mins.map(m => { const l = links.filter(x => x.MinistryID === m.MinistryID), a = l.filter(x => x.Status === 'Active').map(x => byId[x.MemberID]).filter(Boolean);
        return [String(m.Name).replace(/^'/, ''), a.length, a.filter(x => x.Gender === 'Female').length, a.filter(x => x.Gender === 'Male').length, l.filter(x => inRange(x.Joined)).length, l.filter(x => x.Left && inRange(x.Left)).length, a.filter(x => x.JobSeeking === 'Yes').length]; }) });
    const edu = {}, emp = {};
    mins.forEach(m => links.filter(x => x.MinistryID === m.MinistryID && x.Status === 'Active').forEach(x => { const p = byId[x.MemberID]; if (!p) return; const e1 = p.Education || 'Not given', e2 = p.Employment || 'Not given'; edu[e1] = (edu[e1] || 0) + 1; emp[e2] = (emp[e2] || 0) + 1; }));
    out.sections.push({ id: 'education', title: 'Education (members of these ministries)', columns: ['Education', 'Members'], rows: Object.keys(edu).map(k => [k, edu[k]]) });
    out.sections.push({ id: 'employment', title: 'Employment (members of these ministries)', columns: ['Employment', 'Members'], rows: Object.keys(emp).map(k => [k, emp[k]]) });
  }
  const evE = entity_('events');
  if (canView_(user, evE)) {
    const f = scopeFn_(user, evE), ev = readTable_('Events').filter(x => (!f || f(x)) && inRange(x.Start) && (!minFilter || x.MinistryID === minFilter));
    out.sections.push({ id: 'events', title: 'Events and programmes in period', columns: ['Status', 'Events', 'Budget'], money: [2], rows: EVENT_STATUSES.map(s => [s, ev.filter(x => x.Status === s).length, ev.filter(x => x.Status === s).reduce((t, x) => t + num_(x.Budget), 0)]) });
  }
  if (C('finance.view') || C('ministry.finance')) {
    const vis = visibleFunds_(user), ids = vis.ids.filter(id => !minFilter || id === minFilter);
    if (ids.length) {
      const tx = readTable_('BankTransactions').filter(t => t.Status !== 'Reversed' && inRange(t.Date) && ids.indexOf(String(t.MinistryID || '')) !== -1);
      const sum = (list, dir) => Math.round(list.filter(t => t.Direction === dir).reduce((s, t) => s + num_(t.Amount), 0) * 100) / 100;
      out.sections.push({ id: 'funds', title: 'Money per fund (bank slips)', columns: ['Fund', 'Money in', 'Money out', 'Net'], money: [1, 2, 3],
        rows: ids.map(id => { const x = tx.filter(t => String(t.MinistryID || '') === id); return [bankFundName_(id, vis.names), sum(x, 'In'), sum(x, 'Out'), Math.round((sum(x, 'In') - sum(x, 'Out')) * 100) / 100]; }),
        totals: ['Total', sum(tx, 'In'), sum(tx, 'Out'), Math.round((sum(tx, 'In') - sum(tx, 'Out')) * 100) / 100] });
      out.sections.push({ id: 'slips', title: 'Bank slips: money in and out by month', columns: ['Month', 'Money in', 'Money out', 'Net'], money: [1, 2, 3],
        rows: months.map(k => { const x = tx.filter(t => period_(t.Date) === k); return [monthLabel_(k) + ' ' + k.slice(0, 4), sum(x, 'In'), sum(x, 'Out'), Math.round((sum(x, 'In') - sum(x, 'Out')) * 100) / 100]; }) });
      const types = {}; tx.filter(t => t.Direction === 'In').forEach(t => { types[t.Type] = (types[t.Type] || 0) + num_(t.Amount); });
      out.sections.push({ id: 'slipTypes', title: 'Money in by type (bank slips)', columns: ['Type', 'Amount'], money: [1], rows: BANK_IN_TYPES.filter(t => types[t]).map(t => [t, Math.round(types[t] * 100) / 100]) });
    }
  }
  if (C('finance.view')) {
    const inc = readTable_('Income').filter(i => i.Status !== 'Reversed' && inRange(i.Date)), exp = readTable_('Expenses').filter(x => x.Status === 'Paid' && inRange(x.PaidAt)), dep = readTable_('Deposits').filter(d => inRange(d.Date));
    out.sections.push({ id: 'income', title: 'Income by category and month', columns: ['Month'].concat(INCOME_CATEGORIES).concat(['Total']), money: INCOME_CATEGORIES.map((x, i) => i + 1).concat([INCOME_CATEGORIES.length + 1]),
      rows: months.map(k => { const x = inc.filter(i => period_(i.Date) === k); const v = INCOME_CATEGORIES.map(c => x.filter(i => i.Category === c).reduce((s, i) => s + num_(i.Amount), 0)); return [monthLabel_(k) + ' ' + k.slice(0, 4)].concat(v).concat([v.reduce((s, n) => s + n, 0)]); }),
      totals: ['Total'].concat(INCOME_CATEGORIES.map(c => inc.filter(i => i.Category === c).reduce((s, i) => s + num_(i.Amount), 0))).concat([inc.reduce((s, i) => s + num_(i.Amount), 0)]) });
    out.sections.push({ id: 'cashflow', title: 'Income and expenses by month', columns: ['Month', 'Income', 'Expenses paid', 'Surplus'], money: [1, 2, 3],
      rows: months.map(k => { const i = inc.filter(x => period_(x.Date) === k).reduce((s, x) => s + num_(x.Amount), 0), e = exp.filter(x => period_(x.PaidAt) === k).reduce((s, x) => s + num_(x.Amount), 0); return [monthLabel_(k) + ' ' + k.slice(0, 4), i, e, Math.round((i - e) * 100) / 100]; }) });
    out.sections.push({ id: 'expenses', title: 'Expenses paid by category', columns: ['Category', 'Expenses', 'Amount'], money: [2], rows: EXPENSE_CATEGORIES.map(c => [c, exp.filter(x => x.Category === c).length, exp.filter(x => x.Category === c).reduce((s, x) => s + num_(x.Amount), 0)]).filter(r => r[1]),
      totals: ['Total', exp.length, exp.reduce((s, x) => s + num_(x.Amount), 0)] });
    const cashIn = inc.filter(i => CASH_METHODS.indexOf(i.Method) !== -1).reduce((s, i) => s + num_(i.Amount), 0), deposited = dep.reduce((s, d) => s + num_(d.Amount), 0);
    out.sections.push({ id: 'banking', title: 'Collected, deposited and reconciled', columns: ['Measure', 'Amount'], money: [1],
      rows: [['Cash and cheques collected', cashIn], ['Paid straight into the bank (EFT, card, QR)', inc.filter(i => CASH_METHODS.indexOf(i.Method) === -1).reduce((s, i) => s + num_(i.Amount), 0)], ['Deposited at the bank', deposited],
        ['Deposits reconciled to the statement', dep.filter(d => d.Status === 'Reconciled').reduce((s, d) => s + num_(d.Amount), 0)], ['Reconciliation differences', dep.filter(d => d.Status === 'Difference').reduce((s, d) => s + (num_(d.StatementAmount) - num_(d.Amount)), 0)]] });
    const yr = Number(String(to).slice(0, 4)), budgets = readTable_('Budgets').filter(x => Number(x.Year) === yr);
    if (budgets.length) out.sections.push({ id: 'budget', title: 'Budget versus actual (' + yr + ')', columns: ['Category', 'Budget', 'Actual', 'Difference'], money: [1, 2, 3],
      rows: budgets.map(bu => { const isInc = INCOME_CATEGORIES.indexOf(bu.Category) !== -1; const act = isInc ? readTable_('Income').filter(i => i.Status !== 'Reversed' && i.Category === bu.Category && String(ymd_(i.Date)).slice(0, 4) === String(yr)).reduce((s, i) => s + num_(i.Amount), 0)
        : readTable_('Expenses').filter(x => x.Status === 'Paid' && x.Category === bu.Category && (!bu.MinistryID || x.MinistryID === bu.MinistryID) && String(ymd_(x.PaidAt)).slice(0, 4) === String(yr)).reduce((s, x) => s + num_(x.Amount), 0);
        return [bu.Category + (bu.MinistryID ? ' (' + (namesMap_(user)[bu.MinistryID] || bu.MinistryID) + ')' : ''), num_(bu.Amount), act, num_(bu.Amount) - act]; }) });
    const tb = balances_(to);
    out.sections.push({ id: 'trial', title: 'Trial balance at ' + to, columns: ['Account', 'Debit', 'Credit'], money: [1, 2],
      rows: tb.filter(a => a.dr || a.cr).map(a => { const net = a.dr - a.cr; return [a.code + ' ' + a.name, net > 0 ? net : 0, net < 0 ? -net : 0]; }),
      totals: ['Total', tb.reduce((s, a) => s + Math.max(0, a.dr - a.cr), 0), tb.reduce((s, a) => s + Math.max(0, a.cr - a.dr), 0)] });
  }
  return out;
}

function search_(b) {
  const user = requireUser_(b.token);
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 2) return { results: [] };
  const out = [];
  const add = (name, label, text) => {
    const e = entity_(name); if (!canView_(user, e)) return; const f = scopeFn_(user, e);
    readTable_(e.tab).forEach(r => { if (out.length >= 30 || (f && !f(r))) return; const t = text(r); if (t.toLowerCase().indexOf(q) !== -1) out.push({ entity: name, id: String(r[e.id]), label, title: e.title(r).replace(/^'/, '') }); });
  };
  add('members', 'Member', r => r.MemberID + ' ' + fullName_(r) + ' ' + r.FirstName + ' ' + (can_(user, 'members.view') ? r.Phone + ' ' + r.Email : ''));
  add('applications', 'Registration', r => r.AppID + ' ' + r.FirstName + ' ' + r.Surname + ' ' + r.Email);
  add('ministries', 'Ministry', r => r.MinistryID + ' ' + r.Name);
  add('events', 'Event', r => r.EventID + ' ' + r.Title + ' ' + r.Venue);
  add('expenses', 'Expense', r => r.ExpenseID + ' ' + r.Description);
  add('income', 'Income', r => r.IncomeID + ' ' + r.Category + ' ' + r.Service + ' ' + r.Description);
  add('deposits', 'Deposit', r => r.DepositID + ' ' + r.Reference);
  add('documents', 'Document', r => r.DocID + ' ' + r.Title + ' ' + r.FileName);
  return { results: out };
}

Object.assign(ACTIONS, {
  list: listRecords_,
  get: getRecord_,
  save: saveRecord_,
  remove: deleteRecord_,
  memberLookup: memberLookup_,
  reviewApplication: reviewApplication_,
  familyLink: familyLink_,
  ministryStats: ministryStats_,
  reverseIncome: reverseIncome_,
  reconcileDeposit: reconcileDeposit_,
  expenseAction: expenseAction_,
  journalAdjust: journalAdjust_,
  journalReverse: journalReverse_,
  dashboard: dashboard_,
  report: report_,
  search: search_,
  settings: getSettings_,
  saveSettings: saveSettings_,
});

/** Creates tabs, the chart of accounts and default settings (called from setup()). */
function churchSetup_() {
  Object.keys(TABS).forEach(n => sheet_(n));
  if (!readTable_('Accounts').length) {
    const now = new Date();
    withLock_(() => { const sh = sheet_('Accounts'); DEFAULT_ACCOUNTS.forEach(a => sh.appendRow([a[0], now, a[1], a[2], a[3], 'Active', ''])); });
  }
}
