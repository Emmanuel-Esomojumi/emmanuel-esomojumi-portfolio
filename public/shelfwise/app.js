const STORAGE_KEY = 'shelfwise-v1';
const CATEGORY_STYLE = {
  Produce: { icon: '✳', bg: '#e9eedf', color: '#69825d' },
  Dairy: { icon: '◒', bg: '#e9eef0', color: '#66818a' },
  Bakery: { icon: '⌂', bg: '#f2e8d9', color: '#a77b54' },
  Pantry: { icon: '✣', bg: '#eee9d9', color: '#8f8058' },
  Other: { icon: '·', bg: '#ecece6', color: '#808779' },
};
const $ = (id) => document.getElementById(id);

function isoDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function dateFromNow(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return isoDate(date);
}

function demoItems() {
  return [
    ['Spinach', '1 bunch', 'Produce', 0, '✿'],
    ['Ripe avocado', '2 pieces', 'Produce', 1, '◒'],
    ['Fresh milk', '1 litre', 'Dairy', 2, '◒'],
    ['Sourdough bread', '1 loaf', 'Bakery', 3, '⌂'],
    ['Free-range eggs', '6 pieces', 'Dairy', 6, '◯'],
    ['Brown rice', '1.5 kg', 'Pantry', 47, '✣'],
    ['Sweet potatoes', '4 pieces', 'Produce', 9, '✳'],
    ['Ground coffee', '250 g', 'Pantry', 30, '◉'],
  ].map(([name, quantity, category, days, icon], index) => ({
    id: `demo-${index + 1}`,
    name,
    quantity,
    category,
    expiry: dateFromNow(days),
    icon,
    demo: true,
    added: Date.now() - index * 1000,
  }));
}

function demoList() {
  return [
    { id: 'list-1', name: 'Oats', done: false, demo: true },
    { id: 'list-2', name: 'Olive oil', done: false, demo: true },
    { id: 'list-3', name: 'Lemons', done: true, demo: true },
  ];
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.items) && Array.isArray(stored.shopping)) return stored;
  } catch { /* Use the sample view if browser storage is unavailable or invalid. */ }
  return { items: demoItems(), shopping: demoList() };
}

let state = loadState();
let activeFilter = 'All';

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    showToast('Browser storage is full. Remove an item to make space.');
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function daysUntil(value) {
  const today = new Date(`${isoDate()}T12:00:00`);
  const target = new Date(`${value}T12:00:00`);
  return Math.round((target - today) / 86400000);
}

function expiryText(value) {
  const days = daysUntil(value);
  if (days < 0) return `Past date · ${Math.abs(days)}d ago`;
  if (days === 0) return 'Best before today';
  if (days === 1) return 'Best before tomorrow';
  return `Best before ${new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'short' }).format(new Date(`${value}T12:00:00`))}`;
}

function expiryClass(value) {
  const days = daysUntil(value);
  if (days < 0) return 'expired';
  if (days <= 3) return 'soon';
  return 'safe';
}

function showToast(message) {
  const node = $('toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => node.classList.remove('show'), 2500);
}

function itemOrder(a, b) {
  if ($('sort').value === 'name') return a.name.localeCompare(b.name);
  if ($('sort').value === 'newest') return Number(b.added || 0) - Number(a.added || 0);
  return a.expiry.localeCompare(b.expiry) || a.name.localeCompare(b.name);
}

function visibleItems() {
  const search = $('search').value.trim().toLowerCase();
  return state.items.filter((item) => activeFilter === 'All' || item.category === activeFilter)
    .filter((item) => !search || `${item.name} ${item.category} ${item.quantity}`.toLowerCase().includes(search))
    .slice().sort(itemOrder);
}

function renderPantry() {
  const entries = visibleItems();
  $('pantry-grid').innerHTML = entries.map((item) => {
    const style = CATEGORY_STYLE[item.category] || CATEGORY_STYLE.Other;
    return `<article class="pantry-card"><div class="pantry-food-icon" style="background:${style.bg};color:${style.color}">${escapeHtml(item.icon || style.icon)}</div><div class="pantry-info"><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.quantity)} · ${escapeHtml(item.category)}</p><div class="pantry-meta"><span class="date-pill ${expiryClass(item.expiry)}">${expiryText(item.expiry)}</span><button class="use-button" type="button" data-use="${escapeHtml(item.id)}" aria-label="Mark ${escapeHtml(item.name)} as used">Used it</button></div></div></article>`;
  }).join('');
  $('pantry-empty').hidden = entries.length > 0;
  $('all-filter-count').textContent = state.items.length;
}

function renderSoon() {
  const soon = state.items.filter((item) => daysUntil(item.expiry) <= 3).sort((a, b) => a.expiry.localeCompare(b.expiry)).slice(0, 3);
  $('soon-list').innerHTML = soon.map((item) => {
    const style = CATEGORY_STYLE[item.category] || CATEGORY_STYLE.Other;
    const days = daysUntil(item.expiry);
    const label = days < 0 ? 'Check this item' : days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `${days} days`;
    return `<article class="soon-card"><span class="food-icon" style="background:${style.bg};color:${style.color}">${escapeHtml(item.icon || style.icon)}</span><span class="food-meta"><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.quantity)} · ${escapeHtml(item.category)}</small></span><span class="soon-badge">${label}</span></article>`;
  }).join('');
  $('soon-empty').hidden = soon.length > 0;
}

function renderShopping() {
  const pending = state.shopping.filter((item) => !item.done).length;
  $('nav-list-count').textContent = pending;
  $('list-count').textContent = pending;
  $('shopping-items').innerHTML = state.shopping.map((item) => `<div class="shopping-row${item.done ? ' done' : ''}"><input type="checkbox" data-check="${escapeHtml(item.id)}" ${item.done ? 'checked' : ''} aria-label="Mark ${escapeHtml(item.name)} ${item.done ? 'not done' : 'done'}"><span>${escapeHtml(item.name)}</span><button class="shopping-delete" type="button" data-remove-list="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}">×</button></div>`).join('');
  $('shopping-empty').hidden = state.shopping.length > 0;
  $('clear-completed').hidden = !state.shopping.some((item) => item.done);
}

function render() {
  $('item-count').textContent = state.items.length;
  $('soon-count').textContent = state.items.filter((item) => daysUntil(item.expiry) <= 3).length;
  document.querySelectorAll('.filter').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === activeFilter);
    if (button.dataset.filter !== 'All') {
      const amount = state.items.filter((item) => item.category === button.dataset.filter).length;
      button.innerHTML = `${button.dataset.filter}${amount ? ` <span>${amount}</span>` : ''}`;
    }
  });
  renderSoon();
  renderPantry();
  renderShopping();
}

