const homepage = document.getElementById('zuvi-come-over');

homepage?.addEventListener('animationend', event => {
  if (event.animationName !== 'zuvi-scroll-arrive' || !(event.target instanceof HTMLElement)) return;

  // A scroll timeline can also end at its starting edge when scrolling backward.
  if (Number(getComputedStyle(event.target).opacity) >= .99) {
    event.target.setAttribute('data-scroll-arrived', '');
  }
});
