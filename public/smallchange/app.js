const STORAGE_KEY = 'smallchange-v1';
const CATEGORY = {
  'Food & drink': { icon: '✳', bg: '#e9edc9', ink: '#778641', color: '#a9c949' },
  Transport: { icon: '↗', bg: '#e2eaf8', ink: '#4b65b7', color: '#617de0' },
  Shopping: { icon: '◇', bg: '#f5e6db', ink: '#b86d52', color: '#df8868' },
  Bills: { icon: '⌁', bg: '#ece7f3', ink: '#806a9b', color: '#a58ac5' },
  Health: { icon: '+', bg: '#f5e4e3', ink: '#a96460', color: '#d7847b' },
  Other: { icon: '·', bg: '#e9ece7', ink: '#6f7d70', color: '#9aa79a' },
};
const $ = (id) => document.getElementById(id);
const formatter = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });
let state = loadState();
let monthCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let editingId = null;

function isoDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function offsetDate(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return isoDate(date);
}

function demoTransactions() {
  return [
    ['Market vegetables', 8200, 'Food & drink', 0],
    ['Ride across town', 3200, 'Transport', 0],
    ['Mobile data', 2800, 'Bills', 1],
    ['Lunch after class', 5600, 'Food & drink', 2],
    ['Household essentials', 14300, 'Shopping', 3],
    ['Electricity contribution', 12500, 'Bills', 4],
    ['Pharmacy', 4700, 'Health', 5],
    ['Weekend groceries', 21300, 'Food & drink', 7],
    ['Bus fare', 1500, 'Transport', 9],
  ].map(([name, amount, category, days], index) => ({ id: `demo-${index + 1}`, name, amount, category, date: offsetDate(days), demo: true }));
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.transactions) && Number.isFinite(stored.budget)) return stored;
  } catch { /* Use a clear example month if browser storage is unavailable or invalid. */ }
  return { budget: 180000, transactions: demoTransactions() };
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    notify('Browser storage is full. Export a backup or remove some entries.');
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function money(value) {
  return `₦${formatter.format(Math.round(value || 0))}`;
}

function monthKey(date = monthCursor) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function monthName(date = monthCursor) {
  return new Intl.DateTimeFormat('en-NG', { month: 'long', year: 'numeric' }).format(date);
}

function monthItems() {
  return state.transactions.filter((item) => String(item.date).startsWith(monthKey()));
}

function total(items) {
  return items.reduce((value, item) => value + Number(item.amount || 0), 0);
}

function displayDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (value === isoDate()) return 'Today';
  if (value === offsetDate(1)) return 'Yesterday';
  return new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(date);
}

