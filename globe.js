import { buildWorldDistanceField, JOURNEY_STOPS } from "./world-map.js";

/**
 * Living, Continuously Animated Pixelated Earth Globe & Drifting Pixel Cloud Bridge
 * - Runs continuously even with ZERO mouse or scroll input:
 *   1. Pixelated Earth gently breathes/rotates + drifting pixel clouds glide across its surface
 *   2. White galloping mascot continuously cycles stride frames & bounces along the route
 *   3. City waypoint pins emit soft breathing rings + animated spark travels along the route
 *   4. Stepped pixel sky-wave exit bridge (#earth-exit-dither) continuously drifts & billows like living clouds
 * - Simultaneously responds smoothly (~750ms damped easing) to scroll progress for the 2.75x -> 1.0x
 *   zoom-out and 6-city trans-Pacific camera choreography.
 */

const DEG = Math.PI / 180;

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpLon(a, b, t) {
  let diff = ((b - a + 540) % 360) - 180;
  return a + diff * t;
}

function latLonToVec3(lonDeg, latDeg) {
  const lon = lonDeg * DEG;
  const lat = latDeg * DEG;
  const cosLat = Math.cos(lat);
  return [cosLat * Math.sin(lon), Math.sin(lat), cosLat * Math.cos(lon)];
}

function slerpVec3(a, b, t) {
  const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);
  const theta = Math.acos(dot);
  if (theta < 0.0001) return a;
  const sinT = Math.sin(theta);
  const wa = Math.sin((1 - t) * theta) / sinT;
  const wb = Math.sin(t * theta) / sinT;
  return [a[0] * wa + b[0] * wb, a[1] * wa + b[1] * wb, a[2] * wa + b[2] * wb];
}

function projectPoint(lonDeg, latDeg, camLonDeg, camLatDeg, cx, cy, r) {
  const dLon = (lonDeg - camLonDeg) * DEG;
  const lat = latDeg * DEG;
  const camLat = camLatDeg * DEG;
  const cosLat = Math.cos(lat);
  const sinLat = Math.sin(lat);
  const cosCam = Math.cos(camLat);
  const sinCam = Math.sin(camLat);

  const x = cosLat * Math.sin(dLon);
  const y = sinLat * cosCam - cosLat * sinCam * Math.cos(dLon);
  const z = sinLat * sinCam + cosLat * cosCam * Math.cos(dLon);

  return { x: cx + x * r, y: cy - y * r, z, visible: z > 0.03 };
}

function projectVec3(v, camLonDeg, camLatDeg, cx, cy, r) {
  const latDeg = Math.asin(clamp(v[1], -1, 1)) / DEG;
  const lonDeg = Math.atan2(v[0], v[2]) / DEG;
  return projectPoint(lonDeg, latDeg, camLonDeg, camLatDeg, cx, cy, r);
}

/** 7 Pre-baked 6x6 multi-scale halftone macro tiles (gives authentic 2px stippling inside macro squares) */
function buildMacroTiles() {
  const S = 6;
  const tiles = [];

  for (let level = 0; level <= 6; level++) {
    const c = document.createElement("canvas");
    c.width = S;
    c.height = S;
    const g = c.getContext("2d");

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const chk = (x + y) & 1;
        const sparse = (x % 2 === 0) && (y % 2 === 0);
        let fill = "#00AAFF";

        if (level === 0) fill = "#FFFFFF";
        else if (level === 1) fill = sparse ? "#77CCFF" : "#FFFFFF";
        else if (level === 2) fill = chk ? "#FFFFFF" : "#77CCFF";
        else if (level === 3) fill = "#77CCFF";
        else if (level === 4) fill = chk ? "#77CCFF" : "#00AAFF";
        else if (level === 5) fill = sparse ? "#77CCFF" : "#00AAFF";
        else fill = "#00AAFF";

        g.fillStyle = fill;
        g.fillRect(x, y, 1, 1);
      }
    }
    tiles.push(c);
  }
  return tiles;
}

