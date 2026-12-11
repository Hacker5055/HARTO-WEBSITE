const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// A tiny arcade easter egg: SPACE jumps the player cube and gives a retro status ping.
const cube = document.querySelector('.scene-player');
const toast = document.querySelector('.toast');
let toastTimer;
function playPing() {
  if (!cube) return;
  cube.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-32px)' }, { transform: 'translateY(0)' }], { duration: 420, easing: 'steps(5, end)' });
  toast.textContent = 'STORY UNLOCKED! +1 CHAPTER';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1400);
}
document.addEventListener('keydown', event => {
  if (event.code === 'Space' && !['A', 'BUTTON'].includes(document.activeElement?.tagName)) {
    event.preventDefault();
    playPing();
  }
});
cube?.addEventListener('click', playPing);

// Tap the system error to finish loading PLAYER_808's glitched character profile.
const systemCard = document.querySelector('#system-card');
const reloadButton = systemCard?.querySelector('.system-error');
const loadingValue = systemCard?.querySelector('.loading-value');
const loadingLabel = systemCard?.querySelector('.loading-label');
const systemStatus = systemCard?.querySelector('.system-status');
let isLoaded = false;
let isLoading = false;
reloadButton?.addEventListener('click', () => {
  if (isLoading) return;
  if (isLoaded) {
    isLoaded = false;
    systemCard.classList.remove('is-loaded');
    loadingValue.textContent = '87%';
    loadingLabel.textContent = 'جارٍ تحميل الشخصية...';
    systemStatus.textContent = 'OUT OF RANGE';
    reloadButton.innerHTML = '"SYSTEM ERROR: الواقع ممل." <span>⟳</span>';
    reloadButton.setAttribute('aria-label', 'إعادة تحميل الشخصية');
    return;
  }
  isLoading = true;
  systemCard.classList.add('is-loading');
  reloadButton.disabled = true;
  loadingLabel.textContent = 'جارٍ استعادة الإشارة...';
  systemStatus.textContent = 'RECONNECTING';
  const start = performance.now();
  const update = now => {
    const progress = Math.min(100, 87 + Math.round(((now - start) / 900) * 13));
    loadingValue.textContent = `${progress}%`;
    if (progress < 100) requestAnimationFrame(update);
    else {
      isLoaded = true;
      isLoading = false;
      systemCard.classList.remove('is-loading');
      systemCard.classList.add('is-loaded');
      loadingLabel.textContent = 'تم تحميل الشخصية.';
      systemStatus.textContent = 'PLAYER FOUND';
      reloadButton.innerHTML = '"SYSTEM ONLINE: PLAYER_808 FOUND." <span>⟳</span>';
      reloadButton.setAttribute('aria-label', 'إعادة تحميل الشخصية من البداية');
      reloadButton.disabled = false;
    }
  };
  requestAnimationFrame(update);
});
