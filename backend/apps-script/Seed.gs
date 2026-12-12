/**
 * Setup, the Sheet menu and SAMPLE data.
 *
 * loadDemo_(): invented sample members, ministries, finance and events for demonstrations and training. Every sample
 *   row has Demo = yes and the app labels it "Sample", so removeDemo_() deletes it all before real data is loaded.
 *   No sample record is a real person. Never load sample data into the live church system once real records exist.
 */

function setup() {
  Object.keys(TABS).forEach(name => {
    const sh = sheet_(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#7f1d1d').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  const props = PropertiesService.getScriptProperties();
  const me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!props.getProperty('OWNER_EMAIL') && me) props.setProperty('OWNER_EMAIL', me);
  if (!props.getProperty('SITE_URL')) props.setProperty('SITE_URL', 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church');
  pepper_();
  dataKey_();
  churchSetup_();
  const owner = props.getProperty('OWNER_EMAIL');
  if (owner) upsertUser_(owner, { provider: 'owner', name: 'Owner' });
  ['Sessions', 'Codes', 'Counters'].forEach(n => { try { sheet_(n).hideSheet(); } catch (e) { /* mock */ } });
  log_(me || 'setup', 'setup', 'Operations Centre', 'v' + APP.version);
  try { MailApp.getRemainingDailyQuota(); } catch (e) { /* asks for the email permission during setup */ }
  return 'Setup complete. Owner (system owner): ' + owner + '. Next: run setupFolders once, then open the Operations Centre sign-in page and use "Forgot or set password" with this email.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Church Admin')
    .addItem('Run setup', 'menuSetup_')
    .addItem('Create Drive folders', 'setupFolders')
    .addItem('Set website address', 'menuSiteUrl_')
    .addSeparator()
    .addItem('Rotate data-encryption key', 'menuRotateKey_')
    .addSeparator()
    .addItem('Load sample data (training only)', 'menuLoadDemo_')
    .addItem('Remove sample data', 'menuRemoveDemo_')
    .addToUi();
}
function menuSetup_() { SpreadsheetApp.getUi().alert(setup()); }
function menuLoadDemo_() {
  const ui = SpreadsheetApp.getUi();
  if (readTable_('Members').some(m => m.Demo !== 'yes')) { ui.alert('Real members are already loaded, so sample data is not added to this system.'); return; }
  ui.alert(loadDemo_());
}
function menuRemoveDemo_() { SpreadsheetApp.getUi().alert(removeDemo_()); }
function menuRotateKey_() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Rotate the data-encryption key?', 'Stored secrets are re-encrypted with a new key.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  ui.alert('Done. Now using key version ' + rotateDataKey_() + '.');
}
function menuSiteUrl_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Website address', 'Used for links in emails, e.g. https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && r.getResponseText().trim()) { PropertiesService.getScriptProperties().setProperty('SITE_URL', r.getResponseText().trim()); ui.alert('Saved.'); }
}

/* ---------- helpers that write rows directly (no session needed) ---------- */

function seedRow_(entity, data) {
  const e = entity_(entity);
  const id = e.prefix ? nextId_(e.prefix) : data[e.id];
  const now = new Date();
  const row = TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' ? (data.Created || now) : h === 'Updated' ? now : data[h] !== undefined ? data[h] : ''));
  withLock_(() => sheet_(e.tab).appendRow(row));
  return id;
}

/* ---------- sample data (clearly marked, removable) ---------- */

const SAMPLE_FIRST_F = ['Nomsa', 'Thandeka', 'Lerato', 'Palesa', 'Zanele', 'Naledi', 'Busisiwe', 'Ayanda', 'Refilwe', 'Nokuthula', 'Kgomotso', 'Lindiwe', 'Mpho', 'Sibongile', 'Tshepiso', 'Grace', 'Faith', 'Precious', 'Hope', 'Mercy'];
const SAMPLE_FIRST_M = ['Thabo', 'Sipho', 'Mandla', 'Bongani', 'Tshepo', 'Kagiso', 'Lwazi', 'Sibusiso', 'Themba', 'Kabelo', 'Musa', 'Vusi', 'Lethabo', 'Siyabonga', 'Neo', 'Blessing', 'Gift', 'Joseph', 'Daniel', 'Samuel'];
const SAMPLE_SURNAMES = ['Mokoena', 'Dlamini', 'Nkosi', 'Mathebula', 'Khumalo', 'Ndlovu', 'Mahlangu', 'Mthembu', 'Molefe', 'Sithole', 'Zulu', 'Shabalala', 'Ngwenya', 'Baloyi', 'Maluleke', 'Mabaso', 'Radebe', 'Mazibuko'];

