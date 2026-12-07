(() => {
  const picker = document.querySelector('.download-platforms');
  const page = picker.closest('.downloads-page');
  const tabs = [...picker.querySelectorAll('[data-platform]')];
  const panels = [...page.querySelectorAll('[data-platform-panel]')];
  const panelBodies = panels.map(panel => panel.querySelector('.download-panel-body'));
  const root = document.documentElement;
  const preferred = root.dataset.downloadPreferred;

  function platformFromHash() {
    const platform = location.hash.slice(1).replace(/^(download|checksums)-/, '');
    return tabs.some(tab => tab.dataset.platform === platform) ? platform : preferred;
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let selected = -1;
  let panelMotion;

  function select(platform, updateUrl = false) {
    if (updateUrl) history.replaceState(history.state, '', '#' + platform);
    const next = tabs.findIndex(tab => tab.dataset.platform === platform);
    if (next === selected) return;
    const direction = Math.sign(next - selected);
    const animate = selected !== -1 && !reducedMotion.matches;
    selected = next;
    root.dataset.downloadPlatform = platform;
    for (const tab of tabs) {
      const active = tab.dataset.platform === platform;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    panelMotion?.cancel();
    if (animate) {
      panelMotion = panelBodies[next].animate(
        [{opacity: .72, translate: direction * 9 + 'px 0'}, {opacity: 1, translate: '0 0'}],
        {duration: 320, easing: 'cubic-bezier(.2,.72,.24,1)'}
      );
    }
  }

  picker.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      select(tab.dataset.platform, true);
    });
    tab.addEventListener('keydown', event => {
      const next = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1}[event.key];
      if (event.key === ' ') {
        event.preventDefault();
        select(tab.dataset.platform, true);
      } else if (next !== undefined) {
        event.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        target.focus();
        select(target.dataset.platform, true);
      }
    });
  });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) panelMotion?.cancel();
  });
  function syncFromHash() {
    const platform = platformFromHash();
    select(platform);
    if (location.hash === '#checksums-' + platform) {
      const checksums = document.getElementById('download-' + platform).querySelector('details');
      checksums.open = true;
    }
  }

  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
})();
