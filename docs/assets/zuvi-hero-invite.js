(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function rotate(message, pause, alternatives, delay, whenVisible = false) {
    if (!message || !pause) return;

    const replies = [message.textContent, ...alternatives];
    let index = 0;
    let paused = false;
    let visible = !whenVisible || typeof IntersectionObserver !== 'function';
    let timer;
    let animation;

    function schedule() {
      clearTimeout(timer);
      if (paused || !visible || document.hidden || reducedMotion.matches) return;

      timer = setTimeout(() => {
        index = (index + 1) % replies.length;
        message.textContent = replies[index];
        if (typeof message.animate === 'function') {
          animation = message.animate([{ opacity: .5 }, { opacity: 1 }], {
            duration: 150,
            easing: 'ease-out'
          });
        }
        schedule();
      }, delay);
    }

    function applyMotionPreference() {
      pause.hidden = reducedMotion.matches;
      if (reducedMotion.matches) {
        animation?.cancel();
        index = 0;
        message.textContent = replies[index];
      }
      schedule();
    }

    pause.addEventListener('click', () => {
      paused = !paused;
      pause.setAttribute('aria-pressed', String(paused));
      schedule();
    });
    if (!visible) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      });
      observer.observe(message.parentElement);
    }
    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener('change', applyMotionPreference);
    applyMotionPreference();
  }

  rotate(
    document.querySelector('[data-hero-message]'),
    document.querySelector('[data-hero-pause]'),
    ['In your pajamas.', 'You free tonight?'],
    3800
  );
  rotate(
    document.querySelector('[data-rewind-message]'),
    document.querySelector('[data-rewind-pause]'),
    ['run that back', 'I missed that'],
    4400,
    true
  );
})();
