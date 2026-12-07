{
  const guidePaths = ['/download/windows/', '/download/mac/', '/download/linux/'];

  function isGuide(entry) {
    if (!entry?.url) return false;
    const url = new URL(entry.url);
    return url.origin === location.origin && guidePaths.includes(url.pathname);
  }

  window.addEventListener('pageswap', event => {
    if (isGuide(event.activation?.entry)) event.viewTransition?.types.add('install-guide');
  });

  window.addEventListener('pagereveal', event => {
    if (isGuide(window.navigation?.activation?.from)) event.viewTransition?.types.add('install-guide');
  });

  function showVerification() {
    if (location.hash === '#verify-download') {
      document.querySelector('#verify-download').parentElement.open = true;
    }
  }

  document.addEventListener('DOMContentLoaded', showVerification);
  window.addEventListener('hashchange', showVerification);
}
