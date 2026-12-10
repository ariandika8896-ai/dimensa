import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

// ==================== LEVEL 5: MISTERI GURUN MESIR — SKY & PARALLAX ====================

export function drawEgyptDesertSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Hot bright Egyptian desert sky gradient (azure zenith -> pale turquoise -> warm golden haze)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#0284C7');
  skyGrad.addColorStop(0.38, '#38BDF8');
  skyGrad.addColorStop(0.72, '#FDE68A');
  skyGrad.addColorStop(1, '#F59E0B');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Screen-fixed blazing desert sun with warm heat halo
  const sunX = Math.round(Math.max(140, viewWidth * 0.78));
  const sunY = 74;

  const sunGlow = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 175);
  sunGlow.addColorStop(0, 'rgba(255, 251, 235, 0.96)');
  sunGlow.addColorStop(0.32, 'rgba(253, 224, 71, 0.48)');
  sunGlow.addColorStop(0.72, 'rgba(251, 146, 60, 0.14)');
  sunGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 175, 0, Math.PI * 2);
  ctx.fill();

  // Diagonal desert sunbeams
  for (let r = 0; r < 3; r += 1) {
    ctx.fillStyle = 'rgba(254, 249, 195, 0.08)';
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX - 190 - r * 115, logicalHeight);
    ctx.lineTo(sunX - 105 - r * 115, logicalHeight);
    ctx.closePath();
    ctx.fill();
  }

  // Crisp blocky pixel sun core
  pxRect(ctx, sunX - 30, sunY - 24, 60, 48, '#FACC15');
  pxRect(ctx, sunX - 24, sunY - 30, 48, 60, '#FACC15');
  pxRect(ctx, sunX - 20, sunY - 20, 40, 40, '#FEF08A');
  pxRect(ctx, sunX - 13, sunY - 13, 26, 26, '#FFFBEB');

  // Sparse sun-bleached desert cirrus wisps drifting slowly via animation time only
  for (let i = 0; i < 5; i += 1) {
    const span = viewWidth + 520;
    const rawX = i * 380 - time * 9;
    const cx = ((rawX % span) + span) % span - 180;
    const cy = 54 + (i % 3) * 28;
    ctx.globalAlpha = 0.55;
    pxRect(ctx, cx, cy, 86, 8, '#FEF9C3');
    pxRect(ctx, cx + 16, cy - 6, 52, 6, '#FFFBEB');
    pxRect(ctx, cx - 10, cy + 5, 64, 5, '#FDE68A');
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}

function drawSteppedBackgroundPyramid(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  baseY: number,
  halfW: number,
  height: number,
  litColor: string,
  shadeColor: string,
  capColor: string
) {
  const tiers = Math.max(8, Math.round(height / 8));
  for (let t = 0; t < tiers; t += 1) {
    const frac = (t + 1) / tiers;
    const tw = Math.max(8, Math.round(halfW * 2 * frac));
    const ty = Math.round(baseY - height + (t * height) / tiers);
    const th = Math.ceil(height / tiers) + 1;
    const leftW = Math.round(tw * 0.56);
    pxRect(ctx, centerX - tw / 2, ty, leftW, th, litColor);
    pxRect(ctx, centerX - tw / 2 + leftW, ty, tw - leftW, th, shadeColor);
  }
  // Golden capstone apex
  pxRect(ctx, centerX - 6, baseY - height, 12, 8, capColor);
}

function drawDistantSphinxSilhouette(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number
) {
  // Weathered distant Sphinx profile (lion body + Nemes head)
  pxRect(ctx, x - 52, baseY - 26, 92, 26, '#B45309');
  pxRect(ctx, x - 48, baseY - 32, 76, 10, '#D97706');
  // Stretched lion paws forward
  pxRect(ctx, x + 28, baseY - 12, 34, 12, '#C27803');
  pxRect(ctx, x + 32, baseY - 14, 26, 4, '#F59E0B');
  // Nemes headdress & human face facing right
  pxRect(ctx, x + 10, baseY - 62, 26, 34, '#92400E');
  pxRect(ctx, x + 14, baseY - 66, 18, 8, '#D97706');
  pxRect(ctx, x + 18, baseY - 56, 14, 18, '#F59E0B');
  pxRect(ctx, x + 28, baseY - 50, 4, 4, '#78350F');
}

