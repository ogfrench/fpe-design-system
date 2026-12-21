const doc = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const themeLabel = document.querySelector('#theme-label');
const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
const toast = document.querySelector('#toast');
const applyTheme = (theme) => {
  const value = theme === 'light' ? 'light' : 'dark';
  doc.dataset.theme = value;
  doc.classList.toggle('dark', value === 'dark');
  themeLabel.textContent = value === 'dark' ? 'Light' : 'Dark';
  themeButton.setAttribute('aria-label', `Switch to ${value === 'dark' ? 'light' : 'dark'} theme`);
};
try { applyTheme(localStorage.getItem('fpe-theme') || 'dark'); }
catch { applyTheme('dark'); }
themeButton.addEventListener('click', () => {
  const next = doc.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('fpe-theme', next); } catch {}
});
const setMenu = (open) => {
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('nav-open', open);
};
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  setMenu(opening);
  if (opening) nav.querySelector('a')?.focus();
});
nav.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link || menuButton.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  const target = document.getElementById(link.hash.slice(1));
  target?.focus({ preventScroll: true });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));
let toastTimer;
const announce = (message) => {
  toast.hidden = false;
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
};
document.querySelectorAll('[data-copy-target]').forEach((button) => {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) return;
    const content = target.textContent;
    try {
      await navigator.clipboard.writeText(content);
      announce('Command copied to clipboard');
    } catch { announce('Clipboard unavailable. Select the command to copy it.'); }
  });
});
for (const [id, label] of [['demo-action', 'Primary action'], ['demo-secondary', 'Secondary action'], ['demo-text', 'Text action']]) {
  document.getElementById(id).addEventListener('click', () => {
    document.querySelector('#demo-feedback').textContent = label + ' confirmed.';
  });
}

document.querySelector('#preview-action').addEventListener('click', () => {
  document.querySelector('#preview-response').textContent = 'Demo project action confirmed. No data was submitted.';
});

const materialImage = document.querySelector('#material-image');
const materialName = document.querySelector('#material-name');
const materialDescription = document.querySelector('#material-description');
const materialDownload = document.querySelector('#material-download');
const materialOptions = [...document.querySelectorAll('.material-option')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionGrid = document.getElementById('motion-examples');
document.getElementById('play-motion').addEventListener('click', () => {
  motionGrid.classList.remove('is-playing');
  if (reducedMotion.matches) {
    announce('Reduced motion is enabled.');
    return;
  }
  void motionGrid.offsetWidth;
  motionGrid.classList.add('is-playing');
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) motionGrid.classList.remove('is-playing');
});
let materialRequest = 0;
materialOptions.forEach(button => button.addEventListener('click', async () => {
  const request = ++materialRequest;
  const next = new Image();
  next.src = button.dataset.art;
  try {
    await next.decode();
  } catch {
    if (request === materialRequest) announce('Artwork unavailable. Please try another material.');
    return;
  }
  if (request !== materialRequest) return;
  materialImage.src = next.src;
  materialImage.alt = button.dataset.name + ' material artwork';
  materialName.textContent = button.dataset.name;
  materialDescription.textContent = button.dataset.description;
  materialDownload.href = button.dataset.mark;
  materialDownload.download = button.dataset.filename;
  materialDownload.setAttribute('aria-label', 'Download monogram: ' + button.dataset.name + ' (PNG)');
  materialOptions.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  if (!reducedMotion.matches && materialImage.animate) materialImage.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
}));
const header = document.querySelector('.site-header');
let lastY = Math.max(0, scrollY);
let direction = 0;
let travel = 0;
addEventListener('scroll', () => {
  const y = Math.max(0, scrollY);
  const delta = y - lastY;
  lastY = y;
  if (!delta) return;
  if (Math.sign(delta) !== direction) { direction = Math.sign(delta); travel = 0; }
  travel += Math.abs(delta);
  if (y < 70 || header.matches(':focus-within') || menuButton.getAttribute('aria-expanded') === 'true') header.classList.remove('is-hidden');
  else if (direction > 0 && travel > 32) header.classList.add('is-hidden');
  else if (direction < 0 && travel > 14) header.classList.remove('is-hidden');
}, { passive: true });
header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
header.addEventListener('focusout', (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
