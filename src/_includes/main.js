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
  themeToggle.setAttribute('aria-checked', theme === 'light' ? 'true' : 'false');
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