export function drawEgyptParallaxLandscape(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Layer 1: Static Great Pyramids of Giza (fixed on screen, never shifts with camera)
  const p1Span = 720;
  const p1Start = 0;
  const p1End = Math.ceil(viewWidth / p1Span);
  for (let i = p1Start; i <= p1End; i += 1) {
    const px = Math.round(i * p1Span);
    drawSteppedBackgroundPyramid(
      ctx,
      px + 210,
      368,
      145,
      168,
      '#FBBF24',
      '#B45309',
      '#FEF08A'
    );
    drawSteppedBackgroundPyramid(
      ctx,
      px + 420,
      374,
      105,
      122,
      '#F59E0B',
      '#92400E',
      '#FDE047'
    );
    drawSteppedBackgroundPyramid(
      ctx,
      px + 555,
      378,
      68,
      78,
      '#D97706',
      '#78350F',
      '#FACC15'
    );
  }

  // Static Far Rolling Sand Dunes
  const d1Step = 32;
  for (let sx = -d1Step; sx <= viewWidth + d1Step; sx += d1Step) {
    const rawY = 352 - Math.sin(sx * 0.0038) * 26 - Math.cos(sx * 0.0021) * 14;
    const dy = Math.round(rawY / 6) * 6;
    pxRect(ctx, sx, dy, d1Step + 1, logicalHeight - dy, '#D97706');
    pxRect(ctx, sx, dy, d1Step + 1, 6, '#FBBF24');
  }

  // Layer 2: Static Distant Sphinx & Ancient Temple Colonnade Silhouettes
  const p2Span = 640;
  const p2Start = 0;
  const p2End = Math.ceil(viewWidth / p2Span);
  for (let i = p2Start; i <= p2End; i += 1) {
    const rx = Math.round(i * p2Span);
    if (i % 2 === 0) {
      drawDistantSphinxSilhouette(ctx, rx + 260, 396);
    } else {
      // Distant Egyptian temple colonnade & obelisk silhouette
      pxRect(ctx, rx + 180, 326, 92, 68, '#92400E');
      pxRect(ctx, rx + 174, 318, 104, 10, '#B45309');
      for (let c = 0; c < 4; c += 1) {
        pxRect(ctx, rx + 190 + c * 22, 336, 10, 58, '#D97706');
      }
      pxRect(ctx, rx + 310, 296, 14, 98, '#B45309');
      pxRect(ctx, rx + 313, 286, 8, 10, '#FACC15');
    }
  }

  // Static Mid Golden Sand Dunes
  const d2Step = 26;
  for (let sx = -d2Step; sx <= viewWidth + d2Step; sx += d2Step) {
    const rawY = 392 - Math.sin(sx * 0.0056 + 1.2) * 20 - Math.cos(sx * 0.0031) * 10;
    const dy = Math.round(rawY / 6) * 6;
    pxRect(ctx, sx, dy, d2Step + 1, logicalHeight - dy, '#B45309');
    pxRect(ctx, sx, dy, d2Step + 1, 6, '#F59E0B');
  }

  // Layer 3: Static Near Sunlit Dune Ridge + Drifting Golden Dust Motes
  const d3Step = 24;
  for (let sx = -d3Step; sx <= viewWidth + d3Step; sx += d3Step) {
    const rawY = 418 - Math.sin(sx * 0.008) * 12;
    const dy = Math.round(rawY / 6) * 6;
    pxRect(ctx, sx, dy, d3Step + 1, logicalHeight - dy, '#92400E');
    pxRect(ctx, sx, dy, d3Step + 1, 5, '#D97706');
  }

  // Subtle ambient desert dust shimmering in hot breeze (animated by time only)
  for (let d = 0; d < 18; d += 1) {
    const span = viewWidth + 140;
    const rawX = d * 113 - time * (32 + (d % 4) * 10);
    const dx = ((rawX % span) + span) % span - 40;
    const dy = 140 + ((d * 47 + Math.sin(time * 1.8 + d) * 18) % 270);
    ctx.globalAlpha = 0.25 + 0.15 * Math.sin(time * 3 + d);
    pxRect(ctx, Math.round(dx), Math.round(dy), 4, 2, '#FEF08A');
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}

// ==================== LEVEL 5: GROUND, PLATFORMS & OASIS POOLS ====================

export function drawOasisWaterPool(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  groundY: number,
  logicalHeight: number,
  time: number
) {
  const width = endX - startX;
  if (width <= 0) return;

  const waterY = groundY + 26;
  ctx.save();

  // Cool oasis basin walls & golden wet-sand shoreline slope
  pxRect(ctx, startX, groundY + 10, width, 18, '#B45309');
  pxRect(ctx, startX, groundY + 18, width, 10, '#D97706');

  // Deep turquoise oasis body
  pxRect(ctx, startX, waterY, width, logicalHeight - waterY + 24, '#0369A1');
  pxRect(ctx, startX, waterY, width, 24, '#0284C7');
  pxRect(ctx, startX, waterY, width, 10, '#0EA5E9');

  // Animated crystal ripples & sunlit sparkles
  for (let wx = startX; wx < endX; wx += 16) {
    const bw = Math.min(16, endX - wx);
    const wave = Math.round(Math.sin(wx * 0.08 + time * 3.8) * 2.5);
    pxRect(ctx, wx, waterY + wave, bw, 5, '#38BDF8');
    if (Math.floor(wx / 16) % 3 === 0) {
      pxRect(ctx, wx + 3, waterY + wave - 1, Math.min(8, bw - 4), 3, '#BAE6FD');
    }
    if (Math.floor(wx / 16) % 4 === 1) {
      pxRect(ctx, wx + 4, waterY + 14 + wave, 6, 3, '#7DD3FC');
    }
  }

  // Lush oasis reeds along edges of water chasm
  for (const edgeX of [startX + 6, endX - 18]) {
    if (width < 50) continue;
    pxRect(ctx, edgeX, waterY - 12, 3, 14, '#15803D');
    pxRect(ctx, edgeX + 5, waterY - 16, 3, 18, '#22C55E');
    pxRect(ctx, edgeX + 10, waterY - 10, 3, 12, '#16A34A');
  }

  ctx.restore();
}

export function drawDesertSandGround(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Deep sandstone & ochre subsoil strata
  pxRect(ctx, x, y + 16, w, h - 16, '#92400E');
  pxRect(ctx, x, y + 16, w, 24, '#B45309');

  // Stratified sandstone brick blocks inside ground
  for (let sx = x + 16; sx < x + w - 24; sx += 48) {
    pxRect(ctx, sx, y + 26, 36, 14, '#A16207');
    pxRect(ctx, sx + 2, y + 28, 32, 3, '#CA8A04');
    pxRect(ctx, sx + 12, y + 48, 30, 14, '#78350F');
  }

  // Carved edge sandstone retaining blocks at oasis/chasm borders
  pxRect(ctx, x, y + 14, 14, h - 14, '#78350F');
  pxRect(ctx, x + w - 14, y + 14, 14, h - 14, '#78350F');
  pxRect(ctx, x + 2, y + 16, 10, 12, '#D97706');
  pxRect(ctx, x + w - 12, y + 16, 10, 12, '#D97706');

  // Bright golden-sand surface crust
  pxRect(ctx, x, y, w, 18, '#EAB308');
  pxRect(ctx, x, y, w, 6, '#FDE047');
  pxRect(ctx, x, y, w, 2, '#FEF9C3');

  for (let bx = x; bx < x + w; bx += 20) {
    const drop = ((Math.floor(bx / 20) % 3) + 1) * 3;
    pxRect(ctx, bx, y + 16, 14, drop, '#CA8A04');
    if (Math.floor(bx / 20) % 2 === 0) {
      pxRect(ctx, bx + 6, y + 8, 5, 3, '#F59E0B');
    }
  }

  // Subtle desert grass tufts / dry sand ripples
  for (let tx = x + 24; tx < x + w - 24; tx += 92) {
    const sway = Math.round(Math.sin(time * 2.5 + tx * 0.05) * 1);
    pxRect(ctx, tx + sway, y - 5, 3, 5, '#CA8A04');
    pxRect(ctx, tx + 5 + sway, y - 3, 3, 3, '#FACC15');
  }

  ctx.strokeStyle = '#713F12';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, 18);

  ctx.restore();
}

