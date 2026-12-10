import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

// ==================== LEVEL 6: BLUE MOON — KUTUKAN BULAN MERAH ====================
// Sky, Blood Moon with atmospheric dripping blood, drifting dark clouds, gothic silhouettes

export function drawBlueMoonSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Deep nocturnal gothic sky: dark blue -> deep purple -> black shadow near horizon
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#02040D');
  skyGrad.addColorStop(0.28, '#0A102E');
  skyGrad.addColorStop(0.62, '#1E113A');
  skyGrad.addColorStop(0.86, '#140924');
  skyGrad.addColorStop(1, '#07040F');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Subtle upper night stars (screen-fixed)
  for (let i = 0; i < 36; i += 1) {
    const sx = ((i * 157 + 43) % Math.max(400, Math.round(viewWidth)));
    const sy = 16 + ((i * 61) % 175);
    const twinkle = 0.25 + 0.45 * Math.sin(time * 2.2 + i * 1.4);
    ctx.globalAlpha = Math.max(0.12, twinkle);
    pxRect(ctx, sx, sy, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2, i % 4 === 0 ? '#FCA5A5' : '#C7D2FE');
  }
  ctx.globalAlpha = 1;

  // Large Screen-Fixed BLOOD MOON (Bulan Merah) replacing the sun completely
  const moonX = Math.round(Math.max(180, viewWidth * 0.76));
  const moonY = 82;
  const moonR = 46;

  // Faint crimson aura radiating from Blood Moon across the night sky
  const moonGlow = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, 240);
  moonGlow.addColorStop(0, 'rgba(239, 68, 68, 0.46)');
  moonGlow.addColorStop(0.32, 'rgba(185, 28, 28, 0.24)');
  moonGlow.addColorStop(0.68, 'rgba(127, 29, 29, 0.09)');
  moonGlow.addColorStop(1, 'rgba(69, 10, 10, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 240, 0, Math.PI * 2);
  ctx.fill();

  // Stepped blocky pixel Blood Moon disc (4px voxel bands)
  const step = 4;
  for (let dy = -moonR; dy <= moonR; dy += step) {
    const halfSpan = Math.floor(Math.sqrt(Math.max(0, moonR * moonR - dy * dy)) / step) * step;
    if (halfSpan <= 0) continue;
    pxRect(ctx, moonX - halfSpan, moonY + dy, halfSpan * 2, step, '#B91C1C');
    // Lit crimson inner crescent/highlight
    const innerSpan = Math.max(0, halfSpan - 6);
    if (innerSpan > 0 && dy < moonR - 8) {
      pxRect(ctx, moonX - innerSpan, moonY + dy, innerSpan * 2 - 4, step, '#DC2626');
    }
    if (dy < 8 && dy > -moonR + 10 && halfSpan > 14) {
      pxRect(ctx, moonX - Math.round(halfSpan * 0.75), moonY + dy, Math.round(halfSpan * 0.9), step, '#EF4444');
    }
  }

  // Dark blood-moon craters & surface texture
  pxRect(ctx, moonX - 20, moonY - 18, 12, 10, '#991B1B');
  pxRect(ctx, moonX - 18, moonY - 16, 6, 6, '#7F1D1D');
  pxRect(ctx, moonX + 10, moonY - 12, 14, 12, '#991B1B');
  pxRect(ctx, moonX + 14, moonY - 8, 8, 6, '#7F1D1D');
  pxRect(ctx, moonX - 6, moonY + 10, 16, 12, '#7F1D1D');
  pxRect(ctx, moonX + 16, moonY + 14, 8, 8, '#7F1D1D');
  pxRect(ctx, moonX - 28, moonY + 6, 10, 8, '#991B1B');

  // Atmospheric Blood Dripping Animation from bottom rim of the Blood Moon
  // Purely atmospheric sky visual — never damages player
  const dripSpecs = [
    { dx: -26, baseBottom: 38, speed: 34, cycle: 2.8, phase: 0.2, width: 4 },
    { dx: -12, baseBottom: 44, speed: 44, cycle: 2.3, phase: 1.1, width: 5 },
    { dx: 2, baseBottom: 46, speed: 38, cycle: 2.6, phase: 0.65, width: 5 },
    { dx: 16, baseBottom: 43, speed: 46, cycle: 2.2, phase: 1.7, width: 4 },
    { dx: 28, baseBottom: 37, speed: 32, cycle: 3.1, phase: 0.95, width: 4 },
  ];

  dripSpecs.forEach((d) => {
    const startX = moonX + d.dx;
    const rimY = moonY + d.baseBottom;
    const t = ((time + d.phase) % d.cycle) / d.cycle;

    // Thick crimson bead pooling at bottom rim
    const stretch = Math.round(4 + Math.min(1, t * 2.4) * 14);
    pxRect(ctx, startX - 1, rimY - 2, d.width + 2, 5, '#991B1B');
    pxRect(ctx, startX, rimY, d.width, Math.min(12, stretch), '#DC2626');

    // Detached falling blood drop fading smoothly into night air
    if (t > 0.22) {
      const fallFrac = (t - 0.22) / 0.78;
      const dropY = Math.round(rimY + 10 + fallFrac * fallFrac * (d.speed * 3.1));
      ctx.globalAlpha = Math.max(0, 1 - fallFrac * 0.92);
      pxRect(ctx, startX + 1, dropY - 6, Math.max(2, d.width - 2), 6, '#991B1B');
      pxRect(ctx, startX, dropY, d.width, 7, '#DC2626');
      pxRect(ctx, startX + 1, dropY + 2, 2, 3, '#FCA5A5');
      ctx.globalAlpha = 1;
    }
  });

  // Slow Dark Drifting Clouds (Awan Hitam) moving steadily across night sky
  const drawDarkCloud = (cx: number, cy: number, scale: number, alpha: number) => {
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    pxRect(ctx, -46, -4, 92, 14, '#090B14');
    pxRect(ctx, -34, -14, 68, 12, '#111827');
    pxRect(ctx, -18, -22, 36, 10, '#1E1B2E');
    // Faint crimson underside reflection from Blood Moon
    pxRect(ctx, -42, 7, 84, 3, '#450A0A');
    ctx.restore();
  };

  for (let i = 0; i < 6; i += 1) {
    const span = viewWidth + 520;
    const rawX = i * 330 - time * (10 + (i % 3) * 3.5);
    const cx = ((rawX % span) + span) % span - 220;
    const cy = 48 + (i % 3) * 34;
    drawDarkCloud(cx, cy, 0.9 + (i % 2) * 0.22, 0.78);
  }
  for (let i = 0; i < 5; i += 1) {
    const span = viewWidth + 580;
    const rawX = i * 410 - time * (16 + (i % 2) * 5);
    const cx = ((rawX % span) + span) % span - 240;
    const cy = 110 + (i % 3) * 28;
    drawDarkCloud(cx, cy, 1.15 + (i % 2) * 0.2, 0.68);
  }

  ctx.restore();
}

