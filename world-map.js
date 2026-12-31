/**
 * Compact, accurate simplified world continent polygons [longitude, latitude]
 * Used to rasterize a fast 360x180 landmask + coastal bathymetry distance field
 * for the Andreas Vision-style 4-tone pixel-dithered 3D Earth globe.
 */

export const WORLD_POLYGONS = [
  // North America (mainland + Alaska + Central America)
  [
    [-168, 66], [-162, 70], [-140, 70], [-125, 70], [-110, 68], [-95, 68],
    [-82, 63], [-78, 53], [-64, 59], [-55, 52], [-60, 46], [-66, 44],
    [-70, 42], [-74, 40], [-76, 35], [-81, 31], [-80, 25], [-82, 27],
    [-84, 30], [-90, 29], [-97, 26], [-97, 20], [-90, 21], [-87, 21],
    [-88, 16], [-83, 15], [-83, 10], [-78, 8], [-82, 8], [-86, 11],
    [-92, 15], [-104, 19], [-109, 25], [-114, 31], [-112, 24], [-110, 23],
    [-117, 32], [-121, 35], [-124, 40], [-124, 48], [-131, 54], [-138, 59],
    [-150, 61], [-160, 56], [-166, 60], [-168, 66]
  ],
  // Greenland
  [
    [-52, 60], [-43, 60], [-35, 68], [-22, 72], [-18, 81], [-38, 83],
    [-55, 81], [-68, 76], [-56, 72], [-53, 66], [-52, 60]
  ],
  // Baffin / Canadian Arctic Islands
  [
    [-84, 72], [-66, 70], [-64, 64], [-74, 64], [-82, 69], [-84, 72]
  ],
  // Cuba / Caribbean
  [[-85, 22], [-74, 20], [-75, 21], [-83, 23], [-85, 22]],
  // South America
  [
    [-78, 9], [-72, 11], [-62, 10], [-50, 1], [-41, -3], [-35, -6],
    [-38, -14], [-40, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42],
    [-67, -50], [-68, -55], [-73, -53], [-74, -44], [-72, -35], [-71, -18],
    [-81, -5], [-80, 1], [-78, 9]
  ],
  // Europe (Western, Central, Southern, Scandinavia)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [6, 53], [9, 55],
    [10, 58], [5, 61], [10, 64], [18, 69], [28, 71], [40, 67], [58, 69],
    [60, 55], [48, 46], [38, 45], [30, 46], [28, 41], [24, 38], [20, 40],
    [14, 45], [16, 40], [12, 42], [9, 44], [3, 43], [0, 39], [-5, 36], [-9, 37]
  ],
  // Great Britain & Ireland
  [[-6, 50], [1, 51], [0, 55], [-3, 58], [-6, 57], [-5, 53], [-6, 50]],
  [[-10, 52], [-6, 52], [-6, 55], [-9, 55], [-10, 52]],
  // Iceland
  [[-24, 64], [-14, 64], [-15, 66], [-23, 66], [-24, 64]],
  // Africa
  [
    [-17, 15], [-15, 22], [-10, 30], [-6, 36], [10, 37], [12, 33], [20, 32],
    [32, 31], [35, 25], [40, 15], [44, 11], [51, 11], [48, 5], [41, -2],
    [40, -14], [35, -24], [28, -33], [18, -34], [14, -22], [12, -10],
    [9, 3], [2, 6], [-8, 5], [-15, 11], [-17, 15]
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -13], [47, -15], [44, -25]],
  // Arabian Peninsula + Middle East + Asia (Mainland)
  [
    [35, 31], [36, 36], [27, 38], [28, 41], [41, 42], [48, 46], [60, 55],
    [60, 69], [78, 72], [104, 77], [128, 72], [156, 70], [176, 66],
    [164, 60], [160, 54], [156, 51], [142, 54], [140, 46], [132, 43],
    [128, 35], [126, 38], [122, 40], [118, 39], [122, 37], [120, 34],
    [122, 31], [121, 28], [118, 24], [114, 22], [108, 21], [109, 13],
    [104, 10], [101, 13], [103, 2], [100, 6], [98, 16], [91, 22],
    [85, 20], [80, 13], [77, 8], [73, 19], [68, 23], [60, 25],
    [56, 26], [51, 25], [49, 30], [56, 23], [60, 22], [53, 16],
    [44, 13], [39, 21], [35, 29], [35, 31]
  ],
  // Japan
  [
    [130, 31], [134, 34], [140, 35], [142, 40], [145, 44],
    [141, 44], [139, 39], [135, 36], [130, 33], [130, 31]
  ],
  // Taiwan
  [[120.2, 22], [121.6, 22.8], [121.8, 25.1], [120.8, 25], [120.2, 22]],
  // Philippines
  [[120, 18], [123, 16], [126, 8], [122, 7], [120, 14], [120, 18]],
  // Sumatra & Java & Borneo
  [[95, 5], [100, 1], [106, -6], [103, -5], [97, 2], [95, 5]],
  [[106, -6], [115, -8], [114, -7], [107, -6], [106, -6]],
  [[109, 2], [118, 6], [118, -3], [111, -3], [109, 2]],
  // New Guinea
  [[132, -2], [142, -3], [150, -10], [146, -9], [137, -5], [132, -2]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [129, -32], [115, -34],
    [113, -26], [114, -22]
  ],
  // New Zealand
  [[167, -46], [174, -41], [178, -37], [173, -35], [172, -41], [166, -45], [167, -46]],
];