export function drawSandstonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();

  pxRect(ctx, x, y, w, h, '#92400E');
  pxRect(ctx, x + 2, y + 2, w - 4, h - 4, '#D97706');
  // Clear sunlit top slab for effortless platform readability
  pxRect(ctx, x, y, w, 7, '#FDE047');
  pxRect(ctx, x + 2, y + 2, w - 4, 3, '#FEF9C3');

  // Block masonry joints & Egyptian hieroglyph band accents
  for (let bx = x + 28; bx < x + w - 12; bx += 28) {
    pxRect(ctx, bx, y + 7, 2, h - 9, '#78350F');
  }
  for (let hx = x + 10; hx < x + w - 14; hx += 28) {
    pxRect(ctx, hx, y + 10, 8, 3, '#B45309');
  }

  ctx.strokeStyle = '#451A03';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  ctx.restore();
}

export function drawTombStonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isShelterTop = false
) {
  ctx.save();

  // Royal limestone / lapis-trimmed platform (distinct royal tomb stone)
  pxRect(ctx, x, y, w, h, '#451A03');
  pxRect(ctx, x + 2, y + 2, w - 4, h - 4, isShelterTop ? '#D97706' : '#B45309');
  pxRect(ctx, x, y, w, 6, isShelterTop ? '#34D399' : '#FACC15');
  pxRect(ctx, x + 2, y + 2, w - 4, 2, isShelterTop ? '#ECFDF5' : '#FEF9C3');

  // Royal lapis-blue inlaid diamonds along middle
  for (let lx = x + 14; lx < x + w - 16; lx += 32) {
    pxRect(ctx, lx, y + 9, 10, 5, isShelterTop ? '#059669' : '#1D4ED8');
    pxRect(ctx, lx + 3, y + 10, 4, 3, '#FDE047');
  }

  ctx.strokeStyle = isShelterTop ? '#065F46' : '#451A03';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  ctx.restore();
}

export function drawDesertBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();

  // Sandstone pillars with golden caps at bridge ends
  pxRect(ctx, x + 2, y - 34, 14, 36, '#B45309');
  pxRect(ctx, x + w - 16, y - 34, 14, 36, '#B45309');
  pxRect(ctx, x, y - 38, 18, 6, '#FACC15');
  pxRect(ctx, x + w - 18, y - 38, 18, 6, '#FACC15');

  // Rope handrail curving gently
  const midX = x + w / 2;
  for (let rx = x + 12; rx < x + w - 14; rx += 12) {
    const norm = (rx - midX) / (w / 2);
    const ry = Math.round(y - 11 - norm * norm * 18);
    pxRect(ctx, rx, ry, 12, 3, '#D97706');
  }

  // Cedar wood planks
  for (let px = x; px < x + w; px += 20) {
    const pw = Math.min(18, x + w - px);
    pxRect(ctx, px, y, pw, h, '#78350F');
    pxRect(ctx, px, y, pw, 6, '#D97706');
    pxRect(ctx, px + 3, y + 2, pw - 6, 2, '#FBBF24');
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px, y, pw, h);
  }

  ctx.restore();
}

// ==================== LEVEL 5: VEGETATION & LANDMARK PROPS ====================

/** Pohon Kaktus — jelas berbeda dari pohon kelapa (batang sukulen bergerigi, lengan samping, duri & bunga) */
export function drawDesertCactusProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Sandy mound at base
  pxRect(ctx, -18, -5, 36, 6, '#CA8A04');

  // Main ribbed tall cactus trunk
  pxRect(ctx, -8, -74, 16, 74, '#15803D');
  pxRect(ctx, -5, -76, 10, 76, '#22C55E');
  pxRect(ctx, -2, -74, 3, 70, '#4ADE80');
  pxRect(ctx, 4, -72, 4, 70, '#14532D');

  // Left arm
  const leftArmY = variant % 2 === 0 ? -52 : -44;
  pxRect(ctx, -24, leftArmY, 16, 10, '#15803D');
  pxRect(ctx, -24, leftArmY - 20, 10, 22, '#22C55E');
  pxRect(ctx, -22, leftArmY - 22, 6, 4, '#4ADE80');

  // Right arm
  const rightArmY = variant % 2 === 0 ? -42 : -56;
  pxRect(ctx, 8, rightArmY, 16, 10, '#15803D');
  pxRect(ctx, 14, rightArmY - 22, 10, 24, '#22C55E');
  pxRect(ctx, 16, rightArmY - 24, 6, 4, '#4ADE80');

  // Crisp cactus spine pixels
  [-62, -46, -30, -16].forEach((sy) => {
    pxRect(ctx, -11, sy, 3, 2, '#FEF08A');
    pxRect(ctx, 8, sy + 4, 3, 2, '#FEF08A');
  });

  // Desert bloom flower on top of cactus
  pxRect(ctx, -4, -81, 8, 5, variant % 2 === 0 ? '#F43F5E' : '#FACC15');
  pxRect(ctx, -2, -83, 4, 3, '#FFFBEB');

  ctx.restore();
}

