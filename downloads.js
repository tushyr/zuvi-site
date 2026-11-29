(async () => {
  const details = document.querySelector('#download-details');
  const buttons = document.querySelectorAll('[data-device-download]');
  const hints = navigator.userAgentData;
  const ua = navigator.userAgent;
  const platform = hints?.platform || navigator.platform || '';
  const device = platform + ' ' + ua;
  const mobile = hints?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(device) ||
    (/MacIntel/i.test(platform) && navigator.maxTouchPoints > 1);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.hash === '#download-details') details.open = true;
    });
  }
  if (mobile || /CrOS|Chrome OS/i.test(device)) return;

  let cpu = {};
  try {
    cpu = await hints?.getHighEntropyValues(['architecture', 'bitness']) || {};
  } catch {}
  const arm = /^arm|^aarch/i.test(cpu.architecture || '') ||
    /\b(?:arm64|aarch64|armv\d\w*)\b/i.test(device);
  const x64 = !arm && (cpu.architecture === 'x86' && cpu.bitness === '64' ||
    /\b(?:x86_64|amd64|x64)\b/i.test(device));

  let target;
  let label;
  if (/Windows|Win32|Win64/i.test(device)) {
    target = 'windows';
    label = 'Get Zuvi for Windows';
  } else if (/Mac/i.test(device) && arm) {
    target = 'mac';
    label = 'Download for Mac · Apple Silicon';
  } else if (/Linux/i.test(device) && x64) {
    target = 'linux';
    label = 'Download for Linux · x64';
  } else if (/Mac|Linux/i.test(device)) {
    label = /Mac/i.test(device) ? 'See Mac downloads' : 'See Linux downloads';
  }
  if (!label) return;
  for (const button of buttons) {
    button.textContent = label;
    if (target) button.href = details.querySelector(`[data-platform="${target}"]`).href;
    if (target === 'linux') button.classList.replace('mac', 'linux');
  }
})();
