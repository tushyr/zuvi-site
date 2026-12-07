const dock = document.querySelector('.home-header[data-navigation-dock]');
const selection = dock?.querySelector('.dock-selection');

if (dock && typeof selection?.animate === 'function') {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let slide;

  dock.addEventListener('click', event => {
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      reducedMotion.matches || dock.classList.contains('is-merged')
    ) return;

    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link || !dock.contains(link) || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    const destination = new URL(link.href);
    if (destination.origin !== location.origin || destination.pathname === location.pathname) return;

    const current = selection.getBoundingClientRect().left;
    const origin = selection.parentElement.getBoundingClientRect().left;
    const target = link.getBoundingClientRect().left;

    event.preventDefault();
    slide?.cancel();
    dock.classList.add('is-sliding');

    const animation = selection.animate([
      { transform: `translateX(${current - origin}px)` },
      { transform: `translateX(${target - origin}px)` },
    ], {
      duration: 165,
      easing: 'cubic-bezier(.2, .72, .24, 1)',
      fill: 'forwards',
    });
    slide = animation;
    animation.onfinish = () => {
      if (slide === animation) location.assign(destination.href);
    };
  });

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    slide?.cancel();
    slide = undefined;
    dock.classList.remove('is-sliding');
  });
}