/** Tiny crisp CN / US flag */
function drawTinyFlag(ctx, code, x, y, w = 15, h = 10) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 2);
  ctx.clip();

  if (code === "CN") {
    ctx.fillStyle = "#DE2910";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#FFDE00";
    ctx.fillRect(x + 2.5, y + 2.5, 2.5, 2.5);
    ctx.fillRect(x + 6, y + 1.6, 1.2, 1.2);
    ctx.fillRect(x + 6.8, y + 3.6, 1.2, 1.2);
    ctx.fillRect(x + 5.8, y + 5.4, 1.2, 1.2);
  } else {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#D62828";
    for (let i = 0; i < 5; i++) ctx.fillRect(x, y + i * 2.2, w, 1.1);
    ctx.fillStyle = "#1D3557";
    ctx.fillRect(x, y, w * 0.46, h * 0.56);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x + 1.5, y + 1.5, 1, 1);
    ctx.fillRect(x + 4, y + 1.5, 1, 1);
    ctx.fillRect(x + 2.7, y + 3.2, 1, 1);
  }
  ctx.restore();
}

function drawCityPill(ctx, stop, x, y, alpha, align = "right") {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '500 12px "Geist", -apple-system, BlinkMacSystemFont, sans-serif';
  const textW = ctx.measureText(stop.city).width;
  const padX = 9;
  const flagW = 15;
  const gap = 6;
  const pillW = padX + flagW + gap + textW + padX;
  const pillH = 24;

  let px = x + 12;
  let py = y - pillH / 2;
  if (align === "left") px = x - pillW - 12;
  if (align === "top") { px = x - pillW / 2; py = y - pillH - 12; }
  if (align === "bottom") { px = x - pillW / 2; py = y + 12; }

  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(px, py, pillW, pillH, 999);
  ctx.fill();

  drawTinyFlag(ctx, stop.flag, px + padX, py + (pillH - 10) / 2, flagW, 10);

  ctx.fillStyle = "#0D0D0D";
  ctx.textBaseline = "middle";
  ctx.fillText(stop.city, px + padX + flagW + gap, py + pillH / 2 + 0.5);
  ctx.restore();
}

/** Continuously galloping white silhouette mascot */
function drawAnimatedMascot(ctx, x, y, stridePhase, facingLeft = false) {
  ctx.save();
  ctx.translate(x, y - 20);
  if (facingLeft) ctx.scale(-1, 1);

  const bob = Math.sin(stridePhase * Math.PI * 2) * 3.8;
  const tilt = Math.cos(stridePhase * Math.PI * 2) * 0.09;
  ctx.translate(0, bob);
  ctx.rotate(tilt);

  const s = Math.sin(stridePhase * Math.PI * 2);
  const frontLegAngle = s * 0.48;
  const backLegAngle = -s * 0.45;
  const tailLift = Math.sin(stridePhase * Math.PI * 2 + 1) * 3;

  const drawBody = (color, pad = 0) => {
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.roundRect(-14 - pad, -6 - pad, 26 + pad * 2, 12 + pad * 2, 4);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(4 - pad, -4);
    ctx.lineTo(12 + pad, -18 - pad);
    ctx.lineTo(22 + pad, -14 - pad);
    ctx.lineTo(20 + pad, -7 + pad);
    ctx.lineTo(12, -4);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(11, -18);
    ctx.lineTo(14, -24 - pad);
    ctx.lineTo(17, -17);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 4.5 + pad * 2;
    ctx.beginPath();
    ctx.moveTo(-13, -3);
    ctx.quadraticCurveTo(-21, -2 + tailLift, -22, 6 + tailLift);
    ctx.stroke();

    ctx.lineWidth = 4.2 + pad * 2;
    ctx.beginPath();
    ctx.moveTo(8, 4);
    ctx.lineTo(8 + Math.sin(frontLegAngle) * 14, 16 + Math.cos(frontLegAngle) * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(3, 4);
    ctx.lineTo(3 - Math.sin(frontLegAngle) * 11, 16);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-10, 4);
    ctx.lineTo(-10 + Math.sin(backLegAngle) * 14, 16 + Math.cos(backLegAngle) * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-5, 4);
    ctx.lineTo(-5 - Math.sin(backLegAngle) * 11, 16);
    ctx.stroke();
  };

  drawBody("#00AAFF", 1.8);
  drawBody("#FFFFFF", 0);
  ctx.restore();
}