export function drawBlueMoonBackdrop(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Far dark violet/obsidian jagged mountain & spire ridge (screen-fixed)
  const stepFar = 32;
  for (let px = -stepFar; px <= viewWidth + stepFar; px += stepFar) {
    const rawY = 338 - Math.sin(px * 0.0046) * 36 - Math.cos(px * 0.0029) * 20;
    const hy = Math.round(rawY / 6) * 6;
    pxRect(ctx, px, hy, stepFar + 1, logicalHeight - hy, '#110B22');
    pxRect(ctx, px, hy, stepFar + 1, 5, '#311D54');
  }

  // Distant Gothic Castle & Village Skyline Silhouettes (screen-fixed)
  const span = 560;
  const count = Math.ceil(viewWidth / span) + 1;
  for (let i = 0; i < count; i += 1) {
    const bx = i * span;
    // Distant twin-spire Gothic manor silhouette
    pxRect(ctx, bx + 64, 286, 84, 96, '#0D0A1B');
    pxRect(ctx, bx + 56, 266, 20, 116, '#0B0816');
    pxRect(ctx, bx + 132, 260, 22, 122, '#0B0816');
    // Pointed spire tops
    pxRect(ctx, bx + 60, 246, 12, 20, '#161129');
    pxRect(ctx, bx + 64, 232, 4, 14, '#3F1D38');
    pxRect(ctx, bx + 136, 238, 14, 22, '#161129');
    pxRect(ctx, bx + 141, 224, 4, 14, '#3F1D38');
    // Distant crimson glowing windows
    pxRect(ctx, bx + 84, 306, 8, 12, '#991B1B');
    pxRect(ctx, bx + 104, 306, 8, 12, '#DC2626');
    pxRect(ctx, bx + 63, 280, 6, 10, '#B91C1C');
    pxRect(ctx, bx + 140, 276, 6, 10, '#DC2626');

    // Distant steep-roof village cottage silhouette
    pxRect(ctx, bx + 290, 314, 62, 68, '#0B0816');
    pxRect(ctx, bx + 286, 304, 70, 10, '#17112B');
    pxRect(ctx, bx + 296, 292, 50, 12, '#1F1638');
    pxRect(ctx, bx + 312, 280, 18, 12, '#2B1B45');
    pxRect(ctx, bx + 334, 282, 8, 22, '#0F0B1D'); // chimney
    pxRect(ctx, bx + 306, 328, 8, 10, '#DC2626');
    pxRect(ctx, bx + 328, 328, 8, 10, '#B91C1C');
  }

  // Closer dark misty moorland hill ridge (screen-fixed)
  const stepNear = 24;
  for (let px = -stepNear; px <= viewWidth + stepNear; px += stepNear) {
    const rawY = 402 - Math.sin(px * 0.0072 + 0.9) * 14 - Math.cos(px * 0.004) * 8;
    const hy = Math.round(rawY / 6) * 6;
    pxRect(ctx, px, hy, stepNear + 1, logicalHeight - hy, '#0B0917');
    pxRect(ctx, px, hy, stepNear + 1, 4, '#271A40');
  }

  // Drifting subtle crimson/indigo moonlit fog motes in background (time-only)
  for (let d = 0; d < 16; d += 1) {
    const mSpan = viewWidth + 120;
    const rawX = d * 127 - time * (20 + (d % 3) * 8);
    const mx = ((rawX % mSpan) + mSpan) % mSpan - 40;
    const my = 180 + ((d * 53 + Math.sin(time * 1.4 + d) * 14) % 210);
    ctx.globalAlpha = 0.22 + 0.14 * Math.sin(time * 2.5 + d);
    pxRect(ctx, Math.round(mx), Math.round(my), 4, 2, d % 2 === 0 ? '#EF4444' : '#818CF8');
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}

export function drawBlueMoonCrimsonGlowOverlay(
  ctx: CanvasRenderingContext2D,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();
  // Subtle dramatic crimson moonlight vignette over upper & side margins (never obscuring platforms)
  const pulse = 0.06 + 0.02 * Math.sin(time * 1.8);
  const redHaze = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  redHaze.addColorStop(0, `rgba(185, 28, 28, ${pulse + 0.05})`);
  redHaze.addColorStop(0.45, `rgba(127, 29, 29, ${pulse * 0.45})`);
  redHaze.addColorStop(1, 'rgba(15, 23, 42, 0.06)');
  ctx.fillStyle = redHaze;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);
  ctx.restore();
}

// ==================== LEVEL 6: PLATFORMS, CHASMS & BRIDGES ====================

