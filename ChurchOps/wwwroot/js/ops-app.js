/* Church Operations Centre (The Blood of Jesus Family Church): the staff app (one page, screens chosen by the address after #).
   Data comes from the backend through OpsApi (js/ops-api.js). The backend checks every permission;
   this script only hides what a person can't use. Built from frontend/ops-app.src.js by scripts/build_backend.py (icons inlined). */
(function () {
  'use strict';
  var A = window.OpsApi, BASE = A.base;
  var ICONS = {"dot": "<circle cx=\"12\" cy=\"12\" r=\"3\"/>", "monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M3 9h18\" opacity=\".5\"/>", "code": "<path d=\"m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "cpu": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\"/><path d=\"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4\"/><path d=\"M10 10h4v4h-4z\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/>", "chevron": "<path d=\"m6 9 6 6 6-6\"/>", "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>", "phone": "<path d=\"M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/>", "pin": "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "bulb": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z\"/>", "shield": "<path d=\"M12 3 5 6v6c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>", "star": "<path d=\"m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "handshake": "<path d=\"m11 17 2 2a2 2 0 0 0 3-3\"/><path d=\"m14 14 2.5 2.5a2 2 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a2 2 0 1 1-3-3L10.5 4.5a3 3 0 0 1 3.7-.4l.5.3a3 3 0 0 0 2.2.4L21 4\"/><path d=\"m3 4 4 .8M3 13l5 5 2-2\"/>", "growth": "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M14 7h7v7\"/>", "users": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6\"/>", "layers": "<path d=\"m12 3 9 5-9 5-9-5z\"/><path d=\"m3 13 9 5 9-5\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>", "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "close": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "whatsapp": "<path d=\"M4 20l1.3-4A8 8 0 1 1 8.3 19Z\"/><path d=\"M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.5.8-.6.4-1.5.6-2.6.2a8.6 8.6 0 0 1-4.6-4.4c-.4-1-.3-2 .1-2.9Z\"/>", "linkedin": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7\"/>", "facebook": "<path d=\"M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z\"/>", "youtube": "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"3.5\"/><path d=\"m10 9.5 5 2.5-5 2.5z\"/>", "instagram": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M17.5 6.5v.01\"/>", "external": "<path d=\"M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>", "rocket": "<path d=\"M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2\"/><path d=\"M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z\"/><circle cx=\"14.5\" cy=\"9.5\" r=\"1.5\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 3 3.5 6 3.5 9s-1 6-3.5 9c-2.5-3-3.5-6-3.5-9s1-6 3.5-9Z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", "moon": "<path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18\"/>", "receipt": "<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"/><path d=\"M9 8h6M9 12h6M9 16h3\"/>", "checksquare": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"m8 12 3 3 5-6\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z\"/>", "folder": "<path d=\"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>", "logout": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "money": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M6 12h.01M18 12h.01\"/>", "install": "<path d=\"M12 4v11M7 10l5 5 5-5\"/><path d=\"M5 19h14\"/>", "file": "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>", "image": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/>", "upload": "<path d=\"M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3\"/>", "trash": "<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>"};
  var S = { me: null, lists: null, names: {}, colors: {}, refCache: {}, settings: null };
  var view = document.getElementById('ops-view');

  /* ---------------- helpers ---------------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function can(p) { if (Array.isArray(p)) return p.some(can); return !!(S.me && S.me.permissions.indexOf(p) !== -1); }
  function money(n, dec) { var v = Math.round((Number(n) || 0) * 100) / 100; var p = Math.abs(v).toFixed(2).split('.'); return (v < 0 ? '-' : '') + 'R\u00a0' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (dec || p[1] !== '00' ? '.' + p[1] : ''); }
  function moneyShort(n) { n = Number(n) || 0; if (n >= 1e6) return 'R ' + (n / 1e6).toFixed(1).replace('.0', '') + 'm'; if (n >= 1e4) return 'R ' + Math.round(n / 1e3) + 'k'; return money(n); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function date(d) { if (!d) return ''; var t = new Date(String(d).length === 10 ? d + 'T00:00:00' : d); if (isNaN(t)) return esc(d); return t.getDate() + ' ' + MON[t.getMonth()] + ' ' + t.getFullYear(); }
  function ago(d) { var t = new Date(d).getTime(); if (!t) return ''; var s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' h ago'; if (s < 172800) return 'yesterday'; return date(d); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nm(id) { return id ? (S.names[id] || id) : ''; }
  /* Colour tags: a client, project or system has a colour; everything linked to it shows the same one. */
  var SWATCHES = [['#2563eb', 'Blue'], ['#4f46e5', 'Indigo'], ['#7c3aed', 'Violet'], ['#c026d3', 'Magenta'], ['#db2777', 'Pink'], ['#dc2626', 'Red'],
    ['#ea580c', 'Orange'], ['#d97706', 'Amber'], ['#65a30d', 'Lime'], ['#16a34a', 'Green'], ['#0d9488', 'Teal'], ['#0891b2', 'Cyan'], ['#475569', 'Slate'], ['#92400e', 'Brown']];
  function okColor(c) { return /^#[0-9a-f]{6}$/i.test(String(c || '')) ? String(c).toLowerCase() : ''; }
  function mergeRefs(d) { if (!d) return; Object.assign(S.names, d.names || {}); if (d.colors) S.colors = d.colors; }
  /** [colour, the name it belongs to] for any record. */
  function tagOf(entity, r) {
    if (!r) return ['', ''];
    if (entity === 'ministries') { var own = okColor(r.Color); return own ? [own, r.Name] : ['', '']; }
    var keys = ['MinistryID', 'EventID'];
    for (var i = 0; i < keys.length; i++) { var c = okColor(S.colors[r[keys[i]]]); if (c) return [c, nm(r[keys[i]])]; }
    return ['', ''];
  }
  function tagStyle(c) { return c ? ' style="--tag:' + c + '"' : ''; }
  function tagDot(c, title) { return c ? '<i class="tag-dot"' + tagStyle(c) + (title ? ' title="' + esc(title) + '"' : '') + '></i>' : ''; }
  function initials(n) { return String(n || '?').replace(/\(.*?\)/g, '').trim().split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  var BADGE = { active: ['Won', 'Active', 'Live', 'Paid', 'Accepted', 'Done', 'Completed', 'Resolved', 'Verified', 'On track', 'Up'],
    pending: ['New', 'Contacted', 'Pending', 'Draft', 'Waiting', 'Part paid', 'Waiting on client', 'At risk', 'Recorded', 'Planned', 'To do', 'Testing', 'Launch'],
    error: ['Lost', 'Overdue', 'Declined', 'Blocked', 'Cancelled', 'Suspended', 'Down', 'Urgent', 'Expired'],
    info: ['Discovery call', 'Proposal sent', 'Sent', 'In progress', 'In discussion', 'Revised', 'Confirmed', 'Open', 'Build', 'Design', 'Discovery', 'Support', 'High'],
    inactive: ['Prospect', 'Past', 'On hold', 'Paused', 'Retired', 'Low', 'Normal'] };
  function badge(s) { if (!s) return ''; var k = 'inactive'; Object.keys(BADGE).forEach(function (x) { if (BADGE[x].indexOf(s) !== -1) k = x; }); return '<span class="badge badge--' + k + '">' + esc(s) + '</span>'; }
  function toast(msg, kind) { var w = $('#toasts'); var t = document.createElement('div'); t.className = 'toast toast--' + (kind || 'ok'); t.textContent = msg; w.appendChild(t); setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, 3200); }
  function fail(e) { toast((e && e.message) || 'Something went wrong.', 'bad'); }
  function link(entity, id, text) { return id ? '<a href="#/' + entity + '/' + encodeURIComponent(id) + '">' + esc(text || nm(id)) + '</a>' : ''; }
  function ext(url, text) { return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text || url.replace(/^https?:\/\//, '').replace(/\/$/, '')) + ' ' + ic('external', 'ic-xs') + '</a>' : ''; }
  var READ_ONLY = { list: 1, get: 1, dashboard: 1, report: 1, search: 1, settings: 1, alerts: 1, fundBalances: 1, ministryStats: 1, memberLookup: 1, openProof: 1, openDocument: 1, listUsers: 1, listProfiles: 1, me: 1, boot: 1 };
  function api(action, payload) { var p = A.call(action, payload); if (!READ_ONLY[action] && typeof bellSoon === 'function' && S.me) p.then(function () { bellSoon(); }, function () { }); return p; }
  function csv(rows) { return rows.map(function (r) { return r.map(function (c) { c = String(c == null ? '' : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\r\n'); }
  function download(name, text) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

  /* ---------------- menu ---------------- */
  var NAV = [
    { g: 'Overview', items: [['dashboard', 'Dashboard', 'grid', 'dashboard.view'], ['reports', 'Reports', 'chart', 'reports.view']] },
    { g: 'Membership', items: [['applications', 'Registrations', 'mail', 'applications.view'], ['members', 'Members', 'users', ['members.view', 'ministry.lead']]] },
    { g: 'Ministries', items: [['ministries', 'Ministries', 'layers', ['ministries.view', 'ministry.lead']]] },
    { g: 'Events', items: [['events', 'Events & programmes', 'calendar', ['events.view', 'ministry.lead']], ['tasks', 'Tasks', 'checksquare', ['events.view', 'ministry.lead']]] },
    { g: 'Finance', items: [['banking', 'Bank slips & funds', 'image', ['finance.view', 'banking.record', 'ministry.finance']], ['expenses', 'Expenses & claims', 'receipt', ['finance.view', 'expenses.request']],
      ['income', 'Collections register', 'money', 'finance.view'], ['deposits', 'Deposit batches', 'briefcase', 'finance.view'],
      ['journal', 'Journal', 'file', 'finance.view'], ['budgets', 'Budgets', 'chart', 'finance.view'], ['accounts', 'Chart of accounts', 'layers', 'finance.view']] },
    { g: 'Records', items: [['documents', 'Documents', 'folder', 'documents.view']] },
    { g: 'Administration', items: [['team', 'Users and access', 'user', 'users.view'], ['activity', 'Activity log', 'clock', 'audit.view'], ['settings', 'Settings', 'settings', 'settings.view']] },
  ];
  function drawNav() {
    $('#ops-nav').innerHTML = NAV.map(function (g) {
      var items = g.items.filter(function (i) { return can(i[3]); });
      if (!items.length) return '';
      return '<div class="sidebar-group"><div class="sidebar-group-label">' + g.g + '</div>' + items.map(function (i) { return '<a href="#/' + i[0] + '" data-nav="' + i[0] + '">' + ic(i[2]) + ' ' + i[1] + '<span class="count" data-count="' + i[0] + '" hidden></span></a>'; }).join('') + '</div>';
    }).join('');
  }
  function setActive(r) { $$('#ops-nav a').forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === r); }); }
  function setTitle(t) { $('#ops-title').textContent = t; document.title = t + ' | Church Operations Centre'; }

  /* ---------------- field definitions (forms and detail pages) ---------------- */
  function minName(id) { var m = L('ministries').filter(function (x) { return x.id === id; })[0]; return m ? m.name : nm(id); }
  function fundName(r) { return r.MinistryID ? minName(r.MinistryID) : 'General church'; }
  function L(k) { return (S.lists && S.lists[k]) || []; }
  function mins() { return L('ministries').map(function (m) { return [m.id, m.name]; }); }
  var F = {
    applications: function () { return [
      { k: 'FirstName', l: 'First name', req: 1 }, { k: 'Surname', l: 'Surname', req: 1 }, { k: 'PreferredName', l: 'Preferred name' }, { k: 'DOB', l: 'Date of birth', t: 'date' },
      { k: 'Gender', l: 'Gender', t: 'select', o: L('genders') }, { k: 'Phone', l: 'Phone', t: 'tel' }, { k: 'Email', l: 'Email', t: 'email' }, { k: 'MaritalStatus', l: 'Marital status', t: 'select', o: L('marital') },
      { k: 'SpouseName', l: 'Spouse name' }, { k: 'Education', l: 'Education', t: 'select', o: L('education') }, { k: 'Qualification', l: 'Qualification' }, { k: 'Institution', l: 'Institution' },
      { k: 'Employment', l: 'Employment', t: 'select', o: L('employment') }, { k: 'Occupation', l: 'Occupation' }, { k: 'JobSeeking', l: 'Looking for work', t: 'select', o: ['Yes', 'No'] },
      { k: 'MinistryInterests', l: 'Ministries they are interested in', t: 'multi', o: mins(), full: 1 }, { k: 'SupportInterests', l: 'Support they would like', t: 'multi', o: L('support'), full: 1 },
      { k: 'Skills', l: 'Skills and talents', t: 'textarea' }, { k: 'Address', l: 'Address', t: 'textarea' }, { k: 'ReviewNote', l: 'Review note', t: 'textarea', full: 1 }]; },
    members: function () { return [
      { k: 'FirstName', l: 'First name', req: 1 }, { k: 'Surname', l: 'Surname', req: 1 }, { k: 'PreferredName', l: 'Preferred name' }, { k: 'DOB', l: 'Date of birth', t: 'date' },
      { k: 'Gender', l: 'Gender', t: 'select', o: L('genders') }, { k: 'Status', l: 'Membership status', t: 'select', o: L('memberStatuses') }, { k: 'Phone', l: 'Phone', t: 'tel' }, { k: 'Email', l: 'Email', t: 'email' },
      { k: 'MaritalStatus', l: 'Marital status', t: 'select', o: L('marital') }, { k: 'Joined', l: 'Member since', t: 'date' }, { k: 'Education', l: 'Education', t: 'select', o: L('education') },
      { k: 'Qualification', l: 'Qualification' }, { k: 'Institution', l: 'Institution' }, { k: 'Employment', l: 'Employment', t: 'select', o: L('employment') }, { k: 'Occupation', l: 'Occupation' },
      { k: 'JobSeeking', l: 'Looking for work', t: 'select', o: ['Yes', 'No'] }, { k: 'SupportInterests', l: 'Support they would like', t: 'multi', o: L('support'), full: 1 },
      { k: 'Skills', l: 'Skills and talents', t: 'textarea' }, { k: 'Address', l: 'Address', t: 'textarea' }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 },
      { k: 'PastoralNotes', l: 'Pastoral notes (confidential)', t: 'textarea', full: 1, sens: 1 }].filter(function (f) { return !f.sens || can('members.sensitive'); }); },
    ministries: function () { return [
      { k: 'Name', l: 'Ministry name', req: 1 }, { k: 'Leader', l: 'Leader (gets access to this ministry)', t: 'staff' }, { k: 'MinAge', l: 'Minimum age', t: 'number' }, { k: 'MaxAge', l: 'Maximum age', t: 'number' },
      { k: 'Status', l: 'Status', t: 'select', o: L('ministryStatuses') }, { k: 'Color', l: 'Colour: its events, tasks and expenses show the same colour', t: 'color', full: 1 }, { k: 'Description', l: 'About this ministry', t: 'textarea', full: 1 }]; },
    ministryMembers: function () { return [
      { k: 'MinistryID', l: 'Ministry', t: 'ref', ref: 'ministries', req: 1 }, { k: 'MemberID', l: 'Member', t: 'member', req: 1 }, { k: 'Role', l: 'Role', t: 'select', o: L('ministryRoles') },
      { k: 'Status', l: 'Status', t: 'select', o: L('linkStatuses') }, { k: 'Joined', l: 'Joined', t: 'date' }, { k: 'Left', l: 'Left', t: 'date' }]; },
    income: function () { return [
      { k: 'Date', l: 'Date collected', t: 'date', req: 1 }, { k: 'Category', l: 'Category', t: 'select', o: L('incomeCategories'), req: 1 }, { k: 'Amount', l: 'Amount', t: 'money', req: 1 },
      { k: 'Method', l: 'How it was given', t: 'select', o: L('payMethods') }, { k: 'Service', l: 'Service or occasion' }, { k: 'EventID', l: 'Event', t: 'ref', ref: 'events' },
      { k: 'MemberID', l: 'Given by (optional)', t: 'member' }, { k: 'Description', l: 'Description', t: 'textarea', full: 1 }]; },
    banking: function () { return [
      { k: 'Reference', l: 'Reference on the slip', req: 1 }, { k: 'Description', l: 'Description', t: 'textarea', full: 1 }]; },
    deposits: function () { return [
      { k: 'Date', l: 'Date deposited', t: 'date', req: 1 }, { k: 'BankAccount', l: 'Bank account', t: 'select', o: L('bankAccounts') }, { k: 'Amount', l: 'Amount deposited', t: 'money', req: 1 },
      { k: 'Reference', l: 'Bank reference' }, { k: 'IncomeIDs', l: 'Collections in this deposit (cash and cheques not yet deposited)', t: 'incomepick', full: 1 }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    expenses: function () { return [
      { k: 'Description', l: 'What is it for?', req: 1, full: 1 }, { k: 'Date', l: 'Date', t: 'date', req: 1 }, { k: 'Category', l: 'Category', t: 'select', o: L('expenseCategories'), req: 1 },
      { k: 'Amount', l: 'Amount', t: 'money', req: 1 }, { k: 'MinistryID', l: 'Ministry', t: 'ref', ref: 'ministries' }, { k: 'EventID', l: 'Event', t: 'ref', ref: 'events' },
      { k: 'BudgetRef', l: 'Budget line', t: 'ref', ref: 'budgets', fin: 1 }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }].filter(function (f) { return !f.fin || can('finance.view'); }); },
    journal: function () { return [{ k: 'Date', l: 'Date', t: 'date' }, { k: 'Source', l: 'Source' }, { k: 'Description', l: 'Description', full: 1 }, { k: 'Debit', l: 'Total', t: 'money' }, { k: 'Status', l: 'Status', t: 'select', o: L('journalStatuses') }, { k: 'PostedBy', l: 'Posted by', t: 'staff' }]; },
    accounts: function () { return [
      { k: 'Code', l: 'Account code', req: 1 }, { k: 'Name', l: 'Account name', req: 1 }, { k: 'Type', l: 'Type', t: 'select', o: L('accountTypes'), req: 1 },
      { k: 'Category', l: 'Posts this income or expense category' }, { k: 'Status', l: 'Status', t: 'select', o: ['Active', 'Closed'] }]; },
    budgets: function () { return [
      { k: 'Year', l: 'Year', t: 'number', req: 1 }, { k: 'Category', l: 'Category', t: 'select', o: L('expenseCategories').concat(L('incomeCategories')), req: 1 },
      { k: 'MinistryID', l: 'Ministry (optional)', t: 'ref', ref: 'ministries' }, { k: 'Amount', l: 'Amount for the year', t: 'money', req: 1 }, { k: 'Notes', l: 'Notes', full: 1 }]; },
    events: function () { return [
      { k: 'Title', l: 'Event or programme', req: 1, full: 1 }, { k: 'Category', l: 'Category', t: 'select', o: L('eventCategories') }, { k: 'MinistryID', l: 'Ministry (blank = church-wide)', t: 'ref', ref: 'ministries' },
      { k: 'Start', l: 'Date', t: 'date', req: 1 }, { k: 'End', l: 'Ends (if more than one day)', t: 'date' }, { k: 'Time', l: 'Time', }, { k: 'Venue', l: 'Venue' },
      { k: 'Coordinator', l: 'Coordinator', t: 'staff' }, { k: 'Status', l: 'Status', t: 'select', o: L('eventStatuses') }, { k: 'Budget', l: 'Budget', t: 'money' },
      { k: 'Description', l: 'Description', t: 'textarea', full: 1 }]; },
    tasks: function () { return [
      { k: 'Title', l: 'Task', req: 1, full: 1 }, { k: 'EventID', l: 'Event', t: 'ref', ref: 'events' }, { k: 'Owner', l: 'Responsible', t: 'staff' },
      { k: 'Due', l: 'Due date', t: 'date' }, { k: 'Priority', l: 'Priority', t: 'select', o: L('priorities') }, { k: 'Status', l: 'Status', t: 'select', o: L('taskStatuses') },
      { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    documents: function () { return [
      { k: 'Title', l: 'Title', req: 1, full: 1 }, { k: 'Category', l: 'Category', t: 'select', o: L('docCategories') }, { k: 'Confidential', l: 'Confidential', t: 'select', o: can('documents.confidential') ? ['no', 'yes'] : ['no'] },
      { k: 'LinkType', l: 'Linked to', t: 'select', o: [['', 'Nothing'], ['members', 'A member'], ['ministries', 'A ministry'], ['events', 'An event'], ['expenses', 'An expense'], ['deposits', 'A deposit']] },
      { k: 'LinkID', l: 'Record number (e.g. MIN-1001)' }, { k: 'Owner', l: 'Responsible person', t: 'staff' }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
  };
  var LABEL = { applications: 'registration', members: 'member', familyLinks: 'family link', ministries: 'ministry', ministryMembers: 'ministry member', income: 'income entry', deposits: 'deposit', banking: 'bank slip', expenses: 'expense request',
    journal: 'journal entry', accounts: 'account', budgets: 'budget line', events: 'event', tasks: 'task', documents: 'document' };
  var TITLE = { applications: 'Registrations', members: 'Members', familyLinks: 'Family', ministries: 'Ministries', ministryMembers: 'Ministry members', income: 'Income', deposits: 'Deposit batches', banking: 'Bank slips', expenses: 'Expenses',
    journal: 'Journal', accounts: 'Chart of accounts', budgets: 'Budgets', events: 'Events & programmes', tasks: 'Tasks', documents: 'Documents' };

  /* ---------------- reference pickers ---------------- */
  function refOptions(entity) {
    if (S.refCache[entity]) return Promise.resolve(S.refCache[entity]);
    return api('list', { entity: entity }).then(function (d) {
      S.refCache[entity] = d.rows.map(function (r) { return [r.id, entity === 'budgets' ? r.Year + ' · ' + r.Category + (r.MinistryID ? ' · ' + nm(r.MinistryID) : '') + ' · ' + money(r.Amount) : entity === 'events' ? r.Title + ' · ' + date(r.Start) : (r.Name || r.Title || r.id)]; });
      mergeRefs(d);
      return S.refCache[entity];
    }).catch(function () { return []; });
  }
  function invalidate(entity) { delete S.refCache[entity]; }

  /* ---------------- modal form ---------------- */
  function modal(html, cls) {
    var wrap = document.createElement('div'); wrap.className = 'modal-wrap';
    wrap.innerHTML = '<div class="modal ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(wrap); document.body.classList.add('modal-open');
    var close = function () { wrap.remove(); if (!$('.modal-wrap')) document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('mousedown', function (e) { if (e.target === wrap) close(); });
    $$('[data-close]', wrap).forEach(function (b) { b.addEventListener('click', close); });
    setTimeout(function () { var f = $('input:not([type=hidden]),select,textarea', wrap); if (f) f.focus(); }, 30);
    return { el: wrap, close: close };
  }
  function confirmBox(msg, okText) {
    return new Promise(function (res) {
      var m = modal('<h2 class="modal-title">' + esc(msg) + '</h2><div class="modal-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" id="cf-ok">' + esc(okText || 'Yes') + '</button></div>', 'modal--sm');
      $('#cf-ok', m.el).addEventListener('click', function () { m.close(); res(true); });
      m.el.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) res(false); });
    });
  }
  function inputFor(f, v) {
    var id = 'f-' + f.k, req = f.req ? ' required' : '', val = v == null ? '' : v;
    var t = f.t || 'text';
    if (t === 'textarea') return '<textarea id="' + id + '" name="' + f.k + '" class="form-control" rows="3"' + req + '>' + esc(val) + '</textarea>';
    if (t === 'select') return '<select id="' + id + '" name="' + f.k + '" class="form-control"' + req + '>' + (f.req ? '' : '<option value=""></option>') + (f.o || []).map(function (o) { var v2 = Array.isArray(o) ? o[0] : o, l2 = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v2) + '"' + (String(v2) === String(val) ? ' selected' : '') + '>' + esc(l2) + '</option>'; }).join('') + '</select>';
    if (t === 'staff') return '<select id="' + id + '" name="' + f.k + '" class="form-control"><option value="">Nobody yet</option>' + (S.me.staff || []).map(function (u) { return '<option value="' + esc(u.email) + '"' + (u.email === String(val).toLowerCase() ? ' selected' : '') + '>' + esc(u.name) + '</option>'; }).join('') + '</select>';
    if (t === 'ref') return '<select id="' + id + '" name="' + f.k + '" class="form-control" data-ref="' + f.ref + '" data-val="' + esc(val) + '"' + req + '><option value="">' + (val ? esc(nm(val)) : 'Loading…') + '</option></select>';
    if (t === 'multi') {
      var on = Array.isArray(val) ? val : String(val || '').split(',').filter(Boolean);
      return '<div class="chips-pick" data-multi="' + f.k + '">' + (f.o || []).map(function (o) { var v2 = Array.isArray(o) ? o[0] : o, l2 = Array.isArray(o) ? o[1] : o;
        return '<label class="chip-pick"><input type="checkbox" value="' + esc(v2) + '"' + (on.indexOf(String(v2)) !== -1 ? ' checked' : '') + ' /><span>' + esc(l2) + '</span></label>'; }).join('') + (f.o && f.o.length ? '' : '<span class="text-muted">None set up yet.</span>') + '</div>';
    }
    if (t === 'member') return '<div class="member-pick" data-member="' + f.k + '"><input type="hidden" name="' + f.k + '" value="' + esc(val) + '" /><input class="form-control" data-member-q placeholder="Type 3 letters of a name" autocomplete="off" value="' + esc(val ? nm(val) : '') + '" />' +
      '<div class="member-results" hidden></div></div>';
    if (t === 'incomepick') return '<div class="income-pick" data-incomepick="' + f.k + '"><p class="text-muted">Loading collections…</p></div>';
    if (t === 'color') {
      var cv = okColor(val), none = 'None';
      return '<div class="swatches" role="radiogroup" aria-label="' + esc(f.l) + '"><input type="hidden" name="' + f.k + '" value="' + esc(cv) + '" />' +
        '<button type="button" class="swatch swatch--none' + (cv ? '' : ' on') + '" data-sw="" role="radio" aria-checked="' + !cv + '" title="' + none + '">' + none + '</button>' +
        SWATCHES.map(function (w) { return '<button type="button" class="swatch' + (w[0] === cv ? ' on' : '') + '" data-sw="' + w[0] + '" role="radio" aria-checked="' + (w[0] === cv) + '" title="' + w[1] + '" aria-label="' + w[1] + '"' + tagStyle(w[0]) + '></button>'; }).join('') +
        '<label class="swatch swatch--custom' + (cv && !SWATCHES.some(function (w) { return w[0] === cv; }) ? ' on' : '') + '" title="Pick any colour"' + tagStyle(cv || '#888888') + '><input type="color" data-sw-custom value="' + esc(cv || '#888888') + '" aria-label="Pick any colour" /></label></div>';
    }
    var type = { email: 'email', tel: 'tel', url: 'url', date: 'date', number: 'number', money: 'number', pct: 'number' }[t] || 'text';
    var extra = t === 'money' ? ' step="0.01" min="0" inputmode="decimal"' : t === 'pct' ? ' min="0" max="100"' : t === 'number' ? ' min="0"' : t === 'url' ? ' placeholder="https://"' : '';
    return '<input id="' + id + '" name="' + f.k + '" type="' + type + '" class="form-control" value="' + esc(val) + '"' + extra + req + ' />';
  }

  /** Opens the create/edit form for an entity. preset = values for a new record. Resolves with the saved record id. */
  /* member search picker (leaders can pick any active member to add to their ministry) and the deposit collection picker */
  function wirePickers(root, record) {
    $$('[data-member]', root).forEach(function (box) {
      var q = $('[data-member-q]', box), hid = $('input[type=hidden]', box), res = $('.member-results', box), timer;
      q.addEventListener('input', function () {
        clearTimeout(timer); hid.value = ''; var v = q.value.trim(); if (v.length < 3) { res.hidden = true; return; }
        timer = setTimeout(function () { api('memberLookup', { q: v }).then(function (d) {
          res.innerHTML = d.results.length ? d.results.map(function (m) { return '<button type="button" data-pick="' + esc(m.id) + '" data-name="' + esc(m.name) + '"><b>' + esc(m.name) + '</b><small>' + esc(m.id) + ' · ' + esc(m.group) + '</small></button>'; }).join('') : '<p class="text-muted">No active member found.</p>';
          res.hidden = false; }); }, 250);
      });
      res.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (!b) return; hid.value = b.getAttribute('data-pick'); q.value = b.getAttribute('data-name'); S.names[hid.value] = q.value; res.hidden = true; });
    });
    $$('[data-incomepick]', root).forEach(function (box) {
      if (record) { box.innerHTML = '<p class="text-muted">The collections in a recorded deposit cannot be changed.</p>'; return; }
      api('list', { entity: 'income', filter: { Status: 'Recorded' } }).then(function (d) {
        var rows = d.rows.filter(function (r) { return r.Method === 'Cash' || r.Method === 'Cheque'; });
        if (!rows.length) { box.innerHTML = '<p class="text-muted">There are no cash or cheque collections waiting to be deposited.</p>'; return; }
        box.innerHTML = '<div class="income-list">' + rows.map(function (r) { return '<label class="income-row"><input type="checkbox" value="' + esc(r.id) + '" data-amt="' + Number(r.Amount) + '" /><span><b>' + esc(r.Category) + '</b> ' + esc(r.id) + '<small>' + date(r.Date) + (r.Service ? ' · ' + esc(r.Service) : '') + ' · ' + esc(r.Method) + '</small></span><b>' + money(r.Amount) + '</b></label>'; }).join('') + '</div>' +
          '<p class="income-total">Selected: <b data-sel>R 0</b> <button type="button" class="btn btn--ghost btn--sm" data-all>Select all</button></p>';
        var amount = $('[name=Amount]', root);
        var upd = function () { var t = $$('input:checked', box).reduce(function (s2, x) { return s2 + Number(x.getAttribute('data-amt')); }, 0); $('[data-sel]', box).textContent = money(t); if (amount && (!amount.value || amount.getAttribute('data-auto'))) { amount.value = t ? t.toFixed(2) : ''; amount.setAttribute('data-auto', '1'); } };
        box.addEventListener('change', upd);
        $('[data-all]', box).addEventListener('click', function () { $$('input', box).forEach(function (x) { x.checked = true; }); upd(); });
        if (amount) amount.addEventListener('input', function () { amount.removeAttribute('data-auto'); });
      });
    });
  }
  function editForm(entity, record, preset) {
    var fields = F[entity]().map(function (f) { f.ent = entity; return f; }), data = Object.assign({}, preset || {}, record || {});
    var isNew = !record;
    if (['income', 'deposits', 'expenses'].indexOf(entity) !== -1 && isNew && !data.Date) data.Date = today();
    if (entity === 'budgets' && isNew && !data.Year) data.Year = new Date().getFullYear();
    var m = modal('<form class="ops-form" novalidate><div class="modal-head"><h2 class="modal-title">' + (isNew ? 'New ' : 'Edit ') + LABEL[entity] + (record ? ' <span class="ref">' + esc(record.id) + '</span>' : '') + '</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div>' +
      '<p class="form-error alert alert--error" hidden></p><div class="form-grid">' + fields.map(function (f) { return '<div class="form-group' + (f.full ? ' full' : '') + '"><label for="f-' + f.k + '">' + esc(f.l) + (f.req ? ' <i class="req">*</i>' : '') + '</label>' + inputFor(f, data[f.k]) + '</div>'; }).join('') +
      '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button type="submit" class="btn btn--primary">' + (isNew ? 'Create ' + LABEL[entity] : 'Save changes') + '</button></div></form>', 'modal--lg');
    $$('select[data-ref]', m.el).forEach(function (sel) {
      refOptions(sel.getAttribute('data-ref')).then(function (opts) {
        var v = sel.getAttribute('data-val');
        sel.innerHTML = (sel.required ? '<option value="">Choose…</option>' : '<option value="">None</option>') + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('');
      });
    });
    wirePickers(m.el, record);
    $$('.swatches', m.el).forEach(function (box) {
      var hid = $('input[type=hidden]', box), cust = $('[data-sw-custom]', box);
      var pick = function (c, btn) { hid.value = c; $$('.swatch', box).forEach(function (b) { var on = b === btn; b.classList.toggle('on', on); if (b.tagName === 'BUTTON') b.setAttribute('aria-checked', on); }); };
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-sw]'); if (b) pick(b.getAttribute('data-sw'), b); });
      cust.addEventListener('input', function () { var lab = cust.parentNode; lab.style.setProperty('--tag', cust.value); pick(okColor(cust.value), lab); });
    });
    return new Promise(function (res) {
      $('form', m.el).addEventListener('submit', function (e) {
        e.preventDefault();
        var out = record ? { id: record.id } : {};
        fields.forEach(function (f) {
          if (f.t === 'multi' || f.t === 'incomepick') { var box = $('[data-multi="' + f.k + '"],[data-incomepick="' + f.k + '"]', m.el); if (box) out[f.k] = $$('input:checked', box).map(function (x) { return x.value; }); }
          else { var inp = $('[name="' + f.k + '"]', m.el); if (inp) out[f.k] = inp.value; } });
        Object.keys(preset || {}).forEach(function (k) { if (!(k in out)) out[k] = preset[k]; });
        var btn = $('button[type=submit]', m.el); btn.disabled = true;
        api('save', { entity: entity, data: out }).then(function (r) {
          invalidate(entity); S.names[r.id] = r.record.Name || r.record.Title || r.id;
          m.close(); toast((isNew ? 'Created ' : 'Saved ') + LABEL[entity] + ' ' + r.id); res(r.id);
        }).catch(function (x) { btn.disabled = false; var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; er.scrollIntoView({ block: 'nearest' }); });
      });
    });
  }

  /* ---------------- generic list page ---------------- */
  function person(r) { return '<b>' + esc(r.Name || ((r.PreferredName || r.FirstName || '') + ' ' + (r.Surname || ''))) + '</b>'; }
  function sample(r) { return r.Demo === 'yes' ? ' <span class="sample-tag" title="Invented sample record">Sample</span>' : ''; }
  var COLS = {
    applications: [['id', 'Ref', 'ref'], ['FirstName', 'Applicant', function (r) { return person(r) + sample(r) + '<small>' + esc(r.Email || r.Phone || '') + '</small>'; }], ['AgeGroup', 'Age group'], ['Gender', 'Gender'],
      ['MinistryInterests', 'Interested in', function (r) { return esc(String(r.MinistryInterests || '').split(',').filter(Boolean).map(nm).join(', ')); }], ['Status', 'Status', 'badge'], ['Created', 'Received', 'date']],
    members: [['id', 'Ref', 'ref'], ['FirstName', 'Member', function (r) { return person(r) + sample(r) + '<small>' + esc(r.Hidden ? 'Contact details restricted' : (r.Phone || r.Email || '')) + '</small>'; }], ['AgeGroup', 'Age group'], ['Gender', 'Gender'],
      ['MaritalStatus', 'Marital status'], ['Employment', 'Employment'], ['Status', 'Status', 'badge'], ['Joined', 'Member since', 'date']],
    ministries: [['Name', 'Ministry', function (r) { return '<b>' + esc(r.Name) + '</b>' + sample(r) + '<small>' + esc(r.Description || '') + '</small>'; }], ['Leader', 'Leader', 'staff'], ['MinAge', 'Ages', function (r) { return r.MinAge !== '' || r.MaxAge !== '' ? esc((r.MinAge || 0) + '–' + (r.MaxAge || '')) : 'All'; }], ['Status', 'Status', 'badge']],
    ministryMembers: [['MemberID', 'Member', function (r) { return '<b>' + esc(nm(r.MemberID)) + '</b><small>' + esc(nm(r.MinistryID)) + '</small>'; }], ['Role', 'Role', 'badge'], ['Status', 'Status', 'badge'], ['Joined', 'Joined', 'date']],
    familyLinks: [['RelatedID', 'Family member', function (r) { return link('members', r.RelatedID, nm(r.RelatedID)); }], ['Relation', 'Relationship']],
    income: [['id', 'Ref', 'ref'], ['Date', 'Date', 'date'], ['Category', 'Category', function (r) { return '<b>' + esc(r.Category) + '</b>' + sample(r) + '<small>' + esc(r.Service || '') + '</small>'; }], ['Method', 'Method'], ['Amount', 'Amount', 'money'], ['Status', 'Status', 'badge'], ['DepositID', 'Deposit', function (r) { return r.DepositID ? link('deposits', r.DepositID, r.DepositID) : ''; }]],
    banking: [['id', 'Ref', 'ref'], ['Date', 'Date', 'date'], ['Direction', 'In / out', function (r) { return r.Direction === 'Out' ? '<span class="dir dir--out">Money out</span>' : '<span class="dir dir--in">Money in</span>'; }],
      ['Type', 'For', function (r) { return '<b>' + esc(r.Type) + '</b>' + sample(r) + '<small>' + esc(fundName(r)) + '</small>'; }], ['Reference', 'Reference', function (r) { return esc(r.Reference) + '<small>' + esc(r.DepositedBy || '') + '</small>'; }],
      ['Amount', 'Amount', function (r) { return '<span class="' + (r.Direction === 'Out' ? 'amt-out' : 'amt-in') + '">' + (r.Direction === 'Out' ? '−' : '+') + money(r.Amount) + '</span>' + (Number(r.Rejected) ? '<small>' + money(r.Rejected) + ' rejected</small>' : ''); }, 'num'],
      ['ProofName', 'Slip', function (r) { return r.HasProof ? ic('image') : '<small class="text-muted">sample</small>'; }], ['Status', 'Status', 'badge']],
    deposits: [['id', 'Ref', 'ref'], ['Date', 'Deposited', 'date'], ['Reference', 'Reference', function (r) { return esc(r.Reference) + sample(r) + '<small>' + esc(r.BankAccount || '') + '</small>'; }], ['Linked', 'Collected', 'money'], ['Amount', 'Deposited', 'money'],
      ['HasProof', 'Proof', function (r) { return r.HasProof ? badge('Attached') : '<span class="late">Missing</span>'; }], ['Status', 'Status', 'badge']],
    expenses: [['id', 'Ref', 'ref'], ['Description', 'Expense', function (r) { return '<b>' + esc(r.Description) + '</b>' + sample(r) + '<small>' + esc(r.Category) + (r.MinistryID ? ' · ' + esc(nm(r.MinistryID)) : '') + '</small>'; }], ['Requester', 'Requested by', 'staff'], ['Amount', 'Amount', 'money'], ['Status', 'Status', 'badge'], ['Date', 'Date', 'date']],
    journal: [['id', 'Entry', 'ref'], ['Date', 'Date', 'date'], ['Description', 'Description', function (r) { return esc(r.Description) + sample(r) + '<small>' + (r.LinesList || []).map(function (l) { return esc(l.a) + (l.dr ? ' Dr ' + money(l.dr) : ' Cr ' + money(l.cr)); }).join(' · ') + '</small>'; }], ['Debit', 'Amount', 'money'], ['Status', 'Status', 'badge']],
    accounts: [['Code', 'Code', 'ref'], ['Name', 'Account', function (r) { return '<b>' + esc(r.Name) + '</b><small>' + esc(r.Category || '') + '</small>'; }], ['Type', 'Type'], ['Status', 'Status', 'badge']],
    budgets: [['Year', 'Year'], ['Category', 'Category', function (r) { return '<b>' + esc(r.Category) + '</b>' + sample(r) + (r.MinistryID ? '<small>' + esc(nm(r.MinistryID)) + '</small>' : ''); }], ['Amount', 'Budget', 'money']],
    events: [['Title', 'Event', function (r) { return '<b>' + esc(r.Title) + '</b>' + sample(r) + '<small>' + esc(r.MinistryID ? nm(r.MinistryID) : 'Church-wide') + (r.Venue ? ' · ' + esc(r.Venue) : '') + '</small>'; }], ['Start', 'Date', function (r) { return date(r.Start) + (r.Time ? '<small>' + esc(r.Time) + '</small>' : ''); }], ['Category', 'Category'], ['Coordinator', 'Coordinator', 'staff'], ['Status', 'Status', 'badge']],
    tasks: [['Title', 'Task', function (r) { return '<b>' + esc(r.Title) + '</b><small>' + esc(nm(r.EventID)) + '</small>'; }], ['Owner', 'Responsible', 'staff'], ['Due', 'Due', function (r) { return r.Due ? '<span class="' + (r.Overdue ? 'late' : '') + '">' + date(r.Due) + '</span>' : ''; }], ['Priority', 'Priority', 'badge'], ['Status', 'Status', 'taskstatus']],
    documents: [['Title', 'Document', function (r) { return '<b>' + esc(r.Title) + '</b>' + sample(r) + '<small>' + esc(r.FileName || 'No file yet') + (r.Version ? ' · v' + esc(r.Version) : '') + '</small>'; }], ['Category', 'Category'], ['Confidential', 'Confidential', function (r) { return r.Confidential === 'yes' ? badge('Confidential') : ''; }], ['LinkID', 'Linked to', function (r) { return r.LinkType && r.LinkID ? link(r.LinkType, r.LinkID, nm(r.LinkID)) : ''; }], ['Updated', 'Updated', 'date']],
  };
  var FILTERS = { applications: ['Status', 'Gender'], members: ['Status', 'Gender', 'AgeGroup', 'MaritalStatus', 'Employment', 'JobSeeking'], ministries: ['Status'], income: ['Category', 'Method', 'Status'], deposits: ['Status', 'BankAccount'], banking: ['Direction', 'Type', 'MinistryID', 'Status'],
    expenses: ['Status', 'Category', 'MinistryID'], journal: ['Status'], accounts: ['Type', 'Status'], budgets: ['Year', 'Category'], events: ['Status', 'Category', 'MinistryID'], tasks: ['Status', 'Priority', 'Owner'], documents: ['Category', 'Confidential'] };
  /* Board view: [field to group by, columns in order, can drag cards to change it] */
  var BOARD = {
    applications: ['Status', function () { return L('appStatuses'); }, false],
    members: ['AgeGroup', function () { return (S.settings && S.settings.ageGroups || []).map(function (g) { return g.name; }).concat(['Unknown']); }, false],
    events: ['Status', function () { return L('eventStatuses'); }, true],
    tasks: ['Status', function () { return L('taskStatuses'); }, true],
    expenses: ['Status', function () { return L('expenseStatuses'); }, false],
    deposits: ['Status', function () { return L('depositStatuses'); }, false],
    banking: ['Status', function () { return L('bankStatuses'); }, false],
    income: ['Status', function () { return L('incomeStatuses'); }, false],
  };
  var BOARD_DEFAULT = { applications: 1, events: 0, tasks: 1, expenses: 1 };
  function boardPref(entity) { try { var v = localStorage.getItem('bjfc-view-' + entity); if (v) return v === 'board'; } catch (e) { /* storage blocked */ } return !!BOARD_DEFAULT[entity]; }
  /* Calendar: which date each kind of record sits on ([start, end] spans several days). Timeline: projects only. */
  var CAL = { events: ['Start', 'End'], tasks: ['Due'], income: ['Date'], expenses: ['Date'], deposits: ['Date'], banking: ['Date'], members: ['Joined'] };
  function viewPref(entity) {
    var v = ''; try { v = localStorage.getItem('bjfc-view-' + entity) || ''; } catch (e) { /* storage blocked */ }
    if (v === 'cal' && CAL[entity]) return 'cal'; if (v === 'time' && entity === 'projects') return 'time';
    return BOARD[entity] && boardPref(entity) ? 'board' : 'table';
  }
  function fdate(d) { return d instanceof Date ? d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() : date(d); }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayOf(v) { if (!v) return null; var d = new Date(v); if (isNaN(d)) return null; return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function calItems(entity, rows) {
    var keys = CAL[entity], out = [];
    rows.forEach(function (r) {
      var a = dayOf(r[keys[0]]), b = keys[1] ? dayOf(r[keys[1]]) : null;
      if (!a && b) a = b; if (!a) return; if (!b || b < a) b = a;
      var span = Math.round((b - a) / 864e5); if (span > 120) { b = a; span = 0; }
      out.push({ r: r, a: a, b: b, tag: tagOf(entity, r)[0], title: cardTitle(entity, r), done: /^(Done|Paid|Completed|Cancelled|Accepted|Declined|Won|Lost)$/.test(r.Status || r.Stage || r.Shown || '') });
    });
    return out;
  }
  function calendar(entity, rows, st) {
    var items = calItems(entity, rows), now = new Date(), today = ymd(now);
    var m = st.month || new Date(now.getFullYear(), now.getMonth(), 1), first = new Date(m.getFullYear(), m.getMonth(), 1);
    var start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    var undated = rows.length - items.length, cells = '';
    for (var i = 0; i < 42; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i); var key = ymd(d);
      var here = items.filter(function (it) { return d >= it.a && d <= it.b; });
      var late = function (it) { return !it.done && it.b < dayOf(now) && entity !== 'payments'; };
      cells += '<div class="cal-day' + (d.getMonth() !== m.getMonth() ? ' cal-day--out' : '') + (key === today ? ' cal-day--today' : '') + ((d.getDay() + 6) % 7 > 4 ? ' cal-day--wkend' : '') + '"><span class="cal-num">' + d.getDate() + '</span>' +
        here.slice(0, st.openDay === key ? 99 : 4).map(function (it) { return '<a class="cal-item' + (it.tag ? ' tagged' : '') + (it.done ? ' cal-item--done' : '') + (late(it) ? ' cal-item--late' : '') + '"' + tagStyle(it.tag) + ' href="#/' + entity + '/' + encodeURIComponent(it.r.id) + '" title="' + esc(it.title + (it.a < it.b ? ' (' + fdate(it.a) + ' to ' + fdate(it.b) + ')' : '')) + '">' + esc(it.title) + '</a>'; }).join('') +
        (here.length > 4 && st.openDay !== key ? '<button type="button" class="cal-more" data-calday="' + key + '">+' + (here.length - 4) + ' more</button>' : '') + '</div>';
    }
    var title = m.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' });
    var inMonth = items.filter(function (it) { return it.b >= first && it.a < new Date(m.getFullYear(), m.getMonth() + 1, 1); }).length;
    return '<div class="cal"><div class="cal-head"><div class="cal-nav"><button type="button" class="btn btn--ghost btn--sm" data-calmove="-1" aria-label="Previous month">‹</button><h3>' + esc(title) + '</h3><button type="button" class="btn btn--ghost btn--sm" data-calmove="1" aria-label="Next month">›</button><button type="button" class="btn btn--ghost btn--sm" data-calmove="0">Today</button></div>' +
      '<span class="text-muted">' + inMonth + ' this month' + (undated ? ' · ' + undated + ' without a ' + CAL[entity].map(function (k) { return k === 'NextDate' ? 'next action date' : k === 'ValidUntil' ? 'valid-until date' : k.toLowerCase() + ' date'; }).join(' or ') : '') + '</span></div>' +
      '<div class="cal-grid" role="grid">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (w) { return '<div class="cal-wd">' + w + '</div>'; }).join('') + cells + '</div></div>';
  }
  /* Timeline: one bar per project from start to due date, across the months */
  function progress(p) { p = Number(p) || 0; return '<span class="prog"><i style="width:' + Math.min(100, p) + '%"></i></span><small>' + p + '%</small>'; }
  function health(r) { if (!r.LastChecked) return '<span class="text-muted">Not checked</span>'; return '<span class="dot dot--' + (r.Health === 'Up' ? 'up' : 'down') + '"></span>' + esc(r.Health) + ' <small>' + ago(r.LastChecked) + '</small>'; }
  function cell(c, r) {
    var v = r[c[0]], t = c[2];
    if (typeof t === 'function') return t(r);
    if (t === 'ref') return '<span class="ref">' + esc(v) + '</span>';
    if (t === 'money') return money(v);
    if (t === 'badge') return badge(v);
    if (t === 'date') return date(v);
    if (t === 'staff') return v ? '<span class="cell-person"><span class="avatar">' + initials(nm(v)) + '</span>' + esc(nm(v).split(' ')[0]) + '</span>' : '<span class="text-muted">–</span>';
    if (t === 'taskstatus') return r._canEdit ? '<select class="form-control form-control--sm" data-task-status="' + esc(r.id) + '">' + L('taskStatuses').map(function (s) { return '<option' + (s === v ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' : badge(v);
    return esc(v);
  }
  function table(entity, rows, opts) {
    opts = opts || {};
    var cols = opts.cols || COLS[entity];
    if (!rows.length) return '<div class="empty">' + ic('folder') + '<p>' + esc(opts.empty || 'Nothing here yet.') + '</p></div>';
    return '<div class="table-scroll"><table class="data-table"><thead><tr>' + cols.map(function (c) { return '<th' + (c[2] === 'money' ? ' class="num"' : '') + '>' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { var tg = tagOf(entity, r); return '<tr data-href="#/' + entity + '/' + encodeURIComponent(r.id) + '" tabindex="0"' + (tg[0] ? ' class="tagged"' + tagStyle(tg[0]) : '') + '>' + cols.map(function (c, i) { return '<td' + (c[2] === 'money' ? ' class="num"' : '') + '>' + (i === 0 ? tagDot(tg[0], tg[1]) : '') + cell(c, r) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function listPage(entity, extra) {
    extra = extra || {};
    setTitle(TITLE[entity]);
    var st = (S.listState[entity] = S.listState[entity] || { q: '', f: {}, view: viewPref(entity) }); if (!st.view) st.view = viewPref(entity); st.board = st.view === 'board';
    return api('list', Object.assign({ entity: entity }, extra.query || {})).then(function (d) {
      mergeRefs(d);
      var rows = d.rows.map(function (r) { r._canEdit = d.canEdit; return r; });
      if (extra.prefilter) rows = rows.filter(extra.prefilter);
      var fl = FILTERS[entity] || [];
      var opts = {}; fl.forEach(function (k) { opts[k] = Array.from(new Set(rows.map(function (r) { return r[k]; }).filter(Boolean))).sort(); });
      var canNew = d.canEdit && ['journal', 'applications'].indexOf(entity) === -1 && extra.canNew !== false;
      view.innerHTML = '<div class="page-intro"><div><h1>' + TITLE[entity] + '</h1><p>' + esc(extra.intro || '') + '</p></div><div class="toolbar-right">' + (extra.buttons || '') +
        (BOARD[entity] || CAL[entity] ? '<div class="seg view-seg">' + [['table', 'List', 1], ['board', 'Board', BOARD[entity]], ['cal', 'Calendar', CAL[entity]], ['time', 'Timeline', entity === 'projects']].filter(function (v) { return v[2]; }).map(function (v) { return '<button class="seg-btn' + (st.view === v[0] ? ' on' : '') + '" data-view="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>' : '') +
        '<button class="btn btn--ghost btn--sm" data-export>' + ic('file') + ' Export CSV</button>' + (canNew ? '<button class="btn btn--primary btn--sm" data-new>+ ' + (extra.newLabel || 'New ' + LABEL[entity]) + '</button>' : '') + '</div></div>' +
        (extra.top || '') +
        '<section class="card"><div class="toolbar list-toolbar"><div class="toolbar-left"><input type="search" class="form-control" data-q placeholder="Filter ' + TITLE[entity].toLowerCase() + '" value="' + esc(st.q) + '" />' +
        fl.map(function (k) { return '<select class="form-control" data-f="' + k + '"><option value="">' + ({ Owner: 'Owner', MinistryID: 'Ministry', AgeGroup: 'Age group', JobSeeking: 'Looking for work', MaritalStatus: 'Marital status', BankAccount: 'Account' }[k] || k.replace(/([a-z])([A-Z])/g, '$1 $2')) + ': all</option>' + opts[k].map(function (o) { return '<option value="' + esc(o) + '"' + (st.f[k] === o ? ' selected' : '') + '>' + esc(k === 'Owner' || k === 'MinistryID' ? nm(o) : o) + '</option>'; }).join('') + '</select>'; }).join('') +
        '</div><span class="text-muted" data-count-label></span></div><div class="tag-key" data-tagkey hidden></div><div data-list></div></section>';
      var draw = function () {
        var q = st.q.toLowerCase();
        var shown = rows.filter(function (r) {
          if (q && JSON.stringify(r).toLowerCase().indexOf(q) === -1 && nm(r.MinistryID).toLowerCase().indexOf(q) === -1) return false;
          if (st.tag && tagOf(entity, r)[0] !== st.tag) return false;
          return Object.keys(st.f).every(function (k) { return !st.f[k] || String(r[k]) === st.f[k]; });
        });
        // colour key: one chip per colour in this list; click to show only that colour
        var keys = {}; rows.forEach(function (r) { var tg = tagOf(entity, r); if (tg[0]) { keys[tg[0]] = keys[tg[0]] || { n: 0, names: {} }; keys[tg[0]].n++; if (tg[1]) keys[tg[0]].names[tg[1]] = 1; } });
        var kl = Object.keys(keys), kb = $('[data-tagkey]');
        if (st.tag && !keys[st.tag]) st.tag = '';
        kb.hidden = !kl.length;
        kb.innerHTML = kl.length ? '<span class="tag-key-label">Colours</span>' + kl.map(function (c) { var names = Object.keys(keys[c].names); return '<button type="button" class="tag-chip' + (st.tag === c ? ' on' : '') + '" data-tag="' + c + '"' + tagStyle(c) + ' aria-pressed="' + (st.tag === c) + '">' + esc(names.slice(0, 2).join(', ') + (names.length > 2 ? ' +' + (names.length - 2) : '') || 'Tagged') + ' <small>' + keys[c].n + '</small></button>'; }).join('') + (st.tag ? '<button type="button" class="btn btn--ghost btn--sm" data-tag="">Show all</button>' : '') : '';
        $('[data-count-label]').textContent = shown.length + ' of ' + rows.length;
        $('[data-list]').innerHTML = st.view === 'board' && BOARD[entity] ? board(entity, shown) : st.view === 'cal' && CAL[entity] ? calendar(entity, shown, st) : table(entity, shown, { empty: rows.length ? 'Nothing matches the filter.' : 'No ' + TITLE[entity].toLowerCase() + ' yet.' });
        S.lastRows = shown;
      };
      draw();
      // drag a card to another column to change its status (desktop)
      if (BOARD[entity] && BOARD[entity][2] && d.canEdit) {
        var dragId = null;
        view.addEventListener('dragstart', function (e) { var c = e.target.closest('.board-card'); if (!c) return; dragId = c.getAttribute('data-id'); c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragId); } catch (x) { /* old browsers */ } });
        view.addEventListener('dragend', function (e) { var c = e.target.closest('.board-card'); if (c) c.classList.remove('dragging'); $$('.board-col.drop').forEach(function (x) { x.classList.remove('drop'); }); });
        view.addEventListener('dragover', function (e) { var col = e.target.closest('.board-col'); if (!col || !dragId) return; e.preventDefault(); $$('.board-col.drop').forEach(function (x) { if (x !== col) x.classList.remove('drop'); }); col.classList.add('drop'); });
        view.addEventListener('drop', function (e) {
          var col = e.target.closest('.board-col'); if (!col || !dragId) return; e.preventDefault();
          var to = col.getAttribute('data-group'), key = BOARD[entity][0], r = rows.find(function (x) { return x.id === dragId; }); dragId = null;
          col.classList.remove('drop');
          if (!r || r[key] === to) return;
          var from = r[key], data = { id: r.id }; data[key] = to; r[key] = to; draw();
          api('save', { entity: entity, data: data }).then(function () { invalidate(entity); toast(esc(r.Name || r.Title || r.Subject || r.id) + ' moved to ' + to); })
            .catch(function (err) { r[key] = from; draw(); fail(err); });
        });
      }
      view.addEventListener('input', function (e) { if (e.target.matches('[data-q]')) { st.q = e.target.value; draw(); } });
      view.addEventListener('change', function (e) {
        if (e.target.matches('[data-f]')) { st.f[e.target.getAttribute('data-f')] = e.target.value; draw(); }
        var ts = e.target.closest('[data-task-status]');
        if (ts) { api('save', { entity: 'tasks', data: { id: ts.getAttribute('data-task-status'), Status: ts.value } }).then(function () { toast('Task updated'); var r = rows.find(function (x) { return x.id === ts.getAttribute('data-task-status'); }); if (r) r.Status = ts.value; }).catch(fail); }
      });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new]')) editForm(entity, null, extra.preset).then(function (id) { go('#/' + entity + '/' + id); });
        var tb = e.target.closest('[data-tag]'); if (tb) { var tc = tb.getAttribute('data-tag'); st.tag = st.tag === tc ? '' : tc; draw(); return; }
        var cm = e.target.closest('[data-calmove]'); if (cm) { var dlt = +cm.getAttribute('data-calmove'), base = st.month || new Date(new Date().getFullYear(), new Date().getMonth(), 1); st.month = dlt ? new Date(base.getFullYear(), base.getMonth() + dlt, 1) : null; draw(); return; }
        var cd = e.target.closest('[data-calday]'); if (cd) { st.openDay = cd.getAttribute('data-calday'); draw(); return; }
        var vb = e.target.closest('[data-view]'); if (vb) { st.view = vb.getAttribute('data-view'); st.board = st.view === 'board'; try { localStorage.setItem('bjfc-view-' + entity, st.view === 'table' ? 'list' : st.view); } catch (x) { /* storage blocked */ } $$('[data-view]').forEach(function (b) { b.classList.toggle('on', b === vb); }); draw(); }
        if (e.target.closest('[data-export]')) {
          var cols = Object.keys(rows[0] || {}).filter(function (k) { return k[0] !== '_' && k !== 'Lines' && k !== 'id'; });
          download(entity + '-' + today() + '.csv', csv([cols].concat(S.lastRows.map(function (r) { return cols.map(function (k) { return r[k]; }); }))));
        }
      });
      if (extra.after) extra.after(rows, d);
    });
  }
  function cardTitle(entity, r) { return r.Name || r.Title || r.Description || (r.Category ? r.Category + ' ' + money(r.Amount) : '') || r.id; }
  function cardSub(entity, r) {
    if (entity === 'members' || entity === 'applications') return (r.Gender || '') + (r.Age !== null && r.Age !== undefined && r.Age !== '' ? ' · ' + r.Age + ' yrs' : '');
    if (entity === 'events') return (r.MinistryID ? nm(r.MinistryID) : 'Church-wide') + (r.Venue ? ' · ' + r.Venue : '');
    if (entity === 'tasks') return r.EventID ? nm(r.EventID) : '';
    if (entity === 'expenses') return r.Category + (r.MinistryID ? ' · ' + nm(r.MinistryID) : '');
    if (entity === 'deposits') return r.Reference || r.BankAccount;
    if (entity === 'banking') return (r.Direction === 'Out' ? 'Money out · ' : 'Money in · ') + fundName(r);
    if (entity === 'income') return r.Service || r.Method;
    return '';
  }
  function cardMeta(entity, r) {
    var out = [];
    if (r.Amount) out.push('<b>' + money(r.Amount) + '</b>');
    if (r.Priority && r.Priority !== 'Normal') out.push(badge(r.Priority));
    var due = r.Due || r.Start || r.Date || (entity === 'applications' ? r.Created : '');
    if (due) out.push('<span>' + ic('calendar', 'ic-xs') + date(due) + '</span>');
    var who = r.Owner || r.Coordinator || r.Requester;
    if (who) out.push('<span class="avatar avatar--xs" title="' + esc(nm(who)) + '">' + esc(initials(nm(who))) + '</span>');
    if (r.Demo === 'yes') out.push('<span class="sample-tag">Sample</span>');
    return '<span class="board-meta">' + out.join('') + '</span>';
  }
  function board(entity, rows) {
    var cfg = BOARD[entity], key = cfg[0], groups = cfg[1]().slice(), drag = cfg[2] && rows.length && rows[0]._canEdit;
    rows.forEach(function (r) { if (r[key] && groups.indexOf(r[key]) === -1) groups.push(r[key]); });
    return '<div class="board' + (drag ? ' board--drag' : '') + '">' + groups.map(function (g) {
      var items = rows.filter(function (r) { return r[key] === g; });
      var sum = items.reduce(function (s, r) { return s + (Number(r.Value || r.Total || r.Amount || 0) || 0); }, 0);
      return '<div class="board-col" data-group="' + esc(g) + '"><div class="board-head"><b>' + esc(g) + '</b><span>' + items.length + (sum ? ' · ' + moneyShort(sum) : '') + '</span></div>' +
        items.map(function (r) {
          var tg = tagOf(entity, r);
          return '<a class="board-card' + (tg[0] ? ' tagged' : '') + '"' + tagStyle(tg[0]) + ' data-id="' + esc(r.id) + '"' + (drag ? ' draggable="true"' : '') + ' href="#/' + entity + '/' + encodeURIComponent(r.id) + '"><span class="board-top"><span class="board-id">' + esc(r.id) + '</span>' + (tg[0] && tg[1] && tg[1] !== cardTitle(entity, r) ? '<span class="board-tag">' + esc(tg[1]) + '</span>' : '') + '</span><b>' + esc(cardTitle(entity, r)) + '</b><small>' + esc(cardSub(entity, r) || '') + '</small>' +
            cardMeta(entity, r) + '</a>';
        }).join('') + (items.length ? '' : '<p class="board-empty">' + (drag ? 'Drop here' : 'None') + '</p>') + '</div>';
    }).join('') + '</div>';
  }

  /* ---------------- generic detail page ---------------- */
  function fieldValue(f, r) {
    var v = r[f.k];
    if (v === '' || v == null || (Array.isArray(v) && !v.length)) return '<span class="text-muted">–</span>';
    switch (f.t) {
      case 'money': return money(v);
      case 'date': return date(v);
      case 'staff': return esc(nm(v));
      case 'ref': return link(f.ref, v);
      case 'member': return link('members', v, nm(v));
      case 'multi': return String(v).split(',').filter(Boolean).map(function (x) { return '<span class="chip">' + esc(f.o && f.o.length && Array.isArray(f.o[0]) ? nm(x) : x) + '</span>'; }).join(' ');
      case 'incomepick': return String(v).split(',').filter(Boolean).map(function (x) { return link('income', x, x); }).join(', ');
      case 'url': return ext(v);
      case 'email': return '<a href="mailto:' + esc(v) + '">' + esc(v) + '</a>';
      case 'tel': return '<a href="tel:' + esc(String(v).replace(/\s/g, '')) + '">' + esc(v) + '</a>';
      case 'select': return f.o && f.o.length && Array.isArray(f.o[0]) ? esc((f.o.find(function (o) { return o[0] === v; }) || [0, v])[1]) : badge(v);
      case 'pct': return progress(v);
      case 'color': return okColor(v) ? '<span class="tag-chip"' + tagStyle(okColor(v)) + '>' + esc((SWATCHES.find(function (w) { return w[0] === okColor(v); }) || [0, okColor(v)])[1]) + '</span>' : '<span class="text-muted">–</span>';
      case 'textarea': return '<span class="pre">' + esc(v) + '</span>';
    }
    return esc(v);
  }
  var RELATED_LABEL = { ministryMembers: 'Ministries', familyLinks: 'Family', documents: 'Documents', income: 'Income', events: 'Events', expenses: 'Expenses', tasks: 'Tasks', journal: 'Journal entries', members: 'Members' };
  function detailPage(entity, id) {
    return api('get', { entity: entity, id: id }).then(function (d) {
      mergeRefs(d);
      var r = d.record;
      var title = r.Name || r.Title || r.Description || (entity === 'income' ? r.Category + ' ' + money(r.Amount) : entity === 'deposits' ? 'Deposit ' + money(r.Amount) : entity === 'banking' ? (r.Direction === 'Out' ? 'Payment ' : 'Deposit ') + money(r.Amount) + ': ' + r.Type : entity === 'journal' ? 'Journal entry ' + r.id : entity === 'accounts' ? r.Code + ' ' + r.Name : entity === 'budgets' ? r.Year + ' ' + r.Category : '') || r.id;
      setTitle(title);
      var fields = F[entity]().filter(function (f) { return ['Title', 'Description'].indexOf(f.k) === -1 || entity === 'journal'; });
      var hook = DETAIL[entity] ? DETAIL[entity](r, d) : {};
      var status = r.Status;
      view.innerHTML = '<a class="back" href="#/' + entity + '">' + ic('arrow', 'flip') + ' ' + TITLE[entity] + '</a>' +
        '<div class="detail-header"><div><span class="ref">' + esc(r.id) + '</span><h1 class="detail-title">' + (function () { var tg = tagOf(entity, r); return tg[0] ? '<span class="tag-chip tag-chip--head"' + tagStyle(tg[0]) + ' title="Colour">' + esc(tg[1] || '') + '</span>' : ''; })() + esc(title) + '</h1><div class="detail-badges">' + badge(status) + (r.Health && entity === 'projects' ? badge(r.Health) : '') + (r.Priority ? badge(r.Priority) : '') + (r.Demo === 'yes' ? '<span class="badge badge--violet">Demo record</span>' : '') + '</div></div>' +
        '<div class="detail-actions">' + (hook.actions || '') + (d.canEdit && !hook.noEdit ? '<button class="btn btn--primary btn--sm" data-edit>' + 'Edit' + '</button>' : '') + (can('data.erase') ? '<button class="btn btn--ghost btn--sm danger" data-delete>Delete</button>' : '') + '</div></div>' +
        (hook.top || '') +
        '<div class="detail-grid"><div class="detail-main">' + (hook.main || '') +
        '<section class="card"><div class="card-header"><h2 class="card-title">Details</h2></div><div class="detail-fields">' + fields.map(function (f) { return '<div class="' + (f.full ? 'full' : '') + '"><div class="detail-field-label">' + esc(f.l) + '</div><div class="detail-field-value">' + fieldValue(f, r) + '</div></div>'; }).join('') + '</div></section>' +
        Object.keys(d.related || {}).filter(function (k) { return !(hook.skipRelated || []).includes(k); }).map(function (k) {
          var rows = d.related[k];
          var add = hook.add && hook.add[k] ? '<button class="btn btn--ghost btn--sm" data-add="' + k + '">+ Add</button>' : '';
          if (!rows.length) return '<section class="card card--empty"><div class="card-header"><h2 class="card-title">' + RELATED_LABEL[k] + ' <span class="count-pill">0</span></h2><span class="text-muted">None yet</span>' + add + '</div></section>';
          return '<section class="card"><div class="card-header"><h2 class="card-title">' + RELATED_LABEL[k] + ' <span class="count-pill">' + rows.length + '</span></h2>' + add + '</div>' + table(k, rows.map(function (x) { x._canEdit = false; return x; }), { empty: 'None yet.' }) + '</section>';
        }).join('') +
        '</div><div class="detail-sidebar">' + (hook.side || '') +
        '<section class="card"><div class="card-header"><h2 class="card-title">History</h2></div><ul class="timeline-list">' +
        (d.activity.length ? d.activity.map(function (a) { return '<li><b>' + esc(prettyAction(a.action)) + '</b><small>' + esc(a.actor) + ' · ' + ago(a.time) + '</small>' + (a.details ? '<span>' + esc(a.details) + '</span>' : '') + '</li>'; }).join('') : '<li class="text-muted">No changes recorded yet.</li>') +
        '</ul><p class="card-sub">Created ' + date(r.Created) + (r.Updated ? ' · updated ' + ago(r.Updated) : '') + '</p></section></div></div>';
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-edit]')) editForm(entity, r).then(rerender);
        if (e.target.closest('[data-delete]')) confirmBox('Delete ' + LABEL[entity] + ' ' + r.id + '? This cannot be undone.', 'Delete').then(function (yes) { if (yes) api('remove', { entity: entity, id: r.id }).then(function () { invalidate(entity); toast('Deleted ' + r.id); go('#/' + entity); }).catch(fail); });
        var add = e.target.closest('[data-add]'); if (add && hook.add) { var k = add.getAttribute('data-add'); editForm(k, null, hook.add[k]).then(rerender); }
        if (hook.click) hook.click(e, r, d);
      });
      if (hook.after) hook.after();
    });
  }
  var SING = { applications: 'registration', members: 'member', familylinks: 'family link', ministries: 'ministry', ministrymembers: 'ministry member', income: 'income', deposits: 'deposit', banking: 'bank slip', expenses: 'expense', accounts: 'account', budgets: 'budget', events: 'event', tasks: 'task', documents: 'document' };
  function prettyAction(a) { var m = /^([a-zA-Z]+)_(created|updated|deleted)$/.exec(a); if (m) m[1] = m[1].toLowerCase(); if (m && SING[m[1]]) return m[2][0].toUpperCase() + m[2].slice(1) + ' ' + SING[m[1]]; return String(a).replace(/_/g, ' ').replace(/^(\w)/, function (c) { return c.toUpperCase(); }); }

  /* ---------------- files: pick, send, open (private; contents come from the backend) ---------------- */
  var UPLOAD_MAX = 10 * 1024 * 1024;
  function fsize(n) { n = Number(n) || 0; return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; }
  function readB64(file) { return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).replace(/^data:[^,]*,/, '')); }; fr.onerror = function () { rej(new Error('Could not read the file.')); }; fr.readAsDataURL(file); }); }
  function pickFile(accept) {
    return new Promise(function (res) {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = accept || ''; inp.style.display = 'none';
      inp.addEventListener('change', function () { var f = inp.files[0]; inp.remove(); if (!f) return; if (f.size > UPLOAD_MAX) { toast('Files can be up to 10 MB.', 'bad'); return; } res(f); });
      document.body.appendChild(inp); inp.click();
    });
  }
  function openFile(d) {
    var bin = atob(d.data), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([arr], { type: d.mime || 'application/octet-stream' }));
    if (/^(image\/|application\/pdf)/.test(d.mime)) { var w = window.open(url, '_blank', 'noopener'); if (!w) { var a0 = document.createElement('a'); a0.href = url; a0.download = d.name; a0.click(); } }
    else { var a = document.createElement('a'); a.href = url; a.download = d.name || 'file'; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  function attach(kind, id, accept) {
    return pickFile(accept || '.pdf,.png,.jpg,.jpeg,.webp,.heic').then(function (f) {
      toast('Uploading ' + f.name + '…');
      return readB64(f).then(function (b64) { return api('attachProof', { kind: kind, id: id, name: f.name, data: b64 }); }).then(function () { toast('Attached ' + f.name); rerender(); }, fail);
    });
  }
  /** Upload a document; meta = { Title, Category, LinkType, LinkID, Confidential } or { id } for a new version. */
  function uploadDoc(meta) {
    if (meta.id) return pickFile().then(function (f) { toast('Uploading ' + f.name + '…'); return readB64(f).then(function (b64) { return api('uploadDocument', { meta: { id: meta.id }, name: f.name, data: b64 }); }).then(function (r) { toast('Version ' + r.version + ' uploaded'); rerender(); }, fail); });
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">Upload a document</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group full"><label>File (PDF, Word, Excel, PowerPoint, images, up to 10 MB) *</label><input class="form-control" type="file" name="file" required /></div>' +
      '<div class="form-group full"><label>Title</label><input class="form-control" name="Title" value="' + esc(meta.Title || '') + '" placeholder="Taken from the file name if empty" /></div>' +
      '<div class="form-group"><label>Category</label><select class="form-control" name="Category">' + L('docCategories').map(function (c) { return '<option' + (c === (meta.Category || 'Other') ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<div class="form-group"><label>Confidential</label><select class="form-control" name="Confidential"><option value="no">No</option>' + (can('documents.confidential') ? '<option value="yes">Yes: only people with confidential access</option>' : '') + '</select></div>' +
      (meta.LinkType ? '<div class="form-group full"><p class="text-muted">Linked to ' + esc(LABEL[meta.LinkType] || meta.LinkType) + ' ' + esc(nm(meta.LinkID) || meta.LinkID) + '</p></div>' : '') +
      '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Upload</button></div></form>');
    var f = $('form', m.el);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var file = f.file.files[0], er = $('.form-error', m.el);
      if (!file) { er.textContent = 'Choose a file.'; er.hidden = false; return; }
      if (file.size > UPLOAD_MAX) { er.textContent = 'Files can be up to 10 MB.'; er.hidden = false; return; }
      var btn = $('button.btn--primary', m.el); btn.disabled = true; btn.textContent = 'Uploading…';
      readB64(file).then(function (b64) { return api('uploadDocument', { name: file.name, data: b64, meta: { Title: f.Title.value.trim(), Category: f.Category.value, Confidential: f.Confidential.value, LinkType: meta.LinkType || '', LinkID: meta.LinkID || '' } }); })
        .then(function (r) { m.close(); invalidate('documents'); toast('Uploaded ' + r.id); rerender(); }, function (x) { btn.disabled = false; btn.textContent = 'Upload'; er.textContent = x.message; er.hidden = false; });
    });
  }
  /* small helpers for the detail screens */
  function card(title, body, extraHead) { return '<section class="card"><div class="card-header"><h2 class="card-title">' + title + '</h2>' + (extraHead || '') + '</div>' + body + '</section>'; }
  function promptModal(title, body, okText, onOk) {
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + esc(title) + '</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p>' + body +
      '<div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">' + esc(okText) + '</button></div></form>');
    var f = $('form', m.el);
    wirePickers(m.el);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var btn = $('button.btn--primary', m.el); btn.disabled = true;
      Promise.resolve(onOk(f, m)).then(function () { m.close(); }, function (x) { btn.disabled = false; var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
    return m;
  }
  function chipsPick(name, opts, on) { return '<div class="chips-pick" data-multi="' + name + '">' + opts.map(function (o) { return '<label class="chip-pick"><input type="checkbox" value="' + esc(o[0]) + '"' + (on.indexOf(o[0]) !== -1 ? ' checked' : '') + ' /><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</div>'; }
  function checked(root, name) { return $$('[data-multi="' + name + '"] input:checked', root).map(function (x) { return x.value; }); }
  function stepTrack(steps, current) {
    var i = steps.indexOf(current);
    return '<ol class="stage-track">' + steps.map(function (s, k) { return '<li class="' + (k < i ? 'done' : k === i ? 'now' : '') + '"><span></span><small>' + esc(s) + '</small></li>'; }).join('') + '</ol>';
  }
  function hbars(parts, drill) {
    var max = Math.max.apply(null, parts.map(function (p) { return p[1]; }).concat([1]));
    return '<div class="hbars">' + parts.map(function (p) { var inner = '<span>' + esc(p[0]) + '</span><div><i style="width:' + (p[1] / max * 100) + '%"></i></div><b>' + p[1] + '</b>';
      return drill && p[1] ? '<button type="button" class="hbar hbar--btn" data-drill="' + esc(drill) + '" data-val="' + esc(p[0]) + '" title="Show these members">' + inner + '</button>' : '<div class="hbar">' + inner + '</div>'; }).join('') + '</div>';
  }
  function objParts(o) { return Object.keys(o || {}).map(function (k) { return [k, o[k]]; }); }

  /* ---------------- per-record screens ---------------- */
  var DETAIL = {
    applications: function (r, d) {
      var pending = r.Status === 'Pending', review = pending && can('applications.review');
      var dups = d.duplicates || [];
      var kids = r.ChildrenList || [];
      var top = (dups.length ? '<div class="alert alert--warn">' + ic('info') + '<div><b>Possible existing member' + (dups.length === 1 ? '' : 's') + '.</b> Check before approving, so nobody gets two records.<ul class="dup-list">' +
        dups.map(function (m) { return '<li>' + link('members', m.id, m.Name) + ' <small>' + esc([m.id, m.AgeGroup, m.Phone, m.Email].filter(Boolean).join(' · ')) + '</small>' + (review ? ' <button class="btn btn--ghost btn--sm" data-link-to="' + esc(m.id) + '">Link to this member</button>' : '') + '</li>'; }).join('') + '</ul></div></div>' : '') +
        (kids.length ? card('Children on the form', '<ul class="plain-list">' + kids.map(function (k) { return '<li><b>' + esc(k.name) + '</b>' + (k.dob ? ' <small>born ' + date(k.dob) + '</small>' : '') + '</li>'; }).join('') + '</ul>') : '') +
        (r.Status !== 'Pending' ? '<div class="alert alert--info">' + ic('info') + '<span>' + esc(r.Status) + (r.ReviewedBy ? ' by ' + esc(nm(r.ReviewedBy)) : '') + (r.ReviewedAt ? ' on ' + date(r.ReviewedAt) : '') + (r.MemberID ? ': member ' + link('members', r.MemberID, r.MemberID) : '') + (r.ReviewNote ? '. ' + esc(r.ReviewNote) : '') + '</span></div>' : '');
      var acts = review ? '<button class="btn btn--primary btn--sm" data-approve>Approve as new member</button><button class="btn btn--ghost btn--sm" data-link-to="">Link to existing member</button><button class="btn btn--ghost btn--sm danger" data-decline>Decline</button>' : '';
      return { top: top, actions: acts, noEdit: !pending, click: function (e) {
        var interests = String(r.MinistryInterests || '').split(',').filter(Boolean);
        if (e.target.closest('[data-approve]')) promptModal('Approve ' + r.Name, '<p class="text-muted">Creates a member record' + (kids.length ? ' (and records for the ' + kids.length + ' child' + (kids.length === 1 ? '' : 'ren') + ' listed, linked to the parent)' : '') + ' and adds them to the ministries you tick.</p><div class="form-group"><label>Ministries</label>' + chipsPick('mins', mins(), interests) + '</div>' +
          (kids.length ? '<label class="choice"><input type="checkbox" name="children" checked /> Create records for the children</label>' : '') + '<div class="form-group"><label>Note (optional)</label><input class="form-control" name="note" /></div>', 'Approve', function (f, m) {
          return api('reviewApplication', { id: r.id, decision: 'approve', ministries: checked(m.el, 'mins'), children: f.children ? f.children.checked : false, note: f.note.value }).then(function (x) { toast('Member ' + x.memberId + ' created'); invalidate('members'); go('#/members/' + x.memberId); });
        });
        var lk = e.target.closest('[data-link-to]');
        if (lk) { var pre = lk.getAttribute('data-link-to'); promptModal('Link ' + r.Name + ' to an existing member', '<div class="form-group"><label>Member</label>' + inputFor({ k: 'memberId', t: 'member' }, pre) + '</div><div class="form-group"><label>Ministries to add</label>' + chipsPick('mins', mins(), interests) + '</div>' +
          '<label class="choice"><input type="checkbox" name="update" /> Update their contact, education and work details from this registration</label><div class="form-group"><label>Note (optional)</label><input class="form-control" name="note" /></div>', 'Link', function (f, m) {
          if (!f.memberId.value) return Promise.reject(new Error('Choose the member.'));
          return api('reviewApplication', { id: r.id, decision: 'link', memberId: f.memberId.value, update: f.update.checked, ministries: checked(m.el, 'mins'), note: f.note.value }).then(function (x) { toast('Linked to ' + x.memberId); go('#/members/' + x.memberId); });
        }); }
        if (e.target.closest('[data-decline]')) promptModal('Decline ' + r.Name, '<div class="form-group"><label>Reason (kept with the registration) *</label><textarea class="form-control" name="note" rows="3" required></textarea></div>', 'Decline', function (f) {
          return api('reviewApplication', { id: r.id, decision: 'decline', note: f.note.value }).then(function () { toast('Registration declined'); rerender(); });
        });
      } };
    },
    members: function (r, d) {
      var side = '<section class="card stat-card"><div class="stat"><small>Age group</small><b>' + esc(r.AgeGroup || '–') + '</b></div><div class="stat"><small>Age</small><b>' + (r.Age !== null && r.Age !== '' && r.Age !== undefined ? esc(r.Age) : '–') + '</b></div>' +
        '<div class="stat"><small>Ministries</small><b>' + ((d.related.ministryMembers || []).filter(function (x) { return x.Status === 'Active'; }).length) + '</b></div><div class="stat"><small>Member since</small><b>' + (r.Joined ? date(r.Joined) : '–') + '</b></div></section>';
      var acts = (can('members.edit') ? '<button class="btn btn--ghost btn--sm" data-family>+ Family link</button>' : '') + (can('documents.edit') ? '<button class="btn btn--ghost btn--sm" data-doc>Upload document</button>' : '');
      return { side: side, actions: acts, top: (r.Hidden ? '<div class="alert alert--info">' + ic('shield') + '<span>This is a child\'s record. Contact details and date of birth are only shown to people with access to sensitive details.</span></div>' : '') + (r.Demo === 'yes' ? '<div class="alert alert--info">' + ic('info') + '<span>Invented sample person for training. Not a real member.</span></div>' : ''),
        add: can('ministry.members') ? { ministryMembers: { MemberID: r.id } } : null,
        click: function (e) {
          if (e.target.closest('[data-family]')) promptModal('Link a family member', '<div class="form-group"><label>' + esc(r.Name) + ' is the …</label><select class="form-control" name="relation">' + L('relations').map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div><div class="form-group"><label>… of</label>' + inputFor({ k: 'related', t: 'member' }, '') + '</div>', 'Link', function (f) {
            if (!f.related.value) return Promise.reject(new Error('Choose the other person.'));
            return api('familyLink', { memberId: r.id, relatedId: f.related.value, relation: f.relation.value }).then(function () { toast('Family linked'); rerender(); });
          });
          if (e.target.closest('[data-doc]')) uploadDoc({ LinkType: 'members', LinkID: r.id, Category: 'Members' });
        } };
    },
    ministries: function (r, d) {
      return { top: '<div id="min-dash"><div class="skel"><div class="skel-grid"><i></i><i></i><i></i><i></i></div></div></div>',
        actions: (can('documents.edit') ? '<button class="btn btn--ghost btn--sm" data-doc>Upload document</button>' : '') + '<a class="btn btn--ghost btn--sm" href="#/members" data-min-members>All members</a>',
        add: Object.assign({}, can('ministry.members') ? { ministryMembers: { MinistryID: r.id } } : {}, can('events.edit') || can('ministry.members') ? { events: { MinistryID: r.id } } : {}),
        after: function () { ministryDash(r, d); },
        click: function (e) {
          if (e.target.closest('[data-doc]')) uploadDoc({ LinkType: 'ministries', LinkID: r.id, Category: 'Ministries' });
          if (e.target.closest('[data-min-members]')) { e.preventDefault(); drill(r, '', '', 'All members'); }
          var b = e.target.closest('[data-drill]'); if (b) drill(r, b.getAttribute('data-drill'), b.getAttribute('data-val'));
          var ad = e.target.closest('[data-add-member]'); if (ad) editForm('ministryMembers', null, { MinistryID: r.id }).then(rerender);
          var mr = e.target.closest('[data-min-rec]'); if (mr) recordSlip(mr.getAttribute('data-min-rec'), { MinistryID: r.id, Type: mr.getAttribute('data-min-rec') === 'In' ? 'Fundraising' : 'Ministry claim' });
          if (e.target.closest('[data-min-slips]')) { e.preventDefault(); S.bankFund = r.id; go('#/banking'); }
          var tr = e.target.closest('#min-dash tr[data-href]'); if (tr) go(tr.getAttribute('data-href'));
        } };
    },
    events: function (r) {
      return { add: { tasks: { EventID: r.id } }, actions: can('documents.edit') ? '<button class="btn btn--ghost btn--sm" data-doc>Upload document</button>' : '',
        click: function (e) { if (e.target.closest('[data-doc]')) uploadDoc({ LinkType: 'events', LinkID: r.id, Category: 'Events' }); } };
    },
    income: function (r) {
      var canRev = can('income.record') && (r.Status === 'Recorded' || r.Status === 'Banked');
      return { noEdit: r.Status === 'Reversed',
        top: '<div class="alert alert--info">' + ic('info') + '<span>' + (r.Status === 'Reversed' ? 'This entry was reversed; the journal shows the reversal.' : r.Status === 'Recorded' ? 'Cash collected but not yet deposited. Link it to a bank deposit when it is banked.' : r.Status === 'Deposited' ? 'Banked in ' + link('deposits', r.DepositID, r.DepositID) + '.' : 'Paid straight into the bank.') + ' Date, category, amount and method cannot be changed; reverse the entry and capture it again.</span></div>',
        actions: canRev ? '<button class="btn btn--ghost btn--sm danger" data-reverse>Reverse</button>' : '',
        click: function (e) { if (e.target.closest('[data-reverse]')) promptModal('Reverse ' + r.id, '<p class="text-muted">The entry stays on record, marked Reversed, with a mirror journal entry.</p><div class="form-group"><label>Reason *</label><input class="form-control" name="reason" required /></div>', 'Reverse', function (f) {
          return api('reverseIncome', { id: r.id, reason: f.reason.value }).then(function () { toast('Reversed'); invalidate('income'); rerender(); }); }); } };
    },
    deposits: function (r) {
      var diff = r.Shortfall ? '<p class="' + (r.Shortfall > 0 ? 'late' : '') + '">' + (r.Shortfall > 0 ? 'Partial deposit: ' + money(r.Shortfall) + ' of the linked collections is still to be banked.' : 'Deposited ' + money(-r.Shortfall) + ' more than the linked collections.') + '</p>' : '<p>Deposit matches the linked collections.</p>';
      var rec = r.Status === 'Recorded' ? 'Not yet checked against the bank statement.' : r.Status === 'Reconciled' ? 'Matches the bank statement of ' + date(r.StatementDate) + ' (checked by ' + esc(nm(r.ReconciledBy)) + ').' : 'Bank statement shows ' + money(r.StatementAmount) + ': difference of ' + money(r.StatementDiff) + '.';
      return { noEdit: !can('deposits.record'),
        top: '<div class="money-strip"><div><small>Collected</small><b>' + money(r.Linked) + '</b></div><div><small>Deposited</small><b>' + money(r.Amount) + '</b></div><div><small>Bank statement</small><b>' + (r.StatementAmount !== '' ? money(r.StatementAmount) : '–') + '</b></div><div><small>Status</small><b>' + badge(r.Status) + '</b></div></div>' +
          card('Proof of deposit', '<p>' + (r.ProofFileID ? ic('file') + ' ' + esc(r.ProofName) : '<span class="late">No proof attached yet.</span>') + '</p><p class="text-muted small-note">A deposit slip or screenshot is supporting evidence only. Reconcile against the bank statement to confirm the money cleared.</p>',
            (r.ProofFileID ? '<button class="btn btn--ghost btn--sm" data-open-proof>Open</button>' : '') + (can('deposits.record') ? '<button class="btn btn--ghost btn--sm" data-attach>' + (r.ProofFileID ? 'Replace' : 'Attach proof') + '</button>' : '')) +
          card('Bank statement check', diff + '<p>' + rec + '</p>', can('finance.reconcile') ? '<button class="btn btn--primary btn--sm" data-reconcile>Check against statement</button>' : ''),
        click: function (e) {
          if (e.target.closest('[data-attach]')) attach('deposits', r.id);
          if (e.target.closest('[data-open-proof]')) api('openProof', { kind: 'deposits', id: r.id }).then(openFile, fail);
          if (e.target.closest('[data-reconcile]')) promptModal('Check ' + r.id + ' against the bank statement', '<div class="form-grid"><div class="form-group"><label>Statement date *</label><input class="form-control" type="date" name="date" value="' + esc(r.StatementDate || r.Date) + '" /></div><div class="form-group"><label>Amount on the statement *</label><input class="form-control" type="number" step="0.01" name="amt" value="' + esc(r.StatementAmount !== '' ? r.StatementAmount : r.Amount) + '" /></div></div>', 'Save', function (f) {
            return api('reconcileDeposit', { id: r.id, statementDate: f.date.value, statementAmount: f.amt.value }).then(function (x) { toast(x.status === 'Reconciled' ? 'Reconciled' : 'Difference recorded'); rerender(); });
          });
        } };
    },
    banking: function (r) {
      var acts = '', fin = can('finance.reconcile');
      if (r.Status !== 'Reversed' && fin && !r.Mine && r.Status !== 'Verified') acts += '<button class="btn btn--primary btn--sm" data-bstep="Verified">Matches the bank statement</button><button class="btn btn--ghost btn--sm" data-bstep="Queried">Ask a question</button>';
      if (r.Status === 'Queried' && (r.Mine || fin)) acts += '<button class="btn btn--primary btn--sm" data-bstep="Submitted">Answer and send back</button>';
      if (r.Status !== 'Reversed' && fin) acts += '<button class="btn btn--ghost btn--sm danger" data-brev>Reverse</button>';
      var out = r.Direction === 'Out';
      var note = r.Status === 'Queried' ? '<div class="alert alert--warn">' + ic('info') + '<div><b>The treasurer has a question.</b> ' + esc(r.QueryNote) + (r.Mine ? '<br>Answer it below, and upload a clearer slip if asked.' : '') + '</div></div>'
        : r.Status === 'Reversed' ? '<div class="alert alert--info">' + ic('info') + '<span>' + esc(r.QueryNote || 'Reversed.') + ' The books show the reversal.</span></div>'
        : r.Status === 'Verified' ? '<div class="alert alert--info">' + ic('check') + '<span>Checked against the bank statement by ' + esc(nm(r.VerifiedBy) || r.VerifiedBy) + (r.VerifiedAt ? ' on ' + date(r.VerifiedAt) : '') + '.</span></div>'
        : '<div class="alert alert--info">' + ic('clock') + '<span>Waiting for the treasurer to check this slip against the bank statement.</span></div>';
      return { actions: acts, noEdit: !fin || r.Status === 'Reversed',
        top: '<div class="money-strip"><div><small>' + (out ? 'Money out' : 'Money in') + '</small><b class="' + (out ? 'amt-out' : 'amt-in') + '">' + (out ? '−' : '+') + money(r.Amount) + '</b></div><div><small>Fund</small><b>' + esc(fundName(r)) + '</b></div><div><small>For</small><b>' + esc(r.Type) + '</b></div><div><small>Status</small><b>' + badge(r.Status) + '</b></div></div>' + note +
          (Number(r.Rejected) ? '<div class="alert alert--warn">' + ic('money') + '<div><b>Counted ' + money(r.Counted) + ', deposited ' + money(r.Amount) + ', machine rejected ' + money(r.Rejected) + '.</b> ' + esc(r.RejectNote) + ' The rejected amount sits in petty cash (cash on hand).</div></div>' : '') +
          card('The slip', '<div class="slip-box" id="slip-box">' + (r.HasProof ? '<p class="text-muted">' + ic('image') + ' ' + esc(r.ProofName) + '</p><p class="small-note">Uploaded ' + (r.ProofUploadedAt ? date(r.ProofUploadedAt) : '') + ' by ' + esc(nm(r.RecordedBy) || r.RecordedBy) + '. Saved privately in Google Drive under Finance / Bank slips.</p>' : '<p class="text-muted">Sample record: no slip photo.</p>') + '</div>',
            (r.HasProof ? '<button class="btn btn--ghost btn--sm" data-show-slip>Show the slip</button><button class="btn btn--ghost btn--sm" data-open-slip>Open / download</button>' : '') + ((r.Mine && r.Status === 'Queried') || (fin && r.Status === 'Submitted') ? '<button class="btn btn--ghost btn--sm" data-new-slip>Upload a new photo</button>' : '')),
        click: function (e) {
          if (e.target.closest('[data-open-slip]')) api('openProof', { kind: 'banking', id: r.id }).then(openFile, fail);
          if (e.target.closest('[data-show-slip]')) api('openProof', { kind: 'banking', id: r.id }).then(function (d) {
            var box = $('#slip-box'); if (!box) return;
            if (/^image\//.test(d.mime)) box.insertAdjacentHTML('afterbegin', '<img class="slip-img" alt="Bank slip ' + esc(r.id) + '" src="data:' + d.mime + ';base64,' + d.data + '" />'); else openFile(d);
          }, fail);
          if (e.target.closest('[data-new-slip]')) attach('banking', r.id, '.png,.jpg,.jpeg,.webp,.heic,.pdf');
          if (e.target.closest('[data-brev]')) promptModal('Reverse ' + r.id, '<p class="text-muted">The slip stays on record, marked Reversed, and the books get a mirror entry. Record it again correctly afterwards.</p><div class="form-group"><label>Reason *</label><input class="form-control" name="reason" /></div>', 'Reverse', function (f) {
            return api('reverseBankTx', { id: r.id, reason: f.reason.value }).then(function () { toast('Reversed'); invalidate('banking'); rerender(); }); });
          var st = e.target.closest('[data-bstep]'); if (!st) return; var to = st.getAttribute('data-bstep');
          if (to === 'Verified') return api('bankTxAction', { id: r.id, to: to }).then(function () { toast('Checked against the statement'); invalidate('banking'); rerender(); }, fail);
          promptModal(to === 'Queried' ? 'Ask about ' + r.id : 'Answer the question', '<div class="form-group"><label>' + (to === 'Queried' ? 'What is wrong? (the person who recorded it is emailed)' : 'Your answer') + ' *</label><textarea class="form-control" name="note" rows="3"></textarea></div>', to === 'Queried' ? 'Send question' : 'Send back', function (f) {
            return api('bankTxAction', { id: r.id, to: to, note: f.note.value }).then(function () { toast(to === 'Queried' ? 'Question sent' : 'Sent back to the treasurer'); invalidate('banking'); rerender(); }); });
        } };
    },
    expenses: function (r) {
      var mine = r.Mine, acts = '';
      if ((r.Status === 'Draft' || r.Status === 'Rejected') && (mine || can('finance.reconcile'))) acts += '<button class="btn btn--primary btn--sm" data-step="Submitted">' + (r.Status === 'Rejected' ? 'Submit again' : 'Submit for approval') + '</button>';
      if (r.Status === 'Submitted' && can('expenses.approve') && !mine) acts += '<button class="btn btn--ghost btn--sm" data-step="Under review">Start review</button>';
      if ((r.Status === 'Submitted' || r.Status === 'Under review') && can('expenses.approve') && !mine) acts += '<button class="btn btn--primary btn--sm" data-step="Approved">Approve</button><button class="btn btn--ghost btn--sm danger" data-step="Rejected">Reject</button>';
      if (r.Status === 'Approved' && can('expenses.pay')) acts += '<button class="btn btn--primary btn--sm" data-step="Paid">Mark paid</button>';
      var note = r.Status === 'Rejected' ? '<div class="alert alert--error">' + ic('info') + '<span>Rejected: ' + esc(r.RejectReason) + '. Change it and submit again.</span></div>' : (mine && ['Submitted', 'Under review'].indexOf(r.Status) !== -1 ? '<div class="alert alert--info">' + ic('info') + '<span>Waiting for someone else to approve. Nobody approves their own request.</span></div>' : '');
      return { actions: acts,
        top: '<section class="card stage-card">' + stepTrack(['Draft', 'Submitted', 'Under review', r.Status === 'Rejected' ? 'Rejected' : 'Approved', 'Paid'], r.Status) + '</section>' + note +
          card('Invoice or receipt', '<p>' + (r.ReceiptFileID ? ic('file') + ' ' + esc(r.ReceiptName) : '<span class="text-muted">None attached yet.</span>') + '</p>' +
            '<p class="text-muted small-note">' + (r.ApprovedBy ? 'Approved by ' + esc(nm(r.ApprovedBy)) + ' on ' + date(r.ApprovedAt) + '. ' : '') + (r.PaidBy ? 'Paid by ' + esc(nm(r.PaidBy)) + ' on ' + date(r.PaidAt) + (r.PayMethod ? ' (' + esc(r.PayMethod) + (r.PayRef ? ', ' + esc(r.PayRef) : '') + ')' : '') + '.' : '') + '</p>',
            (r.ReceiptFileID ? '<button class="btn btn--ghost btn--sm" data-open-receipt>Open</button>' : '') + ((mine && ['Draft', 'Rejected', 'Submitted'].indexOf(r.Status) !== -1) || can('expenses.pay') ? '<button class="btn btn--ghost btn--sm" data-attach>' + (r.ReceiptFileID ? 'Replace' : 'Attach') + '</button>' : '')),
        click: function (e) {
          if (e.target.closest('[data-attach]')) attach('expenses', r.id);
          if (e.target.closest('[data-open-receipt]')) api('openProof', { kind: 'expenses', id: r.id }).then(openFile, fail);
          var st = e.target.closest('[data-step]'); if (!st) return;
          var to = st.getAttribute('data-step');
          if (to === 'Rejected') return promptModal('Reject ' + r.id, '<div class="form-group"><label>Reason (the requester sees this) *</label><textarea class="form-control" name="reason" rows="3"></textarea></div>', 'Reject', function (f) { return api('expenseAction', { id: r.id, to: to, reason: f.reason.value }).then(function () { toast('Rejected'); rerender(); }); });
          if (to === 'Paid') return promptModal('Pay ' + r.id + ' (' + money(r.Amount) + ')', '<div class="form-grid"><div class="form-group"><label>Paid by</label><select class="form-control" name="method">' + L('payMethods').map(function (x) { return '<option' + (x === 'EFT' ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></div><div class="form-group"><label>Payment reference</label><input class="form-control" name="ref" /></div></div><p class="text-muted">Posts the expense to the journal.</p>', 'Mark paid', function (f) {
            return api('expenseAction', { id: r.id, to: to, method: f.method.value, reference: f.ref.value }).then(function () { toast('Marked paid'); rerender(); }); });
          api('expenseAction', { id: r.id, to: to }).then(function () { toast(to === 'Submitted' ? 'Submitted for approval' : to); invalidate('expenses'); rerender(); }, fail);
        } };
    },
    journal: function (r) {
      var acc = function (code) { return nm('acc:' + code) !== 'acc:' + code ? nm('acc:' + code) : code; };
      var lines = (r.LinesList || []);
      return { noEdit: true, skipRelated: [],
        top: card('Lines', '<div class="table-scroll"><table class="data-table"><thead><tr><th>Account</th><th class="num">Debit</th><th class="num">Credit</th></tr></thead><tbody>' + lines.map(function (l) { return '<tr><td>' + esc(acc(l.a)) + '</td><td class="num">' + (l.dr ? money(l.dr) : '') + '</td><td class="num">' + (l.cr ? money(l.cr) : '') + '</td></tr>'; }).join('') +
          '</tbody><tfoot><tr class="grand"><td>Total</td><td class="num">' + money(r.Debit) + '</td><td class="num">' + money(r.Credit) + '</td></tr></tfoot></table></div>' + (r.Reverses ? '<p>Reverses ' + link('journal', r.Reverses, r.Reverses) + '.</p>' : '') + (r.ReversedBy ? '<p>Reversed by ' + link('journal', r.ReversedBy, r.ReversedBy) + '.</p>' : '') +
          (r.Source && /^(INC|DEP|EXP|TX)-/.test(r.Source) ? '<p>From ' + link({ INC: 'income', DEP: 'deposits', EXP: 'expenses', TX: 'banking' }[r.Source.split('-')[0]], r.Source, r.Source) + '.</p>' : '')),
        actions: r.Source === 'ADJ' && r.Status === 'Posted' && !r.Reverses && can('finance.reconcile') ? '<button class="btn btn--ghost btn--sm danger" data-rev>Reverse</button>' : '',
        click: function (e) { if (e.target.closest('[data-rev]')) promptModal('Reverse ' + r.id, '<div class="form-group"><label>Reason *</label><input class="form-control" name="reason" /></div>', 'Reverse', function (f) { return api('journalReverse', { id: r.id, reason: f.reason.value }).then(function () { toast('Reversed'); rerender(); }); }); } };
    },
    documents: function (r) {
      return { actions: (r.FileID ? '<button class="btn btn--primary btn--sm" data-open-doc>Open</button>' : '') + (can('documents.edit') ? '<button class="btn btn--ghost btn--sm" data-new-version>' + (r.FileID ? 'Upload new version' : 'Upload file') + '</button>' : ''),
        top: '<div class="money-strip"><div><small>File</small><b>' + esc(r.FileName || 'None yet') + '</b></div><div><small>Version</small><b>' + esc(r.Version || '–') + '</b></div><div><small>Size</small><b>' + (r.Size ? fsize(r.Size) : '–') + '</b></div><div><small>Uploaded by</small><b>' + esc(r.UploadedBy ? nm(r.UploadedBy) : '–') + '</b></div></div>' +
          (r.Demo === 'yes' && !r.FileID ? '<div class="alert alert--info">' + ic('info') + '<span>Sample record without a file. Upload a real document to see it here.</span></div>' : ''),
        click: function (e) {
          if (e.target.closest('[data-open-doc]')) api('openDocument', { id: r.id }).then(openFile, fail);
          if (e.target.closest('[data-new-version]')) uploadDoc({ id: r.id });
        } };
    },
  };

  /* ministry workspace dashboard: statistics with drill-down to the matching members */
  function drill(min, field, value, label) { S.drill = { ministry: min.id, name: min.Name, field: field, value: value, label: label }; go('#/members'); }
  function ministryDash(r) {
    api('ministryStats', { id: r.id }).then(function (x) {
      var box = $('#min-dash'); if (!box) return;
      var g = x.gender, ages = objParts(x.ageGroups);
      box.innerHTML = '<div class="kpi-grid kpi-grid--4"><button class="kpi kpi--0" data-drill="" data-val=""><div class="kpi-icon">' + ic('users') + '</div><div class="kpi-value">' + x.total + '</div><div class="kpi-label">Active members</div><div class="kpi-sub">' + x.newThisMonth + ' joined in the last 30 days</div></button>' +
        '<button class="kpi kpi--1" data-drill="Gender" data-val="Female"><div class="kpi-icon">' + ic('user') + '</div><div class="kpi-value">' + (g.Female || 0) + ' / ' + (g.Male || 0) + '</div><div class="kpi-label">Female / male</div><div class="kpi-sub">' + (x.total ? Math.round((g.Female || 0) / x.total * 100) : 0) + '% female</div></button>' +
        '<button class="kpi kpi--4" data-drill="JobSeeking" data-val="Yes"><div class="kpi-icon">' + ic('briefcase') + '</div><div class="kpi-value">' + x.jobSeeking + '</div><div class="kpi-label">Looking for work</div><div class="kpi-sub">tap to see who</div></button>' +
        '<div class="kpi kpi--6"><div class="kpi-icon">' + ic('calendar') + '</div><div class="kpi-value">' + x.upcoming.length + '</div><div class="kpi-label">Upcoming events</div><div class="kpi-sub">' + (x.upcoming[0] ? esc(x.upcoming[0].title) : 'none planned') + '</div></div></div>' +
        '<div class="dash-grid">' +
        card('Age groups', hbars(ages, 'AgeGroup'), '<span class="card-sub">Tap a bar to see the members</span>') +
        card('Employment', hbars(objParts(x.employment), 'Employment')) +
        card('Education', hbars(objParts(x.education), 'Education')) +
        card('Support they asked for', hbars(objParts(x.support))) +
        '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Joining and leaving</h2><span class="card-sub">Last 6 months</span></div><div class="chart-legend"><span><i style="background:#b91c1c"></i>Joined</span><span><i style="background:#d97706"></i>Left</span></div></div><div class="chart-box" id="ch-min"></div></section>' +
        card('Leaders', x.leaders.length ? '<ul class="plain-list">' + x.leaders.map(function (l) { return '<li>' + link('members', l.id, l.name) + ' <small>' + esc(l.role) + '</small></li>'; }).join('') + '</ul>' : '<p class="text-muted">No leaders recorded in this ministry yet.</p>') +
        card('Upcoming events', x.upcoming.length ? '<ul class="plain-list">' + x.upcoming.map(function (u) { return '<li>' + link('events', u.id, u.title) + ' <small>' + date(u.start) + (u.venue ? ' · ' + esc(u.venue) : '') + '</small></li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing planned yet.</p>') +
        '</div>' + (x.fund ? '<section class="card fund-section"' + tagStyle(okColor(x.fund.color || '#b91c1c')) + '><div class="card-header"><div><h2 class="card-title">' + esc(r.Name) + ' money</h2><span class="card-sub">From the bank slips recorded for this ministry</span></div>' +
          '<div class="toolbar-right">' + (can('banking.record') ? '<button class="btn btn--primary btn--sm" data-min-rec="In">+ Deposit</button><button class="btn btn--ghost btn--sm" data-min-rec="Out">+ Payment</button>' : '') + '<a class="btn btn--ghost btn--sm" href="#/banking" data-min-slips>All slips</a></div></div>' +
          '<div class="money-strip"><div><small>Balance</small><b>' + money(x.fund.balance) + '</b></div><div><small>Money in</small><b class="amt-in">+' + money(x.fund.moneyIn) + '</b></div><div><small>Money out</small><b class="amt-out">−' + money(x.fund.moneyOut) + '</b></div><div><small>Not yet checked by the treasurer</small><b>' + money(x.fund.pending) + '</b></div></div>' +
          (x.fund.recent.length ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>Date</th><th>For</th><th>Reference</th><th>By</th><th class="num">Amount</th><th>Status</th></tr></thead><tbody>' + x.fund.recent.map(function (t) {
            return '<tr data-href="#/banking/' + esc(t.id) + '"><td>' + date(t.date) + '</td><td>' + esc(t.type) + '</td><td>' + esc(t.ref) + '</td><td>' + esc(t.by) + '</td><td class="num ' + (t.dir === 'Out' ? 'amt-out' : 'amt-in') + '">' + (t.dir === 'Out' ? '−' : '+') + money(t.amount) + '</td><td>' + badge(t.status) + '</td></tr>'; }).join('') + '</tbody></table></div>'
            : '<p class="text-muted">No deposits or payments recorded for this ministry yet.</p>') + '</section>' : '') +
        (x.canManage ? '<div class="toolbar-right" style="margin:8px 0 18px"><button class="btn btn--primary btn--sm" data-add-member>+ Add a member to ' + esc(r.Name) + '</button></div>' : '');
      lineChart($('#ch-min'), x.growth.map(function (m) { return m.label; }), [{ name: 'Joined', data: x.growth.map(function (m) { return m.joined; }), color: '#b91c1c' }, { name: 'Left', data: x.growth.map(function (m) { return m.left; }), color: '#d97706' }]);
    }).catch(function (e) { var box = $('#min-dash'); if (box) box.innerHTML = '<p class="text-muted">' + esc(e.message) + '</p>'; });
  }

  /* ---------------- dashboard ---------------- */
  function dashboard() {
    setTitle('Dashboard');
    var pre = S.bootDash; S.bootDash = null;
    return (pre ? Promise.resolve(pre) : api('dashboard')).then(function (d) {
      mergeRefs(d);
      var k = d.kpis, h = new Date().getHours(), c = d.charts || {}, cards = [];
      if (k.members !== undefined) cards.push(['users', k.members, 'Active members', k.newMembers + ' joined this month', '#/members']);
      if (k.pending !== undefined) cards.push(['mail', k.pending, 'Registrations to review', 'from the website', '#/applications']);
      if (k.ministries !== undefined) cards.push(['layers', k.ministries, can('ministries.view') ? 'Ministries' : 'My ministries', 'workspaces and dashboards', '#/ministries']);
      if (k.upcomingEvents !== undefined) cards.push(['calendar', k.upcomingEvents, 'Upcoming events', d.upcoming && d.upcoming[0] ? d.upcoming[0].title : 'nothing planned', '#/events']);
      if (k.incomeMonth !== undefined) cards.push(['money', moneyShort(k.incomeMonth), 'Income this month', 'all categories', '#/income']);
      if (k.expensesMonth !== undefined) cards.push(['receipt', moneyShort(k.expensesMonth), 'Expenses paid this month', 'approved and paid', '#/expenses']);
      if (k.bank !== undefined) cards.push(['briefcase', moneyShort(k.bank), 'Bank (per the books)', moneyShort(k.cashNotDeposited) + ' cash not yet deposited', '#/deposits']);
      if (k.mySlips !== undefined) cards.push(['image', k.mySlips, 'Bank slips I recorded', 'deposits and payments', '#/banking']);
      if (k.myTasks !== undefined) cards.push(['checksquare', k.myTasks, 'My open tasks', 'events and programmes', '#/tasks']);
      var html = '<div class="page-intro"><div><h1>' + (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + esc(/^Demo /.test(S.me.name || '') ? S.me.name.replace(/^Demo /, '') : (S.me.name || 'there').split(' ')[0]) + '</h1><p>' + esc((S.settings && S.settings.values.company_name) || 'The Blood of Jesus Family Church') + ': membership, ministries, events' + (can('finance.view') ? ' and finances' : '') + ' in one place.</p></div><div class="toolbar-right">' +
        (can('members.edit') ? '<button class="btn btn--ghost btn--sm" data-q-new="members">+ Member</button>' : '') + (can('events.edit') ? '<button class="btn btn--ghost btn--sm" data-q-new="events">+ Event</button>' : '') +
        (can('banking.record') ? '<button class="btn btn--primary btn--sm" data-q-slip>+ Record a bank slip</button>' : can('income.record') ? '<button class="btn btn--primary btn--sm" data-q-new="income">+ Record income</button>' : can('expenses.request') ? '<button class="btn btn--primary btn--sm" data-q-new="expenses">+ Request an expense</button>' : '') + '</div></div>' +
        '<div class="kpi-grid">' + cards.map(function (x, i) { return '<a class="kpi kpi--' + (i % 8) + '" href="' + x[4] + '"><div class="kpi-icon">' + ic(x[0]) + '</div><div class="kpi-value">' + esc(x[1]) + '</div><div class="kpi-label">' + esc(x[2]) + '</div><div class="kpi-sub">' + esc(x[3]) + '</div></a>'; }).join('') + '</div>';
      html += '<div class="dash-grid">';
      if (c.money) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Income and expenses</h2><span class="card-sub">Last 6 months</span></div><div class="chart-legend"><span><i style="background:#b91c1c"></i>Income</span><span><i style="background:#d97706"></i>Expenses paid</span></div></div><div class="chart-box" id="ch-money"></div></section>';
      else if (c.growth) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">New members</h2><span class="card-sub">Joined per month, last 6 months</span></div></div><div class="chart-box" id="ch-growth"></div></section>';
      html += '<section class="card"><div class="card-header"><h2 class="card-title">Needs attention</h2><span class="count-pill">' + d.attention.length + '</span></div>' + (d.attention.length ? '<ul class="attn">' + d.attention.map(function (a) { return '<li><a href="' + a.href + '">' + ic('info') + '<span>' + esc(a.text) + '</span></a></li>'; }).join('') + '</ul>' : '<div class="empty empty--sm">' + ic('check') + '<p>All clear.</p></div>') + '</section>';
      if (d.funds && d.funds.length) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">' + (d.fundTotal !== null && d.fundTotal !== undefined ? 'Money per fund' : 'My ministry money') + '</h2><span class="card-sub">Balances from the bank slips' + (d.fundTotal !== null && d.fundTotal !== undefined ? ' · church account ' + money(d.fundTotal) : '') + '</span></div><a class="card-sub" href="#/banking">Bank slips</a></div>' +
        '<div class="fund-grid fund-grid--dash">' + d.funds.map(function (f) { return '<a class="fund-card" href="#/banking" data-dfund="' + esc(f.id) + '"' + tagStyle(okColor(f.color || '#b91c1c')) + '><small>' + esc(f.name) + '</small><b>' + money(f.balance) + '</b><span>' + (f.last ? 'last slip ' + date(f.last) : 'no slips yet') + '</span></a>'; }).join('') + '</div></section>';
      if (d.ministries && d.ministries.length) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">' + (can('ministries.view') ? 'Ministries' : 'My ministries') + '</h2><span class="card-sub">Active members in each ministry</span></div><a class="card-sub" href="#/ministries">All</a></div><div class="min-grid">' +
        d.ministries.map(function (m) { return '<a class="min-tile"' + tagStyle(okColor(m.color)) + ' href="#/ministries/' + encodeURIComponent(m.id) + '"><b>' + esc(m.name) + '</b><span>' + m.members + ' member' + (m.members === 1 ? '' : 's') + '</span></a>'; }).join('') + '</div></section>';
      if (c.gender) html += '<section class="card"><div class="card-header"><h2 class="card-title">Gender</h2><a class="card-sub" href="#/members">Members</a></div>' + hbars(objParts(c.gender)) + '</section>';
      if (c.ages) html += '<section class="card"><div class="card-header"><h2 class="card-title">Age groups</h2><span class="card-sub">from dates of birth</span></div>' + hbars(objParts(c.ages)) + '</section>';
      if (c.money && c.growth) html += '<section class="card"><div class="card-header"><h2 class="card-title">New members</h2><span class="card-sub">Last 6 months</span></div><div class="chart-box chart-box--sm" id="ch-growth"></div></section>';
      if (c.expenseCats && Object.keys(c.expenseCats).length) html += '<section class="card"><div class="card-header"><h2 class="card-title">Where money went</h2><span class="card-sub">Paid expenses, last 6 months</span></div>' + hbars(objParts(c.expenseCats).map(function (p) { return [p[0], Math.round(p[1])]; })) + '</section>';
      if (d.upcoming) html += '<section class="card"><div class="card-header"><h2 class="card-title">Upcoming events</h2><a class="card-sub" href="#/events">Calendar</a></div>' + (d.upcoming.length ? '<ul class="milestones">' + d.upcoming.map(function (u) { var t = new Date(u.start + 'T00:00:00'); return '<li><a href="#/events/' + encodeURIComponent(u.id) + '"' + tagStyle(okColor(u.color)) + '><span class="ms-date"><b>' + t.getDate() + '</b><small>' + MON[t.getMonth()] + '</small></span><span><b>' + esc(u.title) + '</b><small>' + esc(u.ministry ? nm(u.ministry) : 'Church-wide') + (u.venue ? ' · ' + esc(u.venue) : '') + '</small></span></a></li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing planned.</p>') + '</section>';
      if (d.myExpenses) html += '<section class="card"><div class="card-header"><h2 class="card-title">My expense requests</h2><a class="card-sub" href="#/expenses">All</a></div>' + (d.myExpenses.length ? hbars(d.myExpenses.map(function (x) { return [x.status, x.n]; })) : '<p class="text-muted">None yet.</p>') + '</section>';
      if (d.activity && d.activity.length) html += '<section class="card"><div class="card-header"><h2 class="card-title">Recent activity</h2><a class="card-sub" href="#/activity">Full log</a></div><ul class="activity">' + d.activity.map(function (a) { return '<li><span class="avatar avatar--xs">' + esc(initials(a.actor)) + '</span><span><b>' + esc(prettyAction(a.action)) + '</b> <small>' + esc(a.target || '') + ' · ' + ago(a.time) + '</small></span></li>'; }).join('') + '</ul></section>';
      html += '</div>';
      view.innerHTML = html;
      if (c.money) lineChart($('#ch-money'), c.money.map(function (m) { return m.label; }), [{ name: 'Income', data: c.money.map(function (m) { return m.income; }), color: '#b91c1c' }, { name: 'Expenses paid', data: c.money.map(function (m) { return m.expenses; }), color: '#d97706' }], true);
      if (c.growth) lineChart($('#ch-growth'), c.growth.map(function (m) { return m.label; }), [{ name: 'Joined', data: c.growth.map(function (m) { return m.joined; }), color: '#b91c1c' }]);
      view.addEventListener('click', function (e) { var df = e.target.closest('[data-dfund]'); if (df) S.bankFund = df.getAttribute('data-dfund'); if (e.target.closest('[data-q-slip]')) recordSlip('In'); var qn = e.target.closest('[data-q-new]'); if (qn) { var en = qn.getAttribute('data-q-new'); editForm(en).then(function (id) { go('#/' + en + '/' + id); }); } });
    });
  }
  function lineChart(box, labels, series, isMoney) {
    if (!box) return;
    var W = box.clientWidth || 600, H = box.clientHeight || 240, pad = { l: isMoney ? 56 : 30, r: 12, t: 12, b: 26 };
    var all = []; series.forEach(function (s) { all = all.concat(s.data); });
    var raw = Math.max.apply(null, all.concat([isMoney ? 1000 : 4])) / 3, mag = Math.pow(10, Math.floor(Math.log10(raw))), stepv = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).find(function (x) { return x >= raw; }), max = stepv * 3;
    var x = function (i) { return pad.l + i * ((W - pad.l - pad.r) / Math.max(1, labels.length - 1)); };
    var y = function (v) { return pad.t + (1 - v / max) * (H - pad.t - pad.b); };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chart">';
    for (var g = 0; g <= 3; g++) { var v = max / 3 * g, yy = y(v); out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + yy + '" y2="' + yy + '" stroke="currentColor" stroke-opacity=".08"/><text x="' + (pad.l - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="currentColor" fill-opacity=".5">' + (isMoney ? moneyShort(v).replace('R ', 'R') : Math.round(v)) + '</text>'; }
    labels.forEach(function (l, i) { out += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".55">' + esc(l) + '</text>'; });
    series.forEach(function (s, k) {
      var d = s.data.map(function (v, i) { return (i ? 'L' : 'M') + x(i) + ' ' + y(v); }).join(' ');
      out += '<defs><linearGradient id="g' + k + box.id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + s.color + '" stop-opacity=".25"/><stop offset="1" stop-color="' + s.color + '" stop-opacity="0"/></linearGradient></defs>';
      out += '<path d="' + d + ' L' + x(s.data.length - 1) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="url(#g' + k + box.id + ')"/><path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.5" stroke-linejoin="round"/>';
      s.data.forEach(function (v, i) { out += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="#fff" stroke="' + s.color + '" stroke-width="2"><title>' + esc(labels[i] + ' · ' + s.name + ': ' + (isMoney ? money(v) : v)) + '</title></circle>'; });
    });
    box.innerHTML = out + '</svg>';
  }
  function barChart(box, parts) {
    if (!box) return;
    var max = Math.max.apply(null, parts.map(function (p) { return p[1]; }).concat([1]));
    box.innerHTML = '<div class="hbars">' + parts.map(function (p) { return '<div class="hbar"><span>' + esc(p[0]) + '</span><div><i style="width:' + (p[1] / max * 100) + '%"></i></div><b>' + p[1] + '</b></div>'; }).join('') + '</div>';
  }

  /* ---------------- list pages with church-specific extras ---------------- */
  function tasksPage() {
    var mine = S.listState.tasksMine !== false;
    return listPage('tasks', { intro: 'Everything that needs doing for events and programmes.', prefilter: mine ? function (r) { return String(r.Owner).toLowerCase() === S.me.email; } : null,
      buttons: '<div class="seg"><button class="seg-btn' + (mine ? ' on' : '') + '" data-mine="1">Mine</button><button class="seg-btn' + (mine ? '' : ' on') + '" data-mine="0">Everyone</button></div>',
      after: function () { view.addEventListener('click', function (e) { var m = e.target.closest('[data-mine]'); if (m) { S.listState.tasksMine = m.getAttribute('data-mine') === '1'; rerender(); } }); } });
  }
  function membersPage() {
    var dr = S.drill; S.drill = null;
    var label = dr ? dr.name + (dr.field ? ': ' + (dr.label || ({ AgeGroup: 'age group', JobSeeking: 'looking for work', Gender: 'gender' }[dr.field] || dr.field.toLowerCase()) + ' ' + (dr.field === 'JobSeeking' ? '' : dr.value)) : '') : '';
    return listPage('members', { intro: can('members.view') ? 'The central member record. Every ministry uses these same records, so nobody is listed twice.' : 'Members of the ministries you lead.',
      query: dr ? { ministry: dr.ministry } : null, prefilter: dr && dr.field ? function (r) { return String(r[dr.field]) === String(dr.value); } : null,
      top: dr ? '<div class="drill-bar">' + ic('layers') + '<span>Showing <b>' + esc(label) + '</b></span><button class="btn btn--ghost btn--sm" data-undrill>Show all members</button><a class="btn btn--ghost btn--sm" href="#/ministries/' + encodeURIComponent(dr.ministry) + '">Back to ' + esc(dr.name) + '</a></div>' : '',
      after: function () { view.addEventListener('click', function (e) { if (e.target.closest('[data-undrill]')) rerender(); }); } });
  }
  function ministriesPage() {
    return listPage('ministries', { intro: can('ministries.view') ? 'Each ministry has its own workspace and dashboard, built on the central member records.' : 'The ministries you lead or assist. Open one for its dashboard.',
      top: '<div class="min-grid min-grid--page" id="min-cards"></div>',
      after: function (rows) {
        $('#min-cards').innerHTML = rows.filter(function (m) { return m.Status !== 'Paused'; }).map(function (m) { return '<a class="min-tile min-tile--lg"' + tagStyle(okColor(m.Color)) + ' href="#/ministries/' + encodeURIComponent(m.id) + '"><b>' + esc(m.Name) + '</b><span>' + esc(m.Description || '') + '</span><small>' + (m.Leader ? 'Led by ' + esc(nm(m.Leader)) : 'No leader set') + '</small></a>'; }).join('');
      } });
  }
  function applicationsPage() {
    return listPage('applications', { intro: 'Membership registrations from the website (and paper forms you capture). Review each one: approve, link to an existing member, or decline.', newLabel: 'Capture a paper form' });
  }
  function incomePage() {
    return listPage('income', { intro: 'Offerings, tithes, donations and other income. Cash stays "Recorded" until it is linked to a bank deposit.', newLabel: 'Record income',
      buttons: can('deposits.record') ? '<a class="btn btn--ghost btn--sm" href="#/deposits" data-new-dep>Record a bank deposit</a>' : '',
      after: function (rows) {
        var waiting = rows.filter(function (r) { return r.Status === 'Recorded'; }), tot = waiting.reduce(function (s, r) { return s + Number(r.Amount || 0); }, 0);
        if (waiting.length) $('.page-intro p').insertAdjacentHTML('afterend', '<p class="mrr">Cash collected, not yet deposited: <b>' + money(tot) + '</b> in ' + waiting.length + ' collection' + (waiting.length === 1 ? '' : 's') + '.</p>');
        view.addEventListener('click', function (e) { if (e.target.closest('[data-new-dep]')) { e.preventDefault(); editForm('deposits').then(function (id) { go('#/deposits/' + id); }); } });
      } });
  }
  function depositsPage() {
    return listPage('deposits', { intro: 'Money taken to the bank, linked to the collections it came from. Attach the deposit slip, then check it against the bank statement.', newLabel: 'Record a deposit' });
  }
  function expensesPage() {
    return listPage('expenses', { intro: can('finance.view') ? 'Expense requests move from Draft to Submitted, Under review, Approved (or Rejected) and Paid. Nobody approves their own request.' : 'Your expense requests and where each one stands.', newLabel: 'Request an expense' });
  }
  function journalPage() {
    return listPage('journal', { intro: 'Every income, deposit and paid expense posts a balanced entry here (debits equal credits). Entries are never edited: corrections are reversals or adjustments.',
      buttons: can('finance.reconcile') ? '<button class="btn btn--primary btn--sm" data-adjust>+ Adjustment entry</button>' : '',
      after: function () { view.addEventListener('click', function (e) { if (e.target.closest('[data-adjust]')) adjustForm(); }); } });
  }
  function adjustForm() {
    api('list', { entity: 'accounts' }).then(function (d) {
      var accs = d.rows.filter(function (a) { return a.Status !== 'Closed'; });
      var opt = '<option value="">Account…</option>' + accs.map(function (a) { return '<option value="' + esc(a.Code) + '">' + esc(a.Code + ' ' + a.Name) + '</option>'; }).join('');
      var row = function () { return '<div class="adj-line"><select class="form-control" data-a>' + opt + '</select><input class="form-control" type="number" step="0.01" min="0" placeholder="Debit" data-dr /><input class="form-control" type="number" step="0.01" min="0" placeholder="Credit" data-cr /></div>'; };
      var m = promptModal('Adjustment entry', '<div class="form-grid"><div class="form-group"><label>Date *</label><input class="form-control" type="date" name="date" value="' + today() + '" /></div><div class="form-group"><label>Description *</label><input class="form-control" name="desc" /></div></div>' +
        '<div class="adj-lines">' + row() + row() + '</div><p><button type="button" class="btn btn--ghost btn--sm" data-more>+ Line</button> <span class="adj-bal" data-bal></span></p>', 'Post entry', function (f, mm) {
        var lines = $$('.adj-line', mm.el).map(function (l) { return { a: $('[data-a]', l).value, dr: Number($('[data-dr]', l).value || 0), cr: Number($('[data-cr]', l).value || 0) }; }).filter(function (l) { return l.a && (l.dr || l.cr); });
        return api('journalAdjust', { date: f.date.value, description: f.desc.value, lines: lines }).then(function (x) { toast('Posted ' + x.id); rerender(); });
      });
      var bal = function () { var dr = 0, cr = 0; $$('.adj-line', m.el).forEach(function (l) { dr += Number($('[data-dr]', l).value || 0); cr += Number($('[data-cr]', l).value || 0); }); $('[data-bal]', m.el).textContent = 'Debits ' + money(dr) + ' · Credits ' + money(cr) + (Math.round(dr * 100) === Math.round(cr * 100) && dr ? ' · balanced' : ' · not balanced'); };
      m.el.addEventListener('input', bal);
      $('[data-more]', m.el).addEventListener('click', function () { $('.adj-lines', m.el).insertAdjacentHTML('beforeend', row()); });
    }, fail);
  }
  /* ---------------- bank slips: record every deposit and payment with a photo of the slip ---------------- */
  function fundCards(funds, total) {
    return '<div class="fund-grid">' + (total !== null && total !== undefined ? '<div class="fund-card fund-card--total"><small>Church bank account (all funds)</small><b>' + money(total) + '</b><span>money in minus money out, from the slips</span></div>' : '') +
      funds.map(function (f) { return '<button type="button" class="fund-card" data-fund="' + esc(f.id) + '"' + tagStyle(okColor(f.color || '#b91c1c')) + '><small>' + esc(f.name) + '</small><b>' + money(f.balance) + '</b><span>+' + moneyShort(f.moneyIn) + ' in · −' + moneyShort(f.moneyOut) + ' out' + (f.pending ? ' · ' + moneyShort(f.pending) + ' not yet checked' : '') + '</span></button>'; }).join('') + '</div>';
  }
  function bankingPage() {
    var fundF = S.bankFund; S.bankFund = undefined;
    return api('fundBalances').then(function (fb) {
      var can_rec = can('banking.record');
      return listPage('banking', { intro: can('finance.view') ? 'Every deposit and payment on the church bank account, each with a photo of its slip. Each fund (the church and each ministry) has its own balance. Check each slip against the bank statement.'
          : can('ministry.finance') ? 'The money of your ministry: every deposit and payment recorded for it, with the slip, and the balance.' : 'The bank deposits and payments you recorded, with their slips.',
        canNew: false, buttons: can_rec ? '<button class="btn btn--primary btn--sm" data-rec="In">+ Record a deposit</button><button class="btn btn--ghost btn--sm" data-rec="Out">+ Record a payment</button>' : '',
        top: fb.funds.length ? fundCards(fb.funds, fb.total) + (fundF !== undefined ? '<div class="drill-bar">' + ic('layers') + '<span>Showing <b>' + esc(fundF ? minName(fundF) : 'General church') + '</b> only</span><button class="btn btn--ghost btn--sm" data-allfunds>All funds</button></div>' : '') : '',
        prefilter: fundF !== undefined ? function (r) { return String(r.MinistryID || '') === fundF; } : null,
        after: function () { view.addEventListener('click', function (e) {
          var rb = e.target.closest('[data-rec]'); if (rb) recordSlip(rb.getAttribute('data-rec'));
          var fc = e.target.closest('[data-fund]'); if (fc) { S.bankFund = fc.getAttribute('data-fund'); rerender(); }
          if (e.target.closest('[data-allfunds]')) rerender();
        }); } });
    });
  }
  function recordSlip(dir, preset) {
    preset = preset || {};
    var opts = function (d) { return (d === 'Out' ? L('bankOutTypes') : L('bankInTypes')).map(function (t) { return '<option>' + esc(t) + '</option>'; }).join(''); };
    var funds = '<option value="">General church</option>' + L('ministries').map(function (m) { return '<option value="' + esc(m.id) + '"' + (preset.MinistryID === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('');
    var m = modal('<form novalidate class="slip-form"><div class="modal-head"><h2 class="modal-title">Record a bank slip</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div>' +
      '<p class="form-error alert alert--error" hidden></p>' +
      '<div class="seg seg--wide" role="radiogroup"><button type="button" class="seg-btn" data-dir="In">Money in (deposit)</button><button type="button" class="seg-btn" data-dir="Out">Money out (payment)</button></div>' +
      '<div class="form-grid">' +
      '<div class="form-group"><label>Date on the slip *</label><input class="form-control" type="date" name="Date" value="' + today() + '" max="' + today() + '" /></div>' +
      '<div class="form-group"><label data-l-type>What was it? *</label><select class="form-control" name="Type"></select></div>' +
      '<div class="form-group"><label>Whose money is it? *</label><select class="form-control" name="MinistryID">' + funds + '</select></div>' +
      '<div class="form-group"><label data-l-by>Deposited by (full name) *</label><input class="form-control" name="DepositedBy" value="' + esc((S.me.name || '').replace(/^Demo /, '')) + '" autocomplete="name" /></div>' +
      '<div class="form-group"><label>Amount on the slip (R) *</label><input class="form-control" type="number" step="0.01" min="0" inputmode="decimal" name="Amount" /></div>' +
      '<div class="form-group"><label>Type the amount again *</label><input class="form-control" type="number" step="0.01" min="0" inputmode="decimal" name="AmountConfirm" autocomplete="off" /><small class="match-note" data-match></small></div>' +
      '<div class="form-group full"><label>Reference on the slip *</label><input class="form-control" name="Reference" maxlength="80" placeholder="e.g. Offering 7 Dec, or Youth fundraising" /></div>' +
      '<div class="form-group full" data-only-in><details class="reject-box"><summary>Did the machine reject any notes?</summary><div class="form-grid">' +
        '<div class="form-group"><label>Amount rejected (R)</label><input class="form-control" type="number" step="0.01" min="0" name="Rejected" placeholder="0.00" /></div>' +
        '<div class="form-group"><label>What happened to it?</label><input class="form-control" name="RejectNote" placeholder="e.g. Given to the treasurer as petty cash" /></div></div><p class="small-note" data-counted></p></details></div>' +
      '<div class="form-group full"><label>Description (optional)</label><textarea class="form-control" name="Description" rows="2" maxlength="500"></textarea></div>' +
      '<div class="form-group full"><label>Photo or screenshot of the slip *</label><label class="slip-drop"><input type="file" name="slip" accept="image/*,.pdf" /><span data-slip-label>' + ic('upload') + ' Take a photo or choose the slip (JPG, PNG or PDF, up to 10 MB)</span></label><img class="slip-preview" alt="" hidden /></div>' +
      '<label class="choice full"><input type="checkbox" name="SlipMatches" /> The amount I typed is exactly the amount on the slip.</label>' +
      '<label class="choice full" data-dup hidden><input type="checkbox" name="confirmDuplicate" /> This is a different slip (not recorded before).</label>' +
      '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Save the slip</button></div></form>');
    var f = $('form', m.el), er = $('.form-error', m.el);
    var setDir = function (d) { dir = d; $$('[data-dir]', m.el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-dir') === d); });
      f.Type.innerHTML = opts(d); $('[data-l-by]', m.el).textContent = (d === 'Out' ? 'Paid by' : 'Deposited by') + ' (full name) *'; $('[data-only-in]', m.el).hidden = d === 'Out'; };
    setDir(dir === 'Out' ? 'Out' : 'In');
    if (preset.Type) f.Type.value = preset.Type;
    m.el.addEventListener('click', function (e) { var b = e.target.closest('[data-dir]'); if (b) setDir(b.getAttribute('data-dir')); });
    var check = function () {
      var a = f.Amount.value, c = f.AmountConfirm.value, n = $('[data-match]', m.el);
      n.textContent = !c ? '' : Math.round(a * 100) === Math.round(c * 100) ? '✓ Amounts match' : 'The amounts do not match'; n.className = 'match-note ' + (!c ? '' : Math.round(a * 100) === Math.round(c * 100) ? 'ok' : 'bad');
      var rj = Number(f.Rejected.value || 0); $('[data-counted]', m.el).textContent = rj && a ? 'Counted ' + money(Number(a) + rj) + ' = deposited ' + money(a) + ' + rejected ' + money(rj) + ' (petty cash).' : '';
    };
    m.el.addEventListener('input', check);
    var file = null;
    f.slip.addEventListener('change', function () {
      file = f.slip.files[0] || null; var pv = $('.slip-preview', m.el);
      if (file && file.size > UPLOAD_MAX) { file = null; f.slip.value = ''; er.textContent = 'The photo is larger than 10 MB. Take it again at a lower size.'; er.hidden = false; return; }
      $('[data-slip-label]', m.el).innerHTML = file ? ic('check') + ' ' + esc(file.name) + ' (' + fsize(file.size) + ')' : ic('upload') + ' Take a photo or choose the slip';
      if (file && /^image\//.test(file.type)) { pv.src = URL.createObjectURL(file); pv.hidden = false; } else pv.hidden = true;
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); er.hidden = true;
      var msg = !f.Amount.value ? 'Enter the amount on the slip.' : Math.round(f.Amount.value * 100) !== Math.round(f.AmountConfirm.value * 100) ? 'The two amounts do not match. Type the amount exactly as on the slip, twice.'
        : !file ? 'Add the photo or screenshot of the slip.' : !f.SlipMatches.checked ? 'Tick the box to confirm the amount matches the slip.' : '';
      if (msg) { er.textContent = msg; er.hidden = false; er.scrollIntoView({ block: 'center' }); return; }
      var btn = $('button.btn--primary', m.el); btn.disabled = true; btn.textContent = 'Saving…';
      var ext = (file.name.split('.').pop() || '').toLowerCase(), name = /^(png|jpe?g|webp|heic|pdf)$/.test(ext) ? file.name : 'slip.' + ((file.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg'));
      readB64(file).then(function (b64) {
        return api('recordBankTx', { name: name, data: b64, confirmDuplicate: f.confirmDuplicate.checked, tx: { Direction: dir, Date: f.Date.value, Type: f.Type.value, MinistryID: f.MinistryID.value, DepositedBy: f.DepositedBy.value, Amount: f.Amount.value,
          AmountConfirm: f.AmountConfirm.value, Reference: f.Reference.value, Description: f.Description.value, Rejected: dir === 'In' ? f.Rejected.value : '', RejectNote: f.RejectNote.value, SlipMatches: f.SlipMatches.checked } });
      }).then(function (r) { m.close(); invalidate('banking'); toast('Saved ' + r.id + ' with the slip'); go('#/banking/' + r.id); },
        function (x) { btn.disabled = false; btn.textContent = 'Save the slip'; er.textContent = x.message; er.hidden = false; if (x.code === 'duplicate') $('[data-dup]', m.el).hidden = false; er.scrollIntoView({ block: 'center' }); });
    });
  }
  function documentsPage() {
    return listPage('documents', { intro: 'Church documents in private Google Drive folders. Confidential and finance documents only show for people with that access.', canNew: false,
      buttons: can('documents.edit') ? '<button class="btn btn--primary btn--sm" data-upload>+ Upload document</button>' : '',
      after: function () { view.addEventListener('click', function (e) { if (e.target.closest('[data-upload]')) uploadDoc({}); }); } });
  }
  /* ---------------- reports ---------------- */
  /* ---------------- report charts: every report table can be shown as a chart (default) or a table ---------------- */
  // Categorical palettes checked for colour-blind separation (light and dark surfaces). Text never uses these colours.
  var PAL_LIGHT = ['#b91c1c', '#d4a017', '#0d9488', '#7c3aed', '#ea580c', '#2563eb', '#db2777', '#65a30d'];
  var PAL_DARK = ['#dc2626', '#c2850c', '#0d9488', '#8b5cf6', '#ea580c', '#3b82f6', '#db2777', '#65a30d'];
  function pal() { return document.documentElement.getAttribute('data-theme') === 'dark' ? PAL_DARK : PAL_LIGHT; }
  var IN_OUT = { funds: 1, slips: 1, cashflow: 1 };
  var CHART_SPEC = {
    membership: ['donut', 'hbar'], growth: ['col', 'line'], demographics: ['stack', 'col', 'hbar'], marital: ['donut', 'hbar'], ministries: ['hbar', 'stackh'],
    education: ['hbar', 'donut'], employment: ['hbar', 'donut'], events: ['col', 'donut'], income: ['stack', 'line', 'col'], cashflow: ['line', 'col'],
    expenses: ['hbar', 'donut'], banking: ['hbar'], budget: ['hbar', 'col'], trial: ['stackh'], funds: ['col', 'hbar'], slips: ['line', 'col'], slipTypes: ['donut', 'hbar'],
  };
  var CHART_NAMES = { col: 'Columns', stack: 'Stacked columns', line: 'Line', hbar: 'Bars', stackh: 'Stacked bars', donut: 'Pie' };
  /** Which columns become series: the chosen measure(s), never the label or a "Total" column. */
  function chartCols(s) {
    var c = s.columns, idx = [];
    var pick = { ministries: [2, 3], expenses: [2], events: [1], budget: [1, 2], funds: [1, 2], slips: [1, 2], cashflow: [1, 2], trial: [1, 2] }[s.id];
    if (pick) return pick.filter(function (i) { return i < c.length; });
    for (var i = 1; i < c.length; i++) if (c[i] !== 'Total') idx.push(i);
    return idx;
  }
  function chartTypes(s) {
    var t = CHART_SPEC[s.id]; if (t) return t;
    return /month/i.test(s.columns[0]) ? ['line', 'col'] : ['hbar', 'donut'];
  }
  function niceMax(v) { if (v <= 0) return 1; var mag = Math.pow(10, Math.floor(Math.log10(v))); var steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; for (var i = 0; i < steps.length; i++) if (steps[i] * mag >= v) return steps[i] * mag; return 10 * mag; }
  function fmtV(v, isMoney) { return isMoney ? moneyShort(v) : String(Math.round(v * 100) / 100); }
  function legend(series) { return series.length > 1 ? '<div class="chart-legend chart-legend--rep">' + series.map(function (sr) { return '<span><i style="background:' + sr.color + '"></i>' + esc(sr.name) + '</span>'; }).join('') + '</div>' : ''; }
  function drawReportChart(box, s, type) {
    var cols = chartCols(s), P = pal(), isMoney = function (j) { return !!(s.money && s.money.indexOf(j) !== -1); };
    var rows = s.rows.filter(function (r) { return cols.some(function (j) { return Number(r[j]); }); });
    if (!rows.length) { box.innerHTML = '<div class="empty empty--sm"><p>Nothing in this period.</p></div>'; return; }
    var labels = rows.map(function (r) { return String(r[0]); });
    var series = cols.map(function (j, k) {
      var color = IN_OUT[s.id] ? (k === 0 ? P[2] : P[0]) : P[k % P.length];
      return { name: s.columns[j], color: color, money: isMoney(j), data: rows.map(function (r) { return Number(r[j]) || 0; }) };
    });
    var money_ = series.some(function (x) { return x.money; });
    if (type === 'donut') return donutChart(box, labels, series[0], P);
    if (type === 'hbar' || type === 'stackh') return hbarChart(box, labels, series, type === 'stackh');
    if (type === 'line') { box.innerHTML = legend(series) + '<div class="chart-box chart-box--rep"></div>'; return lineChart($('.chart-box', box), labels.map(shortLabel), series.map(function (x) { return { name: x.name, data: x.data, color: x.color }; }), money_); }
    return colChart(box, labels, series, type === 'stack', money_);
  }
  function shortLabel(l) { var m = /^([A-Z][a-z]{2}) (\d{4})$/.exec(l); return m ? m[1] + ' ' + m[2].slice(2) : (l.length > 14 ? l.slice(0, 13) + '…' : l); }
  function colChart(box, labels, series, stacked, isMoney) {
    var W = Math.max(320, box.clientWidth || 560), H = 260, pad = { l: isMoney ? 54 : 34, r: 10, t: 14, b: 34 };
    var tot = labels.map(function (l, i) { return stacked ? series.reduce(function (t, sr) { return t + Math.max(0, sr.data[i]); }, 0) : Math.max.apply(null, series.map(function (sr) { return sr.data[i]; })); });
    var max = niceMax(Math.max.apply(null, tot.concat([0])) * 1.05); if (!isMoney) max = Math.max(4, Math.ceil(max / 4) * 4); var cw = (W - pad.l - pad.r) / labels.length, gap = Math.max(Math.min(8, cw * 0.2), cw - 40 * series.length - 12);
    var y = function (v) { return pad.t + (1 - v / max) * (H - pad.t - pad.b); };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Column chart">';
    for (var g = 0; g <= 4; g++) { var v = max / 4 * g, yy = y(v); out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + yy + '" y2="' + yy + '" stroke="currentColor" stroke-opacity=".09"/><text x="' + (pad.l - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="currentColor" fill-opacity=".55">' + fmtV(v, isMoney) + '</text>'; }
    var every = Math.ceil(labels.length / Math.max(1, Math.floor((W - pad.l) / 56)));
    labels.forEach(function (l, i) {
      var x0 = pad.l + i * cw + gap / 2, w = cw - gap, base = 0;
      series.forEach(function (sr, k) {
        var v = Math.max(0, sr.data[i]); if (!v) return;
        var bx = stacked ? x0 : x0 + k * (w / series.length), bw = stacked ? w : w / series.length - (series.length > 1 ? 2 : 0);
        var top = y(base + v), bot = y(base), h = Math.max(1, bot - top);
        out += '<rect x="' + bx.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + Math.max(2, bw).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (stacked && k < series.length - 1 ? 0 : 4) + '" fill="' + sr.color + '" stroke="var(--surface)" stroke-width="' + (stacked ? 1 : 0) + '"><title>' + esc(l + ' · ' + sr.name + ': ' + (sr.money ? money(v) : v)) + '</title></rect>';
        if (stacked) base += v;
      });
      if (i % every === 0) out += '<text x="' + (x0 + w / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".6">' + esc(shortLabel(l)) + '</text>';
    });
    box.innerHTML = legend(series) + '<div class="chart-svg">' + out + '</svg></div>';
  }
  function hbarChart(box, labels, series, stacked) {
    var max = Math.max.apply(null, labels.map(function (l, i) { return stacked ? series.reduce(function (t, sr) { return t + Math.max(0, sr.data[i]); }, 0) : Math.max.apply(null, series.map(function (sr) { return Math.abs(sr.data[i]); })); }).concat([1]));
    box.innerHTML = legend(series) + '<div class="rbars">' + labels.map(function (l, i) {
      var bars = stacked
        ? '<div class="rbar-track"><div class="rbar-stack">' + series.map(function (sr) { var v = Math.max(0, sr.data[i]); return v ? '<i style="width:' + (v / max * 100) + '%;background:' + sr.color + '" title="' + esc(sr.name + ': ' + (sr.money ? money(v) : v)) + '"></i>' : ''; }).join('') + '</div></div><b>' + (series[0].money ? moneyShort(series.reduce(function (t, sr) { return t + sr.data[i]; }, 0)) : series.reduce(function (t, sr) { return t + sr.data[i]; }, 0)) + '</b>'
        : series.map(function (sr) { var v = sr.data[i]; return '<div class="rbar-track"><i style="width:' + (Math.abs(v) / max * 100) + '%;background:' + sr.color + '" title="' + esc(sr.name) + '"></i></div><b>' + (sr.money ? moneyShort(v) : v) + '</b>'; }).join('');
      return '<div class="rbar-row' + (!stacked && series.length > 1 ? ' rbar-row--multi' : '') + '"><span title="' + esc(l) + '">' + esc(l) + '</span><div class="rbar-cells">' + bars + '</div></div>';
    }).join('') + '</div>';
  }
  function donutChart(box, labels, sr, P) {
    var parts = labels.map(function (l, i) { return [l, Math.max(0, sr.data[i])]; }).filter(function (p) { return p[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; });
    if (parts.length > 7) { var rest = parts.slice(6).reduce(function (t, p) { return t + p[1]; }, 0); parts = parts.slice(0, 6).concat([['Other', rest]]); }
    var total = parts.reduce(function (t, p) { return t + p[1]; }, 0), R = 80, r = 50, cx = 100, cy = 100, a0 = -Math.PI / 2, out = '';
    parts.forEach(function (p, i) {
      var a1 = a0 + p[1] / total * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0, c = P[i % P.length];
      var pt = function (rad, a) { return (cx + rad * Math.cos(a)).toFixed(2) + ' ' + (cy + rad * Math.sin(a)).toFixed(2); };
      var d = parts.length === 1 ? 'M' + pt(R, 0) + ' A' + R + ' ' + R + ' 0 1 1 ' + pt(R, Math.PI) + ' A' + R + ' ' + R + ' 0 1 1 ' + pt(R, 0) + ' M' + pt(r, 0) + ' A' + r + ' ' + r + ' 0 1 0 ' + pt(r, Math.PI) + ' A' + r + ' ' + r + ' 0 1 0 ' + pt(r, 0) + 'Z'
        : 'M' + pt(R, a0) + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + pt(R, a1) + ' L' + pt(r, a1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 0 ' + pt(r, a0) + 'Z';
      out += '<path d="' + d + '" fill="' + c + '" stroke="var(--surface)" stroke-width="2" fill-rule="evenodd"><title>' + esc(p[0] + ': ' + (sr.money ? money(p[1]) : p[1]) + ' (' + Math.round(p[1] / total * 100) + '%)') + '</title></path>';
      a0 = a1;
    });
    box.innerHTML = '<div class="donut-wrap"><svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Pie chart">' + out + '<text x="100" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">' + (sr.money ? moneyShort(total) : total) + '</text><text x="100" y="116" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".6">' + esc(sr.name) + '</text></svg>' +
      '<ul class="donut-legend">' + parts.map(function (p, i) { return '<li><i style="background:' + P[i % P.length] + '"></i><span>' + esc(p[0]) + '</span><b>' + (sr.money ? moneyShort(p[1]) : p[1]) + '</b><small>' + Math.round(p[1] / total * 100) + '%</small></li>'; }).join('') + '</ul></div>';
  }
  function repPref(id) { try { return JSON.parse(localStorage.getItem('bjfc-rep-' + id) || '{}'); } catch (e) { return {}; } }
  function setRepPref(id, v) { try { localStorage.setItem('bjfc-rep-' + id, JSON.stringify(Object.assign(repPref(id), v))); } catch (e) { /* storage blocked */ } }
  function reportTable(s) {
    var maxCol = s.money && s.money.length ? s.money[0] : 1, mx = Math.max.apply(null, s.rows.map(function (r) { return Number(r[maxCol]) || 0; }).concat([1]));
    return '<div class="table-scroll"><table class="data-table"><thead><tr>' + s.columns.map(function (c, j) { return '<th' + (j ? ' class="num"' : '') + '>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (s.rows.length ? s.rows.map(function (r) { return '<tr>' + r.map(function (v, j) { return '<td' + (j ? ' class="num"' : '') + '>' + (j === 0 ? esc(v) + (s.money && mx ? '<span class="rbar"><i style="width:' + ((Number(r[maxCol]) || 0) / mx * 100) + '%"></i></span>' : '') : s.money && s.money.indexOf(j) !== -1 ? money(v) : esc(v)) + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + s.columns.length + '" class="text-muted">Nothing in this period.</td></tr>') +
      '</tbody>' + (s.totals ? '<tfoot><tr class="grand">' + s.totals.map(function (v, j) { return '<td' + (j ? ' class="num"' : '') + '>' + (s.money && s.money.indexOf(j) !== -1 ? money(v) : esc(v)) + '</td>'; }).join('') + '</tr></tfoot>' : '') + '</table></div>';
  }
  function reportCard(s, i) {
    var pref = repPref(s.id), types = chartTypes(s), type = types.indexOf(pref.type) !== -1 ? pref.type : types[0], asTable = pref.view === 'table';
    var tot = s.totals ? '<span class="card-sub">' + esc(s.totals[0]) + ': ' + s.totals.slice(1).map(function (v, j) { return (s.columns[j + 1] ? esc(s.columns[j + 1]) + ' ' : '') + (s.money && s.money.indexOf(j + 1) !== -1 ? money(v) : esc(v)); }).slice(0, 3).join(' · ') + '</span>' : '';
    return '<section class="card rep-card" data-rep="' + i + '"><div class="card-header rep-head"><div><h2 class="card-title">' + esc(s.title) + '</h2>' + tot + '</div><div class="rep-tools">' +
      '<div class="seg seg--sm" role="group" aria-label="Show as"><button type="button" class="seg-btn' + (asTable ? '' : ' on') + '" data-repview="chart">Chart</button><button type="button" class="seg-btn' + (asTable ? ' on' : '') + '" data-repview="table">Table</button></div>' +
      (types.length > 1 ? '<select class="form-control form-control--sm" data-reptype aria-label="Chart type"' + (asTable ? ' hidden' : '') + '>' + types.map(function (t) { return '<option value="' + t + '"' + (t === type ? ' selected' : '') + '>' + CHART_NAMES[t] + '</option>'; }).join('') + '</select>' : '') +
      '<button class="btn btn--ghost btn--sm" data-csv="' + i + '" title="Download as CSV (opens in Excel)">CSV</button></div></div>' +
      '<div class="rep-body">' + (asTable ? reportTable(s) : '<div class="rep-chart" data-chart-type="' + type + '"></div>') + '</div></section>';
  }
  function reportsPage() {
    setTitle('Reports');
    var st = S.listState.report = S.listState.report || {};
    return api('report', { from: st.from, to: st.to, ministry: st.ministry || '' }).then(function (d) {
      st.from = d.from; st.to = d.to;
      view.innerHTML = '<div class="page-intro"><div><h1>Reports</h1><p>Membership, ministries, events and (with finance access) income, expenses, banking, budget and the trial balance. Every report only uses records you may see. Generated ' + esc(date(d.generated)) + ' for ' + esc(date(d.from)) + ' to ' + esc(date(d.to)) + '.</p></div><div class="toolbar-right"><div class="seg seg--sm" role="group" aria-label="Show every report as"><button type="button" class="seg-btn" data-repall="chart">All as charts</button><button type="button" class="seg-btn" data-repall="table">All as tables</button></div><button class="btn btn--ghost btn--sm" data-print-rep>' + ic('file') + ' Print</button></div></div>' +
        '<section class="card report-range"><form class="toolbar" data-range><div class="toolbar-left"><label>From <input class="form-control" type="date" name="from" value="' + d.from + '"></label><label>To <input class="form-control" type="date" name="to" value="' + d.to + '"></label><button class="btn btn--primary btn--sm">Update</button></div>' +
        '<div class="toolbar-right">' + [['This month', 0], ['Last 3 months', 2], ['Last 6 months', 5], ['This year', 'y']].map(function (p) { return '<button type="button" class="btn btn--ghost btn--sm" data-preset="' + p[1] + '">' + p[0] + '</button>'; }).join('') + '</div></form>' +
        (L('ministries').length ? '<p class="mrr"><label>Ministry <select class="form-control form-control--sm" data-rmin><option value="">All I can see</option>' + L('ministries').map(function (m) { return '<option value="' + esc(m.id) + '"' + (st.ministry === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('') + '</select></label></p>' : '') + '</section>' +
        '<div class="report-grid">' + d.sections.map(reportCard).join('') + '</div>';
      var drawAll = function () { $$('.rep-card', view).forEach(function (c) { var box = $('.rep-chart', c); if (box) { box.id = 'rc' + c.getAttribute('data-rep'); drawReportChart(box, d.sections[c.getAttribute('data-rep')], box.getAttribute('data-chart-type')); } }); };
      drawAll();
      var redraw = function (card) { var i = card.getAttribute('data-rep'); var tmp = document.createElement('div'); tmp.innerHTML = reportCard(d.sections[i], i); card.replaceWith(tmp.firstChild); drawAll(); };
      view.addEventListener('change', function (e) { var t = e.target.closest('[data-reptype]'); if (t) { var card = t.closest('.rep-card'); setRepPref(d.sections[card.getAttribute('data-rep')].id, { type: t.value }); redraw(card); } });
      $('[data-range]').addEventListener('submit', function (e) { e.preventDefault(); st.from = e.target.from.value; st.to = e.target.to.value; rerender(); });
      var rm = $('[data-rmin]'); if (rm) rm.addEventListener('change', function () { st.ministry = rm.value; rerender(); });
      view.addEventListener('click', function (e) {
        var p = e.target.closest('[data-preset]'); if (p) { var v = p.getAttribute('data-preset'), n = new Date(); var f = v === 'y' ? new Date(n.getFullYear(), 0, 1) : new Date(n.getFullYear(), n.getMonth() - Number(v), 1); st.from = f.getFullYear() + '-' + ('0' + (f.getMonth() + 1)).slice(-2) + '-01'; st.to = today(); rerender(); }
        var c = e.target.closest('[data-csv]'); if (c) { var s = d.sections[c.getAttribute('data-csv')]; download('report-' + s.id + '-' + d.from + '-to-' + d.to + '.csv', csv([s.columns].concat(s.rows).concat(s.totals ? [s.totals] : []))); }
        if (e.target.closest('[data-print-rep]')) window.print();
        var rv = e.target.closest('[data-repview]'); if (rv) { var card = rv.closest('.rep-card'); setRepPref(d.sections[card.getAttribute('data-rep')].id, { view: rv.getAttribute('data-repview') }); redraw(card); }
        var all = e.target.closest('[data-repall]'); if (all) { d.sections.forEach(function (sec) { setRepPref(sec.id, { view: all.getAttribute('data-repall') }); }); $$('.rep-card', view).forEach(redraw); }
      });
    });
  }


  /* ---------------- the bell: what needs this person, as a chat-style panel (bottom left) ---------------- */
  var BELL = { items: [], seen: {}, open: false, timer: null, lastUnseen: -1 };
  function seenKey() { return 'bjfc-seen-' + (S.me && S.me.email || ''); }
  function loadSeen() { try { BELL.seen = JSON.parse(localStorage.getItem(seenKey()) || '{}'); } catch (e) { BELL.seen = {}; } }
  function saveSeen() { try { var keep = {}; BELL.items.forEach(function (i) { if (BELL.seen[i.key]) keep[i.key] = 1; }); BELL.seen = keep; localStorage.setItem(seenKey(), JSON.stringify(keep)); } catch (e) { /* storage blocked */ } }
  function beep() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
      var ctx = BELL.ctx = BELL.ctx || new Ctx(); if (ctx.state === 'suspended') return; // browsers allow sound only after the person has clicked something
      [0, 0.18].forEach(function (t, i) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = i ? 1046 : 784; g.gain.setValueAtTime(0.0001, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.25); o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3); });
    } catch (e) { /* no sound */ }
  }
  function bellUnseen() { return BELL.items.filter(function (i) { return !BELL.seen[i.key]; }); }
  function drawBell() {
    var b = $('#bell'); if (!b) return;
    var unseen = bellUnseen().length, total = BELL.items.length;
    b.classList.toggle('has-new', unseen > 0); b.classList.toggle('has-items', total > 0);
    $('.bell-count', b).textContent = unseen > 99 ? '99+' : unseen; $('.bell-count', b).hidden = !unseen;
    b.setAttribute('aria-label', unseen ? unseen + ' new item' + (unseen === 1 ? '' : 's') + ' need your attention' : total ? total + ' item' + (total === 1 ? '' : 's') + ' to look at' : 'Nothing needs you right now');
    if (BELL.lastUnseen >= 0 && unseen > BELL.lastUnseen) { beep(); b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); }
    BELL.lastUnseen = unseen;
    if (BELL.open) drawBellPanel();
  }
  function drawBellPanel() {
    var p = $('#bell-panel'); if (!p) return;
    var first = ((S.me.name || '').replace(/^Demo /, '').split(' ')[0]) || 'there', n = BELL.items.length, unseen = bellUnseen().length;
    var hello = n ? (unseen ? unseen + ' new thing' + (unseen === 1 ? '' : 's') + ' since you last looked, ' + n + ' in total that need' + (n === 1 ? 's' : '') + ' you.' : 'You have seen everything. ' + n + ' item' + (n === 1 ? ' still needs' : 's still need') + ' action.') : 'Nothing needs you right now. I will ring when something comes in.';
    $('.bell-body', p).innerHTML = '<div class="bell-msg bell-msg--me"><p><b>Hi ' + esc(/^Demo /.test(S.me.name || '') ? S.me.name.replace(/^Demo /, '') : first) + '.</b> ' + esc(hello) + '</p></div>' +
      BELL.items.map(function (i) {
        return '<a class="bell-msg' + (BELL.seen[i.key] ? '' : ' is-new') + (i.priority === 'high' ? ' is-high' : '') + '" href="' + esc(i.href) + '" data-bell-key="' + esc(i.key) + '"><span class="bell-ic">' + ic(i.icon || 'bell') + '</span><span class="bell-txt"><b>' + esc(i.title) + '</b><span>' + esc(i.text) + '</span><small>' + (i.time ? esc(ago(i.time)) + ' · ' : '') + '<u>' + esc(i.action || 'Open') + '</u></small></span></a>';
      }).join('');
    $('[data-bell-all]', p).hidden = !unseen;
  }
  function openBell(open) {
    BELL.open = open; var p = $('#bell-panel'), b = $('#bell');
    p.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { drawBellPanel(); if (BELL.ctx && BELL.ctx.state === 'suspended') BELL.ctx.resume(); }
  }
  function pollBell() {
    if (document.hidden) return;
    api('alerts').then(function (d) { BELL.items = d.items || []; saveSeen(); drawBell(); }, function () { /* try again later */ });
  }
  function setupBell() {
    loadSeen();
    var w = document.createElement('div'); w.className = 'bell-wrap';
    w.innerHTML = '<button type="button" class="bell" id="bell" aria-expanded="false" aria-controls="bell-panel">' + ic('bell') + '<span class="bell-count" hidden>0</span><span class="bell-pulse" aria-hidden="true"></span></button>' +
      '<section class="bell-panel" id="bell-panel" hidden aria-label="What needs you"><header><span class="bell-avatar">' + ic('bell') + '</span><div><b>What needs you</b><small>Updates every minute</small></div>' +
      '<button type="button" class="btn-link" data-bell-all hidden>Mark all as seen</button><button type="button" class="icon-btn" data-bell-close aria-label="Close">' + ic('close') + '</button></header><div class="bell-body"></div></section>';
    document.body.appendChild(w);
    try { var Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) BELL.ctx = new Ctx(); } catch (e) { /* no sound */ }
    document.addEventListener('click', function unlock() { if (BELL.ctx && BELL.ctx.state === 'suspended') BELL.ctx.resume(); }, { once: true });
    $('#bell').addEventListener('click', function () { openBell(!BELL.open); });
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-bell-close]')) openBell(false);
      if (e.target.closest('[data-bell-all]')) { BELL.items.forEach(function (i) { BELL.seen[i.key] = 1; }); saveSeen(); drawBell(); }
      var m = e.target.closest('[data-bell-key]'); if (m) { BELL.seen[m.getAttribute('data-bell-key')] = 1; saveSeen(); drawBell(); if (window.matchMedia('(max-width: 700px)').matches) openBell(false); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && BELL.open) openBell(false); });
    pollBell();
    BELL.timer = setInterval(pollBell, A.demo ? 20000 : 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) pollBell(); });
  }
  /* after any change this person makes, look again sooner */
  function bellSoon() { clearTimeout(BELL.soon); BELL.soon = setTimeout(pollBell, 1500); }

  /* ---------------- guided tour, built from what this person can open ---------------- */
  var TOUR_TEXT = {
    dashboard: 'Your starting point: the numbers that matter to you, what needs attention, and recent activity.',
    reports: 'Charts and tables for membership, ministries, events and money. Switch any report to a table, change the chart type, or download it as CSV.',
    applications: 'Registrations from the website. Check for duplicates, then approve, link to an existing member, or decline.',
    members: 'One record per person, shared by every ministry. Families are linked, and sensitive details are hidden from people who should not see them.',
    ministries: 'Each ministry has its own workspace and dashboard. Tap a bar on a chart to see exactly which members it counts.',
    events: 'Services, conferences and programmes, with tasks and budgets. Switch to the calendar for the month.',
    tasks: 'Everything that needs doing for events. "Mine" shows your own list.',
    banking: 'Every bank deposit and payment, each with a photo of its slip. Each fund (the church and every ministry) has its own balance.',
    expenses: 'Expense requests and ministry claims move from Draft to Submitted, Approved and Paid. Nobody approves their own request.',
    income: 'The detailed register of collections (tithes, offerings, donations) per service.',
    deposits: 'Batches of collections taken to the bank, matched to the statement.',
    journal: 'The books: every amount posts a balanced entry. Entries are never edited, only reversed.',
    budgets: 'The yearly budget per category. Reports compare it with what actually came in and went out.',
    accounts: 'The chart of accounts the books post to.',
    documents: 'Church documents in private Google Drive folders, with versions. Confidential ones only show to people allowed to see them.',
    team: 'Accounts, church roles and which ministries each leader may see.',
    activity: 'Every change is logged: who did what, and when.',
    settings: 'Church details, age groups, bank accounts and approval limits.',
  };
  var TOUR = null;
  function tourSteps() {
    var who = S.me.jobTitle || 'your role', steps = [{ title: 'Welcome to the Church Operations Centre', text: 'A quick tour of what you can do as ' + who + '. You only see the parts your role allows. It takes about a minute.' }];
    $$('#ops-nav a[href^="#/"]').forEach(function (a) {
      var r = a.getAttribute('href').slice(2); if (!TOUR_TEXT[r]) return;
      steps.push({ el: a, title: a.textContent.trim(), text: TOUR_TEXT[r], nav: true });
    });
    if (can('banking.record')) steps.push({ el: $('#ops-nav a[href="#/banking"]'), title: 'Recording a bank slip', text: 'After you deposit or pay money, open Bank slips and press "Record a deposit" or "Record a payment". Type the amount twice exactly as on the slip, choose whose money it is, and add a photo of the slip.', nav: true });
    steps.push({ el: $('#bell'), title: 'The bell', text: 'When something needs you (a new registration, a slip to check, an expense to approve, an answer from the treasurer) the bell rings and shows how many. Open it and tap an item to go straight there.' });
    if ($('#ops-search') && $('#ops-search').offsetParent) steps.push({ el: $('#ops-search'), title: 'Search everything', text: 'Find any member, ministry, event or record you are allowed to see.' });
    steps.push({ el: $('.user-chip'), title: 'Your account', text: 'Your name and role. Change your password and two-step sign-in under My account. You can take this tour again from there at any time.' });
    return steps;
  }
  function startTour() {
    if (TOUR) endTour();
    openBell(false);
    TOUR = { steps: tourSteps(), i: 0 };
    var o = document.createElement('div'); o.className = 'tour'; o.innerHTML = '<div class="tour-spot"></div><div class="tour-card" role="dialog" aria-live="polite"></div>';
    document.body.appendChild(o); TOUR.el = o;
    o.addEventListener('click', function (e) {
      if (e.target.closest('[data-tour-next]')) tourGo(TOUR.i + 1);
      if (e.target.closest('[data-tour-back]')) tourGo(TOUR.i - 1);
      if (e.target.closest('[data-tour-end]')) endTour();
    });
    TOUR.key = function (e) { if (!TOUR) return; if (e.key === 'Escape') endTour(); if (e.key === 'ArrowRight') tourGo(TOUR.i + 1); if (e.key === 'ArrowLeft') tourGo(TOUR.i - 1); };
    TOUR.resize = function () { if (TOUR) tourGo(TOUR.i); };
    document.addEventListener('keydown', TOUR.key); window.addEventListener('resize', TOUR.resize);
    tourGo(0);
  }
  function tourGo(i) {
    if (!TOUR) return;
    if (i >= TOUR.steps.length) return endTour(true);
    TOUR.i = Math.max(0, i);
    var st = TOUR.steps[TOUR.i], spot = $('.tour-spot', TOUR.el), card = $('.tour-card', TOUR.el), mobile = window.matchMedia('(max-width: 960px)').matches;
    document.body.classList.toggle('side-open', !!(st.nav && mobile));
    var el = st.el && st.el.getBoundingClientRect ? st.el : null;
    if (el) el.scrollIntoView({ block: 'nearest' });
    var r = el ? el.getBoundingClientRect() : null, visible = r && r.width > 0 && r.height > 0;
    var last = TOUR.i === TOUR.steps.length - 1;
    card.innerHTML = '<small class="tour-step">' + (TOUR.i + 1) + ' of ' + TOUR.steps.length + '</small><h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p><div class="tour-actions"><button type="button" class="btn-link" data-tour-end>' + (last ? '' : 'Skip the tour') + '</button><span>' +
      (TOUR.i ? '<button type="button" class="btn btn--ghost btn--sm" data-tour-back>Back</button>' : '') + '<button type="button" class="btn btn--primary btn--sm" data-tour-next>' + (last ? 'Finish' : TOUR.i ? 'Next' : 'Start') + '</button></span></div>';
    var doIt = function () {
      r = el ? el.getBoundingClientRect() : null; visible = r && r.width > 0 && r.height > 0;
      if (visible) {
        spot.style.cssText = 'top:' + (r.top - 6) + 'px;left:' + (r.left - 6) + 'px;width:' + (r.width + 12) + 'px;height:' + (r.height + 12) + 'px';
        spot.classList.remove('tour-spot--none');
        var cw = Math.min(340, window.innerWidth - 24), ch = card.offsetHeight || 180, x, y;
        if (r.right + 16 + cw < window.innerWidth) { x = r.right + 16; y = Math.min(Math.max(12, r.top - 10), window.innerHeight - ch - 12); }
        else if (r.top - ch - 16 > 0) { x = Math.min(Math.max(12, r.left), window.innerWidth - cw - 12); y = r.top - ch - 16; }
        else { x = Math.min(Math.max(12, r.left), window.innerWidth - cw - 12); y = Math.min(r.bottom + 16, window.innerHeight - ch - 12); }
        card.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + cw + 'px';
      } else {
        spot.classList.add('tour-spot--none'); spot.style.cssText = '';
        card.style.cssText = 'left:50%;top:50%;transform:translate(-50%,-50%);width:' + Math.min(380, window.innerWidth - 24) + 'px';
      }
      var btn = $('[data-tour-next]', card); if (btn) btn.focus({ preventScroll: true });
    };
    if (st.nav && mobile) setTimeout(doIt, 280); else doIt();
  }
  function endTour(done) {
    if (!TOUR) return;
    TOUR.el.remove(); document.removeEventListener('keydown', TOUR.key); window.removeEventListener('resize', TOUR.resize);
    document.body.classList.remove('side-open');
    try { localStorage.setItem('bjfc-tour-' + S.me.email, done ? 'done' : 'skipped'); } catch (e) { /* storage blocked */ }
    TOUR = null;
  }
  function maybeTour() { var v = null; try { v = localStorage.getItem('bjfc-tour-' + S.me.email); } catch (e) { /* storage blocked */ } if (!v) setTimeout(startTour, 700); }

  /* ---------------- team and access ---------------- */
  function teamPage() {
    setTitle('Users and access');
    return Promise.all([api('listUsers'), api('listProfiles')]).then(function (res) {
      var users = res[0], P = res[1];
      var pname = {}; P.profiles.forEach(function (p) { pname[p.id] = p.name; });
      var staff = users.filter(function (u) { return u.role !== 'MEMBER'; });
      view.innerHTML = '<div class="page-intro"><div><h1>Users and access</h1><p>Accounts, church roles and the ministries each leader may see. Finance access is never automatic. People with finance, sensitive member details or administration access must use an authenticator app.</p></div><div class="toolbar-right">' + (can('users.manage') ? '<button class="btn btn--primary btn--sm" data-new-user>+ New staff account</button>' : '') + '</div></div>' +
        '<section class="card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Name</th><th>Username</th><th>Access</th><th>Status</th><th>Authenticator</th><th>Last sign-in</th><th></th></tr></thead><tbody>' +
        staff.map(function (u) { return '<tr><td><span class="cell-person"><span class="avatar">' + initials(u.name || u.email) + '</span><span><b>' + esc(u.name || u.email) + '</b><small>' + esc(u.email) + (u.jobTitle ? ' · ' + esc(u.jobTitle) : '') + '</small></span></span></td><td>' + esc(u.username) + '</td><td>' + (u.role === 'SUPER_ADMIN' ? badge('Super admin') : u.profiles.map(function (p) { return '<span class="tag">' + esc(pname[p] || p) + '</span>'; }).join(' ')) + '</td><td>' + badge(u.status === 'active' ? (u.mustChangePassword ? 'Pending' : 'Active') : 'Suspended') + '</td><td>' + (u.mfa ? badge('On') : u.mfaRequired ? badge('Required') : '<span class="text-muted">Not needed</span>') + '</td><td>' + (u.lastLogin ? ago(u.lastLogin) : '<span class="text-muted">Never</span>') + '</td><td>' + (can('users.manage') && u.role !== 'SUPER_ADMIN' && u.email !== S.me.email ? '<button class="btn btn--ghost btn--sm" data-edit-user="' + esc(u.email) + '">Edit</button>' : '') + '</td></tr>'; }).join('') +
        '</tbody></table></div></section>' +
        '<div class="page-intro" style="margin-top:28px"><div><h2>Access profiles</h2><p>Built-in profiles can be edited (except Administrator). A person can hold more than one.</p></div><div class="toolbar-right">' + (can('profiles.manage') ? '<button class="btn btn--ghost btn--sm" data-new-profile>+ New profile</button>' : '') + '</div></div>' +
        '<div class="profile-grid">' + P.profiles.map(function (p) { return '<section class="card profile-card"><div class="card-header"><div><h3 class="card-title">' + esc(p.name) + '</h3><span class="card-sub">' + p.users + ' person' + (p.users === 1 ? '' : 's') + (p.locked ? ' · fixed' : p.builtIn ? ' · built-in' : '') + '</span></div>' + (can('profiles.manage') && !p.locked ? '<button class="btn btn--ghost btn--sm" data-edit-profile="' + esc(p.id) + '">Edit</button>' : '') + '</div><p class="text-muted">' + esc(p.description) + '</p><div class="perm-tags">' + p.perms.map(function (x) { var c = P.catalog.find(function (k) { return k.id === x; }); return '<span class="tag' + (c && c.kind === 'action' ? ' tag--act' : '') + '">' + esc(c ? c.label : x) + '</span>'; }).join('') + '</div></section>'; }).join('') + '</div>';
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new-user]')) userForm(null, P);
        var eu = e.target.closest('[data-edit-user]'); if (eu) userForm(users.find(function (u) { return u.email === eu.getAttribute('data-edit-user'); }), P);
        if (e.target.closest('[data-new-profile]')) profileForm(null, P);
        var ep = e.target.closest('[data-edit-profile]'); if (ep) profileForm(P.profiles.find(function (p) { return p.id === ep.getAttribute('data-edit-profile'); }), P);
      });
    });
  }
  function tempPassword() { var c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789', s = ''; var a = new Uint32Array(12); crypto.getRandomValues(a); for (var i = 0; i < 12; i++) s += c[a[i] % c.length]; return s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8) + '7'; }
  function userForm(u, P) {
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + (u ? 'Edit ' + esc(u.name || u.email) : 'New user account') + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group"><label>Name and surname *</label><input class="form-control" name="name" value="' + esc(u ? u.name : '') + '" required></div><div class="form-group"><label>Email *</label><input class="form-control" type="email" name="email" value="' + esc(u ? u.email : '') + '"' + (u ? ' readonly' : '') + ' required></div>' +
      '<div class="form-group"><label>Username (optional)</label><input class="form-control" name="username" value="' + esc(u ? u.username : '') + '"></div><div class="form-group"><label>Job title</label><input class="form-control" name="jobTitle" value="' + esc(u ? u.jobTitle : '') + '"></div>' +
      '<div class="form-group full"><label>Ministry access (for Ministry Leaders and Assistants)</label>' + chipsPick('mins', mins(), u ? (u.ministries || []) : []) + '</div><div class="form-group full"><label>Church roles *</label><div class="check-grid">' + P.profiles.map(function (p) { return '<label class="choice"><input type="checkbox" name="profiles" value="' + esc(p.id) + '"' + (u && u.profiles.indexOf(p.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(p.name) + '</b><small>' + esc(p.description) + '</small></span></label>'; }).join('') + '</div></div>' +
      '<div class="form-group"><label>' + (u ? 'New temporary password (optional)' : 'Temporary password *') + '</label><div class="pw-wrap"><input class="form-control" name="tempPassword" value="' + (u ? '' : tempPassword()) + '"><button type="button" data-gen>New</button></div><small class="text-muted">Give it to them privately. They must change it at first sign-in; it expires after 7 days.</small></div>' +
      (u ? '<div class="form-group"><label>Status</label><select class="form-control" name="status"><option value="active"' + (u.status === 'active' ? ' selected' : '') + '>Active</option><option value="disabled"' + (u.status === 'disabled' ? ' selected' : '') + '>Disabled (cannot sign in)</option></select></div>' : '') +
      '</div><div class="modal-actions">' + (u && u.mfa ? '<button type="button" class="btn btn--ghost danger" data-reset-mfa>Reset authenticator</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">' + (u ? 'Save' : 'Create account') + '</button></div></form>', 'modal--lg');
    var f = $('form', m.el);
    f.addEventListener('click', function (e) {
      if (e.target.closest('[data-gen]')) f.tempPassword.value = tempPassword();
      if (e.target.closest('[data-reset-mfa]')) confirmBox('Reset the authenticator for ' + u.email + '? They will set it up again at next sign-in.', 'Reset').then(function (y) { if (y) api('resetUserMfa', { email: u.email }).then(function () { toast('Authenticator reset'); m.close(); rerender(); }).catch(fail); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var body = { email: f.email.value.trim(), name: f.name.value.trim(), username: f.username.value.trim(), jobTitle: f.jobTitle.value.trim(), profiles: $$('[name=profiles]:checked', f).map(function (x) { return x.value; }), ministries: checked(m.el, 'mins'), status: f.status ? f.status.value : 'active' };
      if (f.tempPassword.value) body.tempPassword = f.tempPassword.value;
      api('saveUser', body).then(function () { m.close(); toast(u ? 'Account saved' : 'Account created. Give them the temporary password: ' + (body.tempPassword || '')); rerender(); })
        .catch(function (x) { var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
  }
  function profileForm(p, P) {
    var groups = {}; P.catalog.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + (p ? 'Edit profile' : 'New access profile') + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group"><label>Name *</label><input class="form-control" name="name" value="' + esc(p ? p.name : '') + '"></div><div class="form-group"><label>Description</label><input class="form-control" name="description" value="' + esc(p ? p.description : '') + '"></div></div>' +
      Object.keys(groups).map(function (g) { return '<fieldset class="perm-group"><legend>' + esc(g) + '</legend>' + groups[g].map(function (c) { return '<label class="choice"><input type="checkbox" name="perm" value="' + c.id + '"' + (p && p.perms.indexOf(c.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(c.label) + (c.kind === 'tab' ? ' <em>see</em>' : ' <em class="act">do</em>') + '</b><small>' + esc(c.help) + '</small></span></label>'; }).join('') + '</fieldset>'; }).join('') +
      '<div class="modal-actions">' + (p && !p.builtIn ? '<button type="button" class="btn btn--ghost danger" data-del-profile>Delete</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Save profile</button></div></form>', 'modal--lg');
    var f = $('form', m.el);
    f.addEventListener('click', function (e) { if (e.target.closest('[data-del-profile]')) api('deleteProfile', { id: p.id }).then(function () { m.close(); toast('Profile deleted'); rerender(); }).catch(fail); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      api('saveProfile', { profile: { id: p ? p.id : '', name: f.name.value, description: f.description.value, permissions: $$('[name=perm]:checked', f).map(function (x) { return x.value; }) } })
        .then(function () { m.close(); toast('Profile saved'); rerender(); }).catch(function (x) { var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
  }

  /* ---------------- activity, settings, account ---------------- */
  function activityPage() {
    setTitle('Activity log');
    return api('activity').then(function (rows) {
      view.innerHTML = '<div class="page-intro"><div><h1>Activity log</h1><p>Every change, sign-in and payment verification. The log cannot be edited.</p></div></div><section class="card"><div class="toolbar list-toolbar"><input type="search" class="form-control" data-q placeholder="Filter by person, action or record"></div><div data-list></div></section>';
      var draw = function (q) {
        var r = rows.filter(function (a) { return !q || JSON.stringify(a).toLowerCase().indexOf(q) !== -1; });
        $('[data-list]').innerHTML = '<div class="table-scroll"><table class="data-table"><thead><tr><th>When</th><th>Who</th><th>What</th><th>Record</th><th>Details</th></tr></thead><tbody>' + r.map(function (a) { return '<tr><td>' + date(a.time) + '<small>' + new Date(a.time).toTimeString().slice(0, 5) + '</small></td><td>' + esc(nm(a.actor) || a.actor) + '</td><td>' + esc(prettyAction(a.action)) + '</td><td><span class="ref">' + esc(a.target) + '</span></td><td class="wrap">' + esc(a.details) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      };
      draw('');
      $('[data-q]').addEventListener('input', function (e) { draw(e.target.value.toLowerCase()); });
    });
  }
  function settingsPage() {
    setTitle('Settings');
    return api('settings').then(function (s) {
      S.settings = s;
      var groups = [['Church profile', ['company_name', 'church_address', 'company_email', 'company_phone', 'church_whatsapp']], ['Membership', ['age_groups', 'notify_email']],
        ['Finance', ['bank_accounts', 'bank_name', 'bank_account_no', 'second_approval_above', 'financial_year_start']], ['Privacy (POPIA)', ['privacy_officer', 'retention_note']]];
      view.innerHTML = '<div class="page-intro"><div><h1>Settings</h1><p>Church profile, age groups, bank accounts and approval rules. Stored in the church\'s private Google Sheet, never in the website code.</p></div></div>' +
        '<form class="settings-form" novalidate><div class="settings-grid">' + groups.map(function (g) { return '<section class="card"><div class="card-header"><h2 class="card-title">' + g[0] + '</h2></div>' + g[1].filter(function (k) { return k in s.values; }).map(function (k) {
          var v = s.values[k];
          var input = k === 'vat_registered' ? '<select class="form-control" name="' + k + '"><option value="no"' + (v !== 'yes' ? ' selected' : '') + '>No (no VAT on documents)</option><option value="yes"' + (v === 'yes' ? ' selected' : '') + '>Yes</option></select>' : k === 'document_footer' || k === 'company_address' ? '<textarea class="form-control" name="' + k + '" rows="2">' + esc(v) + '</textarea>' : '<input class="form-control" name="' + k + '" value="' + esc(v) + '">';
          return '<div class="form-group"><label>' + esc(s.labels[k]) + '</label>' + input + '</div>'; }).join('') + '</section>'; }).join('') +
        '<section class="card"><div class="card-header"><h2 class="card-title">Connection</h2></div><p>' + (A.demo ? badge('Demo') + ' Running in this browser with demo data. Connect the Google backend to go live (backend/SETUP.md).' : badge('Live') + ' Connected to the Google Apps Script backend.') + '</p><p class="text-muted">Backend version ' + esc(s.version) + '</p>' + (A.demo ? '<button type="button" class="btn btn--ghost btn--sm" data-reset-demo>Reset demo data</button>' : '') + '</section></div>' +
        (s.canEdit ? '<div class="sticky-save"><button class="btn btn--primary">Save settings</button></div>' : '') + '</form>';
      if (!s.canEdit) $$('.settings-form input, .settings-form select, .settings-form textarea').forEach(function (i) { i.disabled = true; });
      $('.settings-form').addEventListener('submit', function (e) { e.preventDefault(); var vals = {}; $$('[name]', e.target).forEach(function (i) { vals[i.name] = i.value; }); api('saveSettings', { values: vals }).then(function () { toast('Settings saved'); return api('settings'); }).then(function (x) { S.settings = x; }).catch(fail); });
      view.addEventListener('click', function (e) { if (e.target.closest('[data-reset-demo]')) confirmBox('Reset the demo to its starting data?', 'Reset').then(function (y) { if (y) A.resetDemo().then(function () { location.href = BASE + '/portal/login/'; }); }); });
    });
  }
  function accountPage() {
    setTitle('My account');
    setTimeout(function () { var t = $('[data-tour-again]'); if (t) t.addEventListener('click', startTour); }, 0);
    var me = S.me;
    view.innerHTML = '<div class="page-intro"><div><h1>My account</h1><p>Your details and password.</p></div><div class="toolbar-right"><button type="button" class="btn btn--ghost btn--sm" data-tour-again>' + ic('compass') + ' Take the tour again</button></div></div><div class="settings-grid"><section class="card"><div class="card-header"><h2 class="card-title">' + esc(me.name || me.email) + '</h2></div><div class="detail-fields"><div><div class="detail-field-label">Email</div><div class="detail-field-value">' + esc(me.email) + '</div></div><div><div class="detail-field-label">Username</div><div class="detail-field-value">' + esc(me.username || '–') + '</div></div><div><div class="detail-field-label">Role</div><div class="detail-field-value">' + esc(roleLabel(me)) + '</div></div><div><div class="detail-field-label">Authenticator</div><div class="detail-field-value">' + (me.mfaEnabled ? 'On' : me.mfaRequired ? 'Required' : 'Not needed for your access') + '</div></div></div></section>' +
      '<section class="card"><div class="card-header"><h2 class="card-title">Change password</h2></div><form id="pw-form" novalidate><p class="form-error alert alert--error" hidden></p><div class="form-group"><label>Current password</label><input class="form-control" type="password" name="current" autocomplete="current-password"></div><div class="form-group"><label>New password</label><input class="form-control" type="password" name="password" autocomplete="new-password" minlength="10"></div><div class="form-group"><label>Type it again</label><input class="form-control" type="password" name="password2" autocomplete="new-password"></div><button class="btn btn--primary">Change password</button><p class="card-sub">Other devices are signed out when you change it.</p></form></section></div>';
    $('#pw-form').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target, er = $('.form-error', f); er.hidden = true;
      if (f.password.value !== f.password2.value) { er.textContent = 'The two new passwords are not the same.'; er.hidden = false; return; }
      api('changeMyPassword', { current: f.current.value, password: f.password.value }).then(function () { f.reset(); toast('Password changed'); }).catch(function (x) { er.textContent = x.message; er.hidden = false; });
    });
    return Promise.resolve();
  }
  function roleLabel(me) { if (me.role === 'SUPER_ADMIN') return 'System owner'; return (me.jobTitle ? me.jobTitle + ' · ' : '') + (me.profiles || []).join(', '); }

  /* ---------------- search ---------------- */
  var ROUTE_OF = {};
  function wireSearch() {
    var inp = $('#ops-search'), box = $('#search-results'), timer;
    inp.addEventListener('input', function () {
      clearTimeout(timer); var q = inp.value.trim();
      if (q.length < 2) { box.hidden = true; return; }
      timer = setTimeout(function () {
        api('search', { q: q }).then(function (d) {
          box.innerHTML = d.results.length ? d.results.map(function (r) { return '<a href="#/' + (ROUTE_OF[r.entity] || r.entity) + '/' + encodeURIComponent(r.id) + '"><span class="tag">' + esc(LABEL[r.entity]) + '</span><b>' + esc(r.title) + '</b><small>' + esc(r.id) + (r.sub ? ' · ' + esc(r.sub) : '') + '</small></a>'; }).join('') : '<p class="text-muted">No matches.</p>';
          box.hidden = false;
        }).catch(function () { });
      }, 250);
    });
    box.addEventListener('click', function () { box.hidden = true; inp.value = ''; });
    document.addEventListener('click', function (e) { if (!e.target.closest('.top-search')) box.hidden = true; });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.hidden = true; inp.blur(); } if (e.key === 'Enter') { var a = $('a', box); if (a) { a.click(); location.hash = a.getAttribute('href'); } } });
  }

  /* ---------------- router ---------------- */
  var ROUTES = {
    dashboard: [dashboard, 'dashboard.view'], applications: [applicationsPage, 'applications.view'], members: [membersPage, ['members.view', 'ministry.lead']], ministries: [ministriesPage, ['ministries.view', 'ministry.lead']],
    events: ['events', ['events.view', 'ministry.lead']], tasks: [tasksPage, ['events.view', 'ministry.lead']], income: [incomePage, 'finance.view'], deposits: [depositsPage, 'finance.view'], banking: [bankingPage, ['finance.view', 'banking.record', 'ministry.finance']],
    expenses: [expensesPage, ['finance.view', 'expenses.request']], journal: [journalPage, 'finance.view'], budgets: ['budgets', 'finance.view'], accounts: ['accounts', 'finance.view'],
    documents: [documentsPage, 'documents.view'], reports: [reportsPage, 'reports.view'], team: [teamPage, 'users.view'], activity: [activityPage, 'audit.view'], settings: [settingsPage, 'settings.view'], account: [accountPage, null],
  };
  var INTRO = { events: 'Services, conferences, seminars and ministry programmes. Switch to the calendar to see the month. This is for planning, not attendance.',
    budgets: 'Yearly budget per category (and ministry). Reports compare budget with actual income and paid expenses.', accounts: 'The chart of accounts the journal posts to. Each income and expense category posts to its account.' };
  function go(h) { if (location.hash === h) rerender(); else location.hash = h; }
  function rerender() { route(); }
  function route() {
    var parts = (location.hash || '#/dashboard').replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    var name = parts[0] || 'dashboard', id = parts[1];
    var r = ROUTES[name];
    if (!r || (r[1] && !can(r[1]))) { var first = NAV.reduce(function (a, g) { return a.concat(g.items); }, []).find(function (i) { return can(i[3]); }); if (name !== (first && first[0])) { location.hash = '#/' + (first ? first[0] : 'account'); return; } }
    setActive(name);
    document.body.classList.remove('side-open');
    var fresh = view.cloneNode(false); view.parentNode.replaceChild(fresh, view); view = fresh; // drop old listeners
    view.innerHTML = name === 'dashboard' || !name
      ? '<div class="skel"><div class="skel-line w40"></div><div class="skel-line w60"></div><div class="skel-grid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="skel-row"><i></i><i></i></div></div>'
      : '<div class="skel"><div class="skel-line w30"></div><div class="skel-line w50"></div><div class="skel-table"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    var p = id && ENTITY_ROUTE[name] ? detailPage(ENTITY_ROUTE[name], id) : typeof r[0] === 'function' ? r[0](id) : listPage(r[0], { intro: INTRO[r[0]] });
    Promise.resolve(p).then(function () { view.focus({ preventScroll: true }); window.scrollTo(0, 0); }).catch(function (e) { view.innerHTML = '<div class="empty">' + ic('info') + '<p>' + esc(e.message || 'Could not load this page.') + '</p><a class="btn btn--ghost btn--sm" href="#/dashboard">Back to the dashboard</a></div>'; });
  }
  var ENTITY_ROUTE = { applications: 'applications', members: 'members', ministries: 'ministries', events: 'events', tasks: 'tasks', income: 'income', deposits: 'deposits', banking: 'banking', expenses: 'expenses', journal: 'journal', budgets: 'budgets', accounts: 'accounts', documents: 'documents' };

  /* ---------------- start ---------------- */
  S.listState = {};
  document.addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a,button,select,input')) location.hash = tr.getAttribute('data-href');
  });
  document.addEventListener('keydown', function (e) { var tr = e.target.closest && e.target.closest('tr[data-href]'); if (tr && e.key === 'Enter') location.hash = tr.getAttribute('data-href'); });
  $('#side-toggle').addEventListener('click', function () { document.body.classList.toggle('side-open'); });
  $('#side-scrim').addEventListener('click', function () { document.body.classList.remove('side-open'); });
  // light/dark switch is handled by js/theme-init.js (shared with the website)

  var signedIn = A.token() ? Promise.resolve() : null;
  if (!signedIn) { location.href = BASE + '/portal/login/?next=' + encodeURIComponent(location.hash || ''); return; }
  signedIn.then(function () {
    // one round trip when the app opens; falls back to separate calls on an older backend
    return api('boot').then(function (b) { S.bootDash = b.dashboard; S.backendVersion = b.version || '1.3'; return [b.me, b.settings]; }, function () { S.backendVersion = 'old'; return Promise.all([api('me'), api('settings')]); });
  }).then(function (res) {
    S.me = res[0]; S.settings = res[1]; S.lists = res[1].lists;
    (S.me.staff || []).forEach(function (u) { S.names[u.email] = u.name; });
    if (!S.me.isStaff) { view.innerHTML = '<div class="empty"><p>This account is not a staff account.</p></div>'; return; }
    $('#ops-name').textContent = S.me.name || S.me.email; $('#ops-role').textContent = S.me.jobTitle || (S.me.role === 'SUPER_ADMIN' ? 'System owner' : 'Staff');
    $('#ops-avatar').textContent = initials(S.me.name || S.me.email);
    if (A.demo) {
      var ban = document.createElement('div'); ban.className = 'showcase-bar';
      ban.innerHTML = '<span class="showcase-tag">Demo</span><span class="showcase-text"><b>Church Operations Centre</b> · Every member, amount and event here is invented sample data for demonstrations. Signed in as <b>' + esc(S.me.jobTitle || S.me.name) + '</b>.</span>' +
        '<span class="showcase-acts"><a class="btn btn--sm btn--white" href="' + BASE + '/portal/login/?logout=1">Try another role</a></span>';
      var content = $('.app-content'); content.insertBefore(ban, content.firstChild);
      var old = $('.demo-banner'); if (old) old.remove();
    }
    // the live backend must match this app: warn administrators if Apps Script is still running an older deployment
    var NEED = '1.0.0', cmp = function (a, b) { a = String(a).split('.').map(Number); b = b.split('.').map(Number); for (var i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0); } return 0; };
    if (!A.demo && (S.backendVersion === 'old' || cmp(S.backendVersion, NEED) < 0) && can('settings.manage')) {
      var warn = document.createElement('div'); warn.className = 'backend-warn';
      warn.innerHTML = ic('info') + '<span><b>The backend needs updating.</b> Apps Script is still running an older version (' + esc(S.backendVersion === 'old' ? 'before ' + NEED : S.backendVersion) + '), so some screens may not work. In Apps Script: paste the latest Church-Backend.gs, Save, then Deploy, Manage deployments, Edit (pencil) on the existing deployment, Version: New version, Deploy.</span>';
      var ct = $('.app-content'); ct.insertBefore(warn, ct.firstChild);
    }
    drawNav(); wireSearch(); setupBell(); maybeTour();
    $$('[data-start-tour]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); startTour(); }); });
    window.addEventListener('hashchange', route);
    route();
  }).catch(function (e) { if (e.code !== 'auth') view.innerHTML = '<div class="empty"><p>' + esc(e.message) + '</p><a class="btn btn--primary btn--sm" href="' + BASE + '/portal/login/">Sign in again</a></div>'; });
})();