function notify(message) {
  const node = $('toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(notify.timeout);
  notify.timeout = setTimeout(() => node.classList.remove('show'), 2700);
}

function activateScreen(name, updateHash = true) {
  const valid = ['overview', 'activity', 'insights', 'settings'];
  const screen = valid.includes(name) ? name : 'overview';
  document.querySelectorAll('.nav-item').forEach((button) => {
    const active = button.dataset.screen === screen;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });
  document.querySelectorAll('[data-screen-body]').forEach((element) => element.classList.toggle('active', element.dataset.screenBody === screen));
  if (updateHash && location.hash !== `#${screen}`) history.replaceState(null, '', `#${screen}`);
  if (screen === 'activity') renderLedger();
}

function itemsForSearch() {
  const query = $('activity-search').value.trim().toLowerCase();
  const category = $('activity-category').value;
  return monthItems().filter((item) => category === 'all' || item.category === category)
    .filter((item) => !query || `${item.name} ${item.category}`.toLowerCase().includes(query))
    .slice().sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
}

function expenseMarkup(item, compact = false) {
  const category = CATEGORY[item.category] || CATEGORY.Other;
  return `<span class="${compact ? 'expense-icon' : 'ledger-item-icon'}" style="background:${category.bg};color:${category.ink}">${category.icon}</span>`;
}

function renderRecent() {
  const items = monthItems().slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  $('recent-list').innerHTML = items.map((item) => `<div class="expense-row">${expenseMarkup(item, true)}<span class="expense-main"><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.category)} · ${displayDate(item.date)}</small></span><strong>− ${money(item.amount)}</strong></div>`).join('');
  $('recent-empty').hidden = items.length > 0;
}

function renderLedger() {
  const items = itemsForSearch();
  $('ledger-body').innerHTML = items.map((item) => `<tr><td><span class="ledger-item">${expenseMarkup(item)}<b>${escapeHtml(item.name)}</b></span></td><td>${escapeHtml(item.category)}</td><td class="date">${displayDate(item.date)}</td><td class="amount">− ${money(item.amount)}</td><td><span class="row-actions"><button class="row-action" type="button" data-edit="${escapeHtml(item.id)}">Edit</button><button class="row-action delete" type="button" data-delete="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}">Remove</button></span></td></tr>`).join('');
  $('ledger-empty').hidden = items.length > 0;
  $('activity-total').textContent = `${money(total(items))} total`;
  $('ledger-count').textContent = `${items.length} entr${items.length === 1 ? 'y' : 'ies'} shown`;
  $('clear-ledger-filters').hidden = !$('activity-search').value && $('activity-category').value === 'all';
}

function lastSevenDays() {
  const end = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 0);
  const now = new Date();
  if (monthKey() === monthKey(now)) end.setDate(now.getDate());
  end.setHours(12, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(end);
    date.setDate(end.getDate() - (6 - index));
    const iso = isoDate(date);
    return { date: iso, label: new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date), value: state.transactions.filter((item) => item.date === iso).reduce((sumValue, item) => sumValue + Number(item.amount), 0) };
  });
}

function renderWeek(elementId, compact = false) {
  const days = lastSevenDays();
  const peak = Math.max(1, ...days.map((day) => day.value));
  $(elementId).innerHTML = days.map((day) => {
    const height = day.value ? Math.max(6, (day.value / peak) * 100) : 3;
    const today = day.date === isoDate();
    if (compact) return `<div class="insight-week-col${today ? ' today' : ''}" title="${day.label}: ${money(day.value)}"><i style="height:${height}%"></i><span>${day.label}</span></div>`;
    return `<div class="week-col${today ? ' today' : ''}" title="${day.label}: ${money(day.value)}"><div class="week-track"><i class="week-bar" style="height:${height}%"></i></div><span class="week-day">${day.label}</span></div>`;
  }).join('');
  return days;
}

function categoryTotals(items) {
  return Object.keys(CATEGORY).map((name) => ({ name, value: items.filter((item) => item.category === name).reduce((sumValue, item) => sumValue + Number(item.amount), 0), color: CATEGORY[name].color }))
    .filter((entry) => entry.value > 0).sort((a, b) => b.value - a.value);
}

function renderInsight(items, spent) {
  $('insight-spent').textContent = money(spent);
  $('insight-entry-copy').textContent = `You’ve logged ${items.length} entr${items.length === 1 ? 'y' : 'ies'} in ${monthName()}.`;
  $('insight-budget-label').textContent = `Plan ${money(state.budget)}`;
  $('insight-bar').innerHTML = `<i style="width:${Math.min(100, (spent / state.budget) * 100)}%"></i>`;
  const categories = categoryTotals(items);
  const sum = total(items);
  $('insight-donut-total').textContent = money(sum);
  if (sum === 0) {
    $('insight-donut').style.background = '#e8ebea';
    $('insight-categories').innerHTML = '<span class="insight-cat"><span>Add an expense to see your mix.</span></span>';
    $('largest-category').textContent = 'Start with the entries.';
    $('largest-reading').textContent = 'As you log expenses, this space will point out where the biggest share of your month is going.';
  } else {
    let cursor = 0;
    const stops = categories.map((entry) => {
      const start = cursor;
      cursor += (entry.value / sum) * 100;
      return `${entry.color} ${start}% ${cursor}%`;
    });
    $('insight-donut').style.background = `conic-gradient(${stops.join(',')})`;
    $('insight-categories').innerHTML = categories.slice(0, 5).map((entry) => `<div class="insight-cat"><i style="background:${entry.color}"></i><span>${escapeHtml(entry.name)}</span><b>${money(entry.value)}</b></div>`).join('');
    const leader = categories[0];
    const share = Math.round((leader.value / sum) * 100);
    $('largest-category').textContent = `${leader.name} is your largest category.`;
    $('largest-reading').textContent = `${money(leader.value)} is about ${share}% of the spending you’ve logged this month. That’s a pattern to notice, not a score.`;
  }
  const days = renderWeek('insight-week-chart', true);
  const weekSpend = total(days.map((day) => ({ amount: day.value })));
  $('weekly-reading').textContent = weekSpend ? `${money(weekSpend)} across seven days. The tallest bar is simply the day with the largest entry total.` : 'No entries in this seven-day window. A week at a time is enough to spot a pattern.';
}

