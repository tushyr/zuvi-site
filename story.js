(() => {
  const hero = document.querySelector('.midnight-hero');
  const story = document.querySelector('.midnight-gallery');
  const guide = story.querySelector('.chapter-guide');
  const chapters = [...story.querySelectorAll('.story-chapter')];
  const links = [...guide.querySelectorAll('nav a')];
  const indicator = guide.querySelector('.chapter-indicator');
  const home = hero.querySelector('.midnight-wordmark');
  const skip = document.querySelector('.skip-link');
  const footerHome = document.querySelector('#site-footer a[href="#midnight-top"]');
  const reveals = [...document.querySelectorAll('#walkthrough [data-reveal]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let activeChapter = -1;
  let frameRequested = false;
  let returningHome = false;
  const walkthrough = document.querySelector('#walkthrough');
  const unlock = hero.querySelector('.midnight-nav-link');
  const walkthroughHashes = new Set([unlock.hash, '#quick-start', '#system-requirements', ...links.map(link => link.hash)]);
  unlock.setAttribute('aria-expanded', 'false');

  function revealWalkthrough() {
    returningHome = false;
    walkthrough.hidden = false;
    unlock.setAttribute('aria-expanded', 'true');
    scheduleUpdate();
  }

  for (const link of [skip, unlock, home, footerHome, ...links]) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      const behavior = reducedMotion.matches ? 'instant' : 'smooth';
      if (link.hash === home.hash) {
        returningHome = !walkthrough.hidden;
        home.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior });
        scheduleUpdate();
        return;
      }
      revealWalkthrough();
      const target = document.getElementById(link.hash.slice(1));
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior });
    });
  }

  function syncWalkthrough() {
    returningHome = false;
    const target = location.hash;
    if (walkthroughHashes.has(target)) {
      revealWalkthrough();
      document.getElementById(target.slice(1)).scrollIntoView();
    } else {
      walkthrough.hidden = true;
      unlock.setAttribute('aria-expanded', 'false');
      scheduleUpdate();
    }
  }

  window.addEventListener('hashchange', syncWalkthrough);
  // The document stays readable if this script fails to load.
  syncWalkthrough();

  if ('IntersectionObserver' in window) {
    walkthrough.classList.add('motion-ready');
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
    if (returningHome && window.scrollY <= 1) {
      returningHome = false;
      walkthrough.hidden = true;
      unlock.setAttribute('aria-expanded', 'false');
    }
    if (walkthrough.hidden || reducedMotion.matches) {
      hero.style.removeProperty('--cover-offset');
      hero.style.removeProperty('--beam-tilt');
      hero.style.removeProperty('--beam-light');
    }
    if (walkthrough.hidden) return;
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

    const tab = links[activeChapter];
    indicator?.style.setProperty('--tab-x', tab.offsetLeft + 'px');
    indicator?.style.setProperty('--tab-y', (tab.offsetTop + tab.offsetHeight) + 'px');
    indicator?.style.setProperty('--tab-width', tab.offsetWidth + 'px');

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
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      story.style.setProperty('--guide-height', guide.offsetHeight + 'px');
      scheduleUpdate();
    }).observe(guide);
  }
  reducedMotion.addEventListener('change', scheduleUpdate);
  scheduleUpdate();
})();

