(() => {
  const hero = document.querySelector('.midnight-hero');
  const story = document.querySelector('.midnight-gallery');
  const guide = story.querySelector('.chapter-guide');
  const chapters = [...story.querySelectorAll('.story-chapter')];
  const links = [...guide.querySelectorAll('nav a')];
  const indicator = guide.querySelector('.chapter-indicator');
  const home = hero.querySelector('.midnight-wordmark');
  const skip = document.querySelector('.skip-link');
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

  for (const link of [skip, unlock, home, ...links]) {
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
    }
    if (walkthrough.hidden) return;
    const marker = Math.max(guide.offsetHeight + 14, innerHeight * .32);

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

  const shots = [...document.querySelectorAll('.screenshot-zoom')];
  let selected;
  function showShot(index) {
    selected = (index + shots.length) % shots.length;
    const link = shots[selected];
    const thumb = link.previousElementSibling;
    const frame = viewer.querySelector('.screenshot-frame');
    const image = new Image();
    image.alt = thumb.alt;
    image.src = link.href;
    const sizeFrame = () => {
      if (frame.firstElementChild !== image) return;
      const ratio = image.naturalWidth / image.naturalHeight;
      frame.style.aspectRatio = String(ratio);
      frame.style.setProperty('--preview-width', (74 * ratio) + 'dvh');
      frame.style.setProperty('--preview-native-width', image.naturalWidth + 'px');
    };
    image.addEventListener('load', sizeFrame);
    image.addEventListener('error', () => { image.alt = 'Couldn’t load the screenshot. Close the viewer and try again.'; });
    frame.replaceChildren(image);
    if (image.naturalWidth) sizeFrame();
    viewer.querySelector('.viewer-caption').textContent = (selected + 1) + ' / ' + shots.length + ' · ' + thumb.alt;
  }

  function control(label, text, action, className) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', label);
    button.textContent = text;
    button.addEventListener('click', action);
    return button;
  }
  for (const [index, link] of shots.entries()) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (viewer.open) return;
      opener = link;
      const frame = document.createElement('div');
      frame.className = 'screenshot-frame';
      frame.style.aspectRatio = '16 / 9';
      const bar = document.createElement('div');
      bar.className = 'viewer-bar';
      const caption = document.createElement('span');
      caption.className = 'viewer-caption';
      caption.setAttribute('aria-live', 'polite');
      const dismiss = control('Close screenshot', '×', closePreview, 'screenshot-dismiss');
      bar.append(control('Previous screenshot', '←', () => showShot(selected - 1), 'viewer-step'), caption,
        control('Next screenshot', '→', () => showShot(selected + 1), 'viewer-step'));
      viewer.replaceChildren(frame, bar, dismiss);
      showShot(index);
      viewer.showModal();
      dismiss.focus({ preventScroll: true });
      if (!reducedMotion.matches && frame.animate) opening = frame.animate([
        { transform: fromCard(frame, link), opacity: .75 }, { transform: 'none', opacity: 1 }
      ], { duration: 230, easing: 'ease-out' });
    });
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showShot(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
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

(() => {
  const toggle = document.querySelector('#sync-toggle');
  if (!toggle) return;
  const demo = toggle.closest('.sync-example');
  const state = demo.querySelector('#sync-state');
  const clocks = demo.querySelectorAll('time');
  const frames = demo.querySelectorAll('.film-count');
  const duration = 6000;
  let elapsed = 0;
  let started;
  let frame;
  function render() {
    const seconds = Math.floor(elapsed / 1000);
    for (const frame of frames) frame.textContent = Math.max(1, 5 - seconds);
    demo.toggleAttribute('data-film-started', seconds >= 5);
    for (const clock of clocks) clock.textContent = '0:' + String(seconds).padStart(2, '0');
    demo.style.setProperty('--sweep', (elapsed % 1000 / 1000) + 'turn');
  }
  function pause() {
    cancelAnimationFrame(frame);
    started = undefined;
    toggle.textContent = elapsed >= duration ? 'Replay demo' : 'Play demo';
    state.textContent = elapsed >= duration ? 'Both screens finished' : 'Both screens paused';
  }
  function tick(now) {
    elapsed = Math.min(now - started, duration);
    render();
    if (elapsed >= duration) pause();
    else frame = requestAnimationFrame(tick);
  }
  demo.classList.add('demo-ready');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (started !== undefined) return pause();
    if (elapsed >= duration) elapsed = 0;
    started = performance.now() - elapsed;
    toggle.textContent = 'Pause demo';
    state.textContent = 'Both screens playing';
    frame = requestAnimationFrame(tick);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && started !== undefined) pause(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting && started !== undefined) pause();
  }).observe(demo);
})();


(() => {
  const replay = document.querySelector('.invite-replay');
  if (!replay) return;
  const scene = document.querySelector('.invite-scene');
  const status = replay.nextElementSibling;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  scene.querySelector('.third-window').addEventListener('animationend', () => {
    status.textContent = 'Amir and Rowan joined from their browsers.';
  });
  replay.hidden = false;
  replay.addEventListener('click', () => {
    status.textContent = '';
    scene.classList.remove('is-replaying');
    // Flush the reset so a second click restarts the lighting sequence.
    void scene.offsetWidth;
    scene.classList.add('is-replaying');
    if (reducedMotion.matches) status.textContent = 'Amir and Rowan joined from their browsers.';
  });
})();