function render() {
  const items = monthItems();
  const spent = total(items);
  const left = state.budget - spent;
  const ratio = state.budget ? spent / state.budget : 0;
  $('month-label').textContent = monthName().toLocaleUpperCase();
  $('month-next').disabled = monthKey() === monthKey(new Date());
  $('budget-total').textContent = money(state.budget);
  $('spent-total').textContent = money(spent);
  $('available-total').textContent = money(Math.max(0, left));
  $('expense-count').textContent = `${items.length} entr${items.length === 1 ? 'y' : 'ies'}`;
  $('available-caption').textContent = left < 0 ? `${money(Math.abs(left))} above your plan` : `Budget minus ${monthName().split(' ')[0]} spending`;
  $('budget-used').textContent = `${Math.round(ratio * 100)}%`;
  const arc = Math.min(100, Math.max(0, ratio * 100));
  $('budget-ring').style.background = `conic-gradient(${ratio > 1 ? '#e78468' : '#385dd4'} 0 ${arc}%, #e7eaf0 ${arc}% 100%)`;
  $('ring-spent').textContent = money(spent);
  $('ring-left').textContent = left >= 0 ? money(left) : `− ${money(Math.abs(left))}`;
  $('budget-reading').textContent = spent === 0 ? 'Start with one entry. The picture gets clearer as you go.' : left < 0 ? 'You’re past the plan you set. The record is here to help you see, not judge.' : `${money(left)} remains in the plan you set for ${monthName().split(' ')[0]}.`;
  $('budget-status').textContent = spent === 0 ? 'READY WHEN YOU ARE' : left < 0 ? 'ABOVE YOUR PLAN' : 'KEEPING YOUR OWN PACE';
  $('nav-activity-count').textContent = items.length;
  renderRecent();
  const days = renderWeek('week-chart');
  $('week-total').textContent = money(total(days.map((day) => ({ amount: day.value }))));
  renderInsight(items, spent);
  renderLedger();
}

function openExpense(id = null) {
  editingId = id;
  const item = id ? state.transactions.find((entry) => String(entry.id) === id) : null;
  $('expense-form').reset();
  $('dialog-title').textContent = item ? 'Edit this entry' : 'Add an expense';
  $('expense-name').value = item?.name || '';
  $('expense-amount').value = item?.amount || '';
  $('expense-category').value = item?.category || 'Food & drink';
  $('expense-date').value = item?.date || (monthKey() === monthKey(new Date()) ? isoDate() : `${monthKey()}-15`);
  $('expense-dialog').showModal();
  $('expense-name').focus();
}

function closeExpense() {
  $('expense-dialog').close();
  editingId = null;
}