(() => {
  const viewer = document.querySelector('.screenshot-viewer');
  if (typeof viewer.showModal !== 'function') return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let opener;
  let opening;
  let closing;

  function fromCard(frame, link) {
    const origin = link.getBoundingClientRect();
    const target = frame.getBoundingClientRect();
    const scale = Math.max(.04, origin.width / Math.max(1, target.width));
    const x = origin.left + (origin.width - target.width) / 2 - target.left;
    const y = origin.top + (origin.height - target.height) / 2 - target.top;
    return 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
  }

  function closePreview() {
    if (closing) return;
    const frame = viewer.firstElementChild;
    if (!frame || reducedMotion.matches || typeof frame.animate !== 'function') {
      viewer.close();
      return;
    }
    const current = getComputedStyle(frame);
    const start = { transform: current.transform, opacity: current.opacity };
    opening?.cancel();
    viewer.setAttribute('data-closing', '');
    closing = frame.animate([
      start, { transform: fromCard(frame, opener), opacity: .3 }
    ], { duration: 195, easing: 'cubic-bezier(.4,0,.75,.5)', fill: 'forwards' });
    closing.finished.then(() => viewer.close());
  }

  for (const link of document.querySelectorAll('.screenshot-zoom')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', async event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (viewer.open || document.querySelector('.download-dialog[open]')) return;
      opener = link;
      const thumbnail = link.previousElementSibling;
      const width = Math.max(1, link.offsetWidth);
      const height = Math.max(1, link.offsetHeight);
      const frame = document.createElement('div');
      frame.className = 'screenshot-frame';
      frame.style.aspectRatio = width + ' / ' + height;
      frame.style.setProperty('--preview-width', (92 * width / height) + 'dvh');
      frame.style.setProperty('--preview-native-width', ((thumbnail.naturalWidth || thumbnail.width) * width / Math.max(1, thumbnail.offsetWidth)) + 'px');
      frame.style.backgroundImage = 'url("' + (thumbnail.currentSrc || thumbnail.src) + '")';
      frame.style.backgroundSize = (thumbnail.offsetWidth / width * 100) + '% ' + (thumbnail.offsetHeight / height * 100) + '%';
      const x = link.offsetLeft / Math.max(1, thumbnail.offsetWidth - width) * 100;
      const y = link.offsetTop / Math.max(1, thumbnail.offsetHeight - height) * 100;
      frame.style.backgroundPosition = x + '% ' + y + '%';
      const image = new Image();
      image.alt = thumbnail.alt;
      image.src = link.href;
      const status = document.createElement('p');
      status.className = 'screenshot-status';
      status.setAttribute('role', 'status');
      status.textContent = 'Loading screenshot…';
      const dismiss = document.createElement('button');
      dismiss.type = 'button';
      dismiss.className = 'screenshot-dismiss';
      dismiss.setAttribute('aria-label', 'Close screenshot');
      dismiss.textContent = '×';
      dismiss.addEventListener('click', closePreview);
      frame.append(status);
      viewer.replaceChildren(frame, dismiss);
      viewer.showModal();
      dismiss.focus({ preventScroll: true });

      if (!reducedMotion.matches && typeof frame.animate === 'function') {
        opening = frame.animate([
          { transform: fromCard(frame, link), opacity: .8 },
          { transform: 'none', opacity: 1 }
        ], { duration: 315, easing: 'cubic-bezier(.2,.75,.2,1)' });
      }
      try {
        await image.decode();
      } catch {
        status.textContent = 'Couldn’t load the full screenshot.';
        return;
      }
      if (viewer.open && frame.isConnected && !closing) {
        status.remove();
        frame.append(image);
      }
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) closePreview();
  });
  viewer.addEventListener('cancel', event => {
    event.preventDefault();
    closePreview();
  });
  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    opening?.cancel();
    closing?.cancel();
    opening = closing = undefined;
    viewer.removeAttribute('data-closing');
    viewer.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();

(() => {
  const details = document.querySelector('.troubleshooting');
  if (!details || typeof details.animate !== 'function') return;
  const summary = details.querySelector('summary');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let motion;
  let expanded = details.open;
  summary.addEventListener('click', event => {
    if (reducedMotion.matches && !motion) {
      expanded = !details.open;
      return;
    }
    event.preventDefault();
    const from = details.getBoundingClientRect().height;
    motion?.cancel();
    expanded = !expanded;
    if (expanded) details.open = true;
    details.toggleAttribute('data-closing', !expanded);
    const to = expanded ? details.getBoundingClientRect().height : summary.getBoundingClientRect().height;
    details.style.overflow = 'hidden';
    motion = details.animate({ height: [from + 'px', to + 'px'] }, {
      duration: reducedMotion.matches ? 0 : 220,
      easing: 'cubic-bezier(.25,.7,.25,1)'
    });
    motion.finished.then(() => {
      details.open = expanded;
      details.removeAttribute('data-closing');
      details.style.removeProperty('overflow');
      motion = undefined;
    }, () => {});
  });
})();
