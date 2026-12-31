const STORAGE_KEY = 'smallchange-v1';
const CATEGORIES = {
  'Food & drink': { icon: '✳', color: '#d7e9c9', ink: '#4d7954', chart: '#789d72' },
  Transport: { icon: '↗', color: '#dceaf0', ink: '#557d8a', chart: '#76a5af' },
  Shopping: { icon: '◇', color: '#f4e6d5', ink: '#a2754e', chart: '#d2a477' },
  Bills: { icon: '⌁', color: '#ece4f0', ink: '#896d94', chart: '#a68ab2' },
  Health: { icon: '+', color: '#f5e3e2', ink: '#a46763', chart: '#d38e87' },
  Other: { icon: '·', color: '#e9ece7', ink: '#71806e', chart: '#aab5a3' },
};
const $ = (id) => document.getElementById(id);
const number = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });

function localDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function offsetDate(daysAgo) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return localDate(date);
}

function demoTransactions() {
  return [
    ['Market groceries', 12400, 'Food & drink', 0],
    ['Ride across town', 3200, 'Transport', 0],
    ['Mobile data', 2800, 'Bills', 1],
    ['Lunch with Tobi', 5600, 'Food & drink', 2],
    ['Home essentials', 18700, 'Shopping', 3],
    ['Electricity contribution', 12500, 'Bills', 4],
    ['Pharmacy', 4700, 'Health', 5],
    ['Weekend groceries', 21300, 'Food & drink', 7],
    ['Bus fare', 1500, 'Transport', 9],
  ].map(([name, amount, category, ago], index) => ({
    id: `demo-${index + 1}`,
    name,
    amount,
    category,
    date: offsetDate(ago),
    demo: true,
  }));
}

function loadState() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (value && Array.isArray(value.transactions) && Number.isFinite(value.budget)) return value;
  } catch { /* Start with a clear, useful demo when storage is unavailable or invalid. */ }
  return { budget: 180000, transactions: demoTransactions() };
}

let state = loadState();

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    toast('Browser storage is full. Export your records or remove a few expenses.');
    return false;
  }
}