export function drawMistChasmPool(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  groundY: number,
  logicalHeight: number,
  time: number
) {
  const width = endX - startX;
  if (width <= 0) return;

  ctx.save();
  const chasmGrad = ctx.createLinearGradient(0, groundY + 6, 0, logicalHeight + 20);
  chasmGrad.addColorStop(0, 'rgba(9, 7, 18, 0.45)');
  chasmGrad.addColorStop(0.45, 'rgba(17, 7, 26, 0.92)');
  chasmGrad.addColorStop(1, '#040208');
  ctx.fillStyle = chasmGrad;
  ctx.fillRect(startX, groundY + 6, width, logicalHeight - groundY + 20);

  // Rolling deep purple-crimson cursed fog along bottom of chasm
  const mistY = logicalHeight - 30;
  pxRect(ctx, startX, mistY, width, 44, '#1E091A');
  for (let mx = startX; mx < endX; mx += 18) {
    const mw = Math.min(18, endX - mx);
    const wave = Math.round(Math.sin(mx * 0.07 + time * 3.1) * 3);
    pxRect(ctx, mx, mistY + wave, mw, 6, '#4C1D95');
    if (Math.floor(mx / 18) % 3 === 0) {
      pxRect(ctx, mx + 3, mistY + wave - 2, Math.min(10, mw - 2), 3, '#991B1B');
    }
  }
  ctx.restore();
}

export function drawGothicGround(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Dark obsidian cobblestone & night soil strata
  pxRect(ctx, x, y + 16, w, h - 16, '#0F101E');
  pxRect(ctx, x, y + 16, w, 24, '#1A182D');

  // Carved dark gothic masonry blocks below turf
  for (let bx = x + 12; bx < x + w - 24; bx += 44) {
    pxRect(ctx, bx, y + 24, 34, 14, '#1E293B');
    pxRect(ctx, bx + 2, y + 26, 30, 3, '#334155');
    pxRect(ctx, bx + 14, y + 44, 28, 12, '#0F172A');
  }

  // Retaining stone pillars at chasm edges
  pxRect(ctx, x, y + 14, 14, h - 14, '#1E293B');
  pxRect(ctx, x + w - 14, y + 14, 14, h - 14, '#1E293B');
  pxRect(ctx, x + 2, y + 16, 10, 12, '#475569');
  pxRect(ctx, x + w - 12, y + 16, 10, 12, '#475569');

  // Midnight ash-violet stone & cursed moss top crust (clear visual silhouette!)
  pxRect(ctx, x, y, w, 18, '#2E264F');
  pxRect(ctx, x, y, w, 6, '#64748B');
  pxRect(ctx, x, y, w, 2, '#94A3B8');

  for (let bx = x; bx < x + w; bx += 20) {
    const drop = ((Math.floor(bx / 20) % 3) + 1) * 3;
    pxRect(ctx, bx, y + 16, 14, drop, '#1F1938');
    if (Math.floor(bx / 20) % 4 === 0) {
      pxRect(ctx, bx + 6, y + 8, 5, 3, '#4C1D95');
    }
  }

  // Sparse withered dark blades along ground edge
  for (let tx = x + 28; tx < x + w - 28; tx += 96) {
    const sway = Math.round(Math.sin(time * 2.1 + tx * 0.05) * 1);
    pxRect(ctx, tx + sway, y - 5, 3, 5, '#475569');
    pxRect(ctx, tx + 5 + sway, y - 3, 3, 3, '#7F1D1D');
  }

  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, 18);

  ctx.restore();
}

export function drawGothicStonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();

  pxRect(ctx, x, y, w, h, '#0F172A');
  pxRect(ctx, x + 2, y + 2, w - 4, h - 4, '#334155');
  // Crisp moonlight-silver top slab + subtle crimson underside rune accent for clear readability
  pxRect(ctx, x, y, w, 6, '#94A3B8');
  pxRect(ctx, x + 2, y + 1, w - 4, 2, '#CBD5E1');
  pxRect(ctx, x + 4, y + h - 4, w - 8, 2, '#7F1D1D');

  for (let bx = x + 26; bx < x + w - 10; bx += 26) {
    pxRect(ctx, bx, y + 6, 2, h - 8, '#0F172A');
  }
  for (let rx = x + 12; rx < x + w - 14; rx += 26) {
    pxRect(ctx, rx, y + 9, 6, 3, '#991B1B');
  }

  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  ctx.restore();
}

export function drawGothicBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Iron & dark stone posts with crimson-glowing lanterns at ends
  pxRect(ctx, x + 2, y - 40, 12, 42, '#1E293B');
  pxRect(ctx, x + w - 14, y - 40, 12, 42, '#1E293B');
  const flicker = 0.75 + 0.25 * Math.sin(time * 7 + x);
  ctx.globalAlpha = flicker;
  pxRect(ctx, x + 3, y - 48, 10, 8, '#DC2626');
  pxRect(ctx, x + 5, y - 46, 6, 4, '#FCA5A5');
  pxRect(ctx, x + w - 13, y - 48, 10, 8, '#DC2626');
  pxRect(ctx, x + w - 11, y - 46, 6, 4, '#FCA5A5');
  ctx.globalAlpha = 1;

  // Wrought-iron sagging chain handrail
  const midX = x + w / 2;
  for (let rx = x + 12; rx < x + w - 14; rx += 12) {
    const norm = (rx - midX) / (w / 2);
    const ry = Math.round(y - 12 - norm * norm * 20);
    pxRect(ctx, rx, ry, 10, 3, '#64748B');
  }

  // Dark weathered ebony planks with iron rivets
  for (let px = x; px < x + w; px += 20) {
    const pw = Math.min(18, x + w - px);
    pxRect(ctx, px, y, pw, h, '#1C1917');
    pxRect(ctx, px, y, pw, 6, '#44403C');
    pxRect(ctx, px + 3, y + 2, pw - 6, 2, '#78716C');
    pxRect(ctx, px + 4, y + 9, 3, 3, '#94A3B8');
    ctx.strokeStyle = '#09090B';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(px, y, pw, h);
  }

  ctx.restore();
}

// ==================== LEVEL 6: HAUNTED TREES, VAMPIRE HOUSES & CASTLE ====================

