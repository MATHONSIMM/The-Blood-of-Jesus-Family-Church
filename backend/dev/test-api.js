#!/usr/bin/env node
/**
 * End-to-end API tests for the Church Operations Centre, against the local mock server.
 *   node backend/dev/mock-server.js &   then   node backend/dev/test-api.js [http://127.0.0.1:8787]
 * Covers sign-in, roles and ministry scope (no IDOR), registration review, members and family,
 * finance rules (journal balance, deposits, expense approvals), documents and sensitive fields.
 */
const BASE = process.argv[2] || 'http://127.0.0.1:8787';
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) { pass++; console.log('  ok  ' + msg); } else { fail++; console.log('  FAIL ' + msg); } };
async function call(action, body) { const r = await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ action }, body || {})) }); return r.json(); }
async function get(p) { return (await fetch(BASE + p)).json(); }
async function must(action, body) { const r = await call(action, body); if (!r.ok) throw new Error(action + ': ' + r.error); return r.data; }
const refused = async (action, body) => { const r = await call(action, body); return !r.ok ? r.error : false; };
const OWNER = 'owner@example.com';
const PNG = Buffer.from('89504e470d0a1a0a0000000d4948445200000001000000010806000000', 'hex').toString('base64');
const PDF = Buffer.from('%PDF-1.4\n%test\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF').toString('base64');

async function firstSignIn(email, temp, pw) {
  const f = await must('signIn', { email, password: temp });
  const r = await must('setFirstPassword', { challenge: f.challenge, password: pw });
  if (r.token) return r.token;
  const code = (await get('/__totp?secret=' + r.secret)).code;
  return (await must('mfaSetupConfirm', { challenge: r.challenge, code })).token;
}

