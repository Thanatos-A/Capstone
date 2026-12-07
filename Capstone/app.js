// =====================================================
//  app.js - shared by every page.
//  1) the data  2) login  3) small helpers  4) page layout
//  5) pieces used on more than one page
// =====================================================

// ===== 1. THE DATA (saved in the browser with localStorage) =====
function makeDefaults() {
  var d = {};
  d.domains = ['Admin & Finance', 'Academic Affairs', 'Research & Extension', 'Student Affairs'];
  d.offices = [
    { id: 1, name: 'Records Office',     code: 'RO',  domain: 0, head: 'Ms. L. Reyes', contact: '083-552-1001', email: 'records@msugensan.edu.ph' },
    { id: 2, name: 'Procurement',        code: 'PRC', domain: 0, head: 'Mr. A. Dizon', contact: '083-552-1002', email: 'procurement@msugensan.edu.ph' },
    { id: 3, name: 'ICTO',               code: 'ICTO',domain: 0, head: 'Dr. P. Lim',   contact: '083-552-1003', email: 'icto@msugensan.edu.ph' },
    { id: 4, name: 'Planning Office',    code: 'PLN', domain: 0, head: 'Ms. C. Tan',   contact: '083-552-1004', email: 'planning@msugensan.edu.ph' },
    { id: 5, name: 'Accounting Office',  code: 'ACC', domain: 0, head: 'Mr. R. Go',    contact: '083-552-1005', email: 'accounting@msugensan.edu.ph' },
    { id: 6, name: 'College of Education', code: 'COE', domain: 1, head: 'Dr. M. Vera', contact: '083-552-1006', email: 'coe@msugensan.edu.ph' },
    { id: 7, name: 'Research Office',    code: 'RES', domain: 2, head: 'Dr. S. Ong',   contact: '083-552-1007', email: 'research@msugensan.edu.ph' },
    { id: 8, name: 'CSD',                code: 'CSD', domain: 3, head: 'Ms. J. Uy',    contact: '083-552-1008', email: 'csd@msugensan.edu.ph' }
  ];
  d.users = [
    { id: 1, name: 'System Admin', username: 'admin',    password: 'admin123', role: 'admin',     officeId: 0, active: true },
    { id: 2, name: 'J. Alma',      username: 'j.alma',   password: 'mod123',   role: 'moderator', officeId: 2, active: true },
    { id: 3, name: 'J. Santos',    username: 'j.santos', password: 'enc123',   role: 'encoder',   officeId: 1, active: true },
    { id: 4, name: 'M. Cruz',      username: 'm.cruz',   password: 'enc123',   role: 'encoder',   officeId: 3, active: true },
    { id: 5, name: 'B. Reyes',     username: 'b.reyes',  password: 'enc123',   role: 'encoder',   officeId: 4, active: true }
  ];
  // type = PS, MOOE or CO.  status = Planned/Ongoing/Closed/Deferred.  review = Pending/Cleared/Returned/Rejected/Draft
  d.paps = [
    { id: 1, title: 'Office Records Digitization Program', officeId: 1, type: 'MOOE', budget: 60000, spent: 40000, status: 'Ongoing', review: 'Cleared',  remarks: '' },
    { id: 2, title: 'Staff Training on Records Handling',  officeId: 1, type: 'MOOE', budget: 30000, spent: 5000,  status: 'Planned', review: 'Returned', remarks: 'Please attach the training schedule.' },
    { id: 3, title: 'Computer Equipment Upgrade',          officeId: 1, type: 'CO',   budget: 55000, spent: 20000, status: 'Ongoing', review: 'Cleared',  remarks: '' },
    { id: 4, title: 'Annual Office Supply',                officeId: 1, type: 'MOOE', budget: 15000, spent: 0,     status: 'Planned', review: 'Pending',  remarks: '' },
    { id: 5, title: 'Archive Cabinets',                    officeId: 1, type: 'CO',   budget: 80000, spent: 0,     status: 'Planned', review: 'Pending',  remarks: '' },
    { id: 6, title: 'Procurement Portal Upgrade',          officeId: 2, type: 'CO',   budget: 50000, spent: 45000, status: 'Ongoing', review: 'Cleared',  remarks: '' },
    { id: 7, title: 'Network Backbone Upgrade',            officeId: 3, type: 'CO',   budget: 70000, spent: 52000, status: 'Ongoing', review: 'Cleared',  remarks: '' },
    { id: 8, title: 'Strategic Planning Workshop',         officeId: 4, type: 'MOOE', budget: 30000, spent: 0,     status: 'Planned', review: 'Pending',  remarks: '' }
  ];
  d.spending = [];
  for (var i = 0; i < d.paps.length; i++) {
    var p = d.paps[i];
    // every PAP starts with one line item and two documents
    p.items = [{ type: p.type, sub: 'Supplies and materials', desc: p.title, amount: p.budget, spent: p.spent }];
    p.docs = [
      { name: 'Budget_Justification_2026.pdf', type: 'Budget', by: 'Encoder', date: '01/12/2026' },
      { name: 'Certificate_of_Availability.pdf', type: 'Compliance', by: 'Encoder', date: '01/15/2026' }
    ];
    p.just = 'Supports the office annual operations and service delivery.';
    p.target = 'Complete all planned activities within FY 2026.';
    p.sdg = [];
    if (p.spent > 0) { d.spending.push({ papId: p.id, item: 0, ref: 'OR-2026-0' + p.id, date: '03/1' + p.id + '/2026', amount: p.spent }); }
  }
  d.ppmp = [
    { id: 1, officeId: 1, papId: 5, desc: 'Steel archive cabinets',     type: 'Goods',    qty: 10, budget: 80000, mode: 'Small Value Procurement', status: 'Pending' },
    { id: 2, officeId: 3, papId: 7, desc: 'Core switches and cabling',  type: 'Goods',    qty: 6,  budget: 70000, mode: 'Public Bidding',          status: 'Approved' },
    { id: 3, officeId: 4, papId: 8, desc: 'Workshop venue and meals',   type: 'Services', qty: 1,  budget: 30000, mode: 'Shopping',                status: 'Pending' }
  ];
  d.notifs = [
    { officeId: 1, type: 'Cleared',   text: 'Computer Equipment Upgrade was cleared.',            time: Date.now() - 3600000 },
    { officeId: 1, type: 'Returned',  text: 'Staff Training on Records Handling needs revision.', time: Date.now() - 18000000 },
    { officeId: 1, type: 'Submitted', text: 'Archive Cabinets was submitted for review.',         time: Date.now() - 86400000 }
  ];
  d.deadline = { quarter: 'Q4 2026', date: '2026-12-31' };
  d.log = [
    { userId: 3, ref: 'PAP #005', text: 'Submitted PAPs #005', time: Date.now() - 600000 },
    { userId: 2, ref: 'PAP #006', text: 'Cleared PAP',         time: Date.now() - 3600000 },
    { userId: 4, ref: 'Documents', text: 'Updated Documents',  time: Date.now() - 43200000 },
    { userId: 5, ref: 'Account',  text: 'Log in',              time: Date.now() - 86400000 }
  ];
  return d;
}
function loadData() {
  var saved = localStorage.getItem('papsData2');
  if (saved) { return JSON.parse(saved); }
  return makeDefaults();
}
function saveData() { localStorage.setItem('papsData2', JSON.stringify(data)); }
var data = loadData();