/** Smooth 3D value noise for in-place organic pixel-cloud evolution (exact andreas.vision mechanic) */
function hash3D(ix, iy, iz) {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + iz * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise3D(x, y, z) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const c000 = hash3D(ix, iy, iz);
  const c100 = hash3D(ix + 1, iy, iz);
  const c010 = hash3D(ix, iy + 1, iz);
  const c110 = hash3D(ix + 1, iy + 1, iz);
  const c001 = hash3D(ix, iy, iz + 1);
  const c101 = hash3D(ix + 1, iy, iz + 1);
  const c011 = hash3D(ix, iy + 1, iz + 1);
  const c111 = hash3D(ix + 1, iy + 1, iz + 1);

  const x00 = c000 + (c100 - c000) * ux;
  const x10 = c010 + (c110 - c010) * ux;
  const x01 = c001 + (c101 - c001) * ux;
  const x11 = c011 + (c111 - c011) * ux;

  const y0 = x00 + (x10 - x00) * uy;
  const y1 = x01 + (x11 - x01) * uy;
  return y0 + (y1 - y0) * uz;
}

/** Pre-render the 6 crisp macro-tile sprites (22px square with exact 2px halftone checkerboard) */
function createExitTileCache() {
  let cachedCell = 0;
  let cachedDark = null;
  let tiles = null;

  return function getTiles(cell, isDark) {
    if (tiles && cachedCell === cell && cachedDark === isDark) {
      return tiles;
    }
    cachedCell = cell;
    cachedDark = isDark;

    const sky = "#00AAFF";
    const mid = "#77CCFF";
    const cloudWhite = "#FFFFFF";
    const ground = isDark ? "#0E0E10" : "#FFFFFF";
    const dot = 2;

    const makeSolid = (color) => {
      const c = document.createElement("canvas");
      c.width = cell;
      c.height = cell;
      const g = c.getContext("2d");
      g.fillStyle = color;
      g.fillRect(0, 0, cell, cell);
      return c;
    };

    const makeChecker = (bgColor, fgColor) => {
      const c = document.createElement("canvas");
      c.width = cell;
      c.height = cell;
      const g = c.getContext("2d");
      g.fillStyle = bgColor;
      g.fillRect(0, 0, cell, cell);
      g.fillStyle = fgColor;
      for (let py = 0; py < cell; py += dot) {
        const ry = (py / dot) | 0;
        for (let px = 0; px < cell; px += dot) {
          const rx = (px / dot) | 0;
          if (((rx + ry) & 1) === 0) {
            g.fillRect(px, py, dot, dot);
          }
        }
      }
      return c;
    };

    tiles = {
      sky: makeSolid(sky),
      skyMidChk: makeChecker(sky, mid),
      mid: makeSolid(mid),
      midGroundChk: makeChecker(ground, mid),
      ground: makeSolid(ground),
      cloudWhite: makeSolid(cloudWhite),
    };
    return tiles;
  };
}

/**
 * 1:1 Andreas Vision In-Place Organic Morphing Pixel-Cloud Mosaic (#earth-exit-dither)
 * - Exact 176px (8 rows × 22px square macro-blocks) matching andreas.vision
 * - Anchored grid: blocks mutate & ripple organically IN PLACE over time (NO conveyor-belt panning!)
 * - Exact 5-tone palette: #00AAFF sky, 2px #00AAFF/#77CCFF dither, #77CCFF mid,
 *   2px #77CCFF/ground dither, sunlit #FFFFFF floating cloud caps & ground
 */
