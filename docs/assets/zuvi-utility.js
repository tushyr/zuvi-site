(() => {
  const status = document.querySelector('.reference-status');
  if (status && navigator.clipboard?.writeText) {
    for (const entry of document.querySelectorAll('.release-checksums > div')) {
      const title = entry.querySelector('dt');
      const filename = title.textContent;
      const value = entry.querySelector('code');
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'checksum-copy';
      copy.textContent = 'Copy';
      copy.setAttribute('aria-label', 'Copy checksum for ' + filename);
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(value.textContent);
          const active = entry.parentElement.querySelector('.checksum-copy[data-copied]');
          if (active) {
            active.removeAttribute('data-copied');
            active.textContent = 'Copy';
            active.setAttribute('aria-label', active.getAttribute('aria-label').replace(/^Copied/, 'Copy'));
          }
          copy.setAttribute('data-copied', '');
          copy.textContent = 'Copied';
          copy.setAttribute('aria-label', 'Copied checksum for ' + filename);
          status.textContent = 'Copied the checksum for ' + filename + '.';
        } catch {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(value);
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent = 'The checksum is selected. Use your device’s Copy command.';
        }
      });
      title.append(copy);
    }
  }

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if ('IntersectionObserver' in window) {
    const entrance = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        if (motion.matches && target.animate) target.animate([
          { opacity: .72, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'none' },
        ], { duration: 320, easing: 'ease-out' });
        entrance.unobserve(target);
      }
    }, { threshold: .12 });
    document.querySelectorAll('.guide-page .room-steps li, .guide-page .room-reference > section, .release-notes-page .shared-changes, .release-notes-page .current-releases > section, .release-notes-page .checksum-section, .privacy-page .privacy-sections > section, .reference-page .ref-footer')
      .forEach(element => entrance.observe(element));
  }

  function openHelp() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.guide-support details, .setup-check')) target.open = true;
  }
  openHelp();
  window.addEventListener('hashchange', openHelp);
  const estimate = document.querySelector('.setup-estimate');
  if (estimate) {
    const output = estimate.querySelector('output');
    estimate.hidden = false;
    estimate.addEventListener('input', () => { output.textContent = ''; });
    estimate.addEventListener('submit', event => {
      event.preventDefault();
      const upload = estimate.elements.upload.valueAsNumber;
      const large = estimate.elements.room.value === 'large';
      const range = large ? '30–40 Mbps' : 'about 10 Mbps';
      if (upload < (large ? 30 : 10)) {
        output.textContent = 'Below the planning estimate of ' + range + '. Try fewer guests or a lower video quality.';
      } else {
        output.textContent = 'Planning estimate: ' + range + '. Your upload reaches the lower end. Try the invite with one guest first.';
      }
    });
  }

  const report = document.querySelector('.report-tools');
  if (report && navigator.clipboard?.writeText) {
    for (const button of report.querySelectorAll('button')) {
      button.hidden = false;
      button.addEventListener('click', async () => {
        const value = button.dataset.copyReport === 'address' ? 'tushyplee@gmail.com' :
          'Zuvi version:\nDevice and browser:\nWho was affected:\nSteps to reproduce:\nExpected:\nWhat happened:';
        try {
          await navigator.clipboard.writeText(value);
          report.querySelector('[role=status]').textContent = 'Copied.';
        } catch {
          report.querySelector('[role=status]').textContent = value;
        }
      });
    }
  }
})();