/** Pohon Angker Kering Tanpa Daun — batang gelap, ranting bengkok & kurus menyerupai cakar */
export function drawHauntedDeadTreeProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const flip = variant % 2 === 0 ? 1 : -1;
  ctx.scale(flip, 1);

  // Gnarled root claws gripping ground
  pxRect(ctx, -26, -8, 18, 8, '#14111A');
  pxRect(ctx, 8, -8, 18, 8, '#14111A');
  pxRect(ctx, -18, -14, 36, 14, '#1F1A29');

  // Twisted dark leafless trunk
  pxRect(ctx, -10, -56, 20, 46, '#1F1A29');
  pxRect(ctx, -7, -54, 6, 42, '#2F2840');
  pxRect(ctx, -13, -84, 16, 32, '#1F1A29');
  pxRect(ctx, -8, -112, 12, 32, '#14111A');

  // Crooked claw-like leafless branches (left)
  pxRect(ctx, -32, -74, 22, 6, '#1F1A29');
  pxRect(ctx, -44, -92, 14, 6, '#1F1A29');
  pxRect(ctx, -48, -106, 6, 16, '#2F2840');
  pxRect(ctx, -34, -84, 5, 12, '#14111A');

  // Crooked claw-like leafless branches (right)
  pxRect(ctx, 4, -82, 26, 6, '#1F1A29');
  pxRect(ctx, 26, -98, 14, 6, '#1F1A29');
  pxRect(ctx, 36, -114, 6, 18, '#2F2840');
  pxRect(ctx, 20, -106, 5, 10, '#14111A');

  // Top gnarled crown spikes (strictly zero leaves)
  pxRect(ctx, -14, -128, 6, 18, '#1F1A29');
  pxRect(ctx, -22, -138, 8, 10, '#2F2840');
  pxRect(ctx, 2, -124, 6, 16, '#1F1A29');
  pxRect(ctx, 6, -136, 5, 14, '#2F2840');

  ctx.restore();
}

/** Rumah Vampir Bergaya Gothic — atap runcing, dinding gelap, menara kecil, cerobong, jendela merah menyala */
export function drawVampireHouseProp(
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

  const glowPulse = 0.78 + 0.22 * Math.sin(time * 3.4 + x * 0.02);

  // Main dark gothic stone house walls
  pxRect(ctx, -56, -96, 112, 96, '#171324');
  pxRect(ctx, -52, -92, 104, 88, '#211B33');
  pxRect(ctx, -58, -10, 116, 10, '#0F172A');

  // Chimney + small left turret tower
  pxRect(ctx, -48, -140, 14, 44, '#181426');
  pxRect(ctx, -50, -144, 18, 6, '#334155');
  pxRect(ctx, 32, -132, 22, 38, '#1A1529');
  pxRect(ctx, 29, -144, 28, 12, '#2B163B');
  pxRect(ctx, 34, -156, 18, 12, '#3B184A');
  pxRect(ctx, 40, -168, 6, 12, '#4C1D95');

  // Steep Gothic Pointed Roof
  const roofH = 54;
  for (let i = 0; i < 9; i += 1) {
    const rw = Math.round(126 - i * 13);
    const ry = -96 - Math.round((i + 1) * (roofH / 9));
    pxRect(ctx, Math.round(-rw / 2), ry, rw, 8, i % 2 === 0 ? '#1E142D' : '#2D1A42');
  }
  pxRect(ctx, -3, -164, 6, 16, '#991B1B'); // roof spire finial

  // Arched gothic front door
  pxRect(ctx, -14, -44, 28, 44, '#090710');
  pxRect(ctx, -10, -40, 20, 40, '#2A1215');
  pxRect(ctx, -16, -46, 32, 4, '#475569');

  // Glowing Red Gothic Windows
  const winPositions =
    variant % 2 === 0
      ? [
          { wx: -40, wy: -68, ww: 16, wh: 24 },
          { wx: 24, wy: -68, ww: 16, wh: 24 },
          { wx: -8, wy: -84, ww: 16, wh: 20 },
        ]
      : [
          { wx: -38, wy: -72, ww: 16, wh: 26 },
          { wx: 22, wy: -72, ww: 16, wh: 26 },
          { wx: -7, wy: -118, ww: 14, wh: 18 },
        ];

  winPositions.forEach(({ wx, wy, ww, wh }) => {
    ctx.globalAlpha = 0.28 * glowPulse;
    pxRect(ctx, wx - 5, wy - 5, ww + 10, wh + 10, '#EF4444');
    ctx.globalAlpha = 1;
    pxRect(ctx, wx - 2, wy - 2, ww + 4, wh + 4, '#090710');
    pxRect(ctx, wx, wy, ww, wh, '#B91C1C');
    pxRect(ctx, wx + 2, wy + 2, ww - 4, wh - 4, '#EF4444');
    pxRect(ctx, wx + 4, wy + 5, ww - 8, Math.max(4, wh - 12), '#FCA5A5');
    // Window cross mullions
    pxRect(ctx, wx + Math.floor(ww / 2) - 1, wy, 2, wh, '#181426');
    pxRect(ctx, wx, wy + Math.floor(wh / 2), ww, 2, '#181426');
  });

  // Short wrought-iron fence flanking the house
  for (let fx = -64; fx <= 64; fx += 12) {
    if (Math.abs(fx) < 20) continue;
    pxRect(ctx, fx, -18, 3, 18, '#334155');
    pxRect(ctx, fx, -22, 3, 4, '#94A3B8');
  }
  pxRect(ctx, -64, -12, 44, 3, '#1E293B');
  pxRect(ctx, 20, -12, 44, 3, '#1E293B');

  ctx.restore();
}

