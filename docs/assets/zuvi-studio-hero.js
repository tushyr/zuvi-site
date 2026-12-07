// Display corners follow the studio photograph in clockwise order.
const lightScenes = {
  mac: {
    laptop: [[118, 195], [974, 197], [1000, 699], [139, 718]],
    phone: [[1195, 250], [1446, 250], [1446, 815], [1195, 818]],
    label: [540, 717, 88, 19, 641, 715],
  },
  windows: {
    laptop: [[218, 129], [1089, 129], [1089, 644], [218, 644]],
    phone: [[1189, 276], [1430, 276], [1430, 811], [1189, 811]],
  },
  linux: {
    laptop: [[369, 170], [1130, 156], [1119, 672], [354, 655]],
    phone: [[1217, 289], [1455, 286], [1455, 819], [1217, 810]],
    label: [674, 673, 105, 22, 795, 676],
  },
};
const nightScene = {
  image: '/assets/zuvi-studio-neutral.webp',
  laptop: [[121, 197], [969, 199], [998, 695], [142, 715]],
  phone: [[1196, 251], [1444, 251], [1447, 813], [1197, 819]],
};

function drawStudio(canvas, photo, label) {
  const context = canvas.getContext('2d');
  if (!context) return false;

  const { width, height } = canvas;
  context.drawImage(photo, 0, 0, width, height);
  if (label) {
    const [left, top, labelWidth, labelHeight, sampleX, sampleY] = label;
    context.drawImage(photo, sampleX, sampleY, labelWidth, labelHeight,
      left, top, labelWidth, labelHeight);
  }

  const frame = context.getImageData(0, 0, width, height);
  const pixels = frame.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const neutral = Math.max(pixels[i], pixels[i + 2]);
    const green = pixels[i + 1] - neutral;
    if (green <= 12) continue;
    pixels[i + 1] = neutral;
    pixels[i + 3] = 255 - Math.min(255, (green - 12) * 8);
  }
  context.putImageData(frame, 0, 0);
  return true;
}

function projectScreen(screen, corners, scale) {
  const [[left, top], [topRightX, topRightY], [bottomRightX, bottomRightY], [bottomLeftX, bottomLeftY]] =
    corners.map(([x, y]) => [x * scale, y * scale]);
  const rightX = topRightX - bottomRightX;
  const rightY = topRightY - bottomRightY;
  const bottomX = bottomLeftX - bottomRightX;
  const bottomY = bottomLeftY - bottomRightY;
  const determinant = rightX * bottomY - bottomX * rightY;
  if (determinant === 0) return;

  // Map the screenshot rectangle onto the four display corners.
  const skewX = left - topRightX + bottomRightX - bottomLeftX;
  const skewY = top - topRightY + bottomRightY - bottomLeftY;
  const perspectiveX = (skewX * bottomY - bottomX * skewY) / determinant;
  const perspectiveY = (rightX * skewY - skewX * rightY) / determinant;
  const width = (Math.hypot(topRightX - left, topRightY - top) + Math.hypot(bottomX, bottomY)) / 2;
  const height = (Math.hypot(bottomLeftX - left, bottomLeftY - top) + Math.hypot(rightX, rightY)) / 2;
  const matrix = [
    (topRightX - left + perspectiveX * topRightX) / width,
    (topRightY - top + perspectiveX * topRightY) / width, 0, perspectiveX / width,
    (bottomLeftX - left + perspectiveY * bottomLeftX) / height,
    (bottomLeftY - top + perspectiveY * bottomLeftY) / height, 0, perspectiveY / height,
    0, 0, 1, 0,
    left, top, 0, 1,
  ];
  screen.style.width = `${width}px`;
  screen.style.height = `${height}px`;
  screen.style.transform = `matrix3d(${matrix.join(',')})`;
}

function initStudio(preview) {
  const canvas = preview.querySelector('.studio-glass');
  const laptop = preview.querySelector('.studio-screen-laptop');
  const phone = preview.querySelector('.studio-screen-phone');
  const theme = matchMedia('(prefers-color-scheme: dark)');
  const device = preview.closest('[data-device-platform]')?.dataset.devicePlatform;
  const platform = device === 'mac' || device === 'linux' ? device : 'windows';
  const lightScene = { ...lightScenes[platform], image: `/assets/device-studio-${platform}.webp` };
  const photos = new Map();
  let shownScene;
  let update = 0;

  function positionScreens() {
    const scale = preview.getBoundingClientRect().width / canvas.width;
    if (!scale || !shownScene) return;
    projectScreen(laptop, shownScene.laptop, scale);
    projectScreen(phone, shownScene.phone, scale);
  }

  async function render() {
    const request = ++update;
    const dark = theme.matches;
    const scene = dark ? nightScene : lightScene;
    try {
      if (!photos.has(scene)) {
        const photo = new Image();
        photo.src = scene.image;
        photos.set(scene, photo.decode().then(() => photo).catch(error => {
          photos.delete(scene);
          throw error;
        }));
      }

      const [photo] = await Promise.all([
        photos.get(scene),
        laptop.querySelector('img').decode(),
        phone.querySelector('img').decode(),
      ]);
      if (request !== update) return;
      if (!drawStudio(canvas, photo, scene.label)) throw new Error('Studio canvas unavailable');

      shownScene = scene;
      positionScreens();
      preview.dataset.studioTheme = dark ? 'dark' : 'light';
      preview.classList.remove('is-unavailable');
      preview.classList.add('is-loaded');
    } catch {
      if (request === update && !shownScene) preview.classList.add('is-unavailable');
    }
  }

  theme.addEventListener('change', render);
  new ResizeObserver(positionScreens).observe(preview);
  render();
}

const studio = document.querySelector('[data-studio-preview]');
if (studio) initStudio(studio);
