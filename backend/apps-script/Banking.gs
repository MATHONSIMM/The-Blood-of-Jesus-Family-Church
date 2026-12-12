/* =====================================================================
 * Bank deposits and payments with the slip (proof of payment)
 *
 * How the church works: after the service the offering is counted, someone takes it to the bank,
 * and comes back with a deposit slip. Notes the machine rejects stay behind as petty cash.
 * Every bank movement (money in or out) is recorded here by the person who made it:
 * date, who deposited/paid, fund (general church or a ministry), type, reference,
 * the amount typed twice exactly as on the slip, and a photo of the slip.
 * The photo goes to Drive: Church Operations Files/Finance/Bank slips/<Money in|Money out>/<yyyy-mm>.
 * Each fund (the church and each ministry) then has its own balance, and the chairperson and treasurer
 * of a ministry see their own fund and slips. The treasurer checks each slip against the bank statement.
 * ===================================================================== */

const BANK_IN_TYPES = ['Offering', 'Tithes', 'Fundraising', 'Donation', 'Thanksgiving', 'Special contribution', 'Building fund', 'Other money in'];
const BANK_OUT_TYPES = ['Payment', 'Ministry claim', 'Utilities', 'Transport', 'Catering', 'Equipment', 'Bank charges', 'Other money out'];
const BANK_STATUSES = ['Submitted', 'Verified', 'Queried', 'Reversed'];
const BANK_IN_CATEGORY = { 'Offering': 'Offerings', 'Tithes': 'Tithes', 'Fundraising': 'Fundraising', 'Donation': 'Donations', 'Thanksgiving': 'Thanksgiving',
  'Special contribution': 'Special contributions', 'Building fund': 'Building fund', 'Other money in': 'Other income' };
const BANK_OUT_CATEGORY = { 'Payment': 'Other expenses', 'Ministry claim': 'Ministry activities', 'Utilities': 'Utilities', 'Transport': 'Transport', 'Catering': 'Catering',
  'Equipment': 'Equipment', 'Bank charges': 'Bank charges', 'Other money out': 'Other expenses' };
const GENERAL_FUND = 'General church';

ENTITIES.banking = { tab: 'BankTransactions', id: 'TxID', prefix: 'TX-', view: ['finance.view', 'banking.record', 'ministry.finance'], edit: 'finance.reconcile',
  title: r => r.TxID + ' ' + (r.Direction === 'Out' ? 'out ' : 'in ') + zar_(r.Amount),
  scope: u => can_(u, 'finance.view') ? null : (mins => r => String(r.RecordedBy).toLowerCase() === u.Email || (can_(u, 'ministry.finance') && !!r.MinistryID && mins.indexOf(String(r.MinistryID)) !== -1))(ministriesOf_(u)),
  fields: { Date: ['date', { req: 1, lock: 1 }], Direction: ['enum', { opts: ['In', 'Out'], lock: 1 }], Type: ['text', { lock: 1 }], MinistryID: ['ref', { to: 'ministries', lock: 1 }],
    Amount: ['money', { req: 1, lock: 1 }], DepositedBy: ['text', { max: 80, lock: 1 }], Reference: ['text', { max: 80 }], Description: ['long', { max: 500 }] } };

