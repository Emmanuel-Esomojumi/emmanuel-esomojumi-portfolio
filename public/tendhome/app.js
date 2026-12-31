const STORAGE_KEY = 'tendhome-v1';
const ROOM_STYLE = {
  General: { icon: '⌂', bg: '#e8eee6', ink: '#658167' },
  Kitchen: { icon: '◒', bg: '#f3eadc', ink: '#aa7d59' },
  'Living room': { icon: '▤', bg: '#e8edf0', ink: '#66808a' },
  Bedroom: { icon: '☾', bg: '#ede8f0', ink: '#847193' },
  Bathroom: { icon: '≈', bg: '#e7eff0', ink: '#60838a' },
  Garden: { icon: '✳', bg: '#e7efdf', ink: '#688760' },
  Outside: { icon: '⌂', bg: '#eee9df', ink: '#8b7c62' },
};
const $ = (id) => document.getElementById(id);

function todayIso() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function addDays(base, count) {
  const date = new Date(`${base}T12:00:00`);
  date.setDate(date.getDate() + count);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function demoState() {
  const today = todayIso();
  return {
    tasks: [
      { id: 'demo-1', title: 'Water the house plants', room: 'Living room', due: today, repeat: 'Weekly', added: 1, icon: '✳' },
      { id: 'demo-2', title: 'Descale the kettle', room: 'Kitchen', due: addDays(today, -2), repeat: 'Monthly', added: 2, icon: '◒' },
      { id: 'demo-3', title: 'Wash the bedding', room: 'Bedroom', due: addDays(today, 2), repeat: 'Weekly', added: 3, icon: '☾' },
      { id: 'demo-4', title: 'Clean the fridge shelves', room: 'Kitchen', due: addDays(today, 4), repeat: 'Monthly', added: 4, icon: '▤' },
      { id: 'demo-5', title: 'Check the smoke alarm', room: 'General', due: addDays(today, 8), repeat: 'Quarterly', added: 5, icon: '⌂' },
      { id: 'demo-6', title: 'Rinse the patio pots', room: 'Garden', due: addDays(today, 12), repeat: 'Monthly', added: 6, icon: '✿' },
    ],
    history: [
      { id: 'history-1', title: 'Wipe down the kitchen counter', room: 'Kitchen', date: addDays(today, -1) },
      { id: 'history-2', title: 'Change the hand towels', room: 'Bathroom', date: addDays(today, -3) },
      { id: 'history-3', title: 'Sweep the front step', room: 'Outside', date: addDays(today, -5) },
    ],
  };
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.tasks) && Array.isArray(stored.history)) return stored;
  } catch { /* Show a clear sample board if local storage is unavailable or invalid. */ }
  return demoState();
}

let state = loadState();
let view = 'active';

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    showToast('Browser storage is full. Clear a few old routines to make space.');
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function daysAway(due) {
  return Math.round((new Date(`${due}T12:00:00`) - new Date(`${todayIso()}T12:00:00`)) / 86400000);
}