/** Kastil Vampir Megah (paling besar & mencolok di belakang area Raja Vampir) */
export function drawVampireCastleProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const glowPulse = 0.8 + 0.2 * Math.sin(time * 3.1);

  // Broad gothic fortress foundation
  pxRect(ctx, -148, -16, 296, 16, '#0F172A');
  pxRect(ctx, -138, -146, 276, 130, '#161124');
  pxRect(ctx, -130, -138, 260, 122, '#221A36');

  // Stone brick block details
  for (let ry = -126; ry < -26; ry += 24) {
    for (let rx = -118; rx < 110; rx += 40) {
      pxRect(ctx, rx, ry, 28, 12, '#2A2042');
    }
  }

  // Left & Right Outer Turret Towers
  [-136, 98].forEach((tx) => {
    pxRect(ctx, tx, -214, 38, 198, '#1B152C');
    pxRect(ctx, tx + 4, -210, 30, 190, '#271E3E');
    // Battlements
    pxRect(ctx, tx - 4, -220, 46, 10, '#334155');
    // Tall pointed spire
    for (let s = 0; s < 8; s += 1) {
      const sw = 42 - s * 5;
      pxRect(ctx, tx + 19 - Math.round(sw / 2), -220 - (s + 1) * 8, sw, 9, '#1E112A');
    }
    pxRect(ctx, tx + 17, -296, 4, 14, '#DC2626');
  });

  // Central Grand Keep + Steep Gothic Roof
  pxRect(ctx, -56, -216, 112, 200, '#1D1730');
  pxRect(ctx, -48, -208, 96, 192, '#2B2145');
  for (let s = 0; s < 10; s += 1) {
    const rw = 124 - s * 11;
    pxRect(ctx, -Math.round(rw / 2), -216 - (s + 1) * 9, rw, 10, s % 2 === 0 ? '#271238' : '#3B164F');
  }
  pxRect(ctx, -3, -324, 6, 20, '#FACC15');
  pxRect(ctx, -10, -316, 20, 5, '#DC2626');

  // Chimneys emitting faint moonlight mist
  pxRect(ctx, -78, -190, 14, 46, '#181426');
  pxRect(ctx, 64, -190, 14, 46, '#181426');

  // Grand Gothic Arched Castle Portal + Crimson Banners
  pxRect(ctx, -28, -76, 56, 76, '#090710');
  pxRect(ctx, -22, -70, 44, 70, '#180B14');
  pxRect(ctx, -32, -82, 64, 8, '#475569');
  // Crimson banners on sides of gate
  pxRect(ctx, -48, -106, 12, 46, '#991B1B');
  pxRect(ctx, -46, -102, 8, 36, '#DC2626');
  pxRect(ctx, 36, -106, 12, 46, '#991B1B');
  pxRect(ctx, 38, -102, 8, 36, '#DC2626');

  // Glowing Red Castle Lancet Windows + Rose Window
  const windows = [
    { wx: -124, wy: -182, ww: 14, wh: 24 },
    { wx: -124, wy: -116, ww: 14, wh: 24 },
    { wx: 110, wy: -182, ww: 14, wh: 24 },
    { wx: 110, wy: -116, ww: 14, wh: 24 },
    { wx: -34, wy: -162, ww: 16, wh: 28 },
    { wx: 18, wy: -162, ww: 16, wh: 28 },
    { wx: -10, wy: -194, ww: 20, wh: 20 },
  ];

  windows.forEach(({ wx, wy, ww, wh }) => {
    ctx.globalAlpha = 0.34 * glowPulse;
    pxRect(ctx, wx - 6, wy - 6, ww + 12, wh + 12, '#EF4444');
    ctx.globalAlpha = 1;
    pxRect(ctx, wx - 2, wy - 2, ww + 4, wh + 4, '#090710');
    pxRect(ctx, wx, wy, ww, wh, '#B91C1C');
    pxRect(ctx, wx + 2, wy + 2, ww - 4, wh - 4, '#EF4444');
    pxRect(ctx, wx + 4, wy + 4, ww - 8, Math.max(4, wh - 10), '#FCA5A5');
    pxRect(ctx, wx + Math.floor(ww / 2) - 1, wy, 2, wh, '#161124');
  });

  ctx.restore();
}

export function drawIronFenceProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Stone pillars
  pxRect(ctx, -46, -34, 10, 34, '#334155');
  pxRect(ctx, 36, -34, 10, 34, '#334155');
  pxRect(ctx, -48, -38, 14, 5, '#64748B');
  pxRect(ctx, 34, -38, 14, 5, '#64748B');
  // Iron bars & crimson tips
  for (let bx = -32; bx <= 28; bx += 10) {
    pxRect(ctx, bx, -28, 3, 28, '#1E293B');
    pxRect(ctx, bx - 1, -33, 5, 5, '#94A3B8');
  }
  pxRect(ctx, -36, -20, 72, 3, '#0F172A');
  pxRect(ctx, -36, -8, 72, 3, '#0F172A');

  ctx.restore();
}

// ==================== LEVEL 6: ENEMY 1 — PENGANTIN ARWAH (STRICTLY 4 ARMS) ====================

export interface GhostBrideRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'patrol' | 'windup' | 'lunge' | 'idle';
}

