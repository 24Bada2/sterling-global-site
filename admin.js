'use strict';
const $ = (id) => document.getElementById(id);
const money = (c) => (c < 0 ? '-' : '') + '$' + (Math.abs(c) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(message, kind = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + kind;
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

const API_BASE = String(window.SG_API_BASE || '').replace(/\/$/, '');

async function api(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    credentials: API_BASE ? 'include' : 'same-origin',
    method: options.method,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data.error ?? { message: 'Request failed.' };
  return data;
}

$('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('l-msg');
  $('l-submit').disabled = true;
  try {
    await api('/api/auth/login', { method: 'POST', body: { email: $('l-email').value.trim(), password: $('l-password').value } });
    await enter();
  } catch (err) {
    msg.textContent = err.message ?? 'Could not sign in.';
    msg.className = 'form-msg err';
  } finally {
    $('l-submit').disabled = false;
  }
});

$('signout').addEventListener('click', async () => {
  try { await api('/api/auth/logout', { method: 'POST' }); } catch { /* already out */ }
  $('queue-view').classList.add('hide');
  $('auth-view').classList.remove('hide');
  $('who').hidden = true;
});

async function enter() {
  const me = await api('/api/me');
  if (me.user.role !== 'admin') {
    const msg = $('l-msg');
    msg.textContent = 'That account is not authorised for operations.';
    msg.className = 'form-msg err';
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    return;
  }
  $('who-email').textContent = me.user.email;
  $('who').hidden = false;
  $('auth-view').classList.add('hide');
  $('queue-view').classList.remove('hide');
  await refresh();
}

async function refresh() {
  const status = $('status-filter').value;
  $('queue').innerHTML = '<div class="loading">Loading…</div>';
  try {
    const [overview, list] = await Promise.all([
      api('/api/admin/overview'),
      api('/api/admin/deposits?status=' + encodeURIComponent(status))
    ]);
    $('c-review').textContent = overview.counts.awaitingReview;
    $('c-users').textContent = overview.counts.users;
    $('c-accounts').textContent = overview.counts.accounts;
    $('c-orders').textContent = overview.counts.orders;
    $('queue-sub').textContent = list.deposits.length + ' deposit' + (list.deposits.length === 1 ? '' : 's') + ' in this view';
    render(list.deposits);
  } catch (err) {
    $('queue').innerHTML = `<div class="empty">${esc(err.message ?? 'Could not load the queue.')}</div>`;
  }
}

function render(rows) {
  if (!rows.length) {
    $('queue').innerHTML = '<div class="empty">Nothing here. New receipts appear as clients submit them.</div>';
    return;
  }
  $('queue').innerHTML = `<table>
    <thead><tr><th>Submitted</th><th>Client</th><th>Account</th><th>Amount</th><th>Receipt</th><th>Status</th><th></th></tr></thead>
    <tbody>${rows.map((d) => `
      <tr data-id="${d.id}">
        <td>${d.submittedAt ? new Date(d.submittedAt).toLocaleString() : new Date(d.createdAt).toLocaleString()}</td>
        <td>${esc(d.clientEmail)}<br><span class="muted tiny">${esc(d.clientName)}</span></td>
        <td>${esc(d.accountNumber)}<br><span class="muted tiny">${esc(d.tier)}</span></td>
        <td>${d.amountSats.toLocaleString()} sats<br><span class="muted tiny">${money(d.amountUsdCents)}</span></td>
        <td>${d.hasReceipt ? `<a class="btn btn-ghost" style="padding:5px 10px;font-size:.76rem" href="${API_BASE}/api/deposits/${d.id}/receipt" target="_blank" rel="noopener">View</a>` : '<span class="muted tiny">none</span>'}</td>
        <td><span class="pill">${esc(d.status)}</span>${d.rejectReason ? `<br><span class="muted tiny">${esc(d.rejectReason)}</span>` : ''}</td>
        <td>${d.status === 'submitted' ? `
          <div style="display:flex;gap:6px">
            <button class="btn btn-gold" style="padding:6px 12px;font-size:.78rem" data-approve="${d.id}">Approve</button>
            <button class="btn btn-ghost" style="padding:6px 12px;font-size:.78rem" data-reject="${d.id}">Reject</button>
          </div>` : ''}</td>
      </tr>`).join('')}</tbody></table>`;
}

$('queue').addEventListener('click', async (e) => {
  const approve = e.target.closest('[data-approve]');
  const reject = e.target.closest('[data-reject]');
  if (approve) {
    const id = approve.dataset.approve;
    approve.disabled = true;
    approve.textContent = 'Approving…';
    try {
      const { account, deposit } = await api(`/api/admin/deposits/${id}/approve`, { method: 'POST' });
      toast(`Approved. ${money(deposit.creditedCents)} credited, balance now ${money(account.balanceCents)}.`);
      await refresh();
    } catch (err) {
      toast(err.message ?? 'Could not approve.', 'err');
      approve.disabled = false;
      approve.textContent = 'Approve';
    }
  }
  if (reject) {
    const id = reject.dataset.reject;
    const reason = window.prompt('Why is this deposit being rejected? The client sees this.', 'Transaction not found on chain.');
    if (reason === null) return;
    try {
      await api(`/api/admin/deposits/${id}/reject`, { method: 'POST', body: { reason } });
      toast('Deposit rejected.');
      await refresh();
    } catch (err) {
      toast(err.message ?? 'Could not reject.', 'err');
    }
  }
});

$('status-filter').addEventListener('change', refresh);
$('refresh').addEventListener('click', refresh);

(async function boot() {
  try {
    const me = await api('/api/me');
    if (me?.user?.role === 'admin') await enter();
  } catch { /* signed out */ }
})();
