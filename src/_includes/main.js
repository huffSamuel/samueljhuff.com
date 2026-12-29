const click = 'click';
const modal = document.getElementById('contact-modal');
const openHero = document.getElementById('open-contact-hero');
const openFooter = document.getElementById('open-contact-footer');
const closeBtn = document.getElementById('close-contact-modal');
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

function openModal() {
  statusEl.classList.remove('visible');
  modal.classList.add('open');
  document.getElementById('sender-name').focus();
}

function closeModal() {
  modal.classList.remove('open');
}

openHero?.addEventListener('click', openModal);
openFooter?.addEventListener('click', openModal);
closeBtn?.addEventListener('click', closeModal);

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  const body = new URLSearchParams(new FormData(form));
  body.set('form-name', 'contact');
  let ok = false;
  try {
    ok = (await fetch('/', { method: 'POST', body })).ok;
  } catch {}
  statusEl.textContent = ok
    ? 'Message sent!'
    : "Couldn't send. Please try again.";
  statusEl.classList.add('visible');
  if (ok) {
    form.reset();
  }
});

const themeToggle = document.getElementById('theme-toggle');
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  themeToggle.setAttribute(
    'aria-checked',
    theme === 'light' ? 'true' : 'false'
  );
}

const lightMedia = window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: light)')
  : null;
let hasManualTheme = false;

try {
  const savedTheme = localStorage.getItem('gruvbox-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    hasManualTheme = true;
    applyTheme(savedTheme);
  } else {
    applyTheme(lightMedia && lightMedia.matches ? 'light' : 'dark');
  }
} catch (err) {
  applyTheme(lightMedia && lightMedia.matches ? 'light' : 'dark');
}

if (lightMedia && lightMedia.addEventListener) {
  lightMedia.addEventListener('change', e => {
    if (!hasManualTheme) {
      applyTheme(e.matches ? 'light' : 'dark');
    }
  });
}

themeToggle.addEventListener('click', () => {
  const isLight = rootEl.getAttribute('data-theme') === 'light';
  const nextTheme = isLight ? 'dark' : 'light';
  applyTheme(nextTheme);
  try {
    localStorage.setItem('gruvbox-theme', nextTheme);
  } catch (err) {}
});

var navToggle = document.getElementById('nav-toggle');
var navOverlay = document.getElementById('nav-overlay');

if (navToggle && navOverlay) {
  var navLinks = navOverlay.querySelectorAll('a');
  var scrollPosition = 0;

  function lockPageScroll() {
    if (document.body.classList.contains('scroll-lock')) {
      return;
    }

    scrollPosition = window.scrollY || document.documentElement.scrollTop;
    document.body.classList.add('scroll-lock');
    document.body.style.overflow = 'hidden';
  }

  function unlockPageScroll() {
    if (!document.body.classList.contains('scroll-lock')) {
      return;
    }

    document.body.classList.remove('scroll-lock');
    document.body.style.overflow = '';
    const root = document.documentElement;
    const scrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollPosition);
    root.style.scrollBehavior = scrollBehavior;
  }

  function toggleMenu() {
    const isOpen = !navToggle.classList.contains('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    if (isOpen) {
      lockPageScroll();
    } else {
      unlockPageScroll();
    }

    navOverlay.classList.toggle('is-open', isOpen);
  }

  navToggle.addEventListener('click', () => {
   toggleMenu();
  });

  navOverlay.querySelectorAll('a').forEach(e => {
    e.addEventListener('click', () => {
      toggleMenu();
    });
  });
} else {
  console.log('Cannot find nav');
}
