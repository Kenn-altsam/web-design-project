/* Progressive enhancement: the pages and navigation also work without JavaScript. */
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menuButton && navigation) {
  menuButton.hidden = false;
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  });
}

/* Each filter button updates its pressed state and the matching content cards. */
document.querySelectorAll('[data-filter-group]').forEach((group) => {
  group.hidden = false;
  const type = group.dataset.filterGroup;
  const items = [...document.querySelectorAll(`[data-${type}]`)];
  const result = document.querySelector('[data-filter-result]');
  function applyFilter(value) {
    let count = 0;
    items.forEach((item) => {
      const matches = value === 'all' || item.dataset[type] === value || item.dataset[type] === 'all';
      item.hidden = !matches;
      if (matches) count += 1;
    });
    group.querySelectorAll('[data-filter]').forEach((button) => {
      const selected = button.dataset.filter === value;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (result) result.textContent = type === 'category' ? `${count} places to explore` : `${count} ideas for your visit`;
  }
  group.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (button && group.contains(button)) applyFilter(button.dataset.filter);
  });
  const requested = new URLSearchParams(location.search).get(type);
  if ([...group.querySelectorAll('[data-filter]')].some((button) => button.dataset.filter === requested)) {
    applyFilter(requested);
  }
});

/* The itinerary is fully local: there are no forms, accounts or network requests. */
const dayPicker = document.querySelector('.day-picker');
if (dayPicker) {
  dayPicker.hidden = false;
  dayPicker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-days]');
    if (!button) return;
    const days = Number(button.dataset.days);
    document.querySelectorAll('[data-day]').forEach((day) => { day.hidden = Number(day.dataset.day) > days; });
    dayPicker.querySelectorAll('button').forEach((option) => {
      const selected = option === button;
      option.classList.toggle('active', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    const status = document.querySelector('#itinerary-status');
    if (status) status.textContent = `A suggested ${days}-day visit`;
  });
  const printButton = document.querySelector('.print-plan');
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener('click', () => window.print());
  }
}

/* Show the "back to top" button after the visitor scrolls down. */
const toTop = document.querySelector('.to-top');
if (toTop) {
  const update = () => { toTop.hidden = window.scrollY < 400; };
  window.addEventListener('scroll', update, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
  update();
}

/* Dark mode switch; the choice is remembered in this browser. */
const themeButton = document.querySelector('.theme-toggle');
if (themeButton) {
  const root = document.documentElement;
  const show = () => {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.textContent = dark ? '☀️' : '🌙';
  };
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    show();
  });
  show();
}