function drawExitBridge(canvas, timeSec, getExitTiles) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.floor(rect.width));
  const h = Math.max(160, Math.floor(rect.height));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const ctx = canvas.getContext("2d");
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const groundColor = isDark ? "#0E0E10" : "#FFFFFF";

  // Match andreas.vision exact 22px square blocks (8 rows = 176px, always even for 2px checkerboard alignment)
  const cell = Math.max(18, Math.min(22, Math.round((h / 8) / 2) * 2));
  const cols = Math.ceil(w / cell);
  const rows = 8;
  const tiles = getExitTiles(cell, isDark);

  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = groundColor;
  ctx.fillRect(0, 0, w, h);

  // Calm in-place time evolution: blocks quietly rise, split, and morph right in their grid slots
  const t = timeSec * 0.48;

  for (let c = 0; c < cols; c++) {
    // 1. Slowly breathing skyline depth per column (floorRow in {4, 5, 6}, row 7 always pure ground)
    const hWave =
      noise3D(c * 0.13, 1.3, t * 0.52) * 0.65 +
      noise3D(c * 0.34, 4.7, t * 0.85) * 0.35;
    const floorRow = hWave < 0.32 ? 4 : hWave < 0.72 ? 5 : 6;

    // 2. Multi-scale in-place cloud puff fields (spatial correlation = 2–4 block cumulus clusters)
    const nBroad = noise3D(c * 0.18, 11.4, t * 0.58);
    const nCluster = noise3D(c * 0.42, 23.8, t * 0.90);
    const nSpark = noise3D(c * 0.88, 37.2, t * 1.18);
    const cloudEnergy = nBroad * 0.56 + nCluster * 0.44;

    const isDeepBay = nBroad < 0.40 && nCluster < 0.54;
    const hasWhitePuff = !isDeepBay && cloudEnergy > 0.56;

    let puffTop = 99;
    let puffBottom = -1;
    let midTop = floorRow;

    if (hasWhitePuff) {
      puffTop = nCluster > 0.74 && nBroad > 0.58 ? 1 : 2;
      const puffHeight = nBroad > 0.68 && nSpark > 0.50 ? 2 : 1;
      puffBottom = Math.min(floorRow - 1, puffTop + puffHeight - 1);
      midTop = puffBottom + 1;
    } else if (!isDeepBay) {
      midTop = Math.max(2, floorRow - (nCluster > 0.60 ? 2 : 1));
    }

    // Crisp detached 1×1 sunlit white pixel wisp occasionally floating in sky bays (signature andreas.vision detail)
    const floatingWispRow =
      !hasWhitePuff && nSpark > 0.80
        ? (isDeepBay ? Math.max(2, floorRow - 1) : Math.max(2, midTop - 1))
        : -1;

    const bx = c * cell;

    for (let r = 0; r < rows; r++) {
      const by = r * cell;
      let tile;

      if (r === 0) {
        // Row 0 always pure #00AAFF so it joins seamlessly with the blue globe section above
        tile = tiles.sky;
      } else if (r > floorRow) {
        tile = tiles.ground;
      } else if (hasWhitePuff) {
        if (r < puffTop) {
          tile = tiles.sky;
        } else if (r <= puffBottom) {
          tile = tiles.cloudWhite;
        } else if (r === puffBottom + 1) {
          tile = nSpark < 0.22 ? tiles.skyMidChk : tiles.mid;
        } else if (r === puffBottom + 2) {
          tile = tiles.midGroundChk;
        } else {
          tile = tiles.ground;
        }
      } else if (isDeepBay) {
        if (r === floorRow) {
          tile = tiles.midGroundChk;
        } else if (r === floatingWispRow) {
          tile = tiles.cloudWhite;
        } else if (r === floorRow - 1 && nSpark > 0.54 && nSpark <= 0.72) {
          tile = tiles.skyMidChk;
        } else {
          tile = tiles.sky;
        }
      } else {
        // Soft light-blue cloud bank transitioning cleanly down to checkerboard skirt
        if (r === floatingWispRow) {
          tile = tiles.cloudWhite;
        } else if (r < midTop) {
          tile = tiles.sky;
        } else if (r === floorRow) {
          tile = midTop <= 2 && floorRow >= 5 && nCluster > 0.66 ? tiles.ground : tiles.midGroundChk;
        } else if (r === midTop && nSpark < 0.20) {
          tile = tiles.skyMidChk;
        } else if (r === floorRow - 1 && nCluster > 0.72 && nSpark < 0.45) {
          tile = tiles.midGroundChk;
        } else {
          tile = tiles.mid;
        }
      }

      ctx.drawImage(tile, bx, by);
    }
  }
}