/** Pohon Kelapa / Kurma Gurun — batang melengkung beruas, buah kelapa, pelepah lebar bergoyang */
export function drawDesertPalmTreeProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const bendDir = variant % 2 === 0 ? 1 : -1;
  const sway = Math.round(Math.sin(time * 2.2 + x * 0.03) * 3);

  // Segmented curved palm trunk
  const segments = 9;
  let curX = 0;
  for (let i = 0; i < segments; i += 1) {
    const sy = -(i + 1) * 11;
    const sw = Math.max(7, 13 - Math.floor(i / 2));
    curX = Math.round(Math.sin((i / segments) * 1.1) * 12 * bendDir + (i > 4 ? sway * 0.35 : 0));
    pxRect(ctx, curX - sw / 2, sy, sw, 11, i % 2 === 0 ? '#78350F' : '#92400E');
    pxRect(ctx, curX - sw / 2 + 2, sy + 1, 3, 9, '#B45309');
  }

  const topX = curX + Math.round(sway * 0.5);
  const topY = -segments * 11;

  // Cluster of coconuts beneath the fronds
  pxRect(ctx, topX - 8, topY + 2, 7, 7, '#451A03');
  pxRect(ctx, topX + 1, topY + 3, 7, 7, '#78350F');
  pxRect(ctx, topX - 3, topY + 6, 7, 7, '#451A03');

  // Sweeping feathery palm fronds (5 arched pixel blades)
  // Top-center frond
  pxRect(ctx, topX - 5, topY - 18, 10, 18, '#16A34A');
  pxRect(ctx, topX - 3, topY - 24, 6, 8, '#4ADE80');

  // Left upper & lower drooping fronds
  pxRect(ctx, topX - 30, topY - 12, 28, 8, '#15803D');
  pxRect(ctx, topX - 42, topY - 5, 22, 8, '#22C55E');
  pxRect(ctx, topX - 48, topY + 2, 14, 7, '#16A34A');

  pxRect(ctx, topX - 24, topY + 2, 22, 7, '#14532D');
  pxRect(ctx, topX - 34, topY + 8, 16, 7, '#15803D');

  // Right upper & lower drooping fronds
  pxRect(ctx, topX + 2, topY - 12, 28, 8, '#15803D');
  pxRect(ctx, topX + 20, topY - 5, 22, 8, '#22C55E');
  pxRect(ctx, topX + 34, topY + 2, 14, 7, '#16A34A');

  pxRect(ctx, topX + 2, topY + 2, 22, 7, '#14532D');
  pxRect(ctx, topX + 18, topY + 8, 16, 7, '#15803D');

  ctx.restore();
}

/** Piramida Latar Belakang (non-blocking landmark) */
export function drawPyramidLandmarkProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const h = 156;
  const halfW = 140;
  drawSteppedBackgroundPyramid(ctx, 0, 0, halfW, h, '#D97706', '#92400E', '#FACC15');

  // Carved tomb doorway portal at base (purely decorative landmark)
  pxRect(ctx, -20, -40, 40, 40, '#78350F');
  pxRect(ctx, -14, -34, 28, 34, '#1C1206');
  pxRect(ctx, -22, -44, 44, 6, '#F59E0B');
  pxRect(ctx, -6, -42, 12, 4, '#38BDF8');

  ctx.restore();
}

/** Patung Sphinx Latar Belakang (berkepala manusia dengan Nemes, bertubuh singa — non-blocking) */
export function drawSphinxLandmarkProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Pedestal base
  pxRect(ctx, -84, -10, 168, 10, '#78350F');
  // Recumbent lion body & hindquarters
  pxRect(ctx, -74, -54, 114, 44, '#B45309');
  pxRect(ctx, -70, -58, 102, 10, '#D97706');
  pxRect(ctx, -64, -46, 86, 28, '#C27803');
  // Lion tail curling up back
  pxRect(ctx, -80, -34, 8, 22, '#92400E');
  pxRect(ctx, -82, -40, 10, 8, '#D97706');
  // Long lion front paws stretched forward toward right
  pxRect(ctx, 26, -24, 52, 14, '#D97706');
  pxRect(ctx, 32, -26, 44, 5, '#F59E0B');
  pxRect(ctx, 68, -22, 10, 12, '#B45309');

  // Human Pharaoh head wearing Nemes headdress
  pxRect(ctx, 10, -102, 44, 50, '#92400E');
  pxRect(ctx, 14, -106, 36, 12, '#D97706');
  // Blue-gold headdress stripes on side flaps
  pxRect(ctx, 12, -92, 8, 36, '#1D4ED8');
  pxRect(ctx, 13, -84, 6, 4, '#FACC15');
  pxRect(ctx, 13, -72, 6, 4, '#FACC15');
  // Sculpted stone human face
  pxRect(ctx, 22, -94, 24, 28, '#F59E0B');
  pxRect(ctx, 25, -90, 18, 20, '#FBBF24');
  // Brow cobra & regal eyes
  pxRect(ctx, 31, -102, 6, 8, '#FACC15');
  pxRect(ctx, 28, -85, 5, 4, '#78350F');
  pxRect(ctx, 37, -85, 5, 4, '#78350F');
  pxRect(ctx, 33, -76, 6, 3, '#92400E');
  // Royal stone beard
  pxRect(ctx, 32, -70, 6, 14, '#78350F');

  ctx.restore();
}

/** Bangunan Kuil / Reruntuhan Kuno Mesir (non-blocking landmark) */
export function drawEgyptianTempleProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Back wall & shadowed portal
  pxRect(ctx, -64, -108, 128, 108, '#78350F');
  pxRect(ctx, -56, -100, 112, 100, '#B45309');
  pxRect(ctx, -18, -56, 36, 56, '#1C1206');

  // Four carved lotus sandstone columns
  [-48, -22, 12, 38].forEach((cx) => {
    pxRect(ctx, cx, -88, 12, 88, '#D97706');
    pxRect(ctx, cx + 2, -88, 4, 88, '#F59E0B');
    pxRect(ctx, cx - 2, -92, 16, 6, '#FACC15');
  });

  // Top entablature lintel with winged sun emblem
  pxRect(ctx, -70, -116, 140, 14, '#D97706');
  pxRect(ctx, -66, -113, 132, 4, '#FDE047');
  pxRect(ctx, -20, -111, 40, 5, '#38BDF8');
  pxRect(ctx, -6, -112, 12, 7, '#FACC15');

  ctx.restore();
}

/** Obelisk Mesir (non-blocking landmark) */
export function drawObeliskProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  pxRect(ctx, -16, -14, 32, 14, '#78350F');
  pxRect(ctx, -10, -108, 20, 94, '#D97706');
  pxRect(ctx, -7, -108, 7, 94, '#F59E0B');
  // Pyramidion golden tip
  pxRect(ctx, -10, -118, 20, 10, '#FACC15');
  pxRect(ctx, -6, -124, 12, 6, '#FEF08A');
  // Carved vertical hieroglyphs
  for (let hy = -94; hy <= -26; hy += 14) {
    pxRect(ctx, -3, hy, 6, 6, '#78350F');
  }

  ctx.restore();
}

