const STORAGE_KEY = 'keeptabs-v1';
const CATEGORY_STYLE = {
  Books: { icon: '▤', bg: '#e6ebea', ink: '#617d80' },
  Tools: { icon: '⌁', bg: '#f2e7dc', ink: '#ab785e' },
  Kitchen: { icon: '◒', bg: '#ececdd', ink: '#8d885c' },
  Tech: { icon: '▣', bg: '#e8e8ef', ink: '#777796' },
  Outdoors: { icon: '✳', bg: '#e8eee1', ink: '#6d8663' },
  Other: { icon: '·', bg: '#ecece7', ink: '#7e8279' },
};
const $ = (id) => document.getElementById(id);

function isoDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function relativeDate(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return isoDate(date);
}

function demoRecords() {
  return [
    ['The Wild Robot', 'Ada', 'lent', 'Books', 2, 'Paperback edition'],
    ['Cordless drill', 'Kelechi', 'lent', 'Tools', -1, 'With the small bit set'],
    ['Sunday cookbook', 'Nneka', 'lent', 'Kitchen', 9, 'Green cover'],
    ['Catan board game', 'Chidi', 'borrowed', 'Other', 4, 'Box and pieces'],
    ['Spare phone charger', 'Zainab', 'lent', 'Tech', null, 'USB-C cable included'],
    ['Camping lantern', 'Tomi', 'borrowed', 'Outdoors', 3, 'Rechargeable'],
  ].map(([item, person, direction, category, days, note], index) => ({
    id: `demo-${index + 1}`,
    item,
    person,
    direction,
    category,
    due: days === null ? '' : relativeDate(days),
    note,
    added: Date.now() - index * 1000,
    returned: false,
    demo: true,
  })).concat([
    { id: 'demo-returned-1', item: 'The Little Prince', person: 'Maya', direction: 'borrowed', category: 'Books', due: relativeDate(-3), note: 'Hardback', added: Date.now() - 10000, returned: true, returnedAt: relativeDate(-1), demo: true },
    { id: 'demo-returned-2', item: 'Glass mixing bowl', person: 'Efe', direction: 'lent', category: 'Kitchen', due: relativeDate(-6), note: '', added: Date.now() - 11000, returned: true, returnedAt: relativeDate(-4), demo: true },
  ]);
}

function loadState() {
  try {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (state && Array.isArray(state.records)) return state;
  } catch { /* Use a sample ledger if storage is unavailable or invalid. */ }
  return { records: demoRecords() };
}

let state = loadState();
let view = 'all';

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    toast('Browser storage is full. Remove an old record to make space.');
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function daysAway(due) {
  if (!due) return null;
  return Math.round((new Date(`${due}T12:00:00`) - new Date(`${isoDate()}T12:00:00`)) / 86400000);
}

