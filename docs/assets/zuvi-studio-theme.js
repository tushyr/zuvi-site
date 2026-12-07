// The studio plates share a 1536 × 1024 coordinate space.
const outlines = {
  windows: [
    [
      [231, 104], [1076, 104], [1091, 109], [1100, 122], [1102, 135],
      [1102, 658], [1099, 678], [1109, 689], [1192, 917], [1194, 933],
      [1185, 941], [1156, 946], [140, 946], [119, 943], [107, 933],
      [106, 918], [199, 694], [208, 680], [206, 664], [206, 133],
      [208, 121], [218, 109],
    ],
    [
      [1230, 271], [1383, 271], [1405, 276], [1422, 288], [1430, 307],
      [1435, 331], [1435, 765], [1431, 783], [1421, 800], [1406, 812],
      [1385, 817], [1230, 817], [1209, 812], [1194, 801], [1185, 785],
      [1181, 759], [1181, 329], [1185, 308], [1195, 288], [1210, 277],
    ],
  ],
  mac: [
    [
      [130, 171], [952, 175], [966, 180], [977, 188], [985, 205],
      [1010, 708], [1008, 727], [1179, 820], [1183, 830], [1180, 839],
      [1148, 845], [281, 869], [258, 865], [136, 776], [134, 762],
      [125, 739], [104, 203], [107, 188], [115, 178],
    ],
    [
      [1235, 244], [1401, 244], [1422, 248], [1436, 259], [1445, 276],
      [1450, 299], [1450, 772], [1446, 790], [1437, 804], [1423, 817],
      [1405, 822], [1230, 825], [1208, 816], [1193, 806], [1184, 791],
      [1180, 773], [1180, 301], [1184, 280], [1194, 263], [1211, 250],
    ],
  ],
  linux: [
    [
      [377, 144], [1125, 126], [1136, 130], [1143, 141], [1147, 155],
      [1134, 726], [1129, 749], [1007, 897], [995, 909], [970, 914],
      [117, 880], [86, 871], [85, 851], [98, 840], [325, 711],
      [342, 706], [359, 164], [362, 153], [369, 148],
    ],
    [
      [1262, 284], [1414, 282], [1433, 287], [1449, 296], [1459, 315],
      [1466, 342], [1466, 769], [1460, 789], [1450, 808], [1435, 819],
      [1415, 823], [1266, 817], [1247, 812], [1231, 800], [1219, 784],
      [1215, 764], [1213, 343], [1218, 320], [1229, 300], [1243, 290],
    ],
  ],
};

export function relightStudio(imageData, platform) {
  const {width, height, data} = imageData;
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  const mask = surface.getContext('2d');
  if (!mask) return;

  mask.scale(width / 1536, height / 1024);
  mask.fillStyle = '#fff';
  mask.filter = 'blur(2px)';
  for (const outline of outlines[platform]) {
    mask.beginPath();
    mask.moveTo(...outline[0]);
    for (const point of outline.slice(1)) mask.lineTo(...point);
    mask.closePath();
    mask.fill();
  }

  const coverage = mask.getImageData(0, 0, width, height).data;
  const phone = outlines[platform][1];
  const phoneLeft = Math.min(...phone.map(([x]) => x));
  const phoneRight = Math.max(...phone.map(([x]) => x));
  const phoneBase = Math.max(...phone.map(([, y]) => y)) / 1024 * height;
  const phoneCenter = (phoneLeft + phoneRight) / 3072 * width;
  const phoneShadowWidth = (phoneRight - phoneLeft) / 2304 * width;
  for (let y = 0; y < height; y++) {
    const centerY = 2 * y / height - 1;
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      const device = coverage[index + 3] / 255;
      if (device === 1) continue;
      const original = (data[index] + data[index + 1] + data[index + 2]) / 765;
      const centerX = 2 * x / width - 1;
      const light = Math.max(0, 1 - centerX ** 2 - centerY ** 2);
      // Keep the photographed floor shadows while replacing the cream paper.
      const photoShadow = Math.max(0, .91 - original) * 29;
      const contact = Math.max(0, 1 -
        ((x - phoneCenter) / phoneShadowWidth) ** 2 -
        ((y - phoneBase - 4) / (height * .016)) ** 2) ** 2;
      const floor = 16 + light * 19 - photoShadow - contact * 15;
      const background = 1 - device;
      data[index] = data[index] * device + floor * background;
      data[index + 1] = data[index + 1] * device + (floor - light * 4) * background;
      data[index + 2] = data[index + 2] * device + (floor + 4 + light * 3) * background;
    }
  }
}