export function initGlobeJourney() {
  const section = document.getElementById("globe-journey");
  const sticky = document.getElementById("globe-sticky");
  const canvas = document.getElementById("earth-canvas");
  const copyEl = document.getElementById("globe-copy");
  const progressLabel = document.getElementById("globe-stage-pill");
  const exitCanvas = document.getElementById("earth-exit-dither");
  if (!section || !sticky || !canvas) return;

  const world = buildWorldDistanceField();
  const macroTiles = buildMacroTiles();
  const getExitTiles = createExitTileCache();
  const stopVecs = JOURNEY_STOPS.map((s) => latLonToVec3(s.lon, s.lat));

  const GRID_N = 58;
  const SUB_S = 6;
  const globeBuf = document.createElement("canvas");
  globeBuf.width = GRID_N * SUB_S;
  globeBuf.height = GRID_N * SUB_S;
  const gCtx = globeBuf.getContext("2d");

  const ctx = canvas.getContext("2d");

  let targetProgress = 0;
  let smoothProgress = 0;
  let isGlobeInView = true;
  let isExitInView = true;

  // Track viewport visibility so we animate continuously at full fluidity whenever visible
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.target === section) isGlobeInView = entry.isIntersecting;
        if (entry.target === exitCanvas) isExitInView = entry.isIntersecting;
      }
    },
    { rootMargin: "200px 0px 200px 0px" }
  );
  io.observe(section);
  if (exitCanvas) io.observe(exitCanvas);

  function computeTargetProgress() {
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    return clamp(-rect.top / scrollable, 0, 1);
  }

  function renderGlobe(progress, timeSec) {
    const vw = sticky.clientWidth || window.innerWidth;
    const vh = sticky.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== Math.floor(vw * dpr) || canvas.height !== Math.floor(vh * dpr)) {
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
    }

    sticky.classList.toggle("is-blue", progress >= 0.09);

    const copyOpacity = smoothstep(0.76, 0.90, progress);
    if (copyEl) {
      copyEl.style.opacity = copyOpacity.toFixed(3);
      copyEl.style.transform = `translateY(${((1 - copyOpacity) * 26).toFixed(1)}px)`;
      copyEl.style.pointerEvents = copyOpacity > 0.5 ? "auto" : "none";
    }

    const enterT = smoothstep(0.0, 0.14, progress);
    const zoomOutT = smoothstep(0.12, 0.42, progress);
    const finaleT = smoothstep(0.75, 0.94, progress);

    const settledR = Math.min(vw * 0.36, vh * 0.37, 345);
    const zoomedR = settledR * 2.75;
    const finaleR = Math.min(vw * 0.25, vh * 0.24, 220);

    // Subtle continuous living breath on the sphere
    const ambientBreath = Math.sin(timeSec * 1.1) * 3.5;
    const r = lerp(zoomedR, settledR, zoomOutT) * (1 - finaleT) + finaleR * finaleT + ambientBreath;

    const startY = vh * 1.38;
    const zoomY = vh * 0.58;
    const midY = vh * 0.50;
    const endY = vh * 0.35;
    const cy = lerp(lerp(startY, zoomY, enterT), midY, zoomOutT) * (1 - finaleT) + endY * finaleT + Math.sin(timeSec * 0.9) * 4;
    const cx = vw * 0.5;

    // Base scroll-driven camera + gentle continuous ambient drift so the Earth is visibly alive hands-free!
    let camLon = 114;
    let camLat = 24;
    if (progress < 0.20) {
      const t = smoothstep(0.0, 0.20, progress);
      camLon = lerp(111, 118, t);
      camLat = lerp(22, 26, t);
    } else if (progress < 0.46) {
      const t = smoothstep(0.20, 0.46, progress);
      camLon = lerpLon(118, -76, t);
      camLat = lerp(26, 40, t);
    } else if (progress < 0.58) {
      const t = smoothstep(0.46, 0.58, progress);
      camLon = lerpLon(-76, -118, t);
      camLat = lerp(40, 36, t);
    } else if (progress < 0.82) {
      const t = smoothstep(0.58, 0.82, progress);
      camLon = lerpLon(-118, 118, t);
      camLat = lerp(36, 28, t);
    } else {
      const t = smoothstep(0.82, 1.0, progress);
      camLon = lerpLon(118, 134, t);
      camLat = lerp(28, 30, t);
    }

    // Continuous living sway / gentle drift even when scroll is completely stopped
    camLon += Math.sin(timeSec * 0.48) * 5.2;
    camLat += Math.cos(timeSec * 0.36) * 1.8;

    if (progressLabel) {
      let stageText = "Scroll to explore the journey";
      if (progress >= 0.12 && progress < 0.34) stageText = "Guangzhou · SCAU Design Roots";
      else if (progress >= 0.34 && progress < 0.50) stageText = "Boston · Sasaki (2× ASLA Awards)";
      else if (progress >= 0.50 && progress < 0.64) stageText = "Bay Area · UC Berkeley STEM";
      else if (progress >= 0.64 && progress < 0.72) stageText = "Shanghai · JPMorgan Equity Research";
      else if (progress >= 0.72 && progress < 0.80) stageText = "Shenzhen · Ulupia AI (Orbi 4.5M+)";
      else if (progress >= 0.80) stageText = "Hangzhou · Simplex AI · Tripo · Now";
      progressLabel.textContent = stageText;
      progressLabel.style.opacity = (smoothstep(0.08, 0.16, progress) * (1 - smoothstep(0.76, 0.86, progress))).toFixed(2);
    }

    // 1. Render Two-Tier Macro-Tile + Fine Sub-Pixel Halftone Earth + Drifting Pixel Clouds!
    gCtx.clearRect(0, 0, globeBuf.width, globeBuf.height);
    const halfGrid = GRID_N / 2;
    const sphereGridR = halfGrid - 1;

    const camLonRad = camLon * DEG;
    const camLatRad = camLat * DEG;
    const sinCamLat = Math.sin(camLatRad);
    const cosCamLat = Math.cos(camLatRad);
    const W = world.width;
    const H = world.height;
    const distMap = world.dist;

    const cloudDrift = timeSec * 14; // degrees/sec cloud drift across the globe

    for (let gy = 0; gy < GRID_N; gy++) {
      const ny = (halfGrid - gy - 0.5) / sphereGridR;
      const ny2 = ny * ny;
      for (let gx = 0; gx < GRID_N; gx++) {
        const nx = (gx + 0.5 - halfGrid) / sphereGridR;
        const r2 = nx * nx + ny2;
        if (r2 > 1.0) continue;

        const nz = Math.sqrt(1.0 - r2);
        const lat = Math.asin(clamp(ny * cosCamLat + nz * sinCamLat, -1, 1));
        const lon = camLonRad + Math.atan2(nx, nz * cosCamLat - ny * sinCamLat);

        const lonDegRaw = lon / DEG;
        const latDegRaw = lat / DEG;
        const lonDeg = ((lonDegRaw + 180) % 360 + 360) % 360;
        let latIdx = Math.floor(90 - latDegRaw);
        if (latIdx < 0) latIdx = 0;
        if (latIdx >= H) latIdx = H - 1;
        const lonIdx = Math.floor(lonDeg) % W;

        const d = distMap[latIdx * W + lonIdx];

        // Subtle drifting pixel cloud bands floating smoothly over the ocean
        const cLon = (lonDegRaw - cloudDrift) * DEG;
        const cLat = latDegRaw * DEG;
        const cloudField =
          Math.sin(cLon * 3.1 + Math.cos(cLat * 4.2)) *
          Math.cos(cLat * 3.6 - cLon * 1.4);

        let level;
        if (d === 0) {
          level = r2 > 0.94 ? 1 : 0;
        } else if (d === 1) {
          level = 2;
        } else if (d <= 4) {
          level = 3;
        } else if (d <= 8) {
          level = 4;
        } else {
          if (cloudField > 0.68) level = 2;        // soft drifting pixel cloud wisp
          else if (cloudField > 0.52) level = 4;   // light cloud shadow halftone
          else if (r2 > 0.90) level = 4;
          else if (r2 > 0.78) level = 5;
          else level = 6;
        }

        gCtx.drawImage(macroTiles[level], gx * SUB_S, gy * SUB_S);
      }
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const drawDiameter = (r / sphereGridR) * GRID_N;
    ctx.drawImage(globeBuf, cx - drawDiameter / 2, cy - drawDiameter / 2, drawDiameter, drawDiameter);
    ctx.restore();

    // 2. Draw Double-Stroked Great-Circle Route Arc + Animated Travelling Pulse Spark
    const routeProgress = clamp((progress - 0.12) / 0.70, 0, 1);
    const totalLegs = JOURNEY_STOPS.length - 1;
    const scaled = routeProgress * totalLegs;

    let tipPoint = null;
    let prevTipPoint = null;
    const allVisiblePts = [];

    if (routeProgress > 0.005) {
      const visibleSegments = [];
      let currentSeg = [];

      for (let leg = 0; leg < totalLegs; leg++) {
        const legT = clamp(scaled - leg, 0, 1);
        if (legT <= 0) break;

        const steps = 30;
        const maxStep = Math.max(1, Math.ceil(steps * legT));
        for (let s = 0; s <= maxStep; s++) {
          const frac = s / steps;
          const actualFrac = Math.min(frac, legT);
          const v = slerpVec3(stopVecs[leg], stopVecs[leg + 1], actualFrac);
          const pt = projectVec3(v, camLon, camLat, cx, cy, r);

          if (pt.visible) {
            currentSeg.push(pt);
            allVisiblePts.push(pt);
          } else if (currentSeg.length > 0) {
            visibleSegments.push(currentSeg);
            currentSeg = [];
          }

          if (legT < 1 || leg === totalLegs - 1) {
            prevTipPoint = tipPoint;
            tipPoint = pt;
          }
          if (frac >= legT) break;
        }
      }
      if (currentSeg.length > 0) visibleSegments.push(currentSeg);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const seg of visibleSegments) {
        if (seg.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(seg[0].x, seg[0].y);
        for (let i = 1; i < seg.length; i++) ctx.lineTo(seg[i].x, seg[i].y);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.strokeStyle = "#00AAFF";
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      // Continuous animated bright white pulse travelling along the drawn route!
      if (allVisiblePts.length > 4) {
        const pulseIdx = Math.floor(((timeSec * 0.45) % 1) * (allVisiblePts.length - 1));
        const pp = allVisiblePts[pulseIdx];
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Waypoint Hollow Pins with Continuous Breathing Rings + City Flag Pills
    const pillAligns = {
      guangzhou: "left",
      boston: "right",
      berkeley: "left",
      shanghai: "right",
      shenzhen: "bottom",
      hangzhou: "top",
    };

    JOURNEY_STOPS.forEach((stop, idx) => {
      const revealAlpha = smoothstep(stop.revealAt - 0.04, stop.revealAt + 0.04, progress);
      if (revealAlpha <= 0.01) return;

      const pt = projectPoint(stop.lon, stop.lat, camLon, camLat, cx, cy, r);
      if (!pt.visible) return;
      const limbFade = smoothstep(0.05, 0.22, pt.z);
      const alpha = revealAlpha * limbFade;

      // Continuous breathing radar pulse ring around each active city pin
      const ringPhase = (timeSec * 0.75 + idx * 0.28) % 1;
      ctx.save();
      ctx.globalAlpha = alpha * (1 - ringPhase) * 0.7;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5 + ringPhase * 13, 0, Math.PI * 2);
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Pin core
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = "#00AAFF";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
      ctx.restore();

      let pillAlpha = alpha;
      if (progress > 0.72 && (stop.id === "shanghai" || stop.id === "guangzhou")) {
        pillAlpha = 0;
      }
      drawCityPill(ctx, stop, pt.x, pt.y, pillAlpha, pillAligns[stop.id] || "right");
    });

    // 4. Continuously Galloping White Mascot (runs smoothly with both scroll AND time!)
    if (tipPoint && tipPoint.visible && routeProgress > 0.015) {
      const facingLeft = prevTipPoint ? tipPoint.x < prevTipPoint.x : false;
      const liveStride = routeProgress * 16 + timeSec * 1.9;
      drawAnimatedMascot(ctx, tipPoint.x, tipPoint.y, liveStride, facingLeft);
    }
  }

  // Continuous living 60fps animation loop (pauses automatically when Home view is hidden or offscreen!)
  function masterLoop(now) {
    const timeSec = now * 0.001;
    const homeVisible = !document.getElementById("view-home")?.hidden;

    if (homeVisible) {
      // Smoothly damp scroll progress toward target
      targetProgress = computeTargetProgress();
      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) > 0.0002) {
        smoothProgress += diff * 0.095;
      } else {
        smoothProgress = targetProgress;
      }

      if (isGlobeInView) {
        renderGlobe(smoothProgress, timeSec);
      }

      // Render in-place organic pixel-cloud morphing continuously (~24fps crisp living grid)
      if (isExitInView) {
        drawExitBridge(exitCanvas, timeSec, getExitTiles);
      }

      const secRect = section.getBoundingClientRect();
      const overBlue = sticky.classList.contains("is-blue") && secRect.top <= 48 && secRect.bottom >= -56;
      document.body.classList.toggle("on-blue-globe", overBlue);
    } else {
      document.body.classList.remove("on-blue-globe");
    }

    requestAnimationFrame(masterLoop);
  }

  window.addEventListener("scroll", () => {
    targetProgress = computeTargetProgress();
  }, { passive: true });

  window.addEventListener("resize", () => {
    targetProgress = computeTargetProgress();
    smoothProgress = targetProgress;
    drawExitBridge(exitCanvas, performance.now() * 0.001, getExitTiles);
  });

  // Boot continuous living loop
  targetProgress = computeTargetProgress();
  smoothProgress = targetProgress;
  drawExitBridge(exitCanvas, 0, getExitTiles);
  renderGlobe(smoothProgress, 0);
  requestAnimationFrame(masterLoop);

  window.__refreshGlobe = () => {
    targetProgress = computeTargetProgress();
    smoothProgress = targetProgress;
    drawExitBridge(exitCanvas, performance.now() * 0.001, getExitTiles);
    renderGlobe(smoothProgress, performance.now() * 0.001);
  };
}