export function drawDesertRockProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const w = variant % 2 === 0 ? 48 : 36;
  const h = variant % 2 === 0 ? 28 : 22;
  pxRect(ctx, -w / 2, -h, w, h, '#92400E');
  pxRect(ctx, -w / 2 + 4, -h - 6, w - 12, 10, '#B45309');
  pxRect(ctx, -w / 2 + 6, -h - 6, w - 20, 4, '#F59E0B');

  ctx.restore();
}

export function drawOasisBankProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Lush emerald grass patch around oasis shoreline
  pxRect(ctx, -28, -5, 56, 7, '#15803D');
  pxRect(ctx, -22, -8, 44, 5, '#22C55E');
  const sway = Math.round(Math.sin(time * 2.8 + x * 0.04) * 1.5);
  pxRect(ctx, -14 + sway, -18, 3, 12, '#16A34A');
  pxRect(ctx, -8 + sway, -22, 3, 16, '#4ADE80');
  pxRect(ctx, 8 + sway, -17, 3, 11, '#16A34A');
  pxRect(ctx, 14 + sway, -20, 3, 14, '#22C55E');

  ctx.restore();
}

export function drawStormShelterBannerProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  pxRect(ctx, -4, -64, 8, 64, '#78350F');
  pxRect(ctx, -58, -86, 116, 26, '#0F172A');
  pxRect(ctx, -56, -84, 112, 22, '#B45309');
  pxRect(ctx, -54, -82, 108, 18, '#1E293B');

  const pulse = 0.7 + 0.3 * Math.sin(time * 6);
  ctx.globalAlpha = pulse;
  pxRect(ctx, -54, -84, 112, 3, '#34D399');
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#FEF08A';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, -73);

  ctx.restore();
}

// ==================== LEVEL 5: ENEMY 1 — ULAR GURUN ====================

export interface DesertSnakeRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'burrowed' | 'emerging' | 'patrol' | 'windup' | 'bite';
  emergeProgress?: number;
}