(async () => {
  console.log('Sign-in and owner');
  ok((await call('ping')).ok, 'ping');
  ok(!(await call('dashboard', { token: 'nope' })).ok, 'protected action needs a session');
  await must('requestCode', { email: OWNER });
  const mail = await get('/__mail');
  const code = /letter-spacing:4px">(\d{6})</.exec(mail[mail.length - 1].htmlBody)[1];
  const r1 = await must('resetPassword', { email: OWNER, code, password: 'Owner-pass-2026' });
  ok(r1.mfa === 'setup', 'owner must set up an authenticator');
  const T = (await must('mfaSetupConfirm', { challenge: r1.challenge, code: (await get('/__totp?secret=' + r1.secret)).code })).token;
  const me = await must('me', { token: T });
  ok(me.role === 'SUPER_ADMIN', 'owner is the system owner');
  ok(me.permissions.indexOf('finance.view') === -1 && me.permissions.indexOf('income.record') === -1, 'system owner does NOT get finance automatically');
  ok(me.permissions.indexOf('members.sensitive') !== -1, 'system owner may see sensitive member details');
  ok(await refused('list', { token: T, entity: 'income' }), 'owner cannot list income');
  ok(await refused('list', { token: T, entity: 'journal' }), 'owner cannot list the journal');

  console.log('Sample data');
  await get('/__seed?what=demo');
  const mins = (await must('list', { token: T, entity: 'ministries' })).rows;
  ok(mins.length === 6, 'six sample ministries');
  const YOUTH = mins.find(m => m.Name === 'Youth Ministry').id, SUNDAY = mins.find(m => m.Name === 'Sunday School').id;
  const members = (await must('list', { token: T, entity: 'members' })).rows;
  ok(members.length >= 90 && members.every(m => m.Demo === 'yes'), 'sample members, all marked Demo');

  console.log('Users, roles and ministry scope');
  ok(await refused('saveUser', { token: T, email: 'youth@example.com', name: 'Youth Leader', profiles: ['ministry_leader'], tempPassword: 'Temp-pass-123' }), 'ministry leader needs at least one ministry');
  ok(await refused('saveUser', { token: T, email: 'youth@example.com', name: 'Youth Leader', profiles: ['ministry_leader'], ministries: ['MIN-9999'], tempPassword: 'Temp-pass-123' }), 'unknown ministry refused');
  await must('saveUser', { token: T, email: 'youth@example.com', name: 'Youth Leader', profiles: ['ministry_leader'], ministries: [YOUTH], tempPassword: 'Temp-pass-123' });
  await must('saveUser', { token: T, email: 'treasurer@example.com', name: 'Church Treasurer', profiles: ['treasurer'], tempPassword: 'Temp-pass-123' });
  await must('saveUser', { token: T, email: 'officer@example.com', name: 'Finance Officer', profiles: ['finance_officer'], tempPassword: 'Temp-pass-123' });
  await must('saveUser', { token: T, email: 'pastor@example.com', name: 'Senior Pastor', profiles: ['pastor'], tempPassword: 'Temp-pass-123' });
  const YT = await firstSignIn('youth@example.com', 'Temp-pass-123', 'Youth-own-pass-77');
  const TT = await firstSignIn('treasurer@example.com', 'Temp-pass-123', 'Treas-own-pass-77');
  const OT = await firstSignIn('officer@example.com', 'Temp-pass-123', 'Offic-own-pass-77');
  const PT = await firstSignIn('pastor@example.com', 'Temp-pass-123', 'Pasto-own-pass-77');
  ok(!!(YT && TT && OT && PT), 'four leaders signed in (finance users through an authenticator)');
  const tme = await must('me', { token: TT });
  ok(tme.mfaRequired && tme.mfaEnabled, 'treasurer had to set up an authenticator');

  const ym = (await must('list', { token: YT, entity: 'members' })).rows;
  ok(ym.length > 0 && ym.length < members.length, 'youth leader sees only members of the Youth Ministry (' + ym.length + ')');
  const ymin = (await must('list', { token: YT, entity: 'ministries' })).rows;
  ok(ymin.length === 1 && ymin[0].id === YOUTH, 'youth leader sees only their ministry');
  ok((await refused('ministryStats', { token: YT, id: SUNDAY })) === 'That record no longer exists.', 'other ministry stats: not found (no IDOR)');
  const outsider = members.find(m => !ym.some(x => x.id === m.id));
  ok((await refused('get', { token: YT, entity: 'members', id: outsider.id })) === 'That record no longer exists.', 'member outside the scope: not found');
  ok(await refused('save', { token: YT, entity: 'members', data: { id: outsider.id, Phone: '0821234567' } }), 'cannot edit a member outside the scope');
  ok(await refused('list', { token: YT, entity: 'income' }), 'youth leader cannot see finance');
  ok(await refused('list', { token: YT, entity: 'applications' }), 'youth leader cannot see registrations');
  ok(await refused('saveUser', { token: YT, email: 'x@example.com', name: 'X', profiles: ['administrator'], tempPassword: 'Temp-pass-123' }), 'youth leader cannot create users');
  const ystats = await must('ministryStats', { token: YT, id: YOUTH });
  ok(ystats.total === ym.filter(m => m.Status === 'Active').length || ystats.total > 0, 'youth stats work (' + ystats.total + ' active)');
  ok(Object.keys(ystats.ageGroups).length > 0 && ystats.gender, 'stats have age groups and gender');
  ok(await refused('saveUser', { token: T, email: OWNER, name: 'Owner', profiles: ['readonly'] }), 'owner account cannot be downgraded');

  console.log('Sensitive fields');
  const child = members.find(m => m.Minor);
  if (child) {
    const ychild = ym.find(m => m.Minor);
    const asOwner = await must('get', { token: T, entity: 'members', id: child.id });
    ok(!!asOwner.record.DOB, 'owner sees a child\'s date of birth');
    if (ychild) { const asYouth = await must('get', { token: YT, entity: 'members', id: ychild.id }); ok(!asYouth.record.DOB && !asYouth.record.Phone, 'youth leader does not see a child\'s DOB or phone'); }
  } else ok(false, 'sample data has children');
  const anyAdult = ym.find(m => !m.Minor);
  const yAdult = await must('get', { token: YT, entity: 'members', id: anyAdult.id });
  ok(!('PastoralNotes' in yAdult.record) || !yAdult.record.PastoralNotes, 'pastoral notes hidden from a ministry leader');

  console.log('Online registration');
  ok(await refused('submitRegistration', { data: { FirstName: 'Thandi', Surname: 'Nkosi', DOB: '1995-04-02', Gender: 'Female', Phone: '0721234567' } }), 'consent is required');
  ok(await refused('submitRegistration', { data: { FirstName: 'Thandi', Surname: 'Nkosi', DOB: '1995-04-02', Gender: 'Female', Consent: true } }), 'phone or email is required');
  const pl = await must('publicLists', {});
  ok(pl.ministries.length === 6 && !('Leader' in pl.ministries[0]), 'public list gives ministry names only');
  const hp = await must('submitRegistration', { website: 'spam.example', data: { FirstName: 'Bot' } });
  ok(hp.ref === 'REG-0000', 'honeypot pretends success');
  const reg = await must('submitRegistration', { data: { FirstName: 'Thandi', Surname: 'Nkosi', DOB: '1995-04-02', Gender: 'Female', Phone: '072 123 4567', Email: 'thandi@example.com', Consent: true,
    MinistryInterests: [YOUTH, 'MIN-9999'], SupportInterests: ['Career guidance'], Children: [{ name: 'Lwazi Nkosi', dob: '2018-06-01' }], Employment: 'Unemployed', JobSeeking: 'Yes' } });
  ok(/^REG-\d+/.test(reg.ref), 'registration received ' + reg.ref);
  const regMail = (await get('/__mail')).slice(-1)[0];
  ok(regMail && /registration/i.test(regMail.subject), 'reviewers emailed');
  const appRec = await must('get', { token: T, entity: 'applications', id: reg.ref });
  ok(appRec.record.Status === 'Pending' && appRec.record.MinistryInterests === YOUTH, 'pending; unknown ministry dropped');
  ok(await refused('reviewApplication', { token: PT, id: reg.ref, decision: 'decline' }), 'decline needs a reason');
  ok(await refused('reviewApplication', { token: YT, id: reg.ref, decision: 'approve' }), 'youth leader cannot approve');
  const ap = await must('reviewApplication', { token: T, id: reg.ref, decision: 'approve', ministries: [YOUTH], children: true });
  ok(/^M-/.test(ap.memberId), 'approved as member ' + ap.memberId);
  const newMem = await must('get', { token: T, entity: 'members', id: ap.memberId });
  ok((newMem.related.ministryMembers || []).some(l => l.MinistryID === YOUTH), 'added to the Youth Ministry');
  ok((newMem.related.familyLinks || []).length >= 1, 'child created and linked to the parent');
  ok(await refused('reviewApplication', { token: T, id: reg.ref, decision: 'approve' }), 'cannot approve twice');
  const ym2 = (await must('list', { token: YT, entity: 'members' })).rows;
  ok(ym2.some(m => m.id === ap.memberId), 'new member now appears for the youth leader');
  const dupReg = await must('submitRegistration', { data: { FirstName: 'Thandi', Surname: 'Nkosi', DOB: '1995-04-02', Gender: 'Female', Phone: '0721234567', Consent: true } });
  const dupRec = await must('get', { token: T, entity: 'applications', id: dupReg.ref });
  ok((dupRec.duplicates || []).some(d => d.id === ap.memberId), 'duplicate check finds the existing member');
  const lk = await must('reviewApplication', { token: T, id: dupReg.ref, decision: 'link', memberId: ap.memberId });
  ok(lk.memberId === ap.memberId, 'linked to the existing member instead of a second record');

  console.log('Finance: income and journal');
  ok(await refused('save', { token: OT, entity: 'income', data: { Date: '2026-12-06', Category: 'Tithes', Amount: -5, Method: 'Cash' } }), 'negative amount refused');
  const inc = await must('save', { token: OT, entity: 'income', data: { Date: '2026-12-06', Category: 'Tithes', Amount: 1500, Method: 'Cash', Service: 'Sunday service' } });
  const incRec = (await must('get', { token: TT, entity: 'income', id: inc.id })).record;
  ok(incRec.Status === 'Recorded', 'cash income starts as Recorded (not banked)');
  ok(await refused('save', { token: TT, entity: 'income', data: { id: inc.id, Amount: 1 } }), 'amount cannot be edited after capture');
  ok(await refused('remove', { token: TT, entity: 'income', id: inc.id }), 'income cannot be deleted');
  const jr = (await must('list', { token: TT, entity: 'journal' })).rows;
  ok(jr.some(j => j.Source === inc.id && Number(j.Debit) === 1500 && Number(j.Credit) === 1500), 'income posted a balanced journal entry');
  ok(await refused('save', { token: TT, entity: 'journal', data: { id: jr[0].id, Description: 'x' } }), 'journal entries cannot be edited');
  ok(await refused('journalAdjust', { token: TT, date: '2026-12-07', description: 'Bad', lines: [{ a: '1010', dr: 100, cr: 0 }, { a: '4000', dr: 0, cr: 90 }] }), 'unbalanced adjustment refused');
  ok(await refused('journalAdjust', { token: OT, date: '2026-12-07', description: 'x', lines: [{ a: '1010', dr: 10, cr: 0 }, { a: '4000', dr: 0, cr: 10 }] }), 'finance officer cannot post adjustments');
  const adj = await must('journalAdjust', { token: TT, date: '2026-12-07', description: 'Bank charge correction', lines: [{ a: '5900', dr: 25, cr: 0 }, { a: '1010', dr: 0, cr: 25 }] });
  const rev = await must('journalReverse', { token: TT, id: adj.id, reason: 'Posted twice' });
  ok(!!rev.id, 'adjustment reversed by a mirror entry');
  ok(await refused('journalReverse', { token: TT, id: adj.id, reason: 'again' }), 'cannot reverse twice');

  console.log('Finance: deposits');
  const inc2 = await must('save', { token: OT, entity: 'income', data: { Date: '2026-12-06', Category: 'Offerings', Amount: 800, Method: 'Cash' } });
  const dep = await must('save', { token: OT, entity: 'deposits', data: { Date: '2026-12-08', BankAccount: 'Main account', Amount: 2000, IncomeIDs: [inc.id, inc2.id], Reference: 'DEP slip 1' } });
  const depRec = (await must('get', { token: TT, entity: 'deposits', id: dep.id })).record;
  ok(Number(depRec.Linked) === 2300 && Number(depRec.Shortfall) === 300, 'partial deposit: R300 still to bank');
  ok((await must('get', { token: TT, entity: 'income', id: inc.id })).record.Status === 'Deposited', 'linked income marked Deposited');
  ok(await refused('save', { token: OT, entity: 'deposits', data: { Date: '2026-12-08', Amount: 100, IncomeIDs: [inc.id] } }), 'income cannot be deposited twice');
  ok(await refused('attachProof', { token: OT, kind: 'deposits', id: dep.id, name: 'slip.exe', data: PNG }), 'wrong file type refused');
  ok(await refused('attachProof', { token: OT, kind: 'deposits', id: dep.id, name: 'slip.png', data: PDF }), 'file contents must match the extension');
  await must('attachProof', { token: OT, kind: 'deposits', id: dep.id, name: 'slip.png', data: PNG });
  const pf = await must('openProof', { token: TT, kind: 'deposits', id: dep.id });
  ok(pf.data === PNG, 'deposit proof stored privately and opens for finance');
  ok(await refused('openProof', { token: YT, kind: 'deposits', id: dep.id }), 'proof hidden from non-finance users');
  ok(await refused('reconcileDeposit', { token: OT, id: dep.id, statementDate: '2026-12-09', statementAmount: 2000 }), 'finance officer cannot reconcile');
  const rc = await must('reconcileDeposit', { token: TT, id: dep.id, statementDate: '2026-12-09', statementAmount: 2000 });
  ok(rc.status === 'Reconciled', 'treasurer reconciles against the statement');
  const inc3 = await must('save', { token: OT, entity: 'income', data: { Date: '2026-12-08', Category: 'Donations', Amount: 500, Method: 'Cash' } });
  const rc2 = await must('save', { token: OT, entity: 'deposits', data: { Date: '2026-12-09', BankAccount: 'Main account', Amount: 500, IncomeIDs: [inc3.id], Reference: 'DEP slip 2' } });
  const rcx = await must('reconcileDeposit', { token: TT, id: rc2.id, statementDate: '2026-12-10', statementAmount: 450 });
  ok(rcx.status !== 'Reconciled', 'statement difference is flagged');

  console.log('Finance: expenses');
  const ex = await must('save', { token: YT, entity: 'expenses', data: { Date: '2026-12-05', Category: 'Transport', Amount: 1200, Description: 'Youth camp transport', Payee: 'Bus hire', MinistryID: YOUTH } });
  let exr = (await must('get', { token: YT, entity: 'expenses', id: ex.id })).record;
  ok(exr.Status === 'Draft' && exr.Requester === 'youth@example.com', 'youth leader drafted an expense request');
  ok(await refused('expenseAction', { token: YT, id: ex.id, to: 'Approved' }), 'requester cannot approve');
  await must('expenseAction', { token: YT, id: ex.id, to: 'Submitted' });
  ok(await refused('save', { token: YT, entity: 'expenses', data: { id: ex.id, Amount: 5000 } }), 'submitted request cannot be changed by the requester');
  ok(await refused('expenseAction', { token: OT, id: ex.id, to: 'Approved' }), 'finance officer cannot approve');
  ok(await refused('expenseAction', { token: TT, id: ex.id, to: 'Paid' }), 'cannot pay before approval');
  ok(await refused('expenseAction', { token: TT, id: ex.id, to: 'Rejected' }), 'rejecting needs a reason');
  await must('expenseAction', { token: TT, id: ex.id, to: 'Rejected', reason: 'Please attach the quote' });
  await must('attachProof', { token: YT, kind: 'expenses', id: ex.id, name: 'quote.pdf', data: PDF });
  await must('expenseAction', { token: YT, id: ex.id, to: 'Submitted' });
  await must('expenseAction', { token: TT, id: ex.id, to: 'Approved' });
  await must('expenseAction', { token: TT, id: ex.id, to: 'Paid', method: 'EFT', reference: 'PAY-1' });
  exr = (await must('get', { token: TT, entity: 'expenses', id: ex.id })).record;
  ok(exr.Status === 'Paid' && exr.ApprovedBy === 'treasurer@example.com', 'approved by someone else, then paid');
  const jr2 = (await must('list', { token: TT, entity: 'journal' })).rows;
  ok(jr2.some(j => j.Source === ex.id && Number(j.Debit) === 1200), 'payment posted to the journal');
  const own = await must('save', { token: TT, entity: 'expenses', data: { Date: '2026-12-05', Category: 'Stationery and printing', Amount: 300, Description: 'Stationery' } });
  await must('expenseAction', { token: TT, id: own.id, to: 'Submitted' });
  ok(await refused('expenseAction', { token: TT, id: own.id, to: 'Approved' }), 'treasurer cannot approve their own request');
  const ylist = (await must('list', { token: YT, entity: 'expenses' })).rows;
  ok(ylist.every(x => x.Requester === 'youth@example.com'), 'youth leader sees only their own expense requests');

  console.log('Trial balance and reports');
  const rep = await must('report', { token: TT, from: '2026-01-01', to: '2026-12-31' });
  const trial = rep.sections.find(s => s.id === 'trial');
  const tot = trial.rows[trial.rows.length - 1];
  ok(trial && Math.round(tot[1] * 100) === Math.round(tot[2] * 100), 'trial balance: debits equal credits (' + tot[1] + ')');
  const yrep = await must('report', { token: YT, from: '2026-01-01', to: '2026-12-31' });
  ok(!yrep.sections.some(s => ['income', 'expenses', 'banking', 'trial', 'budget'].indexOf(s.id) !== -1), 'youth report has no finance sections');
  const prep = await must('report', { token: PT, from: '2026-01-01', to: '2026-12-31' });
  ok(prep.sections.some(s => s.id === 'membership'), 'pastor report includes membership');

  console.log('Documents');
  ok(await refused('uploadDocument', { token: YT, name: 'plan.pdf', data: PDF, meta: { Title: 'Plan', Category: 'Ministries', LinkType: 'ministries', LinkID: SUNDAY } }), 'cannot attach a document to another ministry');
  const doc = await must('uploadDocument', { token: T, name: 'constitution.pdf', data: PDF, meta: { Title: 'Church constitution', Category: 'Policies', Confidential: 'yes' } });
  const od = await must('openDocument', { token: T, id: doc.id });
  ok(od.data === PDF, 'document stored and opened');
  ok(await refused('openDocument', { token: YT, id: doc.id }), 'confidential document hidden from a ministry leader');
  const v2 = await must('uploadDocument', { token: T, name: 'constitution-v2.pdf', data: PDF, meta: { id: doc.id } });
  ok(Number(v2.version) === 2, 'new version recorded');

  console.log('Activity log');
  const act = (await must('list', { token: T, entity: 'activity' }).catch(() => ({ rows: [] }))).rows;
  const logRows = await get('/__sheet?name=Activity');
  ok(logRows.length > 20 && logRows.some(r => String(r).indexOf('registration_received') !== -1), 'actions are logged (' + logRows.length + ' rows)');
  void act;

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e); console.log(`\n${pass} passed, ${fail} failed (crashed)`); process.exit(1); });
