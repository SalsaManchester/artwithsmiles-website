// Header: solid background once the page is scrolled
const nav = document.querySelector('nav');
const onScroll = () => {
  const scrolled = window.scrollY > 10;
  for (const c of ['bg-white/80', 'backdrop-blur-md', 'shadow-sm', 'py-2']) nav.classList.toggle(c, scrolled);
  for (const c of ['bg-transparent', 'py-4']) nav.classList.toggle(c, !scrolled);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('mobile-menu');
const openIcon = toggle.innerHTML;
const closeIcon = openIcon.replace(/(<svg[^>]*>)[\s\S]*(<\/svg>)/, '$1<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>$2');
toggle.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  toggle.setAttribute('aria-expanded', String(!menu.hidden));
  toggle.innerHTML = menu.hidden ? openIcon : closeIcon;
});

// Tabs (Get Involved page)
const tabs = [...document.querySelectorAll('[role=tab]')];
const selectTab = (tab) => {
  for (const t of tabs) {
    const on = t === tab;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    t.dataset.state = panel.dataset.state = on ? 'active' : 'inactive';
    panel.hidden = !on;
  }
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});
if (tabs.length) selectTab(tabs[0]);

// Fade elements in as they come into view
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const from = { up: 'translateY(20px)', left: 'translateX(-20px)', right: 'translateX(20px)', scale: 'scale(.9)', pop: 'scale(0)' };
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      const siblings = [...target.parentElement.children].filter((el) => el.dataset.revealed || el.dataset.reveal);
      const kind = target.dataset.reveal;
      const delay = siblings.indexOf(target) * 100 + (kind === 'pop' ? 400 : 0);
      target.animate([{ opacity: 0, transform: from[kind] }, { opacity: 1, transform: 'none' }], { duration: 500, delay, easing: 'ease-out', fill: 'backwards' });
      target.dataset.revealed = kind;
      target.removeAttribute('data-reveal');
    }
  });
  document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));
}

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