export function drawDesertSnakeEnemy(
  ctx: CanvasRenderingContext2D,
  snake: DesertSnakeRenderState,
  time: number
) {
  const cx = Math.round(snake.x + snake.w / 2);
  const baseY = Math.round(snake.y + snake.h);

  ctx.save();
  ctx.translate(cx, baseY);

  if (snake.mode === 'burrowed') {
    // Camouflaged sand mound with subtle quiver & tiny peeking cobra crest
    const ripple = Math.round(Math.sin(time * 5 + cx * 0.1) * 1.5);
    pxRect(ctx, -22, -8, 44, 8, '#B45309');
    pxRect(ctx, -16, -12, 32, 6, '#D97706');
    pxRect(ctx, -10 + ripple, -14, 20, 4, '#F59E0B');
    // Tiny glowing amber eye slit warning attentive player
    pxRect(ctx, snake.dir * 4 - 2, -13, 4, 2, '#DC2626');
    ctx.restore();
    return;
  }

  ctx.scale(snake.dir, 1);
  const emergeFrac = snake.mode === 'emerging' ? Math.max(0.25, snake.emergeProgress ?? 0.6) : 1;
  const slither = Math.round(Math.sin(time * 13 + cx * 0.05) * 3);
  const strikeShift = snake.mode === 'bite' ? 12 : snake.mode === 'windup' ? -5 : 0;

  // Bursting sand pile when emerging from sand
  if (snake.mode === 'emerging') {
    pxRect(ctx, -22, -10, 44, 10, '#CA8A04');
    pxRect(ctx, -18, -14, 10, 6, '#FACC15');
    pxRect(ctx, 8, -14, 10, 6, '#FACC15');
  }

  const lift = Math.round((1 - emergeFrac) * 18);
  ctx.translate(0, lift);

  // Coiled/undulating sandy-camouflage body with clear diamond scale pattern
  pxRect(ctx, -24, -10 + Math.round(slither * 0.4), 14, 9, '#A16207');
  pxRect(ctx, -21, -8 + Math.round(slither * 0.4), 6, 4, '#78350F');
  pxRect(ctx, -14, -14 - Math.round(slither * 0.5), 16, 11, '#D97706');
  pxRect(ctx, -10, -11 - Math.round(slither * 0.5), 6, 5, '#451A03');
  pxRect(ctx, -2, -12 + Math.round(slither * 0.4), 16, 11, '#EAB308');
  pxRect(ctx, 3, -9 + Math.round(slither * 0.4), 5, 5, '#713F12');

  // Reared cobra neck & hood
  const headY = -28 + (snake.mode === 'windup' ? -4 : snake.mode === 'bite' ? 4 : 0);
  pxRect(ctx, 6 + Math.round(strikeShift * 0.3), -24, 12, 16, '#CA8A04');
  pxRect(ctx, 3 + Math.round(strikeShift * 0.4), headY + 4, 18, 12, '#92400E'); // hood flare
  pxRect(ctx, 6 + Math.round(strikeShift * 0.5), headY + 6, 12, 8, '#FDE047'); // belly scale pattern

  // Viper head, menacing eye & sharp white fangs
  pxRect(ctx, 8 + strikeShift, headY - 2, 18, 12, '#D97706');
  pxRect(ctx, 10 + strikeShift, headY, 14, 5, '#F59E0B');
  pxRect(ctx, 16 + strikeShift, headY + 1, 5, 4, '#EF4444');
  pxRect(ctx, 18 + strikeShift, headY + 2, 2, 2, '#FEF08A');

  // Sharp white fangs & flickering forked tongue
  pxRect(ctx, 20 + strikeShift, headY + 9, 3, 5, '#FFFFFF');
  pxRect(ctx, 24 + strikeShift, headY + 9, 2, 4, '#F8FAFC');
  if (snake.mode === 'windup' || snake.mode === 'bite' || Math.sin(time * 8) > 0.2) {
    pxRect(ctx, 26 + strikeShift, headY + 6, 7, 2, '#EF4444');
    pxRect(ctx, 32 + strikeShift, headY + 4, 3, 2, '#FCA5A5');
    pxRect(ctx, 32 + strikeShift, headY + 8, 3, 2, '#FCA5A5');
  }

  // Windup telegraph '!'
  if (snake.mode === 'windup') {
    pxRect(ctx, 12, headY - 20, 5, 9, '#FACC15');
    pxRect(ctx, 12, headY - 9, 5, 3, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 5: ENEMY 2 — BURUNG BANGKAI ====================

export interface VultureRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'hover' | 'windup' | 'swoop' | 'return';
}

export function drawVultureEnemy(
  ctx: CanvasRenderingContext2D,
  vulture: VultureRenderState,
  time: number
) {
  const cx = Math.round(vulture.x + vulture.w / 2);
  const cy = Math.round(vulture.y + vulture.h / 2);
  const flapSpeed = vulture.mode === 'windup' ? 22 : vulture.mode === 'swoop' ? 16 : 9.5;
  const wingOffset = Math.round(Math.sin(time * flapSpeed + cx * 0.04) * 11);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(vulture.dir, 1);

  // Wide dark-brown / blackish wingspan
  // Back/left wing
  pxRect(ctx, -34, -8 + wingOffset, 26, 6, '#1C1917');
  pxRect(ctx, -36, -3 + wingOffset, 28, 9, '#451A03');
  pxRect(ctx, -30, 5 + wingOffset, 20, 6, '#292524');
  pxRect(ctx, -34, -2 + wingOffset, 6, 4, '#78716C'); // feather tips

  // Front/right wing
  pxRect(ctx, 8, -8 + wingOffset, 26, 6, '#1C1917');
  pxRect(ctx, 8, -3 + wingOffset, 28, 9, '#451A03');
  pxRect(ctx, 10, 5 + wingOffset, 20, 6, '#292524');
  pxRect(ctx, 28, -2 + wingOffset, 6, 4, '#78716C');

  // Dark feathered vulture body & tail feathers
  pxRect(ctx, -18, 2, 12, 8, '#1C1917');
  pxRect(ctx, -11, -8, 22, 18, '#292524');
  pxRect(ctx, -9, -6, 18, 12, '#451A03');

  // Pale neck ruff
  pxRect(ctx, 5, -9, 9, 10, '#D6D3D1');

  // Bare vulture head & fierce amber eye
  pxRect(ctx, 10, -13, 12, 10, '#9A3412');
  pxRect(ctx, 12, -11, 8, 6, '#C2410C');
  pxRect(ctx, 16, -10, 3, 3, '#FEF08A');
  pxRect(ctx, 17, -9, 2, 2, '#0F172A');

  // Sharp hooked ivory beak
  pxRect(ctx, 21, -10, 8, 4, '#E2E8F0');
  pxRect(ctx, 26, -7, 4, 5, '#CBD5E1');

  // Talons extended downward during swoop
  const talonDrop = vulture.mode === 'swoop' ? 5 : 0;
  pxRect(ctx, -4, 10, 3, 6 + talonDrop, '#F59E0B');
  pxRect(ctx, 3, 10, 3, 6 + talonDrop, '#F59E0B');

  // Windup danger indicator before swoop
  if (vulture.mode === 'windup') {
    pxRect(ctx, -2, -30, 5, 9, '#F97316');
    pxRect(ctx, -2, -19, 5, 3, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 5: ENEMY 3 — MUMI (LAMBAT & KAKU, BUKAN BOSS) ====================

export interface MummyRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'walk' | 'windup' | 'attack' | 'idle';
}

export function drawMummyEnemy(
  ctx: CanvasRenderingContext2D,
  mummy: MummyRenderState,
  time: number
) {
  const cx = Math.round(mummy.x + mummy.w / 2);
  const baseY = Math.round(mummy.y + mummy.h);
  // Stiff slow shambling cadence
  const walkCycle = mummy.mode === 'walk' ? Math.sin(time * 4.5 + cx * 0.04) : 0;
  const stiffnessTilt = mummy.mode === 'walk' ? walkCycle * 0.06 : mummy.mode === 'attack' ? 0.14 : 0;
  const stepLeg = Math.round(walkCycle * 4);
  const armRaise = mummy.mode === 'attack' ? -5 : mummy.mode === 'windup' ? -7 : 0;

  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(mummy.dir, 1);
  ctx.rotate(stiffnessTilt);

  // Heavy stiff wrapped legs
  pxRect(ctx, -10 + stepLeg, -20, 8, 20, '#A8A29E');
  pxRect(ctx, -9 + stepLeg, -16, 6, 4, '#E7E5E4');
  pxRect(ctx, 2 - stepLeg, -20, 8, 20, '#78716C');
  pxRect(ctx, 3 - stepLeg, -12, 6, 4, '#D6D3D1');

  // Bandaged torso with weathered sepulchral strips & torn hanging wrap
  pxRect(ctx, -13, -46, 26, 28, '#D6D3D1');
  pxRect(ctx, -11, -44, 22, 6, '#F5F5F4');
  pxRect(ctx, -12, -36, 24, 5, '#A8A29E');
  pxRect(ctx, -11, -29, 22, 6, '#E7E5E4');
  pxRect(ctx, -9, -22, 18, 4, '#78716C');

  // Torn dangling bandage cloth trailing behind / fluttering slowly
  const sway = Math.round(Math.sin(time * 3.5 + cx) * 2.5);
  pxRect(ctx, -18 - Math.abs(sway), -38, 6, 18, '#E7E5E4');
  pxRect(ctx, -21 - Math.abs(sway), -22, 5, 10, '#A8A29E');
  pxRect(ctx, -8 + sway, -24, 4, 12, '#F5F5F4');

  // Stiff outstretched mummy arms wrapped in torn bandages
  pxRect(ctx, 6, -42 + armRaise, 20, 7, '#E7E5E4');
  pxRect(ctx, 10, -40 + armRaise, 16, 3, '#A8A29E');
  pxRect(ctx, 22, -36 + armRaise, 4, 10, '#D6D3D1'); // dangling arm strip

  // Bandaged skull head + shadowed eerie face + dim glowing eyes
  pxRect(ctx, -11, -64, 22, 19, '#E7E5E4');
  pxRect(ctx, -9, -62, 18, 5, '#F5F5F4');
  pxRect(ctx, -10, -56, 20, 4, '#A8A29E');
  // Dark sunken face gap between bandages
  pxRect(ctx, 1, -59, 9, 10, '#1C1917');
  // Dim eerie glowing eye (golden-amber -> bright red when preparing heavy strike)
  const eyeCol = mummy.mode === 'windup' || mummy.mode === 'attack' ? '#EF4444' : '#FBBF24';
  ctx.globalAlpha = 0.72 + 0.25 * Math.sin(time * 4);
  pxRect(ctx, 4, -57, 4, 3, eyeCol);
  pxRect(ctx, 5, -56, 2, 2, '#FEF08A');
  ctx.globalAlpha = 1;

  // Telegraph '!' before heavy mummy slam
  if (mummy.mode === 'windup') {
    pxRect(ctx, -2, -80, 5, 9, '#FACC15');
    pxRect(ctx, -2, -69, 5, 3, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 5: OBSTACLE — BADAI PASIR MENERJANG ====================

export type SandstormPhase = 'idle' | 'warning' | 'active' | 'fading' | 'done';

export function drawSandstormZoneHints(
  ctx: CanvasRenderingContext2D,
  shelterMinX: number,
  shelterMaxX: number,
  safeCeilingY: number,
  phase: SandstormPhase,
  time: number
) {
  ctx.save();
  const pulse = 0.55 + 0.35 * Math.sin(time * 5.2);
  const w = shelterMaxX - shelterMinX;

  // Subtle safe-refuge canopy highlight above highest platform
  ctx.globalAlpha = phase === 'warning' || phase === 'active' ? 0.28 : 0.14;
  ctx.fillStyle = '#10B981';
  ctx.fillRect(shelterMinX, safeCeilingY - 76, w, 70);
  ctx.globalAlpha = 1;

  // Crisp pixel badge label cleanly above coins on top refuge platform
  const badgeX = Math.round((shelterMinX + shelterMaxX) / 2);
  const badgeY = safeCeilingY - 96 + (phase === 'warning' ? Math.round(Math.sin(time * 8) * 3) : 0);
  pxRect(ctx, badgeX - 82, badgeY - 12, 164, 22, '#064E3B');
  ctx.strokeStyle = phase === 'warning' ? `rgba(250, 204, 21, ${pulse})` : '#34D399';
  ctx.lineWidth = 2;
  ctx.strokeRect(badgeX - 82, badgeY - 12, 164, 22);

  ctx.fillStyle = '#ECFDF5';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BERLINDUNG DI SINI', badgeX, badgeY - 1);

  ctx.restore();
}

export function drawSandstormWorldEffect(
  ctx: CanvasRenderingContext2D,
  state: {
    phase: SandstormPhase;
    wallX: number;
    wallWidth: number;
    safeCeilingY: number;
    groundY: number;
    zoneMinX: number;
    zoneMaxX: number;
    intensity: number;
  },
  time: number
) {
  if (state.phase === 'idle' || state.phase === 'done' || state.intensity <= 0.01) return;

  ctx.save();

  if (state.phase === 'warning') {
    // Rising desert wind streaks moving right-to-left to signal imminent storm
    ctx.globalAlpha = 0.45 * state.intensity;
    for (let s = 0; s < 16; s += 1) {
      const span = state.zoneMaxX - state.zoneMinX + 240;
      const sx =
        state.zoneMaxX +
        120 -
        (((time * (360 + (s % 4) * 55) + s * 83) % span));
      const sy = state.safeCeilingY + 12 + ((s * 29) % (state.groundY - state.safeCeilingY - 24));
      pxRect(ctx, Math.round(sx), Math.round(sy), 36 + (s % 3) * 14, 3, '#FDE047');
    }
    ctx.restore();
    return;
  }

  // Active / Fading sweeping sandstorm wall covering below safeCeilingY
  const topY = state.safeCeilingY + 4;
  const h = state.groundY - topY + 24;
  const wx = Math.round(state.wallX);
  const ww = Math.round(state.wallWidth);

  ctx.globalAlpha = Math.min(0.86, 0.78 * state.intensity);
  const stormGrad = ctx.createLinearGradient(wx, 0, wx + ww, 0);
  stormGrad.addColorStop(0, 'rgba(217, 119, 6, 0.15)');
  stormGrad.addColorStop(0.18, 'rgba(180, 83, 9, 0.92)');
  stormGrad.addColorStop(0.55, 'rgba(217, 119, 6, 0.95)');
  stormGrad.addColorStop(0.85, 'rgba(180, 83, 9, 0.85)');
  stormGrad.addColorStop(1, 'rgba(146, 64, 14, 0.1)');
  ctx.fillStyle = stormGrad;
  ctx.fillRect(wx, topY, ww, h);

  // Stepped jagged dust clouds & fast horizontal sand streaks inside storm wall
  ctx.globalAlpha = 0.92 * state.intensity;
  for (let row = 0; row < 12; row += 1) {
    const ry = topY + 8 + row * Math.floor((h - 24) / 12);
    const offset = ((time * (620 + (row % 3) * 90) + row * 71) % ww);
    const segX = wx + Math.round(ww - offset);
    pxRect(ctx, Math.max(wx, segX - 52), ry, 52, 6, row % 2 === 0 ? '#FEF08A' : '#F59E0B');
    pxRect(ctx, Math.max(wx, wx + ((segX + 160) % Math.max(40, ww - 40))), ry + 4, 34, 4, '#B45309');
  }

  // Rolling sand puffs along leading edge of storm wall
  for (let p = 0; p < 6; p += 1) {
    const py = topY + p * Math.floor(h / 6);
    const wobble = Math.round(Math.sin(time * 22 + p * 1.3) * 14);
    pxRect(ctx, wx - 10 + wobble, py, 26, Math.ceil(h / 6) + 2, '#D97706');
    pxRect(ctx, wx - 4 + wobble, py + 6, 12, 10, '#FDE047');
  }

  ctx.restore();
}

export function drawSandstormScreenOverlay(
  ctx: CanvasRenderingContext2D,
  viewWidth: number,
  logicalHeight: number,
  phase: SandstormPhase,
  intensity: number,
  time: number
) {
  if (phase !== 'active' && phase !== 'fading') return;
  if (intensity <= 0.02) return;

  ctx.save();
  // Atmospheric golden sand haze + fast high-speed streaks without blinding the top refuge
  ctx.globalAlpha = 0.18 * intensity;
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  ctx.globalAlpha = 0.45 * intensity;
  for (let i = 0; i < 14; i += 1) {
    const span = viewWidth + 160;
    const sx = span - (((time * (780 + (i % 4) * 110) + i * 97) % span)) - 80;
    const sy = 250 + ((i * 23) % (logicalHeight - 280));
    pxRect(ctx, Math.round(sx), Math.round(sy), 44, 3, '#FEF08A');
  }
  ctx.restore();
}

// ==================== LEVEL 5: FINAL GUARDIAN NPC — FIRAUN ====================

export function drawPharaohNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  nearPlayer: boolean,
  examPassed: boolean,
  reaction: NpcReactionState,
  facing: -1 | 1 = -1,
  exclaimProgress = 0
) {
  const breathe = Math.round(Math.sin(time * 2.3) * 1.5);
  const nod = reaction === 'talk' ? Math.round(Math.sin(time * 9) * 2) : 0;
  const cheer = reaction === 'pass' ? Math.abs(Math.round(Math.sin(time * 6) * 4)) : 0;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Royal golden ground shadow & aura
  ctx.fillStyle = 'rgba(234, 179, 8, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const auraGrad = ctx.createRadialGradient(0, -52, 8, 0, -52, 62);
  auraGrad.addColorStop(
    0,
    examPassed ? 'rgba(52, 211, 153, 0.34)' : 'rgba(250, 204, 21, 0.32)'
  );
  auraGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, -52, 62, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(facing, 1);

  // Royal sandals & bronze legs
  pxRect(ctx, -12, -26, 9, 26, '#B45309');
  pxRect(ctx, 3, -26, 9, 26, '#B45309');
  pxRect(ctx, -13, -5, 11, 5, '#FACC15');
  pxRect(ctx, 2, -5, 11, 5, '#FACC15');

  // Crisp White Royal Shendyt Kilt with Gold Ceremonial Apron
  const torsoY = -74 + breathe - cheer;
  pxRect(ctx, -16, torsoY + 26, 32, 26, '#FEFCE8');
  pxRect(ctx, -5, torsoY + 26, 10, 26, '#FACC15');
  pxRect(ctx, -16, torsoY + 24, 32, 5, '#D97706');

  // Bronze chest & Jeweled Gold/Lapis Usekh Collar
  pxRect(ctx, -15, torsoY, 30, 26, '#D97706');
  pxRect(ctx, -18, torsoY - 1, 36, 11, '#FACC15');
  pxRect(ctx, -12, torsoY + 2, 5, 5, '#1D4ED8');
  pxRect(ctx, -2, torsoY + 2, 5, 5, '#10B981');
  pxRect(ctx, 8, torsoY + 2, 5, 5, '#1D4ED8');

  // Golden Crook Scepter in raised hand
  const staffRaise = reaction === 'pass' ? -10 : reaction === 'greet' ? -5 : 0;
  pxRect(ctx, 18, torsoY - 14 + staffRaise, 5, 62, '#FACC15');
  pxRect(ctx, 14, torsoY - 22 + staffRaise, 14, 10, '#FDE047');
  pxRect(ctx, 17, torsoY - 19 + staffRaise, 8, 5, '#0284C7');
  // Pharaoh arms
  pxRect(ctx, -21, torsoY + 6, 7, 18, '#B45309');
  pxRect(ctx, -22, torsoY + 12, 8, 5, '#FACC15');
  pxRect(ctx, 14, torsoY + 6 + staffRaise * 0.4, 8, 16, '#B45309');

  // Head + Blue & Gold Striped Nemes Headdress + Uraeus Cobra Crest
  const headY = torsoY - 27 + nod;
  // Nemes side lappets draping over shoulders
  pxRect(ctx, -19, headY + 4, 8, 28, '#1D4ED8');
  pxRect(ctx, -18, headY + 10, 6, 4, '#FACC15');
  pxRect(ctx, -18, headY + 18, 6, 4, '#FACC15');
  pxRect(ctx, 11, headY + 4, 8, 28, '#1D4ED8');
  pxRect(ctx, 12, headY + 10, 6, 4, '#FACC15');
  pxRect(ctx, 12, headY + 18, 6, 4, '#FACC15');

  // Headdress crown dome
  pxRect(ctx, -14, headY - 6, 28, 12, '#FACC15');
  pxRect(ctx, -10, headY - 4, 20, 4, '#1D4ED8');
  // Uraeus cobra crest
  pxRect(ctx, -3, headY - 12, 6, 10, '#FDE047');
  pxRect(ctx, -2, headY - 10, 4, 3, '#EF4444');

  // Regal Pharaoh Face & False Beard
  pxRect(ctx, -11, headY + 4, 22, 20, '#B45309');
  pxRect(ctx, -9, headY + 6, 18, 16, '#D97706');
  pxRect(ctx, -6, headY + 11, 4, 3, '#0F172A');
  pxRect(ctx, 3, headY + 11, 4, 3, '#0F172A');
  pxRect(ctx, -2, headY + 23, 4, 10, '#0F172A'); // ceremonial beard
  pxRect(ctx, -2, headY + 26, 4, 2, '#FACC15');

  ctx.restore();

  // Animated '!' Exclamation Badge or Passed '✓' Indicator above Firaun
  if (exclaimProgress > 0) {
    const popScale =
      exclaimProgress < 0.35 ? 0.6 + (exclaimProgress / 0.35) * 0.65 : 1.05;
    const bounceY = Math.round(Math.sin(exclaimProgress * Math.PI) * 7);
    ctx.save();
    ctx.translate(0, -124 - bounceY);
    ctx.scale(popScale, popScale);
    pxRect(ctx, -12, -16, 24, 30, '#0F172A');
    pxRect(ctx, -10, -14, 20, 26, '#FACC15');
    pxRect(ctx, -3, -10, 6, 12, '#0F172A');
    pxRect(ctx, -3, 5, 6, 5, '#0F172A');
    ctx.restore();
  } else {
    const bob = Math.round(Math.sin(time * 3.5) * 2);
    drawNpcSpeechBanner(ctx, 0, -122 + bob, examPassed, nearPlayer, reaction, {
      npcName: 'Firaun Ramses',
      nearPrompt: 'FIRAUN RAMSES [E]',
      passHeadline: 'HEBAT! MISI KERAJAAN BERHASIL!',
      passSubtitle: 'Firaun Ramses merestui perjalananmu!',
      accentColor: '#FACC15',
    });
  }

  ctx.restore();
}