/** Cheyonleeka's real global journey waypoints [lon, lat] */
export const JOURNEY_STOPS = [
  {
    id: "guangzhou",
    city: "Guangzhou",
    flag: "CN",
    lon: 113.26,
    lat: 23.13,
    sub: "SCAU · Design Roots",
    revealAt: 0.14,
  },
  {
    id: "boston",
    city: "Boston",
    flag: "US",
    lon: -71.06,
    lat: 42.36,
    sub: "Sasaki · 2× ASLA Awards",
    revealAt: 0.34,
  },
  {
    id: "berkeley",
    city: "Bay Area",
    flag: "US",
    lon: -122.27,
    lat: 37.87,
    sub: "UC Berkeley · STEM",
    revealAt: 0.50,
  },
  {
    id: "shanghai",
    city: "Shanghai",
    flag: "CN",
    lon: 121.47,
    lat: 31.23,
    sub: "JPMorgan · Equity Research",
    revealAt: 0.64,
  },
  {
    id: "shenzhen",
    city: "Shenzhen",
    flag: "CN",
    lon: 114.06,
    lat: 22.54,
    sub: "Ulupia AI · Orbi 4.5M+",
    revealAt: 0.72,
  },
  {
    id: "hangzhou",
    city: "Hangzhou",
    flag: "CN",
    lon: 120.15,
    lat: 30.27,
    sub: "Simplex AI · Tripo · Now",
    revealAt: 0.80,
  },
];

/**
 * Builds a 360x180 equirectangular landmask + simple 12-step coastal distance field
 * so the 3D sphere renderer can shade white continents + #7CF shallow coastal water
 * + 50% checkerboard ocean dithering at 60 FPS.
 */
export function buildWorldDistanceField() {
  const W = 360;
  const H = 180;
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const ctx = off.getContext("2d");

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#FFFFFF";

  for (const poly of WORLD_POLYGONS) {
    ctx.beginPath();
    for (let i = 0; i < poly.length; i++) {
      const x = poly[i][0] + 180;
      const y = 90 - poly[i][1];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  const img = ctx.getImageData(0, 0, W, H).data;
  const MAX_DIST = 14;
  const dist = new Uint8Array(W * H);
  const queue = new Int32Array(W * H);
  let head = 0;
  let tail = 0;

  for (let i = 0; i < W * H; i++) {
    if (img[i * 4] > 128) {
      dist[i] = 0;
      queue[tail++] = i;
    } else {
      dist[i] = MAX_DIST;
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    const d = dist[idx];
    if (d >= MAX_DIST - 1) continue;
    const x = idx % W;
    const y = (idx / W) | 0;

    // 4-neighbor BFS with horizontal wrap-around
    const n1 = y * W + ((x + 1) % W);
    if (dist[n1] > d + 1) { dist[n1] = d + 1; queue[tail++] = n1; }
    const n2 = y * W + ((x - 1 + W) % W);
    if (dist[n2] > d + 1) { dist[n2] = d + 1; queue[tail++] = n2; }
    if (y + 1 < H) {
      const n3 = (y + 1) * W + x;
      if (dist[n3] > d + 1) { dist[n3] = d + 1; queue[tail++] = n3; }
    }
    if (y - 1 >= 0) {
      const n4 = (y - 1) * W + x;
      if (dist[n4] > d + 1) { dist[n4] = d + 1; queue[tail++] = n4; }
    }
  }

  return { width: W, height: H, dist };
}