function dayLabel(due) {
  const days = daysAway(due);
  if (days < 0) return `${Math.abs(days)} day${days === -1 ? '' : 's'} overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days <= 6) return `Due in ${days} days`;
  return `Due ${new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${due}T12:00:00`))}`;
}

function showToast(message) {
  const node = $('toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => node.classList.remove('show'), 2500);
}

function activeTasks() {
  const query = $('search').value.trim().toLowerCase();
  return state.tasks.filter((task) => !query || `${task.title} ${task.room} ${task.repeat}`.toLowerCase().includes(query));
}

function visibleTasks() {
  const items = activeTasks();
  if (view === 'due') return items.filter((task) => daysAway(task.due) <= 7).sort((a, b) => a.due.localeCompare(b.due));
  if (view === 'done') return state.history.filter((task) => !$('search').value.trim() || `${task.title} ${task.room}`.toLowerCase().includes($('search').value.trim().toLowerCase())).slice().sort((a, b) => b.date.localeCompare(a.date));
  return items.slice().sort((a, b) => a.due.localeCompare(b.due) || a.title.localeCompare(b.title));
}

function renderTasks() {
  const tasks = visibleTasks();
  $('task-list').innerHTML = tasks.map((task) => {
    if (view === 'done') {
      return `<article class="task-card"><span class="task-icon-cell" style="background:#e9f0e8;color:#69866e">✓</span><div class="task-main"><h3>${escapeHtml(task.title)}</h3><p>${escapeHtml(task.room)} · Completed</p></div><span class="task-due"><b>${new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${task.date}T12:00:00`))}</b></span></article>`;
    }
    const style = ROOM_STYLE[task.room] || ROOM_STYLE.General;
    const days = daysAway(task.due);
    const dueClass = days < 0 ? 'overdue' : days <= 3 ? 'soon' : '';
    return `<article class="task-card"><span class="task-icon-cell" style="background:${style.bg};color:${style.ink}">${escapeHtml(task.icon || style.icon)}</span><div class="task-main"><h3>${escapeHtml(task.title)}</h3><p>${escapeHtml(task.room)} · ${escapeHtml(task.repeat === 'Never' ? 'One time' : task.repeat)}</p></div><span class="task-due ${dueClass}"><b>${dayLabel(task.due)}</b><small>${new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${task.due}T12:00:00`))}</small></span><button class="task-complete" type="button" data-complete="${escapeHtml(task.id)}">Mark done</button></article>`;
  }).join('');
  $('task-empty').hidden = tasks.length > 0;
  $('active-tab-count').textContent = state.tasks.length;
}

function renderNext() {
  const next = state.tasks.slice().sort((a, b) => a.due.localeCompare(b.due))[0];
  if (!next) {
    $('next-task').innerHTML = '';
    $('next-empty').hidden = false;
    return;
  }
  const style = ROOM_STYLE[next.room] || ROOM_STYLE.General;
  $('next-empty').hidden = true;
  $('next-task').innerHTML = `<span class="next-task-visual" style="background:${style.bg};color:${style.ink}">${escapeHtml(next.icon || style.icon)}</span><span class="next-task-content"><b>${escapeHtml(next.title)}</b><small>${escapeHtml(next.room)} · ${escapeHtml(next.repeat === 'Never' ? 'One time' : next.repeat)}</small></span><span class="next-date">${dayLabel(next.due)}</span><button class="next-done" type="button" data-complete="${escapeHtml(next.id)}">Mark done</button>`;
}

function renderHistory() {
  const entries = state.history.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  $('history-list').innerHTML = entries.map((item) => `<div class="history-item"><span class="history-check">✓</span><span class="history-copy"><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.room)} · ${item.date === todayIso() ? 'Today' : new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${item.date}T12:00:00`))}</small></span></div>`).join('');
  $('history-empty').hidden = entries.length > 0;
}

function render() {
  const now = new Date();
  const month = now.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });
  const monthKey = todayIso().slice(0, 7);
  const doneThisMonth = state.history.filter((item) => item.date.startsWith(monthKey)).length;
  const dueThisWeek = state.tasks.filter((task) => daysAway(task.due) <= 7).length;
  $('today-date').textContent = new Intl.DateTimeFormat('en-NG', { weekday: 'long', day: 'numeric', month: 'long' }).format(now).toLocaleUpperCase();
  $('month-label').textContent = month.toLocaleUpperCase();
  $('active-count').textContent = state.tasks.length;
  $('week-count').textContent = dueThisWeek;
  $('done-count').textContent = doneThisMonth;
  $('month-done').textContent = doneThisMonth;
  document.querySelectorAll('.tab').forEach((button) => button.classList.toggle('active', button.dataset.view === view));
  renderNext();
  renderTasks();
  renderHistory();
}

function openTaskDialog() {
  $('task-form').reset();
  $('task-due').value = todayIso();
  const dialog = $('task-dialog');
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  $('task-title').focus();
}

function closeDialog(dialog) {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

function recurringDate(due, repeat) {
  const date = new Date(`${due}T12:00:00`);
  const day = date.getDate();
  if (repeat === 'Weekly') date.setDate(day + 7);
  else if (repeat === 'Monthly') {
    date.setDate(1);
    date.setMonth(date.getMonth() + 1);
    const maxDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(day, maxDay));
  } else if (repeat === 'Quarterly') {
    date.setDate(1);
    date.setMonth(date.getMonth() + 3);
    const maxDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(day, maxDay));
  } else if (repeat === 'Yearly') {
    const month = date.getMonth();
    date.setDate(1);
    date.setFullYear(date.getFullYear() + 1);
    date.setMonth(month);
    const maxDay = new Date(date.getFullYear(), month + 1, 0).getDate();
    date.setDate(Math.min(day, maxDay));
  }
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function addTask(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = String(form.get('title') || '').trim();
  const room = String(form.get('room') || 'General');
  const repeat = String(form.get('repeat') || 'Never');
  const due = String(form.get('due') || '');
  if (!title || title.length > 64 || !Object.hasOwn(ROOM_STYLE, room) || !['Never', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'].includes(repeat) || !/^\d{4}-\d{2}-\d{2}$/.test(due)) return;
  const style = ROOM_STYLE[room] || ROOM_STYLE.General;
  state.tasks.push({ id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, room, repeat, due, added: Date.now(), icon: style.icon });
  save();
  render();
  closeDialog($('task-dialog'));
  showToast('A new routine is on your board.');
}

function markDone(id) {
  const task = state.tasks.find((entry) => String(entry.id) === id);
  if (!task) return;
  state.history.unshift({ id: `history-${Date.now()}`, title: task.title, room: task.room, date: todayIso() });
  state.history = state.history.slice(0, 60);
  if (task.repeat === 'Never') state.tasks = state.tasks.filter((entry) => String(entry.id) !== id);
  else task.due = recurringDate(task.due < todayIso() ? todayIso() : task.due, task.repeat);
  save();
  render();
  showToast(task.repeat === 'Never' ? 'One small job, taken care of.' : `Done for now. Next time: ${dayLabel(task.due)}.`);
}

function bindEvents() {
  [$('add-task-top'), $('add-task-main'), $('mobile-add')].forEach((button) => button.addEventListener('click', openTaskDialog));
  $('task-form').addEventListener('submit', addTask);
  $('search').addEventListener('input', renderTasks);
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
  $('task-dialog').addEventListener('click', (event) => { if (event.target === $('task-dialog')) closeDialog($('task-dialog')); });
  document.querySelector('.tabs').addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    view = button.dataset.view;
    render();
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-complete]');
    if (button) markDone(button.dataset.complete);
  });
}

bindEvents();
render();
