(() => {
  const hero = document.querySelector('.midnight-hero');
  const story = document.querySelector('.midnight-gallery');
  const guide = story.querySelector('.chapter-guide');
  const chapters = [...story.querySelectorAll('.story-chapter')];
  const links = [...guide.querySelectorAll('nav a')];
  const reveals = [...story.querySelectorAll('[data-reveal]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let activeChapter = -1;
  let frameRequested = false;
  const walkthrough = document.querySelector('#walkthrough');
  const unlock = hero.querySelector('.midnight-nav-link');
  unlock.setAttribute('aria-expanded', 'false');

  function revealWalkthrough() {
    walkthrough.hidden = false;
    unlock.setAttribute('aria-expanded', 'true');
    scheduleUpdate();
  }

  unlock.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    revealWalkthrough();
    if (location.hash !== unlock.hash) history.pushState(null, '', unlock.hash);
    story.focus({ preventScroll: true });
    story.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });

  function syncWalkthrough() {
    const target = location.hash;
    if (target === '#quick-start' || target === unlock.hash || links.some(link => link.hash === target)) {
      revealWalkthrough();
      document.getElementById(target.slice(1)).scrollIntoView();
    } else {
      walkthrough.hidden = true;
      unlock.setAttribute('aria-expanded', 'false');
      scheduleUpdate();
    }
  }

  window.addEventListener('popstate', syncWalkthrough);
  syncWalkthrough();

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    story.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: .08 });
    reveals.forEach((element) => observer.observe(element));
  }

  const clamp = (number) => Math.min(1, Math.max(0, number));

  function updateReadingPosition() {
    frameRequested = false;
    if (walkthrough.hidden) {
      hero.style.removeProperty('--cover-offset');
      hero.style.removeProperty('--beam-tilt');
      hero.style.removeProperty('--beam-light');
      return;
    }
    const bounds = story.getBoundingClientRect();
    const marker = Math.max(guide.offsetHeight + 14, innerHeight * .32);
    const progress = clamp((marker - bounds.top) / Math.max(1, bounds.height));
    guide.style.setProperty('--reading-progress', progress.toFixed(3));

    let nextChapter = 0;
    for (const [index, chapter] of chapters.entries()) {
      if (chapter.getBoundingClientRect().top > marker) break;
      nextChapter = index;
    }
    if (nextChapter !== activeChapter) {
      if (activeChapter !== -1) links[activeChapter].removeAttribute('aria-current');
      links[nextChapter].setAttribute('aria-current', 'location');
      activeChapter = nextChapter;
    }

    if (!reducedMotion.matches) {
      const phase = clamp(window.scrollY / Math.max(1, hero.offsetHeight));
      hero.style.setProperty('--cover-offset', `${Math.round(phase * 62)}px`);
      hero.style.setProperty('--beam-tilt', `${(phase * 6).toFixed(2)}deg`);
      hero.style.setProperty('--beam-light', (.15 + phase * .32).toFixed(2));
    }
  }

  function scheduleUpdate() {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(updateReadingPosition);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  reducedMotion.addEventListener('change', scheduleUpdate);
  scheduleUpdate();
})();

(() => {
  const viewer = document.querySelector('.screenshot-viewer');
  if (typeof viewer.showModal !== 'function') return;

  let opener;
  let pendingImage;

  for (const link of document.querySelectorAll('.screenshot-zoom')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', async (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      viewer.replaceChildren();

      // A reused img can keep painting its old source while the new one decodes.
      const image = new Image();
      pendingImage = image;
      image.alt = link.previousElementSibling.alt;
      image.src = link.href;
      viewer.showModal();

      try {
        await image.decode();
      } catch {
        if (pendingImage === image && viewer.open) viewer.close();
        return;
      }
      if (pendingImage === image && viewer.open) viewer.append(image);
    });
  }

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    pendingImage = undefined;
    viewer.replaceChildren();
    opener.focus({ preventScroll: true });
  });
})();
