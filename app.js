'use strict';

const $ = (id) => document.getElementById(id);
const money = (cents) => {
  const sign = cents < 0 ? '-' : '';
  return sign + '$' + (Math.abs(cents) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const state = { user: null, accounts: [], selectedId: null, market: [], side: 'buy', busy: false };

function toast(message, kind = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + kind;
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

const API_BASE = String(window.SG_API_BASE || '').replace(/\/$/, '');
const API_ORIGIN = API_BASE || location.origin;

async function api(path, options = {}) {
  if (!navigator.onLine) throw { code: 'OFFLINE', message: 'You are offline. Reconnect and try again.' };
  const raw = options.raw === true;
  const payload = options.body ? (raw ? options.body : JSON.stringify(options.body)) : undefined;
  let res;
  try {
    res = await fetch(API_BASE + path, {
      credentials: API_BASE ? 'include' : 'same-origin',
      method: options.method,
      headers: payload && !raw ? { 'Content-Type': 'application/json' } : undefined,
      body: payload
    });
  } catch {
    throw { code: 'NETWORK', message: 'Cannot reach the API. Check that the server is running.' };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data.error ?? { code: 'HTTP_' + res.status, message: 'Request failed.' };
  return data;
}

function showMessage(el, message, kind) {
  el.textContent = message;
  el.className = 'form-msg ' + kind;
}

/* ---------- auth ---------- */
function switchTab(which) {
  const isRegister = which === 'register';
  $('tab-register').setAttribute('aria-selected', String(isRegister));
  $('tab-login').setAttribute('aria-selected', String(!isRegister));
  $('form-register').classList.toggle('hide', !isRegister);
  $('form-login').classList.toggle('hide', isRegister);
}

$('tab-register').addEventListener('click', () => switchTab('register'));
$('tab-login').addEventListener('click', () => switchTab('login'));

$('form-register').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('r-msg');
  const body = {
    email: $('r-email').value.trim(),
    fullName: $('r-name').value.trim(),
    country: $('r-country').value,
    password: $('r-password').value
  };
  if (!body.email || !body.fullName || !body.country || !body.password) {
    return showMessage(msg, 'Fill in every field.', 'err');
  }
  $('r-submit').disabled = true;
  $('r-submit').textContent = 'Creating…';
  try {
    await api('/api/auth/register', { method: 'POST', body });
    await enterApp();
  } catch (err) {
    showMessage(msg, err.message ?? 'Could not create the account.', 'err');
  } finally {
    $('r-submit').disabled = false;
    $('r-submit').textContent = 'Create account';
  }
});

$('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('l-msg');
  $('l-submit').disabled = true;
  $('l-submit').textContent = 'Signing in…';
  try {
    await api('/api/auth/login', { method: 'POST', body: { email: $('l-email').value.trim(), password: $('l-password').value } });
    await enterApp();
  } catch (err) {
    showMessage(msg, err.message ?? 'Could not sign in.', 'err');
  } finally {
    $('l-submit').disabled = false;
    $('l-submit').textContent = 'Sign in';
  }
});

$('signout').addEventListener('click', async () => {
  try { await api('/api/auth/logout', { method: 'POST' }); } catch { /* session already gone */ }
  state.user = null;
  state.accounts = [];
  $('dash-view').classList.add('hide');
  $('auth-view').classList.remove('hide');
  $('who').hidden = true;
});

/* ---------- dashboard ---------- */
async function enterApp() {
  const me = await api('/api/me');
  state.user = me.user;
  state.accounts = me.accounts;
  state.selectedId = me.accounts[0]?.id ?? null;
  $('who-email').textContent = state.user.email;
  $('who').hidden = false;
  $('auth-view').classList.add('hide');
  $('dash-view').classList.remove('hide');
  await loadMarket();
  render();
}

async function loadMarket() {
  try {
    const { instruments } = await api('/api/market');
    state.market = instruments;
    $('o-symbol').innerHTML = instruments
      .map((i) => `<option value="${i.symbol}">${i.symbol} · ${(i.priceCents / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</option>`)
      .join('');
  } catch (err) {
    state.market = [];
    $('o-symbol').innerHTML = '<option value="">Feed unavailable</option>';
    toast(err.message ?? 'Market feed unavailable.', 'err');
  }
}

const current = () => state.accounts.find((a) => a.id === state.selectedId) ?? null;

function render() {
  const acc = current();
  $('acct-select').innerHTML = state.accounts.length
    ? state.accounts.map((a) => `<option value="${a.id}"${a.id === state.selectedId ? ' selected' : ''}>${a.number} · ${a.tierLabel}</option>`).join('')
    : '<option value="">No accounts</option>';

  if (!acc) {
    $('acct-number').textContent = 'No account yet';
    $('acct-tier').hidden = true;
    $('acct-sub').textContent = 'Open an account to begin. Choose a tier above.';
    ['s-balance', 's-equity', 's-free', 's-pnl'].forEach((id) => ($(id).textContent = '—'));
    $('positions').innerHTML = '<div class="empty">No account open yet.</div>';
    $('orders').innerHTML = '<div class="empty">No account open yet.</div>';
    $('place').disabled = true;
    return;
  }

  $('place').disabled = false;
  $('acct-number').textContent = acc.number;
  $('acct-tier').hidden = false;
  $('acct-tier').textContent = acc.tierLabel + ' · ' + acc.leverage + 'x';
  $('acct-sub').textContent = `${acc.currency} account · ${acc.leverage}x leverage`;

  $('s-balance').textContent = money(acc.balanceCents);
  $('s-equity').textContent = money(acc.equityCents);
  $('s-free').textContent = money(acc.freeMarginCents);
  const pnl = $('s-pnl');
  pnl.textContent = money(acc.unrealizedCents);
  pnl.className = 'v ' + (acc.unrealizedCents > 0 ? 'up' : acc.unrealizedCents < 0 ? 'down' : '');

  $('positions').innerHTML = acc.positions.length
    ? `<table><thead><tr><th>Symbol</th><th>Qty</th><th>Avg entry</th><th>Last</th><th>P&amp;L</th></tr></thead><tbody>${
        acc.positions.map((p) => `<tr><td>${esc(p.symbol)}</td><td>${p.qty}</td><td>${money(p.avgEntryCents)}</td><td>${money(p.lastPriceCents)}</td><td class="${p.unrealizedCents >= 0 ? 'up' : 'down'}">${money(p.unrealizedCents)}</td></tr>`).join('')
      }</tbody></table>`
    : '<div class="empty">No open positions. Place an order to open one.</div>';

  loadOrders();
  loadDeposits();
}

async function loadOrders() {
  const acc = current();
  if (!acc) return;
  $('orders').innerHTML = '<div class="loading">Loading orders…</div>';
  try {
    const { orders } = await api(`/api/accounts/${acc.id}/orders`);
    $('orders').innerHTML = orders.length
      ? `<table><thead><tr><th>Time</th><th>Symbol</th><th>Side</th><th>Qty</th><th>Fill</th></tr></thead><tbody>${
          orders.map((o) => `<tr><td>${new Date(o.createdAt).toLocaleString()}</td><td>${esc(o.symbol)}</td><td class="${o.side === 'buy' ? 'up' : 'down'}">${o.side}</td><td>${o.qty}</td><td>${money(o.fillPriceCents)}</td></tr>`).join('')
        }</tbody></table>`
      : '<div class="empty">No orders yet.</div>';
  } catch (err) {
    $('orders').innerHTML = `<div class="empty">${esc(err.message ?? 'Could not load orders.')}</div>`;
  }
}

$('acct-select').addEventListener('change', (e) => {
  state.selectedId = e.target.value || null;
  render();
});

$('open-account').addEventListener('click', async () => {
  const btn = $('open-account');
  btn.disabled = true;
  try {
    const { account } = await api('/api/accounts', { method: 'POST', body: { tier: $('tier-select').value } });
    state.accounts.push(account);
    state.selectedId = account.id;
    render();
    toast(`Account ${account.number} opened.`);
  } catch (err) {
    toast(err.message ?? 'Could not open the account.', 'err');
  } finally {
    btn.disabled = false;
  }
});


document.querySelectorAll('.side-toggle button').forEach((b) => {
  b.addEventListener('click', () => {
    state.side = b.dataset.side;
    document.querySelectorAll('.side-toggle button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.side === state.side)));
  });
});

$('place').addEventListener('click', async () => {
  const acc = current();
  const msg = $('o-msg');
  if (!acc) return;
  const symbol = $('o-symbol').value;
  const qty = Number($('o-qty').value);
  if (!symbol) return showMessage(msg, 'Market feed unavailable.', 'err');
  if (!Number.isFinite(qty) || qty <= 0) return showMessage(msg, 'Quantity must be greater than zero.', 'err');

  $('place').disabled = true;
  $('place').textContent = 'Placing…';
  try {
    const { account, order } = await api(`/api/accounts/${acc.id}/orders`, { method: 'POST', body: { symbol, side: state.side, qty } });
    state.accounts = state.accounts.map((a) => (a.id === account.id ? account : a));
    render();
    showMessage(msg, `${order.side === 'buy' ? 'Bought' : 'Sold'} ${order.qty} ${order.symbol} at ${money(order.fillPriceCents)}.`, 'ok');
  } catch (err) {
    showMessage(msg, err.message ?? 'Order rejected.', 'err');
  } finally {
    $('place').disabled = false;
    $('place').textContent = 'Place market order';
  }
});

window.addEventListener('offline', () => toast('You are offline.', 'err'));
window.addEventListener('online', () => toast('Back online.'));


/* ---------- bitcoin deposits ---------- */
state.deposit = null;

const STATUS_TEXT = {
  pending: 'Awaiting payment',
  submitted: 'Under review',
  confirmed: 'Confirmed',
  rejected: 'Payment not verified'
};

function renderQr(uri) {
  const el = $('dep-qr');
  el.innerHTML = '';
  el.style.display = 'grid';
  try {
    const qr = window.qrcode(0, 'M');
    qr.addData(uri);
    qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } catch {
    el.style.display = 'none';
  }
}

function showDeposit(d) {
  state.deposit = d;
  if (!d) {
    $('dep-empty').classList.remove('hide');
    $('dep-active').classList.add('hide');
    return;
  }
  $('dep-empty').classList.add('hide');
  $('dep-active').classList.remove('hide');
  renderQr(d.uri);
  $('dep-sats').textContent = d.amountSats.toLocaleString() + ' sats';
  $('dep-usd').textContent = 'approx ' + money(d.amountUsdCents);
  $('dep-address').textContent = d.address;

  const st = $('dep-status');
  st.className = 'badge' + (d.status === 'confirmed' ? ' ok' : '');
  st.textContent = STATUS_TEXT[d.status] ?? d.status;

  const closed = d.status === 'confirmed' || d.status === 'submitted';
  $('dep-verify').classList.toggle('hide', closed);
  $('dep-reviewed').classList.toggle('hide', !closed);
  if (d.status === 'submitted') {
    $('dep-reviewed').innerHTML = '<p class="small muted">Your receipt is with our desk. You will see the balance update here once it is confirmed.</p>';
  } else if (d.status === 'confirmed') {
    $('dep-reviewed').innerHTML = '<p class="small up">' + money(d.creditedCents) + ' credited to your balance.</p>';
  } else if (d.status === 'rejected') {
    $('dep-reviewed').innerHTML = '<p class="small down">' + esc(d.rejectReason ?? 'Payment could not be verified.') + '</p><div class="row-actions"><button class="btn btn-ghost" id="retry-receipt" type="button" style="width:100%">Upload another receipt</button></div>';
    $('retry-receipt')?.addEventListener('click', () => {
      $('dep-reviewed').classList.add('hide');
      $('dep-verify').classList.remove('hide');
    });
  }
}

async function loadDeposits() {
  const acc = current();
  if (!acc) return;
  try {
    const { deposits } = await api(`/api/accounts/${acc.id}/deposits`);
    $('dep-history').innerHTML = deposits.length
      ? deposits.slice(0, 6).map((d) => `<div class="dep-row"><span>${new Date(d.createdAt).toLocaleDateString()} · ${d.amountSats.toLocaleString()} sats</span><span class="${d.status === 'confirmed' ? 'up' : 'muted'}">${d.status === 'confirmed' ? money(d.creditedCents) : (STATUS_TEXT[d.status] ?? d.status).toLowerCase()}</span></div>`).join('')
      : '';
    const active = deposits.find((d) => d.status === 'pending' || d.status === 'submitted' || d.status === 'rejected');
    showDeposit(active ?? null);
  } catch { /* history is secondary */ }
}

$('new-deposit').addEventListener('click', async () => {
  const acc = current();
  if (!acc) return;
  $('new-deposit').disabled = true;
  try {
    const { deposit } = await api(`/api/accounts/${acc.id}/deposits`, { method: 'POST', body: {} });
    showDeposit(deposit);
    loadDeposits();
  } catch (err) {
    toast(err.message ?? 'Could not create a deposit.', 'err');
  } finally {
    $('new-deposit').disabled = false;
  }
});

$('copy-addr').addEventListener('click', async () => {
  const addr = state.deposit?.address;
  if (!addr) return;
  try {
    await navigator.clipboard.writeText(addr);
    toast('Address copied.');
  } catch {
    toast('Copy failed. Select the address and copy it manually.', 'err');
  }
});

$('verify-pay').addEventListener('click', async () => {
  const deposit = state.deposit;
  const msg = $('dep-msg');
  if (!deposit) return;
  const file = $('dep-receipt').files?.[0];
  if (!file) return showMessage(msg, 'Attach a screenshot or PDF of the transaction.', 'err');
  if (file.size > 5 * 1024 * 1024) return showMessage(msg, 'That file is larger than 5 MB.', 'err');

  const fd = new FormData();
  fd.append('receipt', file);
  const txid = $('dep-txid').value.trim();
  if (txid) fd.append('txid', txid);

  $('verify-pay').disabled = true;
  $('verify-pay').textContent = 'Submitting…';
  try {
    const { deposit: updated } = await api(`/api/deposits/${deposit.id}/receipt`, { method: 'POST', body: fd, raw: true });
    showDeposit(updated);
    loadDeposits();
    toast('Receipt submitted for review.');
  } catch (err) {
    showMessage(msg, err.message ?? 'Could not submit that receipt.', 'err');
  } finally {
    $('verify-pay').disabled = false;
    $('verify-pay').textContent = 'Verify payment';
  }
});
/* ---------- boot ---------- */
(async function boot() {
  const tier = new URLSearchParams(location.search).get('tier');
  if (tier) $('tier-select').value = tier;
  try {
    const me = await api('/api/me');
    if (me?.user) { await enterApp(); return; }
  } catch { /* not signed in, or API down */ }
  if (!navigator.onLine) toast('You are offline. Sign-in is unavailable.', 'err');
})();
