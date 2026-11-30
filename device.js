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

  const pc = {
    name: 'PC',
    recommended: '8 GB RAM and a mid-range CPU such as an AMD Ryzen 5 5600G or Intel Core i5-12400 for typical 1080p hosting.'
  };
  const copy = {
    windows: {
      ...pc,
      support: 'Windows 11 on a 64-bit (x64) PC.',
      install: 'Get Zuvi from the Microsoft Store on the PC with the video.'
    },
    mac: {
      name: 'Mac',
      support: 'macOS 15 or later on Apple Silicon or Intel. Check About This Mac for your chip.',
      recommended: '8 GB RAM for typical 1080p hosting. On Apple Silicon, an Apple M1 or newer is a practical starting point.',
      install: 'Download Zuvi for your Mac. Check About This Mac to choose Apple Silicon or Intel.'
    },
    linux: {
      ...pc,
      support: 'Linux x64. Tested on Ubuntu and Xubuntu 24.04.',
      install: 'Get the x64 AppImage or the Debian / Ubuntu package for the PC with the video.'
    }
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
