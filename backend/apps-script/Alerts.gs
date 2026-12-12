/* =====================================================================
 * Alerts: what needs this person's attention right now, for the bell in the Operations Centre.
 * Only things this person is allowed to see and can act on. Each item has a stable key, so the
 * browser can tell new ones from ones already seen, and a link straight to the record.
 * ===================================================================== */

function alerts_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p), me = user.Email, out = [], names = ministryNames_();
  const ago = days => Date.now() - days * 864e5;
  const t = v => { const d = v instanceof Date ? v : new Date(v); return isNaN(d) ? '' : iso_(d); };
  const push = (o) => out.push(Object.assign({ priority: 'normal' }, o));
  const fund = id => id ? (names[id] || id) : GENERAL_FUND;
  const clean = v => String(v === undefined || v === null ? '' : v).replace(/^'/, '');

  // membership registrations from the website
  if (C('applications.review')) {
    readTable_('Applications').filter(a => a.Status === 'Pending').forEach(a => push({ key: 'reg:' + a.AppID, kind: 'registration', icon: 'users', priority: 'high',
      title: 'New member registration', text: clean(a.FirstName) + ' ' + clean(a.Surname) + ' registered online. Review it: approve, link to an existing member, or decline.',
      time: t(a.Created), href: '#/applications/' + a.AppID, action: 'Review' }));
  }
  // bank slips
  const txs = readTable_('BankTransactions');
  if (C('finance.reconcile')) {
    txs.filter(x => x.Status === 'Submitted' && String(x.RecordedBy).toLowerCase() !== me).forEach(x => push({ key: 'slip:' + x.TxID + ':' + t(x.Created), kind: 'slip', icon: 'image', priority: 'high',
      title: (x.Direction === 'Out' ? 'Payment' : 'Deposit') + ' to check: ' + zar_(x.Amount), text: clean(x.DepositedBy) + (x.Direction === 'Out' ? ' paid ' : ' deposited ') + zar_(x.Amount) + ' (' + x.Type + ', ' + fund(x.MinistryID) + ') on ' + ymd_(x.Date) + '. Check the slip against the bank statement.' + (num_(x.Rejected) ? ' The machine rejected ' + zar_(x.Rejected) + '.' : ''),
      time: t(x.Created), href: '#/banking/' + x.TxID, action: 'Check the slip' }));
  }
  txs.filter(x => x.Status === 'Queried' && String(x.RecordedBy).toLowerCase() === me).forEach(x => push({ key: 'query:' + x.TxID + ':' + t(x.VerifiedAt), kind: 'query', icon: 'info', priority: 'high',
    title: 'The treasurer has a question', text: 'About your slip ' + x.TxID + ' (' + zar_(x.Amount) + ', ' + ymd_(x.Date) + '): ' + clean(x.QueryNote), time: t(x.VerifiedAt || x.Created), href: '#/banking/' + x.TxID, action: 'Answer' }));
  if (C('ministry.finance') && !C('finance.view')) {
    const mine = ministriesOf_(user);
    txs.filter(x => x.Status !== 'Reversed' && x.MinistryID && mine.indexOf(String(x.MinistryID)) !== -1 && String(x.RecordedBy).toLowerCase() !== me && day_(x.Created) >= ago(14) && day_(x.Date) >= ago(14))
      .forEach(x => push({ key: 'fund:' + x.TxID, kind: 'fund', icon: 'money', title: fund(x.MinistryID) + ': ' + (x.Direction === 'Out' ? 'money out ' : 'money in ') + zar_(x.Amount),
        text: clean(x.DepositedBy) + ' recorded ' + (x.Direction === 'Out' ? 'a payment' : 'a deposit') + ' for ' + fund(x.MinistryID) + ': ' + x.Type + ', "' + clean(x.Reference) + '".', time: t(x.Created), href: '#/banking/' + x.TxID, action: 'View the slip' }));
  }
  // expenses and claims
  const exps = readTable_('Expenses');
  if (C('expenses.approve')) exps.filter(x => (x.Status === 'Submitted' || x.Status === 'Under review') && String(x.Requester).toLowerCase() !== me).forEach(x => push({ key: 'exp:' + x.ExpenseID + ':' + x.Status, kind: 'expense', icon: 'receipt', priority: 'high',
    title: 'Expense to approve: ' + zar_(x.Amount), text: clean(x.Description) + (x.MinistryID ? ' (' + fund(x.MinistryID) + ')' : '') + ', requested by ' + (namesMap_(user)[String(x.Requester).toLowerCase()] || x.Requester) + '.',
    time: t(x.SubmittedAt || x.Created), href: '#/expenses/' + x.ExpenseID, action: 'Approve or reject' }));
  if (C('expenses.pay')) exps.filter(x => x.Status === 'Approved').forEach(x => push({ key: 'pay:' + x.ExpenseID, kind: 'expense', icon: 'receipt',
    title: 'Approved, ready to pay: ' + zar_(x.Amount), text: clean(x.Description) + '. Pay it and record the payment.', time: t(x.ApprovedAt || x.Created), href: '#/expenses/' + x.ExpenseID, action: 'Pay' }));
  exps.filter(x => String(x.Requester).toLowerCase() === me && ['Approved', 'Rejected', 'Paid'].indexOf(x.Status) !== -1 && day_(x.PaidAt || x.ApprovedAt || x.Updated || x.Created) >= ago(14))
    .forEach(x => push({ key: 'myexp:' + x.ExpenseID + ':' + x.Status, kind: 'expense', icon: x.Status === 'Rejected' ? 'info' : 'check', priority: x.Status === 'Rejected' ? 'high' : 'normal',
      title: 'Your request was ' + x.Status.toLowerCase(), text: clean(x.Description) + ' (' + zar_(x.Amount) + ')' + (x.Status === 'Rejected' ? ': ' + clean(x.RejectReason) : '.'), time: t(x.PaidAt || x.ApprovedAt || x.Updated), href: '#/expenses/' + x.ExpenseID, action: 'Open' }));
  // ministries: new members joining the ministries this person leads
  if (C('ministry.lead') && !C('ministries.view')) {
    const mine = ministriesOf_(user), mem = {}; readTable_('Members').forEach(m => { mem[m.MemberID] = m; });
    readTable_('MinistryMembers').filter(l => mine.indexOf(String(l.MinistryID)) !== -1 && l.Status === 'Active' && day_(l.Created) >= ago(14))
      .forEach(l => push({ key: 'join:' + l.LinkID, kind: 'member', icon: 'user', title: 'New member in ' + fund(l.MinistryID),
        text: (mem[l.MemberID] ? fullName_(mem[l.MemberID]) : l.MemberID) + ' joined ' + fund(l.MinistryID) + '. Welcome them.', time: t(l.Created), href: '#/members/' + l.MemberID, action: 'Open member' }));
  }
  // tasks overdue or due in the next 3 days
  readTable_('Tasks').filter(x => String(x.Owner).toLowerCase() === me && x.Status !== 'Done' && x.Due && day_(x.Due) <= Date.now() + 3 * 864e5)
    .forEach(x => { const late = day_(x.Due) < startOfToday_(); push({ key: 'task:' + x.TaskID + ':' + ymd_(x.Due), kind: 'task', icon: 'checksquare', priority: late ? 'high' : 'normal',
      title: late ? 'Task overdue' : 'Task due soon', text: clean(x.Title) + ' (due ' + ymd_(x.Due) + ').', time: t(x.Due), href: '#/tasks/' + x.TaskID, action: 'Open task' }); });

  out.sort((a, b2) => (a.priority === b2.priority ? 0 : a.priority === 'high' ? -1 : 1) || String(b2.time).localeCompare(String(a.time)));
  return { items: out.slice(0, 40), total: out.length, at: iso_(new Date()) };
}

Object.assign(ACTIONS, { alerts: alerts_ });