function bankFundName_(ministryId, names) { return ministryId ? (names[ministryId] || ministryId) : GENERAL_FUND; }
function ministryNames_() { const m = {}; readTable_('Ministries').forEach(x => { m[x.MinistryID] = String(x.Name).replace(/^'/, ''); }); return m; }
function cents_(v) { return Math.round(Number(String(v === undefined || v === null ? '' : v).replace(/[\s,R]/g, '')) * 100); }

/** Record one bank deposit or payment, with the slip. b.tx = fields, b.name + b.data = the slip file. */
function recordBankTx_(b) {
  const user = requirePerm_(b.token, 'banking.record');
  const d = b.tx || {};
  const dir = d.Direction === 'Out' ? 'Out' : d.Direction === 'In' ? 'In' : '';
  if (!dir) throw userError_('Choose money in (a deposit) or money out (a payment).');
  const date = cleanField_('Date', ['date', { req: 1 }], d.Date);
  if (day_(date) > startOfToday_() + 86400000) throw userError_('The date cannot be in the future.');
  const types = dir === 'In' ? BANK_IN_TYPES : BANK_OUT_TYPES;
  if (types.indexOf(String(d.Type)) === -1) throw userError_('Choose what the money was for.');
  let ministry = String(d.MinistryID || '');
  if (ministry) { const m = readTable_('Ministries').find(x => x.MinistryID === ministry); if (!m) throw userError_('Choose the ministry from the list.'); }
  const amtC = cents_(d.Amount), confC = cents_(d.AmountConfirm);
  if (!(amtC > 0)) throw userError_('Enter the amount on the slip.');
  if (amtC !== confC) throw userError_('The two amounts do not match. Type the amount exactly as it appears on the slip, twice.');
  if (d.SlipMatches !== true && d.SlipMatches !== 'yes') throw userError_('Confirm that the amount matches the slip.');
  let rejC = 0, rejNote = '';
  if (dir === 'In' && d.Rejected !== '' && d.Rejected !== undefined && d.Rejected !== null) {
    rejC = cents_(d.Rejected);
    if (!(rejC >= 0)) throw userError_('Check the amount the machine rejected.');
    rejNote = safe_(String(d.RejectNote || ''), 300);
    if (rejC > 0 && !rejNote.replace(/^'/, '').trim()) throw userError_('Say what happened to the rejected notes (for example: kept as petty cash by the treasurer).');
  }
  const by = safe_(String(d.DepositedBy || '').trim(), 80);
  if (by.replace(/^'/, '').trim().split(/\s+/).length < 2) throw userError_('Write the full name (name and surname) of the person who ' + (dir === 'In' ? 'deposited' : 'paid') + ' the money.');
  const ref = safe_(String(d.Reference || '').trim(), 80);
  if (!ref.replace(/^'/, '')) throw userError_('Enter the reference used on the slip (for example: Offering 7 Dec, or Youth fundraising).');
  const up = checkUpload_(b, PROOF_EXT); // the slip is mandatory
  const amount = amtC / 100, rejected = rejC / 100;
  if (!b.confirmDuplicate) {
    const dup = readTable_('BankTransactions').find(t => t.Status !== 'Reversed' && ymd_(t.Date) === date && t.Direction === dir && cents_(t.Amount) === amtC && String(t.MinistryID || '') === ministry);
    if (dup) throw userError_('A slip for ' + zar_(amount) + ' on ' + date + ' is already recorded (' + dup.TxID + '). If this is a different slip, tick "This is a different slip" and save again.', 'duplicate');
  }
  const names = ministryNames_(), fund = bankFundName_(ministry, names);
  const id = nextId_('TX-'), now = new Date();
  // the slip, named so it can be found in Drive without the system
  const root = subfolder_(subfolder_(filesRoot_(), 'Finance'), 'Bank slips');
  const folder = subfolder_(subfolder_(root, dir === 'In' ? 'Money in' : 'Money out'), date.slice(0, 7));
  const fname = (date + ' ' + d.Type + ' ' + fund + ' R' + amount.toFixed(2) + ' ' + id + '.' + up.ext).replace(/[\\/:*?"<>|]+/g, ' ');
  const f = folder.createFile(Utilities.newBlob(up.bytes, mimeOf_(up.ext), fname));
  f.setDescription('Bank slip ' + id + ' (' + (dir === 'In' ? 'money in' : 'money out') + ', ' + d.Type + ', ' + fund + ', ' + zar_(amount) + '), slip date ' + date + ', uploaded ' + iso_(now) + ' by ' + user.Email + '. Reference: ' + ref.replace(/^'/, ''));
  // the books: money in → bank (+ petty cash for rejected notes) / income; money out → expense / bank
  const lines = dir === 'In'
    ? [{ a: ACC_BANK, dr: amount, cr: 0 }].concat(rejected ? [{ a: ACC_CASH, dr: rejected, cr: 0 }] : []).concat([{ a: accountFor_(BANK_IN_CATEGORY[d.Type], 'Income'), dr: 0, cr: amount + rejected }])
    : [{ a: accountFor_(BANK_OUT_CATEGORY[d.Type], 'Expense'), dr: amount, cr: 0 }, { a: ACC_BANK, dr: 0, cr: amount }];
  const je = postJournal_({ date, source: id, description: (dir === 'In' ? 'Deposit: ' : 'Payment: ') + d.Type + ' (' + fund + '), ' + ref.replace(/^'/, ''), lines, demo: d.Demo === 'yes' && typeof BROWSER_DEMO_ !== 'undefined' ? 'yes' : '' }, user);
  const vals = { TxID: id, Created: now, Date: date, Direction: dir, Type: d.Type, MinistryID: ministry, Amount: amount, Rejected: rejected || '', Counted: dir === 'In' ? amount + rejected : '',
    RejectNote: rejNote, DepositedBy: by, Reference: ref, Description: safe_(String(d.Description || ''), 500), BankAccount: safe_(String(d.BankAccount || setting_('bank_name') || 'Main account'), 80),
    ProofFileID: f.getId(), ProofName: fname, ProofUploadedAt: now, Status: 'Submitted', RecordedBy: user.Email, JournalID: je };
  withLock_(() => sheet_('BankTransactions').appendRow(TABS.BankTransactions.map(h => h in vals ? vals[h] : '')));
  log_(user.Email, dir === 'In' ? 'bank_deposit_recorded' : 'bank_payment_recorded', id, zar_(amount) + ' ' + d.Type + ' ' + fund + (rejected ? ', rejected ' + zar_(rejected) : ''));
  try {
    const to = readTable_('Users').filter(u => u.Email !== user.Email && u.Status !== 'disabled' && can_(u, 'finance.reconcile')).map(u => u.Email);
    if (to.length) sendMail_(to.join(','), 'New bank slip to check: ' + zar_(amount) + ' ' + (dir === 'In' ? 'in' : 'out') + ' (' + fund + ')',
      `<p>${esc_(by.replace(/^'/, ''))} recorded ${dir === 'In' ? 'a deposit' : 'a payment'} of <b>${esc_(zar_(amount))}</b> on ${esc_(date)} for ${esc_(fund)} (${esc_(d.Type)}), reference "${esc_(ref.replace(/^'/, ''))}".${rejected ? ' The machine rejected ' + esc_(zar_(rejected)) + ' (petty cash).' : ''}</p><p>Open ${esc_(id)} in the Church Operations Centre to check the slip against the bank statement.</p>`);
  } catch (x) { /* recorded either way */ }
  return { id, journal: je, file: fname };
}

/** Treasurer checks a slip against the bank statement: Verified, or Queried with a note. The recorder can answer a query. */
function bankTxAction_(b) {
  const user = requireUser_(b.token);
  const e = entity_('banking'), t = mustFindScoped_(user, e, b.id);
  const to = String(b.to || ''), note = safe_(String(b.note || ''), 500);
  if (t.Status === 'Reversed') throw userError_('This slip was reversed.');
  if (to === 'Verified' || to === 'Queried') {
    if (!can_(user, 'finance.reconcile')) throw userError_('Only the treasurer checks slips against the bank statement.', 'forbidden');
    if (String(t.RecordedBy).toLowerCase() === user.Email) throw userError_('Someone else must check a slip you recorded.');
    if (to === 'Queried' && !note.replace(/^'/, '').trim()) throw userError_('Say what is wrong, so the person who recorded it can fix it.');
    writeCells_(e, t.TxID, { Status: to, VerifiedBy: user.Email, VerifiedAt: new Date(), QueryNote: to === 'Queried' ? note : t.QueryNote });
    log_(user.Email, to === 'Verified' ? 'bank_slip_verified' : 'bank_slip_queried', t.TxID, note.replace(/^'/, ''));
    if (to === 'Queried') { try { sendMail_(String(t.RecordedBy), 'Question about bank slip ' + t.TxID, `<p>The treasurer has a question about ${esc_(t.TxID)} (${esc_(zar_(t.Amount))} on ${esc_(ymd_(t.Date))}):</p><p>${esc_(note.replace(/^'/, ''))}</p>`); } catch (x) { /* logged */ } }
    return { status: to };
  }
  if (to === 'Submitted') {
    if (t.Status !== 'Queried') throw userError_('Only a queried slip can be sent back.');
    if (String(t.RecordedBy).toLowerCase() !== user.Email && !can_(user, 'finance.reconcile')) throw userError_('You do not have access to do this.', 'forbidden');
    if (!note.replace(/^'/, '').trim()) throw userError_('Answer the question before sending it back.');
    writeCells_(e, t.TxID, { Status: 'Submitted', QueryNote: String(t.QueryNote).replace(/^'/, '') + ' | Answer: ' + note.replace(/^'/, '') });
    log_(user.Email, 'bank_slip_answered', t.TxID, note.replace(/^'/, ''));
    return { status: 'Submitted' };
  }
  throw userError_('Unknown step.');
}

/** A slip recorded wrongly is reversed (never deleted): mirror journal entry, status Reversed. Then record it again correctly. */
function reverseBankTx_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const reason = safe_(String(b.reason || ''), 200); if (!reason.replace(/^'/, '').trim()) throw userError_('Give a reason for the reversal.');
  const e = entity_('banking'), t = mustFind_(e, b.id);
  if (t.Status === 'Reversed') throw userError_('Already reversed.');
  if (t.JournalID) { const j = findRow_(entity_('journal'), t.JournalID); if (j && j.Status === 'Posted') reverseJournal_(t.JournalID, reason, user); }
  writeCells_(e, t.TxID, { Status: 'Reversed', QueryNote: 'Reversed: ' + reason.replace(/^'/, '') });
  log_(user.Email, 'bank_slip_reversed', t.TxID, reason.replace(/^'/, ''));
  return { status: 'Reversed' };
}

/** Which funds may this person see? finance.view: the church and every ministry; ministry.finance: their own ministries. */
function visibleFunds_(user) {
  const names = ministryNames_();
  if (can_(user, 'finance.view')) return { all: true, ids: [''].concat(readTable_('Ministries').filter(m => m.Status !== 'Paused').map(m => m.MinistryID)), names };
  if (can_(user, 'ministry.finance')) return { all: false, ids: ministriesOf_(user).filter(id => names[id]), names };
  return { all: false, ids: [], names };
}
/** Balance per fund from the bank slips: money in minus money out (reversed slips excluded). */
function fundBalances_(b) {
  const user = requireUser_(b.token);
  const vis = visibleFunds_(user);
  if (!vis.ids.length && !can_(user, 'banking.record')) throw userError_('You do not have access to this.', 'forbidden');
  const colors = {}; readTable_('Ministries').forEach(m => { colors[m.MinistryID] = m.Color; });
  const now = new Date(), months = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); months.push({ key: ymd_(d).slice(0, 7), label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] }); }
  const funds = {};
  vis.ids.forEach(id => { funds[id] = { id, name: bankFundName_(id, vis.names), color: id ? colors[id] || '' : '#b91c1c', moneyIn: 0, moneyOut: 0, pettyCash: 0, pending: 0, queried: 0, count: 0, last: '', byType: {}, months: months.map(m => ({ label: m.label, key: m.key, moneyIn: 0, moneyOut: 0 })) }; });
  readTable_('BankTransactions').forEach(t => {
    if (t.Status === 'Reversed') return;
    const id = String(t.MinistryID || ''), f = funds[id]; if (!f) return;
    const amt = num_(t.Amount), date = ymd_(t.Date);
    if (t.Direction === 'Out') f.moneyOut += amt; else { f.moneyIn += amt; f.pettyCash += num_(t.Rejected); }
    if (t.Status === 'Submitted') f.pending += amt; if (t.Status === 'Queried') f.queried += 1;
    f.count++; if (date > f.last) f.last = date;
    const k = (t.Direction === 'Out' ? 'Out: ' : 'In: ') + t.Type; f.byType[k] = (f.byType[k] || 0) + amt;
    const mo = f.months.find(m => m.key === date.slice(0, 7)); if (mo) { if (t.Direction === 'Out') mo.moneyOut += amt; else mo.moneyIn += amt; }
  });
  const list = vis.ids.map(id => funds[id]).map(f => Object.assign(f, { balance: Math.round((f.moneyIn - f.moneyOut) * 100) / 100, moneyIn: Math.round(f.moneyIn * 100) / 100, moneyOut: Math.round(f.moneyOut * 100) / 100 }));
  const total = vis.all ? list.reduce((s, f) => s + f.balance, 0) : null;
  return { funds: list, total: total === null ? null : Math.round(total * 100) / 100, all: vis.all, inTypes: BANK_IN_TYPES, outTypes: BANK_OUT_TYPES };
}

Object.assign(ACTIONS, {
  recordBankTx: recordBankTx_,
  bankTxAction: bankTxAction_,
  reverseBankTx: reverseBankTx_,
  fundBalances: fundBalances_,
});
