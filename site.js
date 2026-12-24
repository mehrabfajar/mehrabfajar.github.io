// Shared by the homepage and the case study pages
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);

// Menu on small screens
const menu = $('menu');
const burger = menu.querySelector('.burger');
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('nav a, .out a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Highlight one section at a time: the last one that has passed the upper part of the screen
const sections = [...document.querySelectorAll('#links a')]
  .map(link => ({ link, section: $(link.hash.slice(1)) }))
  .filter(s => s.section);
const contact = $('contact');
let active = null;
function markSection() {
  const line = innerHeight * 0.35;
  const passed = sections.filter(s => s.section.getBoundingClientRect().top <= line).pop();
  const next = contact && contact.getBoundingClientRect().top <= innerHeight * 0.5 ? null : passed?.link || null;
  if (next === active) return;
  active?.removeAttribute('aria-current');
  next?.setAttribute('aria-current', 'true');
  active = next;
}
if (sections.length) {
  addEventListener('scroll', markSection, { passive: true });
  addEventListener('resize', markSection);
  markSection();
}

// A soft light follows the pointer across cards
document.querySelectorAll('.card, .node').forEach(card => card.addEventListener('pointermove', e => {
  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', e.clientX - box.left + 'px');
  card.style.setProperty('--y', e.clientY - box.top + 'px');
}));

// Case studies: show tool badges as chips in the site's own style
document.querySelectorAll('.prose img[src*="img.shields.io/badge/"]').forEach(img => {
  const parts = decodeURIComponent(new URL(img.src).pathname.split('/badge/')[1])
    .replaceAll('--', '\u0000').split('-').map(p => p.replaceAll('\u0000', '-').replaceAll('_', ' '));
  const chip = document.createElement('span');
  chip.className = 'badge';
  chip.textContent = parts.slice(0, -1).join(' ').replace(/\.svg$/, '');
  img.replaceWith(chip);
});
document.querySelectorAll('.prose table').forEach(table => {
  const wrap = document.createElement('div');
  wrap.className = 'scroll';
  table.replaceWith(wrap);
  wrap.append(table);
});

// Ease cards in the first time they appear, only those still below the screen
if (!calm) {
  const show = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.classList.add('seen');
      e.target.classList.remove('wait');
      show.unobserve(e.target);
      setTimeout(() => e.target.classList.remove('seen'), 800);
    }
  }, { rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.card, .job > time').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); show.observe(el); }
  });
}

// Wide diagrams keep a readable size on phones and scroll sideways inside their frame.
document.querySelectorAll('.prose img[src$=".svg"]').forEach(image => {
  const frame = () => {
    if (image.naturalWidth < image.naturalHeight * 1.4) return;
    const wrap = document.createElement('div');
    wrap.className = 'scroll diagram';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Diagram, scrolls sideways on small screens');
    image.replaceWith(wrap);
    wrap.append(image);
  };
  if (image.complete) frame();
  else image.addEventListener('load', frame, { once: true });
});