export function drawGhostBrideEnemy(
  ctx: CanvasRenderingContext2D,
  bride: GhostBrideRenderState,
  time: number
) {
  const cx = Math.round(bride.x + bride.w / 2);
  const floatBob = Math.round(Math.sin(time * 4.2 + cx * 0.03) * 4);
  const baseY = Math.round(bride.y + bride.h) + floatBob;

  ctx.save();
  ctx.translate(cx, baseY);

  // Eerie crimson-spectral ground aura
  ctx.fillStyle = bride.mode === 'lunge' ? 'rgba(220, 38, 38, 0.34)' : 'rgba(185, 28, 28, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 2 - floatBob, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(bride.dir, 1);

  const upperWave = Math.round(Math.sin(time * 6.5 + cx * 0.05) * 4);
  const lowerWave = Math.round(Math.cos(time * 6.2 + cx * 0.05) * 4);
  const lungeShift = bride.mode === 'lunge' ? 5 : bride.mode === 'windup' ? -3 : 0;

  // Flowing ghostly Chinese red wedding skirt & golden phoenix trim (floating above ground)
  pxRect(ctx, -16, -24, 32, 20, '#7F1D1D');
  pxRect(ctx, -13, -24, 26, 18, '#B91C1C');
  pxRect(ctx, -10, -24, 20, 16, '#DC2626');
  // Gold embroidered lower hem & vertical bridal sash
  pxRect(ctx, -16, -6, 32, 4, '#FACC15');
  pxRect(ctx, -4, -44, 8, 38, '#F59E0B');
  pxRect(ctx, -2, -42, 4, 34, '#FEF08A');

  // Red Bridal Torso Coat (Xiuhefu / Qipao motif)
  pxRect(ctx, -13, -48, 26, 25, '#991B1B');
  pxRect(ctx, -11, -46, 22, 21, '#DC2626');
  pxRect(ctx, -7, -48, 14, 5, '#FACC15'); // ornate gold collar

  // ========== STRICTLY FOUR ARMS CLEARLY VISIBLE AT ALL TIMES ==========
  // ARM PAIR 1 (UPPER LEFT & UPPER RIGHT ARMS — high eerie outstretched sleeves)
  // Upper Left Arm (#1)
  pxRect(ctx, -27, -47 + upperWave, 15, 7, '#7F1D1D');
  pxRect(ctx, -29, -45 + upperWave, 14, 5, '#DC2626');
  pxRect(ctx, -35, -45 + upperWave, 7, 5, '#E0F2FE'); // pale ghostly hand #1
  pxRect(ctx, -37, -45 + upperWave, 3, 2, '#94A3B8'); // claw

  // Upper Right Arm (#2)
  pxRect(ctx, 12 + lungeShift, -47 - upperWave, 15, 7, '#7F1D1D');
  pxRect(ctx, 14 + lungeShift, -45 - upperWave, 14, 5, '#DC2626');
  pxRect(ctx, 27 + lungeShift, -45 - upperWave, 7, 5, '#E0F2FE'); // pale ghostly hand #2
  pxRect(ctx, 34 + lungeShift, -45 - upperWave, 3, 2, '#94A3B8'); // claw

  // ARM PAIR 2 (LOWER LEFT & LOWER RIGHT ARMS — clearly separated lower crimson sleeves & hands)
  // Lower Left Arm (#3)
  pxRect(ctx, -26, -32 + lowerWave, 14, 7, '#991B1B');
  pxRect(ctx, -28, -30 + lowerWave, 12, 4, '#EF4444');
  pxRect(ctx, -34, -30 + lowerWave, 7, 5, '#E0F2FE'); // pale ghostly hand #3
  pxRect(ctx, -36, -29 + lowerWave, 3, 2, '#94A3B8');

  // Lower Right Arm (#4)
  pxRect(ctx, 12 + lungeShift, -32 - lowerWave, 14, 7, '#991B1B');
  pxRect(ctx, 14 + lungeShift, -30 - lowerWave, 12, 4, '#EF4444');
  pxRect(ctx, 27 + lungeShift, -30 - lowerWave, 7, 5, '#E0F2FE'); // pale ghostly hand #4
  pxRect(ctx, 34 + lungeShift, -29 - lowerWave, 3, 2, '#94A3B8');

  // Long Flowing Jet-Black Hair cascading down shoulders
  pxRect(ctx, -14, -67, 28, 22, '#09090B');
  pxRect(ctx, -16, -59, 6, 22, '#18181B');
  pxRect(ctx, 10, -59, 6, 22, '#18181B');

  // Pale Eerie Ghost Face & Crimson Glowing Eyes + Pale Lips
  pxRect(ctx, -9, -65, 18, 17, '#E2E8F0');
  pxRect(ctx, -7, -63, 14, 13, '#F8FAFC');
  // Eerie dark eye hollows & glowing red pupils
  pxRect(ctx, -6, -59, 5, 4, '#18181B');
  pxRect(ctx, 2, -59, 5, 4, '#18181B');
  pxRect(ctx, -4, -58, 3, 2, '#EF4444');
  pxRect(ctx, 4, -58, 3, 2, '#EF4444');
  // Blood-red lipstick mark
  pxRect(ctx, -2, -52, 5, 2, '#DC2626');

  // Chinese Bridal Phoenix Crown (Fengguan) with Gold & Dangling Red Bead Tassels
  pxRect(ctx, -12, -73, 24, 8, '#7F1D1D');
  pxRect(ctx, -10, -76, 20, 5, '#FACC15');
  pxRect(ctx, -4, -80, 8, 5, '#FDE047');
  pxRect(ctx, -2, -78, 4, 3, '#EF4444'); // ruby gem on crown
  // Red dangling bridal tassels on sides of crown
  pxRect(ctx, -13, -68, 3, 12, '#DC2626');
  pxRect(ctx, 10, -68, 3, 12, '#DC2626');
  pxRect(ctx, -13, -60, 3, 3, '#FACC15');
  pxRect(ctx, 10, -60, 3, 3, '#FACC15');

  // Telegraph '!' before ghost bride lunge
  if (bride.mode === 'windup') {
    pxRect(ctx, -2, -96, 5, 9, '#EF4444');
    pxRect(ctx, -2, -85, 5, 3, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 6: ENEMY 2 — TENGKORAK KUTUKAN ====================

export interface CursedSkullRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'patrol' | 'windup' | 'charge' | 'idle';
}

export function drawCursedSkullEnemy(
  ctx: CanvasRenderingContext2D,
  skull: CursedSkullRenderState,
  time: number
) {
  const cx = Math.round(skull.x + skull.w / 2);
  const hoverBob = Math.round(Math.sin(time * 5.2 + cx * 0.04) * 3.5);
  const cy = Math.round(skull.y + skull.h / 2) + hoverBob;
  const jawSnap =
    skull.mode === 'charge'
      ? Math.abs(Math.round(Math.sin(time * 18) * 4))
      : skull.mode === 'windup'
        ? 4
        : Math.round(Math.sin(time * 4) * 1.5);

  ctx.save();
  ctx.translate(cx, cy);

  // Dark Blood-Moon cursed flame/energy aura behind skull
  const auraPulse = 0.55 + 0.3 * Math.sin(time * 7 + cx * 0.03);
  ctx.globalAlpha = auraPulse;
  pxRect(ctx, -24, -22, 48, 42, '#450A0A');
  pxRect(ctx, -20, -26, 40, 48, '#7F1D1D');
  pxRect(ctx, -14, -30, 28, 8, '#DC2626');
  ctx.globalAlpha = 1;

  ctx.scale(skull.dir, 1);

  // Cranium (weathered cracked bone skull)
  pxRect(ctx, -16, -20, 32, 24, '#CBD5E1');
  pxRect(ctx, -12, -24, 24, 28, '#E2E8F0');
  pxRect(ctx, -14, -18, 28, 12, '#F1F5F9');

  // Blood-red curse cracks etched on skull forehead
  pxRect(ctx, -8, -22, 2, 7, '#DC2626');
  pxRect(ctx, -6, -16, 4, 2, '#991B1B');
  pxRect(ctx, 6, -20, 2, 6, '#DC2626');

  // Deep Dark Eye Sockets + Blazing Crimson Pupils
  pxRect(ctx, -10, -11, 8, 8, '#09090B');
  pxRect(ctx, 3, -11, 8, 8, '#09090B');
  pxRect(ctx, -8, -9, 5, 4, '#EF4444');
  pxRect(ctx, 5, -9, 5, 4, '#EF4444');
  pxRect(ctx, -6, -8, 2, 2, '#FEF08A');
  pxRect(ctx, 7, -8, 2, 2, '#FEF08A');

  // Nasal cavity triangle
  pxRect(ctx, -1, -3, 3, 4, '#09090B');

  // Cheekbones & Upper Teeth
  pxRect(ctx, -10, 3, 20, 6, '#CBD5E1');
  for (let tx = -7; tx <= 5; tx += 4) {
    pxRect(ctx, tx, 6, 3, 4, '#F8FAFC');
  }

  // Animated Snapping Lower Jawbone
  const jawY = 9 + jawSnap;
  pxRect(ctx, -9, jawY, 18, 8, '#94A3B8');
  pxRect(ctx, -7, jawY - 2, 14, 4, '#CBD5E1');
  for (let tx = -6; tx <= 4; tx += 4) {
    pxRect(ctx, tx, jawY - 3, 3, 3, '#E2E8F0');
  }

  // Telegraph '!' before cursed skull charge
  if (skull.mode === 'windup') {
    pxRect(ctx, -2, -44, 5, 9, '#EF4444');
    pxRect(ctx, -2, -33, 5, 3, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 6: OBSTACLE — KAMPAK AYUN (SWINGING AXE) ====================

export function drawSwingingAxeObstacle(
  ctx: CanvasRenderingContext2D,
  pivotX: number,
  pivotY: number,
  chainLength: number,
  angleRad: number,
  axeHeadW: number,
  axeHeadH: number
) {
  ctx.save();
  ctx.translate(Math.round(pivotX), Math.round(pivotY));

  // Fixed dark gothic iron ceiling mount & chain ring
  pxRect(ctx, -14, -8, 28, 12, '#1E293B');
  pxRect(ctx, -10, -6, 20, 8, '#475569');
  pxRect(ctx, -6, -2, 12, 8, '#991B1B');

  // Rotate pendulum arm around pivot
  ctx.rotate(angleRad);

  // Dark forged iron chain links down to axe handle
  for (let cy = 6; cy < chainLength - axeHeadH * 0.4; cy += 12) {
    pxRect(ctx, -3, cy, 6, 9, '#334155');
    pxRect(ctx, -1, cy + 2, 2, 5, '#0F172A');
  }
  // Vertical forged shaft inside blade
  pxRect(ctx, -4, chainLength - axeHeadH * 0.55, 8, axeHeadH + 8, '#1E293B');
  pxRect(ctx, -2, chainLength - axeHeadH * 0.55, 3, axeHeadH + 6, '#64748B');

  // Large Double-Edged Crescent Iron Axe Blade
  const halfW = Math.round(axeHeadW / 2);
  const halfH = Math.round(axeHeadH / 2);
  const cy = chainLength;

  // Inner dark iron axe collar + blood-crimson rune gem
  pxRect(ctx, -12, cy - 10, 24, 20, '#334155');
  pxRect(ctx, -4, cy - 4, 8, 8, '#991B1B');
  pxRect(ctx, -2, cy - 2, 4, 4, '#EF4444');

  // Left & Right Sweeping Crescent Iron Blades with razor silver edges
  pxRect(ctx, -halfW + 6, cy - halfH + 4, halfW - 14, axeHeadH - 8, '#475569');
  pxRect(ctx, -halfW, cy - halfH, 10, axeHeadH, '#94A3B8');
  pxRect(ctx, -halfW - 2, cy - halfH + 3, 4, axeHeadH - 6, '#E2E8F0'); // sharp left bevel
  pxRect(ctx, -halfW, cy - halfH + 6, 4, 6, '#DC2626'); // ominous crimson glint

  pxRect(ctx, 8, cy - halfH + 4, halfW - 14, axeHeadH - 8, '#475569');
  pxRect(ctx, halfW - 10, cy - halfH, 10, axeHeadH, '#94A3B8');
  pxRect(ctx, halfW - 2, cy - halfH + 3, 4, axeHeadH - 6, '#E2E8F0'); // sharp right bevel
  pxRect(ctx, halfW - 4, cy + halfH - 12, 4, 6, '#DC2626');

  ctx.restore();
}

// ==================== LEVEL 6: FINAL GUARDIAN NPC — RAJA VAMPIR ====================

export function drawRajaVampirNpc(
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
  const breathe = Math.round(Math.sin(time * 2.2) * 1.5);
  const nod = reaction === 'talk' ? Math.round(Math.sin(time * 8.5) * 2) : 0;
  const cheer = reaction === 'pass' ? Math.abs(Math.round(Math.sin(time * 5.5) * 3)) : 0;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Royal Crimson Vampire Aura on castle courtyard stones
  ctx.fillStyle = examPassed ? 'rgba(52, 211, 153, 0.28)' : 'rgba(220, 38, 38, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const auraGrad = ctx.createRadialGradient(0, -54, 10, 0, -54, 66);
  auraGrad.addColorStop(
    0,
    examPassed ? 'rgba(52, 211, 153, 0.32)' : 'rgba(220, 38, 38, 0.34)'
  );
  auraGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, -54, 66, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(facing, 1);

  const torsoY = -74 + breathe - cheer;

  // Flowing Long Black & Crimson Aristocratic Cape behind torso
  const capeSway = Math.round(Math.sin(time * 3.1) * 2.5);
  pxRect(ctx, -24 - Math.abs(capeSway), torsoY + 6, 48 + Math.abs(capeSway), 68, '#090710');
  pxRect(ctx, -20 - Math.abs(capeSway), torsoY + 10, 40, 62, '#7F1D1D');
  pxRect(ctx, -14, torsoY + 14, 28, 56, '#991B1B');

  // Dramatic Tall Pointed Vampire Collar rising behind head
  pxRect(ctx, -22, torsoY - 16, 12, 24, '#090710');
  pxRect(ctx, 10, torsoY - 16, 12, 24, '#090710');
  pxRect(ctx, -19, torsoY - 12, 8, 18, '#B91C1C');
  pxRect(ctx, 11, torsoY - 12, 8, 18, '#B91C1C');

  // Gothic Boots & Dark Trousers
  pxRect(ctx, -11, -24, 9, 24, '#0F172A');
  pxRect(ctx, 2, -24, 9, 24, '#0F172A');
  pxRect(ctx, -12, -5, 11, 5, '#1E293B');
  pxRect(ctx, 1, -5, 11, 5, '#1E293B');

  // Dark Royal Vampire Vest, Crimson Sash & Ruby Medallion
  pxRect(ctx, -14, torsoY + 2, 28, 36, '#18181B');
  pxRect(ctx, -6, torsoY + 4, 12, 32, '#991B1B');
  pxRect(ctx, -3, torsoY + 8, 6, 8, '#FACC15');
  pxRect(ctx, -2, torsoY + 10, 4, 4, '#EF4444'); // ruby crest

  // Aristocratic Arms & Gothic Crimson Scepter / Cape Gesture
  const armLift = reaction === 'pass' ? -8 : reaction === 'greet' ? -4 : 0;
  pxRect(ctx, -20, torsoY + 8, 7, 20, '#0F172A');
  pxRect(ctx, -20, torsoY + 24, 6, 6, '#E2E8F0');
  pxRect(ctx, 13, torsoY + 8 + armLift, 7, 18, '#0F172A');
  pxRect(ctx, 14, torsoY + 22 + armLift, 6, 6, '#E2E8F0');
  // Royal crimson-tipped cane/scepter
  pxRect(ctx, 19, torsoY - 10 + armLift, 4, 64, '#334155');
  pxRect(ctx, 17, torsoY - 16 + armLift, 8, 8, '#FACC15');
  pxRect(ctx, 19, torsoY - 14 + armLift, 4, 4, '#EF4444');

  // Pale Noble Vampire Head, Slicked Dark Hair, Glowing Crimson Eyes & Royal Crown
  const headY = torsoY - 26 + nod;
  pxRect(ctx, -11, headY + 2, 22, 22, '#E2E8F0');
  pxRect(ctx, -9, headY + 4, 18, 18, '#F1F5F9');

  // Slicked dark hair with widow's peak
  pxRect(ctx, -12, headY - 3, 24, 9, '#09090B');
  pxRect(ctx, -3, headY + 4, 6, 4, '#09090B');

  // Glowing Crimson Vampire Eyes
  pxRect(ctx, -7, headY + 10, 5, 3, '#DC2626');
  pxRect(ctx, 3, headY + 10, 5, 3, '#DC2626');
  pxRect(ctx, -5, headY + 11, 2, 2, '#FEF08A');
  pxRect(ctx, 5, headY + 11, 2, 2, '#FEF08A');

  // Subtle sharp white fangs at mouth corners
  pxRect(ctx, -4, headY + 17, 8, 2, '#18181B');
  pxRect(ctx, -3, headY + 18, 2, 3, '#FFFFFF');
  pxRect(ctx, 2, headY + 18, 2, 3, '#FFFFFF');

  // Royal Gothic Gold & Crimson Crown
  pxRect(ctx, -12, headY - 9, 24, 6, '#D97706');
  pxRect(ctx, -12, headY - 15, 5, 6, '#FACC15');
  pxRect(ctx, -3, headY - 17, 6, 8, '#FACC15');
  pxRect(ctx, 7, headY - 15, 5, 6, '#FACC15');
  pxRect(ctx, -2, headY - 14, 4, 4, '#EF4444');

  ctx.restore();

  // Animated '!' Exclamation Badge or Passed '✓' Indicator above Raja Vampir
  if (exclaimProgress > 0) {
    const popScale =
      exclaimProgress < 0.35 ? 0.6 + (exclaimProgress / 0.35) * 0.65 : 1.05;
    const bounceY = Math.round(Math.sin(exclaimProgress * Math.PI) * 7);
    ctx.save();
    ctx.translate(0, -126 - bounceY);
    ctx.scale(popScale, popScale);
    pxRect(ctx, -12, -16, 24, 30, '#090710');
    pxRect(ctx, -10, -14, 20, 26, '#DC2626');
    pxRect(ctx, -3, -10, 6, 12, '#FEF08A');
    pxRect(ctx, -3, 5, 6, 5, '#FEF08A');
    ctx.restore();
  } else {
    const bob = Math.round(Math.sin(time * 3.5) * 2);
    drawNpcSpeechBanner(ctx, 0, -124 + bob, examPassed, nearPlayer, reaction, {
      npcName: 'Raja Vampir',
      nearPrompt: 'RAJA VAMPIR [E]',
      passHeadline: 'KERJA BAGUS! KECERDASANMU BERSINAR!',
      passSubtitle: 'Raja Vampir takjub · Lanjutkan ke FINISH!',
      accentColor: '#EF4444',
    });
  }

  ctx.restore();
}