/** Deterministic pseudo-random numbers so the sample looks the same every time. */
function sampleRand_(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }

function loadDemo_(opts) {
  opts = opts || {};
  if (readTable_('Members').some(m => m.Demo === 'yes')) return 'Sample data is already loaded.';
  const R = sampleRand_(20261210), pick = a => a[Math.floor(R() * a.length)], today = new Date();
  const ymdDaysAgo = n => ymd_(new Date(today.getTime() - n * 864e5));
  const dobFor = (minAge, maxAge) => { const age = minAge + Math.floor(R() * (maxAge - minAge + 1)); return ymd_(new Date(today.getFullYear() - age, Math.floor(R() * 12), 1 + Math.floor(R() * 27))); };
  const staff = Object.assign({ pastor: '', treasurer: '', youth: '', counter: '' }, opts.staff || {});
  // ministries
  const M = {};
  [['Youth Ministry', 'Young people growing in faith, purpose and careers.', '#dc2626', 13, 35, staff.youth], ['Marriage Council', 'Building strong marriages and families.', '#d97706', 18, 99, ''],
    ['Singers / Choir', 'Worship in song at services and events.', '#7c3aed', 12, 99, ''], ['Sunday School', 'Children learning God\'s word.', '#16a34a', 3, 12, ''],
    ['Music Department', 'Musicians and sound for every service.', '#0891b2', 14, 99, ''], ['Media Department', 'Livestream, photos and social media.', '#db2777', 14, 99, '']]
    .forEach(m => { M[m[0]] = seedRow_('ministries', { Name: m[0], Description: m[1], Color: m[2], MinAge: m[3], MaxAge: m[4], Leader: m[5], Status: 'Active', Demo: 'yes' }); });
  // members: families with children, youth, adults and seniors
  const members = [];
  const addMember = (first, sur, gender, dob, extra) => {
    const age = ageOf_(dob), adult = age >= 18;
    const edu = age < 18 ? 'Still at school' : pick(['Matric', 'Matric', 'Certificate', 'Diploma', 'Degree', 'Honours', 'High school (no matric)', 'Masters']);
    const emp = age < 18 ? 'Student' : age >= 63 ? 'Retired' : age < 23 && R() < 0.5 ? 'Student' : pick(['Employed', 'Employed', 'Employed', 'Self-employed', 'Unemployed', 'Unemployed']);
    const id = seedRow_('members', Object.assign({ FirstName: first, Surname: sur, Gender: gender, DOB: dob, Status: 'Active', Joined: ymdDaysAgo(Math.floor(R() * 900)),
      Phone: adult ? "'07" + Math.floor(10000000 + R() * 89999999) : '', Email: adult && R() < 0.6 ? (first + '.' + sur).toLowerCase() + '@example.com' : '',
      MaritalStatus: age < 22 ? 'Single' : pick(['Single', 'Married', 'Married', 'Married', 'Widowed', 'Divorced']), Education: edu, Employment: emp,
      JobSeeking: emp === 'Unemployed' ? 'Yes' : age >= 18 && emp === 'Student' && R() < 0.4 ? 'Yes' : 'No', Occupation: emp === 'Employed' ? pick(['Teacher', 'Nurse', 'Accountant', 'Electrician', 'Sales consultant', 'Driver', 'Administrator', 'Engineer']) : '',
      SupportInterests: emp === 'Unemployed' ? 'Job opportunities,Career guidance' : age >= 16 && age <= 25 ? pick(['Bursaries,Mentorship', 'Career guidance', 'Education support', '']) : '',
      Consent: 'yes', Demo: 'yes' }, extra || {}));
    members.push({ id, age, gender });
    return id;
  };
  for (let f = 0; f < 14; f++) {
    const sur = pick(SAMPLE_SURNAMES);
    const dad = addMember(pick(SAMPLE_FIRST_M), sur, 'Male', dobFor(30, 58), { MaritalStatus: 'Married' });
    const mom = addMember(pick(SAMPLE_FIRST_F), sur, 'Female', dobFor(28, 55), { MaritalStatus: 'Married' });
    linkFamily_(dad, mom, 'Spouse', 'yes');
    const kids = 1 + Math.floor(R() * 3);
    for (let k = 0; k < kids; k++) { const g = R() < 0.5 ? 'Female' : 'Male'; const kid = addMember(pick(g === 'Female' ? SAMPLE_FIRST_F : SAMPLE_FIRST_M), sur, g, dobFor(3, 17)); linkFamily_(mom, kid, 'Parent', 'yes'); linkFamily_(dad, kid, 'Parent', 'yes'); }
  }
  for (let i = 0; i < 30; i++) { const g = R() < 0.55 ? 'Female' : 'Male'; addMember(pick(g === 'Female' ? SAMPLE_FIRST_F : SAMPLE_FIRST_M), pick(SAMPLE_SURNAMES), g, i < 16 ? dobFor(18, 34) : dobFor(36, 82)); }
  // ministry memberships by age and interest
  const link = (mid, mem, role, joinedDaysAgo) => seedRow_('ministryMembers', { MinistryID: mid, MemberID: mem, Role: role || 'Member', Status: 'Active', Joined: ymdDaysAgo(joinedDaysAgo === undefined ? Math.floor(R() * 600) : joinedDaysAgo), Demo: 'yes' });
  members.forEach(m => {
    if (m.age >= 3 && m.age <= 12) link(M['Sunday School'], m.id);
    if (m.age >= 13 && m.age <= 35 && R() < 0.85) link(M['Youth Ministry'], m.id, 'Member', R() < 0.2 ? Math.floor(R() * 25) : undefined);
    if (m.age >= 25 && R() < 0.35) link(M['Marriage Council'], m.id);
    if (m.age >= 12 && R() < 0.22) link(M['Singers / Choir'], m.id);
    if (m.age >= 15 && R() < 0.12) link(M['Music Department'], m.id);
    if (m.age >= 15 && m.age <= 40 && R() < 0.12) link(M['Media Department'], m.id);
  });
  const youth = members.filter(m => m.age >= 20 && m.age <= 34);
  if (youth[0]) { const l = readTable_('MinistryMembers').find(x => x.MinistryID === M['Youth Ministry'] && x.MemberID === youth[0].id); if (l) writeCell_(entity_('ministryMembers'), l.LinkID, 'Role', 'Leader'); else link(M['Youth Ministry'], youth[0].id, 'Leader'); }
  // pending registrations from the website
  [['Ntombi', 'Mahlangu', 'Female', dobFor(19, 24), 'Unemployed', 'Yes'], ['Karabo', 'Molefe', 'Male', dobFor(25, 33), 'Employed', 'No'], ['Zodwa', 'Sithole', 'Female', dobFor(40, 50), 'Self-employed', 'No']]
    .forEach((a, i) => seedRow_('applications', { Status: 'Pending', FirstName: a[0], Surname: a[1], Gender: a[2], DOB: a[3], Phone: "'08" + (2345670 + i) + '12', Email: (a[0] + '.' + a[1]).toLowerCase() + '@example.com',
      MaritalStatus: i === 2 ? 'Married' : 'Single', Education: i === 0 ? 'Matric' : 'Diploma', Employment: a[4], JobSeeking: a[5], MinistryInterests: i === 0 ? M['Youth Ministry'] + ',' + M['Singers / Choir'] : M['Marriage Council'],
      SupportInterests: i === 0 ? 'Job opportunities,Career guidance' : '', Children: i === 2 ? JSON.stringify([{ name: 'Ayabonga Sithole', dob: dobFor(6, 9) }]) : '[]', Consent: 'yes', ConsentAt: new Date(), Source: 'Website', Demo: 'yes' }));
  // events this month and next
  const evts = [['Family Sunday Service', 'Service', '', 3, '09:00–11:30', 'Main sanctuary', 'Confirmed', 0], ['Youth Conference: Arise and Shine', 'Conference', M['Youth Ministry'], 12, '09:00–17:00', 'Church auditorium', 'Confirmed', 8500],
    ['Marriage Enrichment Seminar', 'Seminar', M['Marriage Council'], 19, '09:00–13:00', 'Fellowship hall', 'Planned', 3000], ['Choir rehearsal', 'Meeting', M['Singers / Choir'], 5, '18:00–20:00', 'Main sanctuary', 'Confirmed', 0],
    ['Sunday School end-of-year concert', 'Celebration', M['Sunday School'], 26, '10:00–12:00', 'Fellowship hall', 'Planned', 1500], ['Community food drive', 'Outreach', '', 33, '08:00–13:00', 'Church grounds', 'Planned', 4000],
    ['Leadership meeting', 'Meeting', '', -6, '18:30–20:30', 'Boardroom', 'Completed', 0]];
  const EV = {};
  evts.forEach(e => { EV[e[0]] = seedRow_('events', { Title: e[0], Category: e[1], MinistryID: e[2], Start: ymdDaysAgo(-e[3]), Time: e[4], Venue: e[5], Status: e[6], Budget: e[7], Coordinator: e[2] === M['Youth Ministry'] ? staff.youth : staff.pastor, Description: '', Demo: 'yes' }); });
  [['Book the sound system', EV['Youth Conference: Arise and Shine'], 4, 'In progress'], ['Confirm guest speaker', EV['Youth Conference: Arise and Shine'], 6, 'Done'], ['Print programmes', EV['Youth Conference: Arise and Shine'], 10, 'To do'],
    ['Arrange catering', EV['Marriage Enrichment Seminar'], 14, 'To do'], ['Collect food donations', EV['Community food drive'], 28, 'To do']]
    .forEach(t => seedRow_('tasks', { Title: t[0], EventID: t[1], Due: ymdDaysAgo(-t[2]), Status: t[3], Priority: 'Normal', Owner: t[1] === EV['Youth Conference: Arise and Shine'] ? staff.youth : staff.pastor, Demo: 'yes' }));
  // finance: six months of Sunday collections, deposits, expenses and budgets
  const incomeIds = [];
  for (let w = 26; w >= 0; w--) {
    const date = ymd_(new Date(today.getTime() - w * 7 * 864e5 - ((today.getDay()) * 864e5)));
    const rows = [['Tithes', 'Cash', 4200 + Math.round(R() * 2600)], ['Offerings', 'Cash', 1500 + Math.round(R() * 900)], ['Tithes', 'EFT', 3000 + Math.round(R() * 4000)]];
    if (w % 4 === 0) rows.push(['Building fund', 'EFT', 1200 + Math.round(R() * 1800)]);
    if (w % 6 === 2) rows.push(['Thanksgiving', 'Cash', 600 + Math.round(R() * 800)]);
    rows.forEach(x => {
      const id = seedRow_('income', { Date: date, Category: x[0], Method: x[1], Amount: x[2], Service: 'Sunday service', Status: CASH_METHODS.indexOf(x[1]) !== -1 ? 'Recorded' : 'Banked', CapturedBy: staff.treasurer, Demo: 'yes' });
      postJournal_({ date, source: id, description: x[0] + ' ' + id + ' (Sunday service)', lines: [{ a: CASH_METHODS.indexOf(x[1]) !== -1 ? ACC_CASH : ACC_BANK, dr: x[2], cr: 0 }, { a: accountFor_(x[0], 'Income'), dr: 0, cr: x[2] }], demo: 'yes' }, null);
      if (CASH_METHODS.indexOf(x[1]) !== -1) incomeIds.push({ id, date, amt: x[2], w });
    });
  }
  const weeks = {}; incomeIds.forEach(i => { (weeks[i.w] = weeks[i.w] || []).push(i); });
  Object.keys(weeks).map(Number).filter(w => w >= 1).forEach(w => {
    const list = weeks[w], total = list.reduce((s, i) => s + i.amt, 0), date = ymd_(new Date(new Date(list[0].date).getTime() + 1 * 864e5));
    const amt = w === 5 ? total - 200 : total; // one partial deposit to show the difference
    const id = seedRow_('deposits', { Date: date, BankAccount: 'Main account', Amount: amt, Reference: 'BJFC ' + date, IncomeIDs: list.map(i => i.id).join(','), Status: w > 3 ? 'Reconciled' : 'Recorded',
      StatementDate: w > 3 ? date : '', StatementAmount: w > 3 ? amt : '', ReconciledBy: w > 3 ? staff.treasurer : '', ReconciledAt: w > 3 ? new Date() : '', RecordedBy: staff.treasurer, Demo: 'yes' });
    list.forEach(i => { writeCell_(entity_('income'), i.id, 'Status', 'Deposited'); writeCell_(entity_('income'), i.id, 'DepositID', id); });
    postJournal_({ date, source: id, description: 'Bank deposit ' + id, lines: [{ a: ACC_BANK, dr: amt, cr: 0 }, { a: ACC_CASH, dr: 0, cr: amt }], demo: 'yes' }, null);
  });
  const exps = [['Utilities', 'Electricity: church building', 2150, 'Paid', '', 40], ['Events and conferences', 'Youth Conference venue deposit', 3500, 'Paid', M['Youth Ministry'], 20], ['Catering', 'Seminar refreshments', 1800, 'Approved', M['Marriage Council'], 6],
    ['Equipment', 'Two wireless microphones', 4600, 'Submitted', M['Music Department'], 3], ['Stationery and printing', 'Sunday School workbooks', 950, 'Under review', M['Sunday School'], 4], ['Transport', 'Bus hire for outreach', 2800, 'Draft', '', 1],
    ['Building and maintenance', 'Roof gutter repairs', 6200, 'Paid', '', 75], ['Outreach and welfare', 'Food parcels for families', 3200, 'Paid', '', 110], ['Utilities', 'Water and rates', 1450, 'Paid', '', 70], ['Bank charges', 'Monthly bank fees', 385, 'Paid', '', 33]];
  exps.forEach(x => {
    const id = seedRow_('expenses', { Date: ymdDaysAgo(x[5]), Category: x[0], Description: x[1], Amount: x[2], Status: x[3], MinistryID: x[4], Requester: x[4] === M['Youth Ministry'] ? staff.youth : staff.pastor,
      SubmittedAt: x[3] !== 'Draft' ? new Date(today.getTime() - x[5] * 864e5) : '', ApprovedBy: ['Approved', 'Paid'].indexOf(x[3]) !== -1 ? staff.treasurer : '', ApprovedAt: ['Approved', 'Paid'].indexOf(x[3]) !== -1 ? new Date(today.getTime() - (x[5] - 1) * 864e5) : '',
      PaidBy: x[3] === 'Paid' ? staff.treasurer : '', PaidAt: x[3] === 'Paid' ? new Date(today.getTime() - (x[5] - 2) * 864e5) : '', PayMethod: x[3] === 'Paid' ? 'EFT' : '', Demo: 'yes' });
    if (x[3] === 'Paid') postJournal_({ date: ymdDaysAgo(x[5] - 2), source: id, description: 'Expense ' + id + ': ' + x[1], lines: [{ a: accountFor_(x[0], 'Expense'), dr: x[2], cr: 0 }, { a: ACC_BANK, dr: 0, cr: x[2] }], demo: 'yes' }, null);
  });
  // bank slips: the Monday deposit of Sunday's offering, ministry money and payments (sample, no slip photos)
  const counters = ['Sipho Mokoena', 'Lerato Dlamini', 'Themba Nkosi'], bankTx = (t) => {
    const id = seedRow_('banking', Object.assign({ BankAccount: 'Main account', ProofName: '', Demo: 'yes', RecordedBy: (t.MinistryID ? staff.treasurer : staff.counter) || staff.treasurer || 'sample@church.demo' }, t));
    const rej = num_(t.Rejected), lines = t.Direction === 'In'
      ? [{ a: ACC_BANK, dr: t.Amount, cr: 0 }].concat(rej ? [{ a: ACC_CASH, dr: rej, cr: 0 }] : []).concat([{ a: accountFor_(BANK_IN_CATEGORY[t.Type], 'Income'), dr: 0, cr: t.Amount + rej }])
      : [{ a: accountFor_(BANK_OUT_CATEGORY[t.Type], 'Expense'), dr: t.Amount, cr: 0 }, { a: ACC_BANK, dr: 0, cr: t.Amount }];
    writeCell_(entity_('banking'), id, 'JournalID', postJournal_({ date: t.Date, source: id, description: (t.Direction === 'In' ? 'Deposit: ' : 'Payment: ') + t.Type + ', ' + t.Reference, lines, demo: 'yes' }, null));
  };
  for (let w = 20; w >= 0; w--) {
    const sun = new Date(today.getTime() - w * 7 * 864e5 - today.getDay() * 864e5), mon = ymd_(new Date(sun.getTime() + 864e5));
    if (day_(mon) > today.getTime()) continue;
    const amt = 1400 + Math.round(R() * 12) * 50, rej = w % 5 === 1 ? 50 : w % 7 === 3 ? 100 : 0;
    bankTx({ Date: mon, Direction: 'In', Type: 'Offering', MinistryID: '', Amount: amt, Rejected: rej || '', Counted: amt + rej, RejectNote: rej ? 'Machine rejected a damaged note; kept by the treasurer as petty cash.' : '',
      DepositedBy: counters[w % 3], Reference: 'Offering ' + ymd_(sun), Status: w > 2 ? 'Verified' : w === 1 ? 'Queried' : 'Submitted', QueryNote: w === 1 ? 'The slip photo is blurry. Please upload a clearer picture.' : '', VerifiedBy: w > 2 ? staff.treasurer : '' });
    if (w % 4 === 2) bankTx({ Date: mon, Direction: 'In', Type: 'Tithes', MinistryID: '', Amount: 2500 + Math.round(R() * 20) * 100, DepositedBy: counters[(w + 1) % 3], Reference: 'Tithes ' + ymd_(sun), Status: w > 2 ? 'Verified' : 'Submitted', VerifiedBy: w > 2 ? staff.treasurer : '' });
  }
  [[90, 'In', 'Fundraising', 'Youth Ministry', 1850, 'Youth fundraising: car wash'], [60, 'In', 'Fundraising', 'Youth Ministry', 2400, 'Youth fundraising: fun day'], [45, 'Out', 'Ministry claim', 'Youth Ministry', 1200, 'Youth camp transport claim'],
    [25, 'In', 'Fundraising', 'Youth Ministry', 1300, 'Youth fundraising: bake sale'], [8, 'Out', 'Catering', 'Youth Ministry', 650, 'Youth night snacks'],
    [70, 'In', 'Special contribution', 'Singers / Choir', 3200, 'Choir uniform contributions'], [30, 'Out', 'Payment', 'Singers / Choir', 2750, 'Choir uniforms (tailor)'],
    [50, 'In', 'Donation', 'Sunday School', 900, 'Sunday School donation'], [12, 'Out', 'Payment', 'Sunday School', 480, 'Sunday School crayons and books'],
    [40, 'In', 'Fundraising', 'Marriage Council', 1600, 'Couples dinner tickets'], [55, 'Out', 'Utilities', '', 2150, 'Electricity: church building'], [20, 'Out', 'Bank charges', '', 385, 'Monthly bank fees']]
    .forEach((x, i) => bankTx({ Date: ymdDaysAgo(x[0]), Direction: x[1], Type: x[2], MinistryID: x[3] ? M[x[3]] : '', Amount: x[4], Reference: x[5], DepositedBy: x[3] === 'Youth Ministry' ? 'Kabelo Mathebula' : counters[i % 3],
      Description: x[1] === 'In' ? 'Collected by the ministry and deposited into the church account.' : 'Paid from the church account.', Status: x[0] > 10 ? 'Verified' : 'Submitted', VerifiedBy: x[0] > 10 ? staff.treasurer : '' }));
  const yr = today.getFullYear();
  [['Utilities', 24000], ['Events and conferences', 30000], ['Building and maintenance', 40000], ['Outreach and welfare', 20000], ['Tithes', 380000], ['Offerings', 110000]]
    .forEach(b2 => seedRow_('budgets', { Year: yr, Category: b2[0], Amount: b2[1], Demo: 'yes' }));
  [['Church constitution', 'Church administration', 'no'], ['Leadership meeting minutes', 'Meeting minutes', 'no'], ['Child protection policy', 'Policies', 'no'], ['Annual financial statements', 'Finance', 'yes']]
    .forEach(d => seedRow_('documents', { Title: d[0], Category: d[1], Confidential: d[2], Version: 1, Demo: 'yes' }));
  log_('system', 'demo_loaded', 'Sample data', members.length + ' sample members');
  return 'Sample data loaded: ' + members.length + ' members, 6 ministries, events, six months of finance. Every row is marked Demo = yes.';
}

function removeDemo_() {
  let n = 0;
  ['Applications', 'Members', 'FamilyLinks', 'Ministries', 'MinistryMembers', 'Income', 'Deposits', 'BankTransactions', 'Expenses', 'Journal', 'Budgets', 'Events', 'Tasks', 'Documents'].forEach(tab => {
    const col = TABS[tab].indexOf('Demo'); if (col === -1) return;
    withLock_(() => { n += deleteRowsWhere_(sheet_(tab), r => r[col] === 'yes') || 0; });
  });
  log_('system', 'demo_removed', 'Sample data', String(n));
  return 'Sample data removed.';
}
