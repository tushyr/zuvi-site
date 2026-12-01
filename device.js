(() => {
  const hints = navigator.userAgentData;
  const platform = hints?.platform || navigator.platform || '';
  const agent = navigator.userAgent || '';
  const description = platform + ' ' + agent;
  const mobile = hints?.mobile === true || /Android|iPhone|iPad|iPod|Mobile/i.test(description) ||
    (/Mac/i.test(platform) && navigator.maxTouchPoints > 1);

  function desktopOS(value) {
    if (/CrOS|Chrome OS/i.test(value)) return 'chromeos';
    if (/Windows|Win32|Win64/i.test(value)) return 'windows';
    if (/Mac/i.test(value)) return 'mac';
    if (/Linux/i.test(value)) return 'linux';
    return 'unknown';
  }

  const indicatedOS = desktopOS(platform);
  const os = mobile ? 'mobile' : /CrOS|Chrome OS/i.test(description) ? 'chromeos' :
    indicatedOS === 'unknown' ? desktopOS(agent) : indicatedOS;

  document.documentElement.dataset.zuviOs = os;
  window.zuviDevice = { os, mobile, description, hints };

  const copy = {
    windows: { name: 'PC' },
    mac: { name: 'Mac' },
    linux: { name: 'PC' }
  }[os];
  if (!copy) return;

  function personalizeCopy() {
    for (const element of document.querySelectorAll('[data-device-copy]')) {
      const value = copy[element.dataset.deviceCopy];
      if (value) element.textContent = value;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', personalizeCopy, { once: true });
  } else {
    personalizeCopy();
  }
})();