function openItemDialog() {
  $('item-form').reset();
  $('item-expiry').value = dateFromNow(7);
  const dialog = $('item-dialog');
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  $('item-name').focus();
}

function closeDialog(dialog) {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

function addPantryItem(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name') || '').trim();
  const quantity = String(data.get('quantity') || '').trim();
  const category = String(data.get('category') || 'Other');
  const expiry = String(data.get('expiry') || '');
  if (!name || name.length > 60 || !quantity || quantity.length > 28 || !Object.hasOwn(CATEGORY_STYLE, category) || !/^\d{4}-\d{2}-\d{2}$/.test(expiry)) return;
  const style = CATEGORY_STYLE[category] || CATEGORY_STYLE.Other;
  state.items.push({ id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, quantity, category, expiry, icon: style.icon, demo: false, added: Date.now() });
  save();
  render();
  closeDialog($('item-dialog'));
  showToast(`${name} added to your pantry.`);
}

function addShoppingItem(event) {
  event.preventDefault();
  const name = $('shopping-input').value.trim();
  if (!name || name.length > 60) return;
  state.shopping.push({ id: `list-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, done: false, demo: false });
  save();
  $('shopping-form').reset();
  renderShopping();
  showToast('Added to your little list.');
}

function markUsed(id) {
  const item = state.items.find((entry) => String(entry.id) === id);
  if (!item) return;
  state.items = state.items.filter((entry) => String(entry.id) !== id);
  save();
  render();
  showToast(`${item.name} marked as used. Nice work.`);
}

function bindEvents() {
  [$('add-item-top'), $('add-item-main'), $('mobile-add')].forEach((button) => button.addEventListener('click', openItemDialog));
  $('item-form').addEventListener('submit', addPantryItem);
  $('shopping-form').addEventListener('submit', addShoppingItem);
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
  $('item-dialog').addEventListener('click', (event) => { if (event.target === $('item-dialog')) closeDialog($('item-dialog')); });
  $('search').addEventListener('input', renderPantry);
  $('sort').addEventListener('change', renderPantry);
  document.querySelector('.filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    activeFilter = button.dataset.filter;
    render();
  });
  $('pantry-grid').addEventListener('click', (event) => {
    const button = event.target.closest('[data-use]');
    if (button) markUsed(button.dataset.use);
  });
  $('shopping-items').addEventListener('change', (event) => {
    const input = event.target.closest('[data-check]');
    if (!input) return;
    const item = state.shopping.find((entry) => String(entry.id) === input.dataset.check);
    if (item) item.done = input.checked;
    save();
    renderShopping();
  });
  $('shopping-items').addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-list]');
    if (!button) return;
    state.shopping = state.shopping.filter((item) => String(item.id) !== button.dataset.removeList);
    save();
    renderShopping();
  });
  $('clear-completed').addEventListener('click', () => {
    state.shopping = state.shopping.filter((item) => !item.done);
    save();
    renderShopping();
    showToast('Done items cleared.');
  });
}

bindEvents();
render();
