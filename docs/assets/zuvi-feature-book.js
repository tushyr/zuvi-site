import {onSwipe, swipeBetween} from './zuvi-touch.js';

const section = document.getElementById('screening-invite');
const spread = section?.querySelector('.feature-cluster');

if (spread) {
  const pages = [
    {title: 'Chat & voice', cover: 'chat-and-voice', features: ['chat', 'voice', 'gif', 'reaction']},
    {title: 'Playback', cover: 'playback', features: ['audio', 'captions', 'playback', 'pip']},
    {title: 'Room tools', cover: 'room-tools', features: ['photo', 'color', 'next', 'lock']},
  ];
  const tiles = new Map(Array.from(spread.querySelectorAll('[data-feature]'), tile => [tile.dataset.feature, tile]));
  const desktopMotion = matchMedia('(width > 600px) and (prefers-reduced-motion: no-preference)');
  const mobileMotion = matchMedia('(max-width: 600px) and (prefers-reduced-motion: no-preference)');
  const positions = ['lead', 'wide', 'left', 'right'];
  function createBookNavigation() {
    const bar = document.createElement('nav');
    bar.className = 'screening-book-nav';
    bar.setAttribute('aria-label', 'Photobook spreads');
    bar.innerHTML = `
      <div class="screening-book-chapters"></div>
      <div class="screening-book-arrows">
        <button type="button" data-book-turn="-1" aria-label="Previous spread">←</button>
        <button type="button" data-book-turn="1" aria-label="Next spread">→</button>
      </div>
    `;
    for (const [index, {title}] of pages.entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.bookPage = index;
      button.textContent = title;
      button.setAttribute('aria-controls', 'screening-book-spread');
      bar.querySelector('.screening-book-chapters').append(button);
    }
    section.querySelector('.screening-mat').before(bar);
    return bar;
  }

  const bar = section.querySelector('.screening-book-nav') || createBookNavigation();
  const chapters = bar.querySelector('.screening-book-chapters');
  const buttons = Array.from(bar.querySelectorAll('[data-book-page]'));
  const pageTitle = document.createElement('h3');
  pageTitle.className = 'screening-book-title';
  pageTitle.setAttribute('aria-live', 'polite');
  spread.id = 'screening-book-spread';
  spread.prepend(pageTitle);

  const svgNamespace = 'http://www.w3.org/2000/svg';

  const voiceAvatars = ['mika', 'dev', 'sasha'];

  async function loadCoverArt({cover, features}) {
    const atlas = new Image();
    const filename = cover === 'room-tools' ? cover : cover + '-written';
    atlas.src = new URL('./screening/cover-art/' + filename + '.webp', import.meta.url);
    try { await atlas.decode(); } catch { return; }

    const width = Math.floor(atlas.naturalWidth / 2);
    const height = Math.floor(atlas.naturalHeight / 2);
    features.forEach((id, index) => {
      const art = document.createElementNS(svgNamespace, 'svg');
      const image = document.createElementNS(svgNamespace, 'image');
      art.classList.add('screening-book-cover');
      art.setAttribute('aria-hidden', 'true');
      art.setAttribute('focusable', 'false');
      const x = index % 2 * width;
      const y = Math.floor(index / 2) * height;
      const topInset = index === 1 && cover === 'room-tools' ? 36 : 0;
      art.setAttribute('viewBox', [x + 1, y + 1 + topInset, width - 2, height - 2 - topInset].join(' '));
      art.setAttribute('preserveAspectRatio', index === 1 && cover !== 'room-tools' ? 'xMidYMax slice' : 'xMidYMid slice');
      image.setAttribute('href', atlas.src);
      image.setAttribute('width', atlas.naturalWidth);
      image.setAttribute('height', atlas.naturalHeight);
      art.append(image);
      if (id === 'voice') {
        voiceAvatars.forEach((name, index) => {
          const avatar = document.createElementNS(svgNamespace, 'image');
          avatar.setAttribute('href', new URL('./room-preview/avatars/' + name + '.webp', import.meta.url));
          avatar.setAttribute('x', x + 222 + index * 61);
          avatar.setAttribute('y', y + 358);
          avatar.setAttribute('width', '49');
          avatar.setAttribute('height', '49');
          avatar.style.clipPath = 'circle(50%)';
          art.append(avatar);
        });
      }
      tiles.get(id).querySelector('.feature-tile-visual').append(art);
    });
  }

  if (getComputedStyle(section).getPropertyValue('--screening-cover-art').trim() === 'enabled') {
    for (const page of pages) {
      if (!tiles.get(page.features[0]).querySelector('.screening-book-cover')) loadCoverArt(page);
    }
  }

  let current = -1;
  let turningPage;
  let mobileTurn;

  function turnPage(direction) {
    const leaf = document.createElement('div');
    leaf.className = 'screening-book-turn';
    leaf.dataset.direction = direction > 0 ? 'forward' : 'backward';
    leaf.inert = true;
    leaf.setAttribute('aria-hidden', 'true');

    const sheet = spread.cloneNode(false);
    sheet.removeAttribute('id');
    sheet.removeAttribute('data-screening-reveal');
    sheet.style.width = spread.offsetWidth + 'px';
    sheet.style.height = spread.offsetHeight + 'px';
    sheet.append(pageTitle.cloneNode(true), ...pages[current].features.map(id => tiles.get(id).cloneNode(true)));
    leaf.append(sheet);
    spread.append(leaf);
    if (getComputedStyle(leaf).position !== 'absolute') {
      leaf.remove();
      return;
    }

    const turn = leaf.animate([
      {transform: 'perspective(1150px) rotateY(0deg)', opacity: 1},
      {transform: 'perspective(1150px) rotateY(' + (-direction * 56) + 'deg)', opacity: 1, offset: .63},
      {transform: 'perspective(1150px) rotateY(' + (-direction * 88) + 'deg)', opacity: 0},
    ], {duration: 430, easing: 'cubic-bezier(.35, .1, .28, 1)'});
    turn.onfinish = () => {
      leaf.remove();
      if (turningPage === leaf) turningPage = undefined;
    };
    return leaf;
  }

  function turnTo(index, animate = true) {
    const next = (index + pages.length) % pages.length;
    if (next === current) return;
    turningPage?.remove();
    const direction = Math.sign(index - current);
    if (animate && desktopMotion.matches) turningPage = turnPage(direction);
    current = next;
    chapters.dataset.selection = current;
    const page = pages[current];

    for (const tile of tiles.values()) delete tile.dataset.bookPosition;
    page.features.forEach((feature, position) => {
      tiles.get(feature).dataset.bookPosition = positions[position];
    });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
    pageTitle.textContent = page.title;

    mobileTurn?.cancel();
    if (animate && mobileMotion.matches) {
      mobileTurn = spread.animate([
        {opacity: .65, translate: direction * 7 + 'px 0'},
        {opacity: 1, translate: '0 0'}
      ], {duration: 235, easing: 'cubic-bezier(.2,.72,.24,1)'});
    }

  }

  bar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-book-page')) turnTo(Number(button.dataset.bookPage));
    else turnTo(current + Number(button.dataset.bookTurn));
  });

  onSwipe(spread, 'horizontal', direction => {
    const next = current + direction;
    if (next >= 0 && next < pages.length) turnTo(next);
  });

  const viewer = document.querySelector('.feature-detail');
  if (viewer) {
    const close = () => viewer.querySelector('button[type="submit"]').click();
    onSwipe(viewer.querySelector('.feature-detail-header'), 'down', close, {
      ignore: target => Boolean(target.closest('button')),
    });
    onSwipe(viewer.querySelector('.feature-detail-content img'), 'down', close, {
      allowPan: true,
      ignore: () => viewer.scrollHeight > viewer.clientHeight + 2,
    });
  }

  const setup = document.querySelector('.screening-desktop-setup');
  if (setup) {
    swipeBetween(setup.querySelector('.screening-setup-frame'),
      [...setup.querySelectorAll('.screening-setup-dots button')], '[aria-current="step"]');
  }

  const saved = document.documentElement.dataset.screeningMobileReload;
  const initialSpread = saved ? JSON.parse(saved).spread : 0;
  turnTo(initialSpread, false);
  bar.querySelectorAll('button:disabled').forEach(button => { button.disabled = false; });
  section.setAttribute('data-desktop-photobook', '');
}
