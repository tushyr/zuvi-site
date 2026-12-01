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

  const topics = document.querySelectorAll('.privacy-topics a');
  if (!topics.length) return;
  function markTopic() {
    for (const topic of topics) {
      if (topic.hash === location.hash) topic.setAttribute('aria-current', 'location');
      else topic.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', markTopic);
  markTopic();
})();
