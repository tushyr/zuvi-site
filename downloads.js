(async () => {
  const details = document.querySelector('#download-details');
  const summary = details.querySelector('summary');
  const buttons = document.querySelectorAll('[data-device-download]');
  const hints = navigator.userAgentData;
  const platform = hints?.platform || navigator.platform || '';
  const device = platform + ' ' + navigator.userAgent;
  const mobile = hints?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(device) ||
    (/Mac/i.test(platform) && navigator.maxTouchPoints > 1);
  const mac = !mobile && /Mac/i.test(device);

  const panel = details.querySelector('.download-panel');
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal === 'function') {
    dialog.className = 'download-dialog';
    dialog.setAttribute('aria-labelledby', 'download-title');
    document.querySelector('#zuvi-midnight').append(dialog);
    dialog.append(panel);
    panel.querySelector('.download-dismiss').hidden = false;
    summary.setAttribute('role', 'button');
    summary.setAttribute('aria-haspopup', 'dialog');
    summary.addEventListener('click', event => {
      event.preventDefault();
      showDownloads();
    });
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    function dismissDownloads() {
      if (dialog.hasAttribute('data-closing')) return;
      if (reducedMotion.matches || typeof dialog.animate !== 'function') {
        dialog.close();
        return;
      }
      const offset = matchMedia('(max-width: 615px)').matches ? '100%' : '10px';
      const current = getComputedStyle(dialog);
      const animation = dialog.animate([
        { transform: current.transform, opacity: current.opacity },
        { transform: 'translateY(' + offset + ')', opacity: 0 }
      ], { duration: 180, easing: 'ease-in', fill: 'forwards' });
      dialog.setAttribute('data-closing', '');
      animation.finished.then(() => {
        dialog.close();
        animation.cancel();
        dialog.removeAttribute('data-closing');
      });
    }
    for (const type of ['submit', 'cancel', 'click']) {
      dialog.addEventListener(type, event => {
        if (type === 'click' && event.target !== dialog) return;
        event.preventDefault();
        dismissDownloads();
      });
    }
  }

  function showDownloads(chooseMac = false) {
    const target = panel.querySelector(chooseMac ? '#mac-downloads' : '#download-title');
    if (dialog.isConnected) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else {
      details.open = true;
    }
    target.focus({ preventScroll: true });
    if (chooseMac || !dialog.isConnected) target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }

  if (mobile) {
    document.querySelector('#mobile-download-note').hidden = false;
    document.querySelector('.midnight-copy .midnight-downloads').hidden = true;

    // Some iOS browsers still bounce the document at its edges.
    if (/iPhone|iPad|iPod|Mac/i.test(device)) {
      let previousTouch;
      document.addEventListener('touchstart', event => {
        previousTouch = event.touches.length === 1 ? event.touches[0] : undefined;
      }, { passive: true });
      document.addEventListener('touchmove', event => {
        if (event.touches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1) {
          previousTouch = undefined;
          return;
        }
        const touch = event.touches[0];
        const previous = previousTouch;
        previousTouch = touch;
        if (!previous || touch.identifier !== previous.identifier) return;

        const vertical = touch.clientY - previous.clientY;
        if (Math.abs(vertical) <= Math.abs(touch.clientX - previous.clientX)) return;
        const scroll = dialog.open ? dialog : document.scrollingElement;
        const atTop = scroll.scrollTop <= 1;
        const atBottom = scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight - 1;
        if (event.cancelable && (vertical > 0 && atTop || vertical < 0 && atBottom)) {
          event.preventDefault();
        }
      }, { passive: false });
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', event => {
      if (button.hash !== '#download-details') return;
      event.preventDefault();
      showDownloads(mac);
    });
  }
  if (mobile || /CrOS|Chrome OS/i.test(device)) return;

  let target;
  let label;
  if (/Windows|Win32|Win64/i.test(device)) {
    target = 'windows';
    label = 'Get Zuvi for Windows';
  } else if (mac || /Linux/i.test(device)) {
    let cpu;
    try {
      cpu = await hints?.getHighEntropyValues(['architecture', 'bitness']);
    } catch {
      // Offer both Mac downloads when the browser withholds chip information.
    }
    const arm = /^(arm|aarch)/i.test(cpu?.architecture || '') ||
      /\b(?:arm64|aarch64)\b/i.test(device);
    const x64 = !arm && (cpu?.architecture === 'x86' && cpu.bitness === '64' ||
      (!mac && /\b(?:x86_64|amd64|x64)\b/i.test(device)));

    if (mac) {
      target = arm ? 'mac-arm64' : x64 ? 'mac-x64' : undefined;
      label = target === 'mac-arm64' ? 'Download for Mac · Apple Silicon' :
        target === 'mac-x64' ? 'Download for Mac · Intel' : 'Choose your Mac chip';
    } else {
      target = x64 ? 'linux' : undefined;
      label = x64 ? 'Download for Linux · x64' : 'See Linux downloads';
    }
  }
  if (!label) return;
  for (const button of buttons) {
    button.textContent = label;
    if (target) button.href = panel.querySelector('[data-platform="' + target + '"]').href;
    if (target === 'linux') button.classList.replace('mac', 'linux');
  }
})();