// ===== 2. LOGIN =====
function currentUser() { return JSON.parse(localStorage.getItem('papsUser') || 'null'); }
function requireLogin(role) {      // send people away if they are not logged in as this role
  var u = currentUser();
  if (!u || u.role !== role) { window.location = 'index.html'; }
  return u;
}
function logout() { addLog('Account', 'Log out'); localStorage.removeItem('papsUser'); window.location = 'index.html'; }

// ===== 3. SMALL HELPERS =====
function safe(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function money(n) { return '₱' + Number(n).toLocaleString(); }
function pad(n) { return String(n).padStart(3, '0'); }
function nextId(list) { var m = 0; for (var i = 0; i < list.length; i++) { if (list[i].id > m) { m = list[i].id; } } return m + 1; }
function byId(list, id) { for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } } return null; }
function officeName(id) { var o = byId(data.offices, id); return o ? o.name : '-'; }
function userById(id) { return byId(data.users, id) || { name: 'Unknown', role: 'encoder', officeId: 0 }; }
function roleLabel(r) { return r.charAt(0).toUpperCase() + r.slice(1); }
function chip(s) { return '<span class="chip ' + s + '">' + s + '</span>'; }
function ago(t) {
  var m = Math.round((Date.now() - t) / 60000);
  if (m < 1) { return 'just now'; } if (m < 60) { return m + ' min ago'; }
  if (m < 1440) { return Math.round(m / 60) + ' hours ago'; } return Math.round(m / 1440) + ' day ago';
}
function papsOf(officeId) { var l = []; for (var i = 0; i < data.paps.length; i++) { if (data.paps[i].officeId === officeId) { l.push(data.paps[i]); } } return l; }
function countBy(list, field, value) { var n = 0; for (var i = 0; i < list.length; i++) { if (list[i][field] === value) { n++; } } return n; }
function sumOf(list, field) { var n = 0; for (var i = 0; i < list.length; i++) { n += list[i][field]; } return n; }
function percent(spent, budget) { return budget ? Math.round(spent / budget * 100) : 0; }
function bur(list) { return percent(sumOf(list, 'spent'), sumOf(list, 'budget')); }
function addLog(ref, text) {       // adds one line to the Audit Trail
  var u = currentUser();
  data.log.unshift({ userId: u ? u.id : 0, ref: ref, text: text, time: Date.now() });
  saveData();
}
function notify(officeId, type, text) { data.notifs.unshift({ officeId: officeId, type: type, text: text, time: Date.now() }); }
function downloadCSV(name, rows) {
  var text = '';
  for (var i = 0; i < rows.length; i++) {
    var line = [];
    for (var j = 0; j < rows[i].length; j++) { line.push('"' + String(rows[i][j]).replace(/"/g, '""') + '"'); }
    text += line.join(',') + '\n';
  }
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  a.download = name + '.csv'; a.click();
}

// ===== 4. PAGE LAYOUT (menu + top bar + pop-up window) =====
var menus = {
  admin: [['Dashboard', 'admin-dashboard.html', '▦'], ['Offices', 'admin-offices.html', '⌂'], ['Users', 'admin-users.html', '☻'], ['Reports', 'admin-reports.html', '▤'], ['Audit Trail', 'admin-audit.html', '⚑']],
  moderator: [['Dashboard', 'moderator-dashboard.html', '▦'], ["All PAP's", 'moderator-paps.html', '▤'], ['Spending History', 'moderator-spending.html', '₱'], ['PPMP', 'moderator-ppmp.html', '☰'], ['Offices', 'moderator-offices.html', '⌂']],
  encoder: [['Dashboard', 'encoder-dashboard.html', '▦'], ["My PAP's", 'encoder-mypaps.html', '▤'], ['Add New PAP', 'encoder-addpap.html', '＋']]
};
function startPage(role, page, title, crumb) {
  var user = requireLogin(role);
  var html = '<div class="brand"><img class="logo" src="MSU.png" alt="Mindanao State University seal"><div class="brand-copy"><strong>PAP\'S MONITORING &amp;<br>BUDGET UTILIZATION</strong><small>' +
    roleLabel(role).toUpperCase() + ' PORTAL</small></div></div><div class="side-status"><span class="status-dot"></span><span>Logged in: <b>' +
    safe(user.name) + '</b></span></div><nav class="side-nav" aria-label="Main navigation">';
  var items = menus[role];
  for (var i = 0; i < items.length; i++) {
    var cls = (items[i][1] === page) ? 'active' : '';
    html += '<a class="' + cls + '" href="' + items[i][1] + '"><span class="nav-icon" aria-hidden="true">' + items[i][2] + '</span>' + items[i][0] + '</a>';
  }
  html += '</nav>';
  var initials = user.name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2);
  var sub = user.officeId ? officeName(user.officeId) : 'System Admin';
  html += '<div class="spacer"></div><div class="me"><div class="avatar">' + initials + '</div><div>' + safe(user.name) + '<br><small>' + safe(sub) + '</small></div></div>';
  html += '<button class="logout" onclick="logout()">⇤ LOG OUT</button>';
  document.getElementById('sidebar').innerHTML = html;
  document.getElementById('topbar').innerHTML = '<div class="page-heading"><h2>' + title + '</h2><small>Home / ' + crumb + '</small></div><div class="top-actions"><button class="bell" aria-label="Notifications" onclick="alert(countBy(data.paps,\'review\',\'Pending\') + \' PAPs are waiting for review.\')"><span aria-hidden="true">🔔</span></button><span class="fy"><span aria-hidden="true">▦</span> FY 2026</span></div>';
  return user;
}
function openModal(title, body) {
  var m = document.getElementById('modal');
  if (!m) { m = document.createElement('div'); m.id = 'modal'; document.body.appendChild(m); }
  m.className = 'overlay';
  m.innerHTML = '<div class="dialog"><h3>' + title + '</h3><div class="dbody">' + body + '</div></div>';
}
function closeModal() { document.getElementById('modal').className = 'hidden'; }

// ===== 5. PIECES USED ON MORE THAN ONE PAGE =====
function stat(color, label, value, note) { return '<div class="stat ' + color + '"><small>' + label + '</small><b>' + value + '</b><span>' + note + '</span></div>'; }
function panel(title, body, right) { return '<div class="panel"><div class="ph"><span>' + title + '</span><span>' + (right || '') + '</span></div><div class="pb">' + body + '</div></div>'; }
function table(headers, rows, emptyText) {
  if (rows.length === 0) { return '<p class="empty">' + (emptyText || 'Nothing here yet.') + '</p>'; }
  var h = '<div class="wrap"><table><tr>';
  for (var i = 0; i < headers.length; i++) { h += '<th>' + headers[i] + '</th>'; }
  h += '</tr>';
  for (var r = 0; r < rows.length; r++) {
    h += '<tr>';
    for (var c = 0; c < rows[r].length; c++) { h += '<td>' + rows[r][c] + '</td>'; }
    h += '</tr>';
  }
  return h + '</table></div>';
}
function makeTableRowsClickable(container, urls, labels) {
  var rows = container.querySelectorAll('tr');
  for (var i = 0; i < urls.length && i + 1 < rows.length; i++) {
    if (!urls[i]) { continue; }
    var row = rows[i + 1];
    row.className += ' clickable-row';
    row.tabIndex = 0;
    row.setAttribute('role', 'link');
    row.setAttribute('aria-label', labels[i]);
    row.setAttribute('data-row-url', urls[i]);
    row.onclick = function(event) {
      var target = event.target;
      while (target && target !== this) {
        if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA') { return; }
        target = target.parentNode;
      }
      location.href = this.getAttribute('data-row-url');
    };
    row.onkeydown = function(event) {
      if (event.key === 'Enter') { location.href = this.getAttribute('data-row-url'); }
    };
  }
}
function domainRows(withRate) {    // Office Submission Status / Compliance table
  var rows = [];
  for (var d = 0; d < data.domains.length; d++) {
    var total = 0, submitted = 0;
    for (var i = 0; i < data.offices.length; i++) {
      if (data.offices[i].domain === d) { total++; if (papsOf(data.offices[i].id).length > 0) { submitted++; } }
    }
    var none = total - submitted;
    rows.push([data.domains[d], total, submitted, withRate ? percent(submitted, total) + '%' : (none ? none + (none > 1 ? ' Offices' : ' Office') : 'None')]);
  }
  return rows;
}
function ppmpStatus(p) {
  var n = 0, ok = 0, bad = 0;
  for (var i = 0; i < data.ppmp.length; i++) {
    if (data.ppmp[i].papId === p.id) { n++; if (data.ppmp[i].status === 'Approved') { ok++; } if (data.ppmp[i].status === 'Returned' || data.ppmp[i].status === 'Rejected') { bad++; } }
  }
  if (n === 0) { return '-'; } if (bad) { return chip('Returned'); } return ok === n ? chip('Approved') : chip('Pending');
}
// A table of PAPs. "actionFn" gives the buttons for each row.
function papTable(list, actionFn) {
  var rows = [], headers = ['ID', 'Office / Domain', 'PAP Title', 'Allotment', 'Budget Planned', 'BUR', 'Status', 'Review', 'PPMP'];
  for (var i = 0; i < list.length; i++) {
    var p = list[i], o = byId(data.offices, p.officeId);
    var row = ['#' + pad(p.id), safe(o.name) + '<br><small>' + data.domains[o.domain] + '</small>', safe(p.title), p.type, money(p.budget), percent(p.spent, p.budget) + '%', chip(p.status), chip(p.review), ppmpStatus(p)];
    if (actionFn) { row.push(actionFn(p)); }
    rows.push(row);
  }
  if (actionFn) { headers.push('Action'); }
  return table(headers, rows, 'No PAPs found.');
}
function showPapModal(id) {        // quick look at one PAP (used on the office pages)
  var p = byId(data.paps, id), rows = [];
  for (var i = 0; i < p.items.length; i++) { var it = p.items[i]; rows.push([safe(it.desc), it.type, money(it.amount), money(it.spent || 0)]); }
  openModal(safe(p.title), table(['Line Item', 'Class', 'Planned', 'Spent'], rows) + '<p>' + chip(p.status) + ' ' + chip(p.review) + '</p><div class="row"><button class="light small" onclick="closeModal()">Close</button></div>');
}
function viewModalBtn(p) { return '<button class="gold small" onclick="showPapModal(' + p.id + ')">View</button>'; }

// Office page with budget bars and PAP counts (admin + moderator)
function officeDetail(id) {
  var o = byId(data.offices, id), list = papsOf(id), bars = '';
  var classes = ['PS', 'MOOE', 'CO'];
  for (var i = 0; i < classes.length; i++) {
    var l = [];
    for (var j = 0; j < list.length; j++) { if (list[j].type === classes[i]) { l.push(list[j]); } }
    bars += '<small>' + classes[i] + ' - ' + bur(l) + '%</small><div class="bar"><i style="width:' + bur(l) + '%"></i></div>';
  }
  var counts = '';
  var states = ['Planned', 'Ongoing', 'Closed', 'Deferred'];
  for (var s = 0; s < states.length; s++) { counts += '<span style="margin-right:14px"><b style="font-size:22px">' + countBy(list, 'status', states[s]) + '</b><br>' + states[s] + '</span>'; }
  return '<div class="hero">' +
    panel(safe(o.name) + ' (' + o.code + ')', data.domains[o.domain] + '<br>Head: ' + safe(o.head) + '<br>' + safe(o.contact) + ' · ' + safe(o.email)) +
    panel('Total PAPs: ' + list.length + ' · Planned budget: ' + money(sumOf(list, 'budget')) + ' · BUR ' + bur(list) + '%', bars, 'Budget Utilization by Allotment Class') +
    panel('PAPs by Status', counts) + '</div>' +
    panel(safe(o.name) + ' PAPs', papTable(list, viewModalBtn));
}

// One PAP in full (moderator reviews it, encoder follows it)
function papDetail(id, role) {
  var p = byId(data.paps, id), o = byId(data.offices, p.officeId), total = sumOf(p.items, 'amount');
  var itemRows = [], docRows = [];
  for (var i = 0; i < p.items.length; i++) { var it = p.items[i]; itemRows.push([chip(it.type), safe(it.sub), safe(it.desc), money(it.amount), money(it.spent || 0), money(it.amount - (it.spent || 0))]); }
  itemRows.push(['', '', '<b>Total</b>', money(total), money(p.spent), money(total - p.spent)]);
  for (var k = 0; k < p.docs.length; k++) { var d = p.docs[k]; docRows.push([safe(d.name), chip(d.type), safe(d.by), d.date]); }
  var left = panel('PAP Review - ' + safe(p.title), '<div class="row">' + chip(p.type) + chip(p.status) + chip(p.review) + '<span>FY 2026 · ' + safe(o.name) + '</span></div>' +
      '<p><b>Justification</b><br>' + safe(p.just) + '</p><p><b>Performance Target</b><br>' + safe(p.target) + '</p>' +
      (p.sdg.length ? '<p><b>SDG alignment:</b> ' + p.sdg.join(', ') + '</p>' : '') + (p.remarks ? '<p><b>Moderator remarks:</b> ' + safe(p.remarks) + '</p>' : '')) +
    panel('Line Item Budget', table(['Class', 'Sub Category', 'Description', 'Planned', 'Actual Spent', 'Balance'], itemRows)) +
    panel('Compliance Documents', table(['File Name', 'Document Type', 'Uploaded By', 'Date Uploaded'], docRows));
  var right = '';
  if (role === 'moderator') {
    var files = '';
    for (var f = 0; f < p.docs.length; f++) { files += '<div>📄 ' + safe(p.docs[f].name) + '</div>'; }
    right = panel('Attached Documents', files) +
      panel('Moderator Decision', '<label>Comments / Remarks</label><textarea id="remarks" rows="3"></textarea><div class="row" style="margin-top:10px">' +
        '<button class="gold small" onclick="decide(' + p.id + ',\'Cleared\')">Clear</button><button class="light small" onclick="decide(' + p.id + ',\'Returned\')">Return</button><button class="small" onclick="decide(' + p.id + ',\'Rejected\')">Reject</button></div>');
  } else {
    var cl = (p.review === 'Cleared'), steps = [['Submitted by ' + o.name, p.review !== 'Draft'], ['Cleared by Moderator', cl], ['Final budget recorded', cl && p.spent > 0]], tl = '';
    for (var s = 0; s < steps.length; s++) { tl += '<div class="note ' + (steps[s][1] ? 'Cleared' : '') + '">' + (steps[s][1] ? '✔ ' : '○ ') + safe(steps[s][0]) + '</div>'; }
    var pp = '';
    for (var q = 0; q < data.ppmp.length; q++) { if (data.ppmp[q].papId === p.id) { pp += '<div class="note ' + (data.ppmp[q].status === 'Approved' ? 'Cleared' : '') + '"><b>' + safe(data.ppmp[q].desc) + '</b><br>' + data.ppmp[q].status + '</div>'; } }
    right = panel('Review Status Timeline', tl) + panel('PPMP Status', pp || '<p class="empty">No PPMP entries.</p>') +
      panel('Budget Overview', '<div class="bar"><i style="width:' + percent(p.spent, total) + '%"></i></div>' + money(p.spent) + ' of ' + money(total) + ' used (' + percent(p.spent, total) + '%)');
    if ((p.review === 'Returned' || p.review === 'Draft') && role === 'encoder') {
      right += panel('PAP Actions', '<button class="gold small" onclick="resubmit(' + p.id + ')">Resubmit</button>');
    }
  }
  return '<button class="light small" onclick="location=location.pathname">← Back</button><div class="cols" style="margin-top:12px"><div>' + left + '</div><div>' + right + '</div></div>';
}
function decide(id, result) {      // moderator clicks Clear / Return / Reject
  var remarks = document.getElementById('remarks').value.trim();
  if (result !== 'Cleared' && remarks === '') { alert('Please write your remarks first.'); return; }
  var p = byId(data.paps, id);
  p.review = result; p.remarks = remarks;
  notify(p.officeId, result === 'Rejected' ? 'Returned' : result, p.title + ' was ' + result.toLowerCase() + '.' + (remarks ? ' ' + remarks : ''));
  addLog('PAP #' + pad(p.id), result + ' PAP');
  location = location.pathname;
}
