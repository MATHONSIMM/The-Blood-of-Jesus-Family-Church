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

  console.log('Bank slips (deposits and payments with the slip)');
  const JPG = Buffer.from('ffd8ffe000104a46494600010100000100010000ffd9', 'hex').toString('base64');
  await must('saveUser', { token: T, email: 'counter@example.com', name: 'Offering Counter', profiles: ['deposit_recorder'], tempPassword: 'Temp-pass-123' });
  ok(await refused('saveUser', { token: T, email: 'ytreas@example.com', name: 'Youth Treasurer', profiles: ['ministry_treasurer'], tempPassword: 'Temp-pass-123' }), 'ministry treasurer needs a ministry');
  await must('saveUser', { token: T, email: 'ytreas@example.com', name: 'Youth Treasurer', profiles: ['ministry_treasurer'], ministries: [YOUTH], tempPassword: 'Temp-pass-123' });
  const CT = await firstSignIn('counter@example.com', 'Temp-pass-123', 'Count-own-pass-77');
  const YTT = await firstSignIn('ytreas@example.com', 'Temp-pass-123', 'Ytrea-own-pass-77');
  const slip = (tx, extra) => Object.assign({ name: 'slip.jpg', data: JPG, tx: Object.assign({ Direction: 'In', Date: '2026-12-06', Type: 'Offering', MinistryID: '', DepositedBy: 'Sipho Mokoena', Amount: 1530, AmountConfirm: 1530, Reference: 'Offering 6 Dec', SlipMatches: true }, tx) }, extra || {});
  ok(await refused('recordBankTx', Object.assign({ token: YT }, slip({}))), 'a ministry leader without recording access cannot record slips');
  ok((await refused('recordBankTx', Object.assign({ token: CT }, slip({ AmountConfirm: 1480 })))) .indexOf('do not match') !== -1, 'the two amounts must match');
  ok(await refused('recordBankTx', Object.assign({ token: CT }, slip({}, { data: '' }))), 'the slip photo is mandatory');
  ok(await refused('recordBankTx', Object.assign({ token: CT }, slip({ SlipMatches: false }))), 'must confirm the amount matches the slip');
  ok(await refused('recordBankTx', Object.assign({ token: CT }, slip({ DepositedBy: 'Sipho' }))), 'full name of who deposited is required');
  ok(await refused('recordBankTx', Object.assign({ token: CT }, slip({ Rejected: 50 }))), 'rejected notes need a note');
  ok(await refused('recordBankTx', Object.assign({ token: CT }, slip({ Date: '2099-01-01' }))), 'no future dates');
  ok(await refused('recordBankTx', Object.assign({ token: CT }, slip({}, { name: 'slip.png' }))), 'file contents must match the type');
  const s1 = await must('recordBankTx', Object.assign({ token: CT }, slip({ Rejected: 50, RejectNote: 'Kept by the treasurer as petty cash' })));
  ok(/^TX-/.test(s1.id) && /Offering General church R1530\.00/.test(s1.file), 'offering deposit saved with the slip named by date, type, fund and amount (' + s1.file + ')');
  const dupe = await call('recordBankTx', Object.assign({ token: CT }, slip({})));
  ok(!dupe.ok && dupe.code === 'duplicate', 'the same slip twice is caught');
  const s1r = (await must('get', { token: TT, entity: 'banking', id: s1.id })).record;
  ok(s1r.Status === 'Submitted' && Number(s1r.Counted) === 1580 && Number(s1r.Rejected) === 50, 'counted R1580 = deposited R1530 + rejected R50');
  const j1 = (await must('get', { token: TT, entity: 'journal', id: s1.journal })).record;
  ok(j1.LinesList.some(l => l.a === '1000' && l.dr === 50) && j1.LinesList.some(l => l.a === '1010' && l.dr === 1530) && Number(j1.Credit) === 1580, 'books: bank R1530 + petty cash R50 / offerings R1580');
  const s2 = await must('recordBankTx', Object.assign({ token: YTT }, slip({ MinistryID: YOUTH, Type: 'Fundraising', Amount: 2400, AmountConfirm: 2400, Reference: 'Youth fundraising fun day', DepositedBy: 'Kabelo Mathebula' })));
  const s3 = await must('recordBankTx', Object.assign({ token: TT }, slip({ Direction: 'Out', MinistryID: YOUTH, Type: 'Ministry claim', Amount: 650, AmountConfirm: 650, Reference: 'Youth night snacks', DepositedBy: 'Church Treasurer' })));
  const s4 = await must('recordBankTx', Object.assign({ token: CT }, slip({ MinistryID: SUNDAY, Type: 'Donation', Amount: 300, AmountConfirm: 300, Reference: 'Sunday School donation' })));
  ok(!!(s2.id && s3.id && s4.id), 'youth fundraising in, youth claim out, Sunday School donation recorded');
  const cl = (await must('list', { token: CT, entity: 'banking' })).rows;
  ok(cl.length >= 2 && cl.every(t => t.RecordedBy === 'counter@example.com'), 'the counter sees only the slips they recorded (' + cl.length + ')');
  const yl = (await must('list', { token: YT, entity: 'banking' })).rows;
  ok(yl.length > 0 && yl.every(t => t.MinistryID === YOUTH), 'youth chairperson sees only Youth Ministry slips (' + yl.length + ')');
  ok((await refused('get', { token: YT, entity: 'banking', id: s4.id })) === 'That record no longer exists.', 'youth chairperson cannot open a Sunday School slip');
  ok((await refused('get', { token: YT, entity: 'banking', id: s1.id })) === 'That record no longer exists.', 'youth chairperson cannot open the general offering');
  const yslip = await must('openProof', { token: YT, kind: 'banking', id: s2.id });
  ok(yslip.data === JPG, 'youth chairperson can view the youth slip photo');
  const yfb = await must('fundBalances', { token: YT });
  ok(yfb.funds.length === 1 && yfb.funds[0].id === YOUTH && yfb.total === null, 'youth chairperson sees only the Youth fund');
  const yf = yfb.funds[0];
  ok(Math.round((yf.moneyIn - yf.moneyOut) * 100) === Math.round(yf.balance * 100) && yf.moneyIn >= 2400 && yf.moneyOut >= 650, 'youth balance = in − out (' + yf.balance + ')');
  const ys = await must('ministryStats', { token: YT, id: YOUTH });
  ok(ys.fund && ys.fund.balance === yf.balance && ys.fund.recent.length > 0, 'youth ministry dashboard shows its money and recent slips');
  const tfb = await must('fundBalances', { token: TT });
  ok(tfb.all && tfb.funds.length === 7 && Math.round(tfb.funds.reduce((s, f) => s + f.balance, 0) * 100) === Math.round(tfb.total * 100), 'treasurer sees all funds; church total = sum of funds');
  ok(await refused('fundBalances', { token: T }), 'system administrator does not see the money');
  ok(await refused('list', { token: T, entity: 'banking' }), 'system administrator cannot list slips');
  ok(await refused('save', { token: TT, entity: 'banking', data: { Date: '2026-12-01', Amount: 5 } }), 'slips are only created with the slip photo');
  ok(await refused('save', { token: TT, entity: 'banking', data: { id: s1.id, Amount: 1 } }), 'amount cannot be changed after saving');
  await must('save', { token: TT, entity: 'banking', data: { id: s1.id, Reference: 'Offering Sunday 6 Dec' } });
  ok(await refused('remove', { token: TT, entity: 'banking', id: s1.id }), 'slips are never deleted');
  ok(await refused('bankTxAction', { token: TT, id: s3.id, to: 'Verified' }), 'treasurer cannot check a slip they recorded');
  ok(await refused('bankTxAction', { token: OT, id: s1.id, to: 'Verified' }), 'finance officer cannot verify');
  ok(await refused('bankTxAction', { token: TT, id: s1.id, to: 'Queried' }), 'a question needs text');
  await must('bankTxAction', { token: TT, id: s1.id, to: 'Queried', note: 'The photo is blurry' });
  ok((await get('/__mail')).slice(-1)[0].to === 'counter@example.com', 'the counter is emailed the question');
  ok(await refused('attachProof', { token: CT, kind: 'banking', id: s4.id, name: 'new.jpg', data: JPG }), 'new photo only while queried');
  await must('attachProof', { token: CT, kind: 'banking', id: s1.id, name: 'clearer.jpg', data: JPG });
  await must('bankTxAction', { token: CT, id: s1.id, to: 'Submitted', note: 'Clearer photo uploaded' });
  await must('bankTxAction', { token: TT, id: s1.id, to: 'Verified' });
  ok((await must('get', { token: TT, entity: 'banking', id: s1.id })).record.Status === 'Verified', 'query answered, then verified');
  ok(await refused('reverseBankTx', { token: OT, id: s4.id, reason: 'wrong fund' }), 'finance officer cannot reverse');
  await must('reverseBankTx', { token: TT, id: s4.id, reason: 'Recorded under the wrong ministry' });
  const tfb2 = await must('fundBalances', { token: TT });
  const sund = f => f.funds.find(x => x.id === SUNDAY).balance;
  ok(Math.round((sund(tfb) - sund(tfb2)) * 100) === 30000, 'reversal removes it from the Sunday School balance');
  const s5 = await must('recordBankTx', Object.assign({ token: CT }, slip({ MinistryID: SUNDAY, Type: 'Donation', Amount: 300, AmountConfirm: 300, Reference: 'Sunday School donation' })));
  ok(!!s5.id, 'after a reversal the same slip can be recorded again correctly');

  console.log('The bell: what needs each person');
  const s6 = await must('recordBankTx', Object.assign({ token: CT }, slip({ Amount: 777, AmountConfirm: 777, Reference: 'Offering bell test', Date: '2026-12-05' })));
  let al = await must('alerts', { token: TT });
  ok(al.items.some(i => i.href === '#/banking/' + s6.id && i.kind === 'slip'), 'treasurer is alerted to the new slip to check');
  ok(!(await must('alerts', { token: CT })).items.some(i => i.kind === 'slip'), 'the counter is not asked to check their own slip');
  await must('bankTxAction', { token: TT, id: s6.id, to: 'Queried', note: 'Which service was this?' });
  al = await must('alerts', { token: CT });
  ok(al.items.some(i => i.kind === 'query' && i.href === '#/banking/' + s6.id), 'the counter is alerted to the treasurer\'s question');
  ok(!(await must('alerts', { token: TT })).items.some(i => i.href === '#/banking/' + s6.id), 'a queried slip leaves the treasurer\'s list');
  const yal = await must('alerts', { token: YT });
  ok(yal.items.some(i => i.kind === 'fund' && /Youth/.test(i.title)), 'youth chairperson is alerted to money recorded for the youth');
  ok(!yal.items.some(i => i.kind === 'slip' || i.kind === 'registration'), 'youth chairperson gets no treasurer or registration alerts');
  const ex2 = await must('save', { token: YT, entity: 'expenses', data: { Date: '2026-12-08', Category: 'Transport', Amount: 300, Description: 'Bell test taxi', MinistryID: YOUTH } });
  await must('expenseAction', { token: YT, id: ex2.id, to: 'Submitted' });
  ok((await must('alerts', { token: TT })).items.some(i => i.href === '#/expenses/' + ex2.id && i.kind === 'expense'), 'treasurer is alerted to the expense to approve');
  const reg2 = await must('submitRegistration', { data: { FirstName: 'Bell', Surname: 'Tester', DOB: '1990-01-01', Gender: 'Male', Phone: '0715550000', Consent: true } });
  ok((await must('alerts', { token: T })).items.some(i => i.href === '#/applications/' + reg2.ref), 'registration reviewers are alerted to the new member registration');
  ok(!(await must('alerts', { token: T })).items.some(i => i.kind === 'slip' || i.kind === 'expense'), 'the system administrator gets no money alerts');

  console.log('Trial balance and reports');
  const rep = await must('report', { token: TT, from: '2026-01-01', to: '2026-12-31' });
  const trial = rep.sections.find(s => s.id === 'trial');
  const tot = trial.totals;
  ok(trial && Math.round(tot[1] * 100) === Math.round(tot[2] * 100), 'trial balance: debits equal credits (' + tot[1] + ')');
  const yrep = await must('report', { token: YT, from: '2026-01-01', to: '2026-12-31' });
  ok(!yrep.sections.some(s => ['income', 'expenses', 'banking', 'trial', 'budget'].indexOf(s.id) !== -1), 'youth report has no finance sections');
  ok(['funds', 'slips', 'slipTypes', 'cashflow'].every(id => rep.sections.some(x => x.id === id)), 'treasurer report has fund, monthly slip and cash-flow sections');
  const yf2 = yrep.sections.find(x => x.id === 'funds');
  ok(yf2 && yf2.rows.length === 1 && /Youth/.test(yf2.rows[0][0]), 'youth report shows only the Youth fund');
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