function submitExpense(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const amount = Number(form.get('amount'));
  const category = String(form.get('category') || 'Other');
  const date = String(form.get('date') || '');
  if (!name || name.length > 60 || !Number.isFinite(amount) || amount < 1 || amount > 2000000000 || !Object.hasOwn(CATEGORY, category) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  if (editingId) {
    const current = state.transactions.find((entry) => String(entry.id) === editingId);
    if (current) Object.assign(current, { name, amount: Math.round(amount), category, date, demo: false });
  } else {
    state.transactions.push({ id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, name, amount: Math.round(amount), category, date, demo: false });
  }
  save();
  const wasEdit = Boolean(editingId);
  closeExpense();
  render();
  notify(wasEdit ? 'Entry updated.' : 'Expense added to your ledger.');
}

function deleteExpense(id) {
  const item = state.transactions.find((entry) => String(entry.id) === id);
  if (!item || !confirm(`Remove “${item.name}” from this ledger?`)) return;
  state.transactions = state.transactions.filter((entry) => String(entry.id) !== id);
  save();
  render();
  notify('Entry removed.');
}

function safeCsvValue(value) {
  let text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function exportCsv() {
  const rows = [['Description', 'Amount NGN', 'Category', 'Date'], ...monthItems().map((item) => [item.name, item.amount, item.category, item.date])];
  const csv = rows.map((row) => row.map(safeCsvValue).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `smallchange-${monthKey()}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Your monthly ledger is ready.');
}

function backupData() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `smallchange-backup-${isoDate()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('A backup of your local data is ready.');
}

function restoreBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const value = JSON.parse(reader.result);
      if (!value || !Array.isArray(value.transactions) || !Number.isFinite(value.budget) || value.budget < 1) throw new Error('Invalid backup');
      const valid = value.transactions.every((item) => typeof item.name === 'string' && Number.isFinite(Number(item.amount)) && Object.hasOwn(CATEGORY, item.category) && /^\d{4}-\d{2}-\d{2}$/.test(item.date));
      if (!valid) throw new Error('Invalid entries');
      state = { budget: Math.round(value.budget), transactions: value.transactions.map((item) => ({ id: String(item.id || `restored-${Math.random()}`), name: item.name.slice(0, 60), amount: Math.round(Number(item.amount)), category: item.category, date: item.date, demo: false })) };
      save();
      render();
      notify('Your backup has been restored.');
    } catch {
      notify('That backup could not be read. Choose a SmallChange JSON backup.');
    }
  };
  reader.readAsText(file);
}

function handleHash() {
  activateScreen(location.hash.slice(1), false);
}

document.querySelectorAll('.nav-item').forEach((button) => button.addEventListener('click', () => activateScreen(button.dataset.screen)));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => activateScreen(button.dataset.go)));
document.querySelectorAll('[data-action="add"]').forEach((button) => button.addEventListener('click', () => openExpense()));
document.querySelectorAll('[data-action="export"], #export-csv').forEach((button) => button.addEventListener('click', exportCsv));
$('open-expense').addEventListener('click', () => openExpense());
$('expense-form').addEventListener('submit', submitExpense);
document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', closeExpense));
$('expense-dialog').addEventListener('click', (event) => { if (event.target === $('expense-dialog')) closeExpense(); });
$('month-prev').addEventListener('click', () => { monthCursor = new Date(monthCursor.getFullYear(), monthCursor.getMonth() - 1, 1); render(); });
$('month-next').addEventListener('click', () => { if (monthKey() !== monthKey(new Date())) { monthCursor = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 1); render(); } });
$('activity-search').addEventListener('input', renderLedger);
$('activity-category').addEventListener('change', renderLedger);
$('clear-ledger-filters').addEventListener('click', () => { $('activity-search').value = ''; $('activity-category').value = 'all'; renderLedger(); });
$('ledger-body').addEventListener('click', (event) => {
  const edit = event.target.closest('[data-edit]');
  const remove = event.target.closest('[data-delete]');
  if (edit) openExpense(edit.dataset.edit);
  if (remove) deleteExpense(remove.dataset.delete);
});
$('budget-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const amount = Number($('budget-input').value);
  if (!Number.isFinite(amount) || amount < 1 || amount > 2000000000) return;
  state.budget = Math.round(amount);
  save();
  render();
  notify('Your monthly plan is saved.');
});
$('backup-data').addEventListener('click', backupData);
$('restore-file').addEventListener('change', (event) => { if (event.target.files?.[0]) restoreBackup(event.target.files[0]); event.target.value = ''; });
$('clear-data').addEventListener('click', () => {
  if (!confirm('Clear your budget and every saved expense from this browser? This cannot be undone.')) return;
  state = { budget: 180000, transactions: [] };
  save();
  render();
  notify('Your ledger is clear.');
});
window.addEventListener('hashchange', handleHash);

$('budget-input').value = state.budget;
activateScreen(location.hash.slice(1) || 'overview', false);
render();