function money(value) {
  return `₦${number.format(Math.round(value || 0))}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function monthTransactions() {
  const month = localDate().slice(0, 7);
  return state.transactions.filter((item) => item.date.startsWith(month));
}

function sum(items) {
  return items.reduce((total, item) => total + Number(item.amount || 0), 0);
}

function displayDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (value === localDate()) return 'Today';
  if (value === offsetDate(1)) return 'Yesterday';
  return new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(date);
}

function relativeMonth(date = new Date()) {
  return new Intl.DateTimeFormat('en-NG', { month: 'long', year: 'numeric' }).format(date);
}

function toast(message) {
  const element = $('toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => element.classList.remove('show'), 2600);
}

function getFilteredTransactions() {
  const search = $('search').value.trim().toLowerCase();
  const category = $('category-filter').value;
  return monthTransactions()
    .filter((item) => category === 'all' || item.category === category)
    .filter((item) => !search || `${item.name} ${item.category}`.toLowerCase().includes(search))
    .sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
}

function renderTransactions() {
  const items = getFilteredTransactions();
  const table = $('transaction-list');
  table.innerHTML = items.map((item) => {
    const style = CATEGORIES[item.category] || CATEGORIES.Other;
    return `<tr>
      <td><div class="expense-name"><span class="expense-symbol" style="background:${style.color};color:${style.ink}">${style.icon}</span><span><span class="expense-title">${escapeHtml(item.name)}</span><small class="expense-sub">${item.demo ? 'Sample entry' : 'Personal entry'}</small></span></div></td>
      <td><span class="category-tag"><i style="background:${style.chart}"></i>${escapeHtml(item.category)}</span></td>
      <td class="date-cell">${displayDate(item.date)}</td>
      <td class="amount">− ${money(item.amount)}</td>
      <td><button class="row-action" type="button" data-delete="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}">×</button></td>
    </tr>`;
  }).join('');
  $('transactions-empty').hidden = items.length > 0;
  $('transaction-table')?.toggleAttribute('hidden', items.length === 0);
  const allCount = monthTransactions().length;
  $('transaction-count').textContent = items.length === allCount
    ? `Showing ${items.length} transaction${items.length === 1 ? '' : 's'}`
    : `Showing ${items.length} of ${allCount} transactions`;
  $('clear-filters').hidden = $('search').value === '' && $('category-filter').value === 'all';
}

function renderChart() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const days = [];
  for (let ago = 6; ago >= 0; ago -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - ago);
    const iso = localDate(date);
    const total = state.transactions.filter((item) => item.date === iso).reduce((acc, item) => acc + Number(item.amount), 0);
    days.push({ iso, total, label: new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date) });
  }
  const max = Math.max(1, ...days.map((item) => item.total));
  $('weekly-chart').innerHTML = days.map((day) => {
    const height = day.total ? Math.max(8, Math.round((day.total / max) * 100)) : 3;
    const isToday = day.iso === localDate();
    return `<div class="bar-col${isToday ? ' today' : ''}" aria-label="${day.label}: ${money(day.total)}"><div class="bar-track"><i class="bar-fill" style="height:${height}%"></i></div><span class="bar-day">${day.label}</span></div>`;
  }).join('');
  $('week-total').textContent = money(sum(days));
}

function renderCategories(items) {
  const totals = Object.keys(CATEGORIES).map((name) => ({
    name,
    amount: items.filter((item) => item.category === name).reduce((acc, item) => acc + Number(item.amount), 0),
    color: CATEGORIES[name].chart,
  })).filter((item) => item.amount > 0).sort((a, b) => b.amount - a.amount);
  const total = sum(items);
  $('category-total').textContent = money(total);
  $('category-empty').hidden = total > 0;
  if (total === 0) {
    $('category-donut').style.background = '#edf0eb';
    $('category-legend').innerHTML = '<span class="empty-note">No spending recorded yet</span>';
    return;
  }
  let cursor = 0;
  const segments = totals.map((entry) => {
    const start = cursor;
    cursor += (entry.amount / total) * 100;
    return `${entry.color} ${start}% ${cursor}%`;
  });
  $('category-donut').style.background = `conic-gradient(${segments.join(',')})`;
  $('category-legend').innerHTML = totals.slice(0, 4).map((item) => `<div class="legend-item"><i style="background:${item.color}"></i><span>${escapeHtml(item.name)}</span><b>${money(item.amount)}</b></div>`).join('');
}

function render() {
  const items = monthTransactions();
  const spent = sum(items);
  const remaining = state.budget - spent;
  const ratio = state.budget > 0 ? spent / state.budget : 0;
  const percent = Math.round(ratio * 100);
  const visiblePercent = Math.min(100, Math.max(0, ratio * 100));
  $('today-label').textContent = relativeMonth().toLocaleUpperCase();
  $('period-label').textContent = relativeMonth().toLocaleUpperCase();
  $('budget-value').textContent = money(state.budget);
  $('spent-value').textContent = money(spent);
  $('spent-caption').textContent = `Across ${items.length} transaction${items.length === 1 ? '' : 's'}`;
  $('available-value').textContent = money(Math.max(0, remaining));
  $('detail-spent').textContent = money(spent);
  $('detail-remaining').textContent = remaining >= 0 ? money(remaining) : `− ${money(Math.abs(remaining))}`;
  $('budget-percent').textContent = `${percent}%`;
  $('budget-ring').style.background = `conic-gradient(${ratio > 1 ? '#cb756a' : '#789d72'} 0 ${visiblePercent}%, #e8eee5 ${visiblePercent}% 100%)`;
  $('budget-message').textContent = ratio > 1
    ? `You’re ${money(spent - state.budget)} over this month’s plan. Every entry helps you see the picture.`
    : spent === 0
      ? 'Your month is ready for a fresh start.'
      : `${money(remaining)} left in your plan for the rest of ${relativeMonth().split(' ')[0]}.`;
  $('budget-input').value = state.budget;
  renderChart();
  renderCategories(items);
  renderTransactions();
}

function openDialog(dialog) {
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

function closeDialog(dialog) {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

function openExpenseDialog() {
  $('expense-form').reset();
  $('expense-date').value = localDate();
  openDialog($('expense-dialog'));
  $('expense-name').focus();
}

function openSettingsDialog() {
  $('budget-input').value = state.budget;
  openDialog($('settings-dialog'));
  $('budget-input').focus();
}

function addExpense(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const amount = Number(form.get('amount'));
  const category = String(form.get('category'));
  const date = String(form.get('date'));
  if (!name || name.length > 60 || !Number.isFinite(amount) || amount < 1 || amount > 2000000000 || !Object.hasOwn(CATEGORIES, category) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  state.transactions.push({ id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, amount, category, date, demo: false });
  save();
  render();
  closeDialog($('expense-dialog'));
  toast('Expense added to your picture.');
}

function saveBudget(event) {
  event.preventDefault();
  const value = Number($('budget-input').value);
  if (!Number.isFinite(value) || value < 1 || value > 2000000000) return;
  state.budget = Math.round(value);
  save();
  render();
  closeDialog($('settings-dialog'));
  toast('Monthly budget updated.');
}

function removeExpense(id) {
  const item = state.transactions.find((entry) => String(entry.id) === id);
  if (!item) return;
  state.transactions = state.transactions.filter((entry) => String(entry.id) !== id);
  save();
  render();
  toast('Expense removed.');
}

function exportCsv() {
  const rows = [['Description', 'Amount (NGN)', 'Category', 'Date'], ...monthTransactions().map((item) => [item.name, item.amount, item.category, item.date])];
  const csv = rows.map((row) => row.map((value) => {
    const text = String(value);
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return `"${safe.replace(/"/g, '""')}"`;
  }).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `smallchange-${localDate().slice(0, 7)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Your monthly transactions are ready to export.');
}

$('add-expense').addEventListener('click', openExpenseDialog);
$('expense-form').addEventListener('submit', addExpense);
$('settings-form').addEventListener('submit', saveBudget);
[$('edit-budget'), $('budget-menu'), $('budget-edit-bottom'), $('open-settings')].forEach((button) => button.addEventListener('click', openSettingsDialog));
document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
document.querySelectorAll('dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeDialog(dialog);
}));
$('search').addEventListener('input', renderTransactions);
$('category-filter').addEventListener('change', renderTransactions);
$('clear-filters').addEventListener('click', () => {
  $('search').value = '';
  $('category-filter').value = 'all';
  renderTransactions();
});
$('transaction-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-delete]');
  if (button) removeExpense(button.dataset.delete);
});
$('export-btn').addEventListener('click', exportCsv);
$('reset-sample').addEventListener('click', () => {
  state = { budget: 180000, transactions: demoTransactions() };
  save();
  render();
  closeDialog($('settings-dialog'));
  toast('Demo entries restored.');
});

render();