function dueText(due) {
  if (!due) return 'No date set';
  const days = daysAway(due);
  if (days < 0) return `${Math.abs(days)} day${days === -1 ? '' : 's'} overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days <= 6) return `Due in ${days} days`;
  return `Due ${new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${due}T12:00:00`))}`;
}

function displayDate(date) {
  if (!date) return 'No return date';
  if (date === isoDate()) return 'Today';
  return new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00:00`));
}

function toast(message) {
  const node = $('toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => node.classList.remove('show'), 2500);
}

function activeRecords() {
  return state.records.filter((record) => !record.returned);
}

function filteredRecords() {
  const query = $('search').value.trim().toLowerCase();
  const records = view === 'returned' ? state.records.filter((record) => record.returned) : activeRecords();
  return records.filter((record) => view === 'all' || view === 'returned' || record.direction === view)
    .filter((record) => !query || `${record.item} ${record.person} ${record.category} ${record.note}`.toLowerCase().includes(query))
    .slice().sort((a, b) => {
      if (view === 'returned') return String(b.returnedAt).localeCompare(String(a.returnedAt));
      if (!a.due) return 1;
      if (!b.due) return -1;
      return a.due.localeCompare(b.due);
    });
}

function renderRecords() {
  const records = filteredRecords();
  $('record-list').innerHTML = records.map((record) => {
    const style = CATEGORY_STYLE[record.category] || CATEGORY_STYLE.Other;
    const returned = record.returned;
    const due = daysAway(record.due);
    const dueClass = !returned && due !== null && due < 0 ? 'overdue' : !returned && due !== null && due <= 3 ? 'soon' : '';
    const direction = record.direction === 'lent' ? `With ${record.person}` : `From ${record.person}`;
    return `<article class="record-card"><div class="item-summary"><span class="item-art" style="background:${style.bg};color:${style.ink}">${style.icon}</span><span class="item-copy"><h3>${escapeHtml(record.item)}</h3><p>${direction} · ${escapeHtml(record.category)}</p></span></div><span class="item-note">${escapeHtml(record.note || 'No note')}</span><span class="item-due ${dueClass}"><b>${returned ? 'Back home' : dueText(record.due)}</b><small>${returned ? `Returned ${displayDate(record.returnedAt)}` : displayDate(record.due)}</small></span><span class="status-chip ${record.direction}">${record.direction === 'lent' ? 'I LENT' : 'I BORROWED'}</span>${returned ? '<span class="status-chip">DONE</span>' : `<button class="return-button" type="button" data-return="${escapeHtml(record.id)}">Mark returned</button>`}<button class="remove-button" type="button" data-remove="${escapeHtml(record.id)}" aria-label="Remove ${escapeHtml(record.item)} record">×</button></article>`;
  }).join('');
  $('record-empty').hidden = records.length > 0;
}

function renderDuePreview() {
  const upcoming = activeRecords().filter((record) => record.due && daysAway(record.due) <= 3).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 2);
  $('due-preview').innerHTML = upcoming.map((record) => {
    const style = CATEGORY_STYLE[record.category] || CATEGORY_STYLE.Other;
    const person = record.direction === 'lent' ? `With ${record.person}` : `From ${record.person}`;
    return `<article class="due-card"><span class="due-item-icon" style="background:${style.bg};color:${style.ink}">${style.icon}</span><span class="due-text"><b>${escapeHtml(record.item)}</b><small>${escapeHtml(person)}</small></span><span class="due-label">${dueText(record.due)}</span></article>`;
  }).join('');
  $('due-empty').hidden = upcoming.length > 0;
}

function render() {
  const active = activeRecords();
  const returned = state.records.filter((record) => record.returned);
  const month = isoDate().slice(0, 7);
  const returnedThisMonth = returned.filter((record) => record.returnedAt && record.returnedAt.startsWith(month)).length;
  const dueSoon = active.filter((record) => record.due && daysAway(record.due) <= 3).length;
  $('date-label').textContent = new Intl.DateTimeFormat('en-NG', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toLocaleUpperCase();
  $('out-count').textContent = active.length;
  $('due-count').textContent = dueSoon;
  $('back-count').textContent = returnedThisMonth;
  $('all-count').textContent = active.length;
  document.querySelectorAll('.view').forEach((button) => button.classList.toggle('active', button.dataset.view === view));
  renderDuePreview();
  renderRecords();
}

function openDialog() {
  $('record-form').reset();
  const dialog = $('record-dialog');
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  $('record-item').focus();
}

function closeDialog(dialog) {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

function addRecord(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const item = String(form.get('item') || '').trim();
  const person = String(form.get('person') || '').trim();
  const direction = String(form.get('direction') || 'lent');
  const category = String(form.get('category') || 'Other');
  const due = String(form.get('due') || '');
  const note = String(form.get('note') || '').trim();
  if (!item || item.length > 64 || !person || person.length > 48 || !['lent', 'borrowed'].includes(direction) || !Object.hasOwn(CATEGORY_STYLE, category) || (due && !/^\d{4}-\d{2}-\d{2}$/.test(due)) || note.length > 100) return;
  state.records.unshift({ id: `record-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, item, person, direction, category, due, note, added: Date.now(), returned: false, demo: false });
  save();
  render();
  closeDialog($('record-dialog'));
  toast(`${item} added to your ledger.`);
}

function markReturned(id) {
  const record = state.records.find((entry) => String(entry.id) === id && !entry.returned);
  if (!record) return;
  record.returned = true;
  record.returnedAt = isoDate();
  save();
  render();
  toast('Marked as safely returned.');
}

function removeRecord(id) {
  const record = state.records.find((entry) => String(entry.id) === id);
  if (!record) return;
  state.records = state.records.filter((entry) => String(entry.id) !== id);
  save();
  render();
  toast('Record removed.');
}

function bindEvents() {
  [$('add-record-top'), $('add-record-main'), $('mobile-add')].forEach((button) => button.addEventListener('click', openDialog));
  $('record-form').addEventListener('submit', addRecord);
  $('search').addEventListener('input', renderRecords);
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
  $('record-dialog').addEventListener('click', (event) => { if (event.target === $('record-dialog')) closeDialog($('record-dialog')); });
  document.querySelector('.views').addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    view = button.dataset.view;
    render();
  });
  $('record-list').addEventListener('click', (event) => {
    const returnedButton = event.target.closest('[data-return]');
    const removeButton = event.target.closest('[data-remove]');
    if (returnedButton) markReturned(returnedButton.dataset.return);
    else if (removeButton) removeRecord(removeButton.dataset.remove);
  });
}

bindEvents();
render();
