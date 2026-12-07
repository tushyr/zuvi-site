const mobile = matchMedia('(max-width: 600px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const track = document.querySelector('.screening-mobile-track');
const control = document.querySelector('.screening-mobile-steps');
const root = document.documentElement;
const saved = root.hasAttribute('data-screening-mobile-reload')
  ? JSON.parse(root.dataset.screeningMobileReload) : null;
const buttons = Array.from(control.querySelectorAll('button'));

control.querySelectorAll('button:disabled').forEach(button => { button.disabled = false; });

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    destination = index;
    selectStep(index);
    track.scrollTo({left: track.clientWidth * index, behavior: reduced.matches ? 'instant' : 'smooth'});
  });
});

function selectStep(index) {
  control.dataset.selection = index;
  buttons.forEach((button, i) => {
    if (i === index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

let frame;
let destination;
function syncStep() {
  if (frame || !track.clientWidth) return;
  frame = requestAnimationFrame(() => {
    frame = undefined;
    if (!track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (destination === undefined || destination === index) {
      selectStep(index);
      if (Math.abs(track.scrollLeft - index * track.clientWidth) < 2) destination = undefined;
    }
  });
}

track.addEventListener('scroll', syncStep, {passive: true});
track.addEventListener('scrollend', () => {
  destination = undefined;
  syncStep();
});
track.addEventListener('pointerdown', () => { destination = undefined; }, {passive: true});
new ResizeObserver(syncStep).observe(track);

window.addEventListener('pagehide', () => {
  if (!mobile.matches) return;
  try {
    sessionStorage.setItem('zuvi-screening-mobile-position', JSON.stringify({
      top: scrollY,
      step: Math.round(track.scrollLeft / track.clientWidth),
      spread: Number(document.querySelector('.screening-book-chapters').dataset.selection || 0)
    }));
  } catch {}
});

if (saved) {
  selectStep(saved.step);
  track.scrollTo({left: track.clientWidth * saved.step, behavior: 'instant'});
  window.addEventListener('pageshow', async () => {
    await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 230))]);
    scrollTo({top: saved.top, behavior: 'instant'});
    root.removeAttribute('data-screening-mobile-reload');
    history.scrollRestoration = 'auto';
  }, {once: true});
}

if (!saved && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting || !mobile.matches) continue;
      target.dataset.screeningMobileArrived = '';
      observer.unobserve(target);
    }
  }, {threshold: .12});

  document.querySelectorAll('#screening-questions h2, #screening-invite .screening-mat, .screening-signoff').forEach(target => {
    if (target.getBoundingClientRect().top >= innerHeight) observer.observe(target);
  });
}
