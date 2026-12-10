/* Membership registration: five short steps, then one call to submitRegistration.
   The backend validates everything again; nothing here is trusted. */
(function () {
  'use strict';
  var A = window.OpsApi, f = document.getElementById('reg-form');
  if (!A || !f) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var step = 1, LAST = 5, err = $('.reg-error', f), lists = null;

  function chips(box, name, items) {
    box.innerHTML = items.length ? items.map(function (it) {
      return '<label class="chip-pick"><input type="checkbox" name="' + name + '" value="' + esc(it.id) + '" /><span><b>' + esc(it.name) + '</b>' + (it.about ? '<small>' + esc(it.about) + '</small>' : '') + '</span></label>';
    }).join('') : '<p class="reg-hint">The church has not listed its ministries yet. A leader will help you choose.</p>';
  }
  A.call('publicLists').then(function (l) {
    lists = l;
    $$('[data-list]', f).forEach(function (sel) { (l[sel.getAttribute('data-list')] || []).forEach(function (o) { var op = document.createElement('option'); op.textContent = o; sel.appendChild(op); }); });
    chips($('#min-chips'), 'MinistryInterests', l.ministries || []);
    chips($('#sup-chips'), 'SupportInterests', (l.support || []).map(function (s) { return { id: s, name: s }; }));
  }).catch(function () { $('#min-chips').innerHTML = '<p class="reg-hint">Could not load the ministries. You can still register; a leader will help you choose.</p>'; });

  var kids = $('#kids');
  $('#add-kid').addEventListener('click', function () {
    var n = kids.children.length; if (n >= 10) return;
    kids.insertAdjacentHTML('beforeend', '<div class="kid-row"><div class="form-group"><label>Child\'s full name</label><input class="form-control" data-kid="name" maxlength="80" /></div><div class="form-group"><label>Date of birth</label><input class="form-control" type="date" data-kid="dob" /></div><button type="button" class="icon-btn" data-del-kid aria-label="Remove this child">&times;</button></div>');
    $$('[data-kid="name"]', kids).pop().focus();
  });
  kids.addEventListener('click', function (e) { var d = e.target.closest('[data-del-kid]'); if (d) d.closest('.kid-row').remove(); });

  function data() {
    var d = {};
    ['FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'SpouseName', 'Education', 'Qualification', 'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills']
      .forEach(function (k) { d[k] = (f.elements[k].value || '').trim(); });
    d.Children = $$('.kid-row', kids).map(function (r) { return { name: $('[data-kid=name]', r).value.trim(), dob: $('[data-kid=dob]', r).value }; }).filter(function (k) { return k.name; });
    d.MinistryInterests = $$('[name=MinistryInterests]:checked', f).map(function (x) { return x.value; });
    d.SupportInterests = $$('[name=SupportInterests]:checked', f).map(function (x) { return x.value; });
    d.Consent = f.elements.Consent.checked;
    return d;
  }
  function check(n) {
    var d = data();
    if (n === 1) {
      if (!d.FirstName || !d.Surname) return 'Please give your first name and surname.';
      if (!d.DOB) return 'Please give your date of birth.';
      var age = (Date.now() - new Date(d.DOB + 'T00:00:00')) / 31557600000;
      if (!(age >= 0 && age < 120)) return 'Please check the date of birth.';
      if (age < 13) return 'Children are registered by a parent or guardian, on the parent\'s form (step 2).';
      if (!d.Gender) return 'Please choose your gender.';
      if (!d.Phone && !d.Email) return 'Give a cellphone number or an email address so the church can contact you.';
      if (d.Phone && d.Phone.replace(/\D/g, '').length < 9) return 'Please check the cellphone number.';
      if (d.Email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.Email)) return 'Please check the email address.';
    }
    if (n === 2) { var bad = d.Children.filter(function (k) { return !k.dob; }); if (bad.length) return 'Please add the date of birth for ' + bad[0].name + '.'; }
    if (n === 5 && !d.Consent) return 'Please tick the consent box so the church may keep your details.';
    return '';
  }
  function summary() {
    var d = data(), names = {};
    ((lists && lists.ministries) || []).forEach(function (m) { names[m.id] = m.name; });
    var row = function (k, v) { return v ? '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>' : ''; };
    $('#reg-summary').innerHTML = '<dl>' + row('Name', d.FirstName + ' ' + d.Surname + (d.PreferredName ? ' (' + d.PreferredName + ')' : '')) + row('Date of birth', d.DOB) + row('Gender', d.Gender) +
      row('Cellphone', d.Phone) + row('Email', d.Email) + row('Address', d.Address) + row('Marital status', d.MaritalStatus) + row('Spouse', d.SpouseName) +
      row('Children', d.Children.map(function (k) { return k.name + ' (' + k.dob + ')'; }).join(', ')) + row('Education', [d.Education, d.Qualification].filter(Boolean).join(', ')) +
      row('Work', [d.Employment, d.Occupation].filter(Boolean).join(', ')) + row('Looking for work', d.JobSeeking) +
      row('Ministries', d.MinistryInterests.map(function (id) { return names[id] || id; }).join(', ')) + row('Support', d.SupportInterests.join(', ')) + '</dl>';
  }
  function show(n) {
    step = n; err.hidden = true;
    $$('.reg-step', f).forEach(function (s) { s.hidden = Number(s.getAttribute('data-step')) !== n; });
    $$('.reg-progress li').forEach(function (li) { var p = Number(li.getAttribute('data-p')); li.className = p < n ? 'done' : p === n ? 'now' : ''; });
    $('#reg-back').hidden = n === 1; $('#reg-next').hidden = n === LAST; $('#reg-send').hidden = n !== LAST;
    if (n === LAST) summary();
    var first = $('.reg-step[data-step="' + n + '"] input, .reg-step[data-step="' + n + '"] select', f); if (first && n > 1) first.focus();
    f.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function fail(msg) { err.textContent = msg; err.hidden = false; err.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  $('#reg-next').addEventListener('click', function () { var m = check(step); if (m) return fail(m); show(step + 1); });
  $('#reg-back').addEventListener('click', function () { show(step - 1); });
  f.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && step < LAST) { e.preventDefault(); $('#reg-next').click(); } });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    for (var i = 1; i <= LAST; i++) { var m = check(i); if (m) { show(i); return fail(m); } }
    var btn = $('#reg-send'); btn.disabled = true; btn.textContent = 'Sending…';
    var d = data();
    A.call('submitRegistration', { data: d, website: f.elements.website.value }).then(function (r) {
      f.hidden = true; $('.reg-progress').hidden = true;
      $('#done-name').textContent = d.PreferredName || d.FirstName; $('#done-ref').textContent = r.ref;
      $('#reg-done').hidden = false; $('#reg-done').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, function (x) { btn.disabled = false; btn.textContent = 'Send my registration'; fail(x.message); });
  });
})();
