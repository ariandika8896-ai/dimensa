import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

export interface TupaiRenderState {
  mode: 'idle' | 'patrol' | 'windup' | 'throw';
}

export interface RubahMerahRenderState {
  mode: 'idle' | 'patrol';
}

export type ThornyRootPhase = 'calm' | 'warning' | 'emerging' | 'active' | 'retracting';

export interface ThornyRootRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  sweepRangeX: number;
  sweepOffsetX: number;
  emergedRatio: number; // 0..1
  phase: ThornyRootPhase;
  warningProgress: number; // 0..1
}

export type AcornRainPhase = 'calm' | 'warning' | 'active';

export interface AcornRainZoneRenderState {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  phase: AcornRainPhase;
  warningProgress: number;
}

export interface FallingAcornRenderState {
  x: number;
  y: number;
  rotationRad: number;
}

// ---------------------------------------------------------------------------
// 1. SCREEN-FIXED AUTUMN SKY, MOUNTAINS, DISTANT TREES & FALLING LEAVES
// ---------------------------------------------------------------------------
export function drawAutumnSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  // Warm, mysterious late-afternoon / twilight autumn gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#2A1008');
  skyGrad.addColorStop(0.28, '#6B240E');
  skyGrad.addColorStop(0.62, '#B45309');
  skyGrad.addColorStop(0.88, '#F59E0B');
  skyGrad.addColorStop(1, '#FDE68A');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Warm glowing low autumn sun (screen-fixed)
  const sunX = Math.round(viewWidth * 0.78);
  const sunY = 98;
  const glow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 175);
  glow.addColorStop(0, 'rgba(254, 249, 195, 0.92)');
  glow.addColorStop(0.28, 'rgba(251, 191, 36, 0.45)');
  glow.addColorStop(0.65, 'rgba(234, 88, 12, 0.16)');
  glow.addColorStop(1, 'rgba(124, 45, 18, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 175, 0, Math.PI * 2);
  ctx.fill();

  pxRect(ctx, sunX - 24, sunY - 18, 48, 36, '#FDE047');
  pxRect(ctx, sunX - 18, sunY - 24, 36, 48, '#FDE047');
  pxRect(ctx, sunX - 15, sunY - 15, 30, 30, '#FEF9C3');

  // Subtle mysterious warm mist wisps drifting slowly in the upper sky
  for (let i = 0; i < 6; i += 1) {
    const span = viewWidth + 500;
    const rawX = i * 320 - time * (6 + (i % 3) * 3);
    const cx = ((rawX % span) + span) % span - 220;
    const cy = 62 + (i % 3) * 36;
    const w = 135 + (i % 2) * 45;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 215, 170, 0.16)' : 'rgba(251, 146, 60, 0.14)';
    pxRect(ctx, cx, cy, w, 14, ctx.fillStyle);
    pxRect(ctx, cx + 18, cy - 8, w - 36, 10, ctx.fillStyle);
  }
}

export function drawAutumnBackdrop(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  // STRICT SCREEN-FIXED DISTANT MOUNTAINS (never moves with cameraX!)
  const farStep = 26;
  for (let px = -farStep; px <= viewWidth + farStep; px += farStep) {
    const ridgeH =
      268 -
      Math.abs(Math.sin(px * 0.0031 + 0.4)) * 96 -
      Math.cos(px * 0.0068) * 28;
    const snapped = Math.round(ridgeH / 6) * 6;
    pxRect(ctx, px, snapped, farStep + 1, logicalHeight - snapped, '#4A180B');
    pxRect(ctx, px, snapped, farStep + 1, 7, '#7C2D12');
  }

  // Mid-distance warm amber-brown foothills (screen-fixed)
  const midStep = 24;
  for (let px = -midStep; px <= viewWidth + midStep; px += midStep) {
    const hillH = 332 - Math.sin(px * 0.0046 + 1.1) * 34 - Math.cos(px * 0.0029) * 18;
    const snapped = Math.round(hillH / 6) * 6;
    pxRect(ctx, px, snapped, midStep + 1, logicalHeight - snapped, '#6D280E');
    pxRect(ctx, px, snapped, midStep + 1, 6, '#9A3412');
  }

  // Soft mysterious autumn forest mist band behind distant trees (screen-fixed)
  const mistGrad = ctx.createLinearGradient(0, 290, 0, 440);
  mistGrad.addColorStop(0, 'rgba(251, 146, 60, 0)');
  mistGrad.addColorStop(0.55, 'rgba(253, 186, 116, 0.22)');
  mistGrad.addColorStop(1, 'rgba(124, 45, 18, 0.35)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 290, viewWidth, 150);

  // STRICT SCREEN-FIXED DISTANT AUTUMN FOREST TREES (Orange, Yellow, Red & Brown)
  // Positioned across screen width, NEVER translated by cameraX!
  const treePalette = [
    { outer: '#EA580C', mid: '#F97316', highlight: '#FDBA74', trunk: '#451A03' }, // Orange
    { outer: '#D97706', mid: '#F59E0B', highlight: '#FDE047', trunk: '#451A03' }, // Golden Yellow
    { outer: '#B91C1C', mid: '#DC2626', highlight: '#F87171', trunk: '#3B1606' }, // Crimson Red
    { outer: '#78350F', mid: '#92400E', highlight: '#D97706', trunk: '#2D1104' }, // Rich Brown
  ];

  const slotSpacing = 88;
  const numTrees = Math.ceil(viewWidth / slotSpacing) + 2;
  for (let i = 0; i < numTrees; i += 1) {
    const tx = Math.round(i * slotSpacing + ((i % 3) - 1) * 14);
    const pal = treePalette[(i * 3 + (i % 2)) % treePalette.length];
    const baseY = 442;
    const trunkH = 66 + (i % 3) * 18;
    const canopyY = baseY - trunkH;
    const cw = 54 + (i % 3) * 12;

    // Distant softly faded silhouettes
    ctx.save();
    ctx.globalAlpha = i % 2 === 0 ? 0.78 : 0.88;

    // Trunk & branches
    pxRect(ctx, tx - 5, canopyY + 12, 10, trunkH - 10, pal.trunk);
    pxRect(ctx, tx - 14, canopyY + 18, 10, 4, pal.trunk);
    pxRect(ctx, tx + 4, canopyY + 14, 10, 4, pal.trunk);

    // Blocky layered autumn foliage crown
    pxRect(ctx, tx - cw / 2, canopyY - 12, cw, 28, pal.outer);
    pxRect(ctx, tx - cw * 0.38, canopyY - 28, cw * 0.76, 22, pal.mid);
    pxRect(ctx, tx - cw * 0.24, canopyY - 38, cw * 0.48, 14, pal.highlight);
    // Side clusters
    pxRect(ctx, tx - cw / 2 - 6, canopyY - 2, 16, 16, pal.outer);
    pxRect(ctx, tx + cw / 2 - 10, canopyY - 4, 16, 16, pal.mid);

    ctx.restore();
  }

  // Animated falling autumn leaves in background (animated via time only, screen-fixed framing)
  drawAutumnFallingLeaves(ctx, viewWidth, logicalHeight, time, false);
}

export function drawAutumnFallingLeaves(
  ctx: CanvasRenderingContext2D,
  viewWidth: number,
  logicalHeight: number,
  time: number,
  foreground = false
) {
  const leafColors = ['#F97316', '#FACC15', '#EF4444', '#B45309', '#FB923C', '#FDE047'];
  const count = foreground ? 18 : 34;

  for (let i = 0; i < count; i += 1) {
    const seed = i * 137.5;
    const fallSpd = (foreground ? 54 : 34) + (i % 5) * 9;
    const driftSpd = (foreground ? 26 : 16) + (i % 3) * 6;
    const spanW = viewWidth + 120;
    const spanH = logicalHeight + 40;

    const baseX = (i * 97 + seed) % spanW;
    const rawX = baseX - time * driftSpd + Math.sin(time * 2.1 + i) * 22;
    const lx = ((rawX % spanW) + spanW) % spanW - 60;
    const ly = (((i * 63 + time * fallSpd) % spanH) + spanH) % spanH - 20;

    const col = leafColors[i % leafColors.length];
    const rot = Math.sin(time * 2.8 + i * 0.9) * 0.7;

    ctx.save();
    ctx.translate(Math.round(lx), Math.round(ly));
    ctx.rotate(rot);
    ctx.globalAlpha = foreground ? 0.85 : 0.72;
    pxRect(ctx, -3, -2, 6, 4, col);
    pxRect(ctx, -2, -3, 4, 6, col);
    pxRect(ctx, 2, 0, 2, 1, '#78350F');
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// 2. AUTUMN TERRAIN, PLATFORMS, BRIDGE & MIST STREAM CHASMS
// ---------------------------------------------------------------------------
export function drawAutumnMistCreekPool(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  groundY: number,
  logicalHeight: number,
  time: number
) {
  const w = endX - startX;
  const grad = ctx.createLinearGradient(0, groundY + 4, 0, logicalHeight + 20);
  grad.addColorStop(0, 'rgba(67, 20, 7, 0.35)');
  grad.addColorStop(0.45, 'rgba(41, 14, 7, 0.88)');
  grad.addColorStop(1, '#1A0A05');
  ctx.fillStyle = grad;
  ctx.fillRect(startX, groundY + 4, w, logicalHeight - groundY + 20);

  // Shallow amber-reflected forest stream at bottom of gorge
  const waterY = logicalHeight - 34;
  pxRect(ctx, startX, waterY, w, 44, '#0F4C5C');
  for (let wx = startX; wx < endX; wx += 18) {
    const wy = Math.round(waterY + Math.sin(wx * 0.08 + time * 4.2) * 2);
    pxRect(ctx, wx, wy, Math.min(16, endX - wx), 4, '#F59E0B');
  }
  // Floating fallen leaves on stream
  for (let lx = startX + 18; lx < endX - 18; lx += 52) {
    const drift = Math.sin(time * 1.4 + lx) * 6;
    pxRect(ctx, lx + drift, waterY + 6, 6, 3, '#EA580C');
  }
}

export function drawAutumnGround(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  _time: number
) {
  // Deep forest loam & root soil
  pxRect(ctx, x, y + 16, w, h - 16, '#451A03');
  for (let bx = x + 10; bx < x + w - 18; bx += 42) {
    pxRect(ctx, bx, y + 28, 16, 10, '#5C260A');
    pxRect(ctx, bx + 20, y + 48, 14, 9, '#2D1104');
  }

  // Stone foundation caps on chasm edges
  pxRect(ctx, x, y + 18, 12, h - 18, '#57534E');
  pxRect(ctx, x + w - 12, y + 18, 12, h - 18, '#57534E');

  // Autumn golden-orange fallen-leaf turf cap
  pxRect(ctx, x, y, w, 18, '#B45309');
  pxRect(ctx, x, y, w, 7, '#EA580C');
  pxRect(ctx, x, y, w, 3, '#F59E0B');

  // Scattered red/yellow/orange leaves along turf border
  for (let lx = x; lx < x + w - 8; lx += 24) {
    const step = Math.floor(lx / 24) % 4;
    const leafCol =
      step === 0 ? '#FACC15' : step === 1 ? '#DC2626' : step === 2 ? '#FB923C' : '#92400E';
    pxRect(ctx, lx + 4, y + 2, 7, 3, leafCol);
    pxRect(ctx, lx + 14, y + 9, 6, 4, '#78350F');
  }

  ctx.strokeStyle = '#290F04';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, 18);
}

export function drawAutumnStonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  pxRect(ctx, x, y, w, h, '#57534E');
  pxRect(ctx, x + 2, y + 6, w - 4, h - 8, '#44403C');
  for (let sx = x + 28; sx < x + w - 8; sx += 28) {
    pxRect(ctx, sx, y + 6, 2, h - 6, '#292524');
  }
  // Warm amber/crimson leaf cap on top of stone platform
  pxRect(ctx, x - 1, y - 1, w + 2, 8, '#D97706');
  pxRect(ctx, x - 1, y - 1, w + 2, 3, '#FBBF24');
  for (let lx = x + 8; lx < x + w - 12; lx += 22) {
    pxRect(ctx, lx, y + 2, 6, 3, '#DC2626');
  }
  ctx.strokeStyle = '#29150A';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

export function drawAutumnBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Side wooden posts
  pxRect(ctx, x + 4, y - 28, 10, 30, '#451A03');
  pxRect(ctx, x + w - 14, y - 28, 10, 30, '#451A03');
  pxRect(ctx, x + 2, y - 32, 14, 5, '#F59E0B');
  pxRect(ctx, x + w - 16, y - 32, 14, 5, '#F59E0B');
  pxRect(ctx, x + 8, y - 16, w - 16, 3, '#92400E');

  for (let px = x; px < x + w; px += 22) {
    const pw = Math.min(20, x + w - px);
    pxRect(ctx, px, y, pw, h, '#78350F');
    pxRect(ctx, px, y, pw, 5, '#D97706');
    pxRect(ctx, px + 4, y + 6, 3, 3, '#FDE68A');
    ctx.strokeStyle = '#2D1104';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px, y, pw, h);
  }
}

// ---------------------------------------------------------------------------
// 3. SUBTLE WORLD-SPACE FOREGROUND AUTUMN PROPS (NO trees or mountains)
// ---------------------------------------------------------------------------
export function drawAutumnSignProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string
) {
  pxRect(ctx, x - 3, y - 40, 6, 40, '#451A03');
  pxRect(ctx, x - 38, y - 58, 76, 24, '#78350F');
  pxRect(ctx, x - 35, y - 55, 70, 18, '#B45309');
  ctx.strokeStyle = '#290F04';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 38, y - 58, 76, 24);
  ctx.fillStyle = '#FEF3C7';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y - 42);
}

export function drawAutumnLanternProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
) {
  const flicker = 0.78 + Math.sin(time * 7 + x * 0.05) * 0.2;
  pxRect(ctx, x - 4, y - 54, 8, 54, '#3B1606');
  pxRect(ctx, x - 10, y - 56, 20, 4, '#78350F');
  pxRect(ctx, x - 7, y - 48, 14, 16, '#1C1917');
  ctx.save();
  ctx.globalAlpha = flicker;
  pxRect(ctx, x - 5, y - 46, 10, 12, '#F59E0B');
  pxRect(ctx, x - 3, y - 44, 6, 8, '#FEF08A');
  ctx.restore();
}

export function drawAutumnPumpkinPatchProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number
) {
  // Small decorative pumpkins & straw bundle near ground
  pxRect(ctx, x - 14, y - 14, 16, 14, '#EA580C');
  pxRect(ctx, x - 10, y - 14, 8, 14, '#F97316');
  pxRect(ctx, x - 7, y - 18, 3, 4, '#15803D');
  pxRect(ctx, x + 4, y - 10, 12, 10, '#C2410C');
  pxRect(ctx, x + 8, y - 13, 3, 3, '#15803D');
}

export function drawAutumnFenceProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  const w = Math.round(78 * scale);
  const h = Math.round(28 * scale);
  pxRect(ctx, x, y - h + 6, w, 4, '#92400E');
  pxRect(ctx, x, y - Math.round(h * 0.45), w, 4, '#78350F');
  for (let px = x + 4; px < x + w - 4; px += 22) {
    pxRect(ctx, px, y - h, 6, h, '#451A03');
  }
}

export function drawAutumnHaystackProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Ground shadow
  pxRect(ctx, -24, -3, 48, 4, 'rgba(28, 10, 2, 0.3)');
  // Base golden-amber straw mound
  pxRect(ctx, -20, -18, 40, 18, '#B45309');
  pxRect(ctx, -18, -17, 36, 16, '#D97706');
  pxRect(ctx, -15, -26, 30, 10, '#F59E0B');
  pxRect(ctx, -10, -32, 20, 7, '#FBBF24');
  // Straw highlights & rope band
  pxRect(ctx, -12, -14, 24, 3, '#92400E');
  pxRect(ctx, -16, -22, 6, 3, '#FEF08A');
  pxRect(ctx, 4, -27, 6, 4, '#FEF08A');
  pxRect(ctx, -21, -7, 4, 4, '#F59E0B');
  pxRect(ctx, 18, -6, 4, 4, '#F59E0B');

  ctx.restore();
}

export function drawAutumnRusticHouseProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0,
  time = 0
) {
  const glow = 0.85 + Math.sin(time * 3.1 + x * 0.03) * 0.15;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  if (variant % 3 === 1) {
    // Variant 1: Tall Two-Story Timber Countryside Lodge with Brown Roof & Chimney
    pxRect(ctx, -44, -4, 88, 5, 'rgba(28, 10, 2, 0.34)');
    // Stone chimney
    pxRect(ctx, 16, -138, 14, 42, '#57534E');
    pxRect(ctx, 14, -142, 18, 5, '#78716C');
    // Lower + Upper timber walls
    pxRect(ctx, -40, -96, 80, 96, '#451A03');
    pxRect(ctx, -37, -93, 74, 93, '#78350F');
    pxRect(ctx, -37, -50, 74, 5, '#451A03'); // story divider beam
    // Vertical timber framing
    pxRect(ctx, -37, -93, 5, 93, '#451A03');
    pxRect(ctx, 32, -93, 5, 93, '#451A03');
    pxRect(ctx, -4, -93, 5, 44, '#5C260A');
    // Stepped Brown Shingle Gable Roof
    for (let step = 0; step < 6; step += 1) {
      const rw = 96 - step * 14;
      const rx = -Math.round(rw / 2);
      const ry = -102 - step * 6;
      pxRect(ctx, rx, ry, rw, 7, step % 2 === 0 ? '#5C260A' : '#3E1A08');
    }
    pxRect(ctx, -50, -98, 100, 6, '#3E1A08');
    // Timber Door
    pxRect(ctx, -12, -38, 20, 38, '#290F04');
    pxRect(ctx, -10, -36, 16, 36, '#5C260A');
    pxRect(ctx, 2, -20, 3, 3, '#FDE047');
    // Glowing Warm Yellow Windows (Upper & Lower)
    const drawWin = (wx: number, wy: number, ww: number, wh: number) => {
      pxRect(ctx, wx - 2, wy - 2, ww + 4, wh + 4, '#290F04');
      ctx.save();
      ctx.globalAlpha = glow;
      pxRect(ctx, wx, wy, ww, wh, '#F59E0B');
      pxRect(ctx, wx + 2, wy + 2, ww - 4, wh - 4, '#FDE047');
      pxRect(ctx, wx + 3, wy + 3, 4, 4, '#FEF9C3');
      ctx.restore();
      pxRect(ctx, wx + Math.floor(ww / 2) - 1, wy, 2, wh, '#451A03');
      pxRect(ctx, wx, wy + Math.floor(wh / 2) - 1, ww, 2, '#451A03');
    };
    drawWin(-26, -80, 16, 18);
    drawWin(10, -80, 16, 18);
    drawWin(14, -36, 14, 14);
  } else if (variant % 3 === 2) {
    // Variant 2: Wide Wooden Farmhouse with Porch Awning & Double Glowing Windows
    pxRect(ctx, -56, -4, 112, 5, 'rgba(28, 10, 2, 0.34)');
    pxRect(ctx, -34, -108, 14, 34, '#57534E');
    pxRect(ctx, -36, -112, 18, 5, '#78716C');
    // Main wide wooden wall
    pxRect(ctx, -52, -72, 104, 72, '#3E1A08');
    pxRect(ctx, -49, -69, 98, 69, '#92400E');
    for (let bx = -40; bx <= 36; bx += 22) {
      pxRect(ctx, bx, -69, 3, 69, '#78350F');
    }
    // Warm Brown Roof
    for (let step = 0; step < 5; step += 1) {
      const rw = 116 - step * 16;
      const rx = -Math.round(rw / 2);
      const ry = -78 - step * 6;
      pxRect(ctx, rx, ry, rw, 7, step % 2 === 0 ? '#5C260A' : '#451A03');
    }
    pxRect(ctx, -60, -74, 120, 6, '#290F04');
    // Wooden Porch Post & Door
    pxRect(ctx, -12, -38, 24, 38, '#290F04');
    pxRect(ctx, -10, -36, 20, 36, '#78350F');
    pxRect(ctx, -16, -42, 32, 5, '#451A03');
    pxRect(ctx, 5, -20, 3, 3, '#FDE047');
    // Double glowing yellow windows
    [-38, 22].forEach((wx) => {
      pxRect(ctx, wx - 2, -48, 20, 20, '#290F04');
      ctx.save();
      ctx.globalAlpha = glow;
      pxRect(ctx, wx, -46, 16, 16, '#F59E0B');
      pxRect(ctx, wx + 2, -44, 12, 12, '#FDE047');
      pxRect(ctx, wx + 3, -43, 4, 4, '#FEF9C3');
      ctx.restore();
      pxRect(ctx, wx + 7, -46, 2, 16, '#451A03');
      pxRect(ctx, wx, -39, 16, 2, '#451A03');
    });
  } else {
    // Variant 0: Cozy Countryside Wooden Cottage with Steep Brown Roof & Glowing Window
    pxRect(ctx, -38, -4, 76, 5, 'rgba(28, 10, 2, 0.32)');
    pxRect(ctx, 12, -106, 12, 30, '#57534E');
    pxRect(ctx, 10, -109, 16, 4, '#78716C');
    // Timber wall
    pxRect(ctx, -34, -68, 68, 68, '#3E1A08');
    pxRect(ctx, -31, -65, 62, 65, '#78350F');
    pxRect(ctx, -31, -65, 62, 8, '#5C260A');
    // Brown pitched roof
    for (let step = 0; step < 5; step += 1) {
      const rw = 82 - step * 14;
      const rx = -Math.round(rw / 2);
      const ry = -74 - step * 6;
      pxRect(ctx, rx, ry, rw, 7, step % 2 === 0 ? '#5C260A' : '#3E1A08');
    }
    pxRect(ctx, -43, -70, 86, 6, '#290F04');
    // Door
    pxRect(ctx, -22, -36, 18, 36, '#290F04');
    pxRect(ctx, -20, -34, 14, 34, '#5C260A');
    pxRect(ctx, -10, -18, 3, 3, '#FDE047');
    // Warm glowing yellow window + planter box
    pxRect(ctx, 4, -46, 20, 20, '#290F04');
    ctx.save();
    ctx.globalAlpha = glow;
    pxRect(ctx, 6, -44, 16, 16, '#F59E0B');
    pxRect(ctx, 8, -42, 12, 12, '#FDE047');
    pxRect(ctx, 9, -41, 4, 4, '#FEF9C3');
    ctx.restore();
    pxRect(ctx, 13, -44, 2, 16, '#451A03');
    pxRect(ctx, 6, -37, 16, 2, '#451A03');
    pxRect(ctx, 3, -26, 22, 5, '#451A03');
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 4. ENEMY A: TUPAI (SQUIRREL — RANGED ACORN THROWER)
// ---------------------------------------------------------------------------
export function drawTupaiEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: number,
  time: number,
  state?: TupaiRenderState
) {
  const mode = state?.mode ?? 'patrol';
  const facing = dir >= 0 ? 1 : -1;
  const cx = Math.round(x + w / 2);
  const cy = Math.round(y + h / 2);
  const hop = mode === 'patrol' ? Math.abs(Math.sin(time * 9)) * 2.5 : 0;

  ctx.save();
  ctx.translate(cx, Math.round(cy - hop));
  ctx.scale(facing, 1);

  // Big Fluffy Curled Squirrel Tail behind body
  const tailBob = mode === 'windup' ? -3 : Math.sin(time * 6) * 2;
  pxRect(ctx, -20, -14 + tailBob, 14, 24, '#7C2D12');
  pxRect(ctx, -22, -18 + tailBob, 12, 16, '#9A3412');
  pxRect(ctx, -18, -20 + tailBob, 10, 10, '#EA580C');
  pxRect(ctx, -16, -16 + tailBob, 6, 8, '#FDBA74');

  // Squirrel Body & Cream Belly
  pxRect(ctx, -8, -4, 18, 18, '#9A3412');
  pxRect(ctx, 2, -2, 8, 14, '#FEF3C7');
  // Head & Alert Ears
  pxRect(ctx, -4, -15, 16, 13, '#B45309');
  pxRect(ctx, -2, -20, 4, 6, '#7C2D12');
  pxRect(ctx, 4, -20, 4, 6, '#7C2D12');
  pxRect(ctx, 5, -19, 2, 3, '#FDBA74');
  // Eye & Cheek Pouch
  pxRect(ctx, 6, -12, 3, 3, '#0F172A');
  pxRect(ctx, 7, -12, 1, 1, '#FFFFFF');
  pxRect(ctx, 10, -9, 3, 2, '#1C1917');
  pxRect(ctx, 4, -8, 5, 4, '#FDBA74');

  // Feet
  const stride = mode === 'patrol' ? Math.round(Math.sin(time * 10) * 2) : 0;
  pxRect(ctx, -6 + stride, 13, 6, 4, '#451A03');
  pxRect(ctx, 4 - stride, 13, 6, 4, '#451A03');

  // Throwing Arm + Acorn Windup / Release Animation
  if (mode === 'windup') {
    // Arm pulled high overhead holding glowing acorn ready to throw!
    pxRect(ctx, -4, -22, 5, 10, '#B45309');
    pxRect(ctx, -6, -29, 9, 8, '#78350F');
    pxRect(ctx, -5, -24, 7, 6, '#D97706');
    // Subtle telegraph ring
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-8, -31, 13, 14);
  } else if (mode === 'throw') {
    // Arm extended strongly forward right after throwing acorn
    pxRect(ctx, 8, -4, 11, 5, '#B45309');
  } else {
    pxRect(ctx, 5, 1, 7, 4, '#7C2D12');
  }

  ctx.restore();
}

export function drawAcornProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(time * 9);
  // Warm amber aura for crisp gameplay visibility
  ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();

  // Acorn nut body
  pxRect(ctx, -5, -2, 10, 9, '#B45309');
  pxRect(ctx, -3, 0, 6, 6, '#F59E0B');
  pxRect(ctx, -1, 6, 2, 2, '#78350F');
  // Textured acorn cap (cupule) + stem
  pxRect(ctx, -6, -6, 12, 5, '#451A03');
  pxRect(ctx, -4, -5, 8, 3, '#78350F');
  pxRect(ctx, -1, -9, 2, 3, '#451A03');
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 5. ENEMY B: RUBAH MERAH (RED FOX — GROUND PATROL)
// ---------------------------------------------------------------------------
export function drawRubahMerahEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: number,
  time: number,
  state?: RubahMerahRenderState
) {
  const mode = state?.mode ?? 'patrol';
  const facing = dir >= 0 ? 1 : -1;
  const cx = Math.round(x + w / 2);
  const cy = Math.round(y + h / 2);
  const stride = mode === 'patrol' ? Math.sin(time * 10.5) * 3.5 : 0;
  const bob = mode === 'patrol' ? Math.abs(Math.sin(time * 10.5)) * 1.5 : 0;

  ctx.save();
  ctx.translate(cx, Math.round(cy - bob));
  ctx.scale(facing, 1);

  // Bushy Red Fox Tail with crisp White Tip
  const tailWag = Math.round(Math.sin(time * 7) * 2.5);
  pxRect(ctx, -26, -6 + tailWag, 14, 10, '#DC2626');
  pxRect(ctx, -24, -4 + tailWag, 10, 6, '#EA580C');
  pxRect(ctx, -29, -5 + tailWag, 6, 7, '#F8FAFC');

  // Sleek Red-Orange Body + White Chest Bib
  pxRect(ctx, -13, -4, 24, 13, '#DC2626');
  pxRect(ctx, -10, -2, 18, 7, '#F97316');
  pxRect(ctx, 6, -1, 7, 9, '#F8FAFC');

  // Fox Head, Pointed Black-Tipped Ears & Snout
  pxRect(ctx, 5, -14, 13, 12, '#EA580C');
  pxRect(ctx, 15, -9, 7, 5, '#F97316');
  pxRect(ctx, 15, -6, 6, 3, '#F8FAFC');
  pxRect(ctx, 20, -9, 3, 2, '#0F172A'); // black nose
  // Ears
  pxRect(ctx, 6, -20, 4, 6, '#C2410C');
  pxRect(ctx, 6, -20, 4, 2, '#1C1917');
  pxRect(ctx, 12, -20, 4, 6, '#EA580C');
  pxRect(ctx, 12, -20, 4, 2, '#1C1917');
  // Eye
  pxRect(ctx, 12, -11, 3, 3, '#0F172A');
  pxRect(ctx, 13, -11, 1, 1, '#FEF08A');

  // Four animated trotting legs with dark paws
  pxRect(ctx, -11 + stride, 9, 4, 8, '#C2410C');
  pxRect(ctx, -11 + stride, 14, 4, 3, '#1C1917');
  pxRect(ctx, -5 - stride, 9, 4, 8, '#9A3412');
  pxRect(ctx, -5 - stride, 14, 4, 3, '#1C1917');

  pxRect(ctx, 4 - stride, 9, 4, 8, '#EA580C');
  pxRect(ctx, 4 - stride, 14, 4, 3, '#1C1917');
  pxRect(ctx, 9 + stride, 9, 4, 8, '#C2410C');
  pxRect(ctx, 9 + stride, 14, 4, 3, '#1C1917');

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 6. OBSTACLE A: AKAR BERDURI (THORNY ROOTS — EMERGE, SWEEP, RETRACT)
// ---------------------------------------------------------------------------
export function drawThornyRootsObstacle(
  ctx: CanvasRenderingContext2D,
  root: ThornyRootRenderState,
  time: number
) {
  const { x, y, w, h, sweepRangeX, sweepOffsetX, emergedRatio, phase, warningProgress } = root;
  const rx = Math.round(x + sweepOffsetX);

  // Subterranean disturbance mound & warning telegraph across full sweep corridor
  if (phase === 'warning') {
    const pulse = 0.45 + 0.45 * Math.sin(time * 22);
    ctx.save();
    ctx.fillStyle = `rgba(239, 68, 68, ${0.22 + 0.35 * pulse})`;
    ctx.fillRect(x - 4, y - 8, w + sweepRangeX + 8, 10);
    // Rumble cracks & dirt pebbles
    for (let cx = x + 6; cx < x + w + sweepRangeX - 6; cx += 16) {
      pxRect(ctx, cx, y - 5 - ((cx % 3) + 1), 6, 4, '#451A03');
      pxRect(ctx, cx + 2, y - 2, 4, 2, '#EF4444');
    }
    // Clear '!' warning badge above center of emergence
    const badgeX = Math.round(x + (w + sweepRangeX) / 2);
    const badgeY = Math.round(y - 26 - warningProgress * 6);
    pxRect(ctx, badgeX - 9, badgeY - 11, 18, 18, '#7F1D1D');
    pxRect(ctx, badgeX - 7, badgeY - 9, 14, 14, '#EF4444');
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('!', badgeX, badgeY + 2);
    ctx.restore();
    return;
  }

  if (emergedRatio <= 0.02) {
    // Faint dormant scar on ground so terrain feels alive
    pxRect(ctx, x, y - 2, w + sweepRangeX, 3, 'rgba(69, 26, 3, 0.45)');
    return;
  }

  const visH = Math.max(4, Math.round(h * emergedRatio));
  const topY = y - visH;

  // Torn earth debris around root base while sweeping
  pxRect(ctx, rx - 8, y - 6, w + 16, 7, '#451A03');
  pxRect(ctx, rx - 4, y - 9, w + 8, 4, '#78350F');
  if (phase === 'active') {
    const dustShift = Math.round(Math.sin(time * 18) * 4);
    pxRect(ctx, rx - 10 + dustShift, y - 10, 5, 4, '#92400E');
    pxRect(ctx, rx + w + 4 - dustShift, y - 11, 5, 4, '#78350F');
  }

  // Clip vertical emergence cleanly from ground plane upward
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx - 14, topY - 8, w + 28, visH + 10);
  ctx.clip();

  const sway = phase === 'active' ? Math.sin(time * 10) * 3.5 : 0;
  const stalks = 3;
  const stalkSpacing = Math.max(12, Math.floor(w / stalks));

  for (let i = 0; i < stalks; i += 1) {
    const sx = Math.round(rx + 6 + i * stalkSpacing);
    const stalkH = i === 1 ? h : Math.round(h * 0.84);
    const stalkTop = y - stalkH;
    const tipOffset = Math.round(sway * (i % 2 === 0 ? 1 : -0.8));

    // Twisted woody root body
    pxRect(ctx, sx, y - Math.round(stalkH * 0.45), 9, Math.round(stalkH * 0.45), '#3B1606');
    pxRect(ctx, sx + 1, y - Math.round(stalkH * 0.45), 6, Math.round(stalkH * 0.45), '#5C260A');
    pxRect(ctx, sx + tipOffset, stalkTop + 8, 7, Math.round(stalkH * 0.5), '#451A03');
    pxRect(ctx, sx + tipOffset + 1, stalkTop, 5, 10, '#78350F');

    // Sharp crimson-tipped thorns jutting from both sides
    for (let ty = stalkTop + 10; ty < y - 8; ty += 12) {
      pxRect(ctx, sx + tipOffset - 6, ty, 6, 3, '#991B1B');
      pxRect(ctx, sx + tipOffset - 7, ty + 1, 3, 2, '#FCA5A5');
      pxRect(ctx, sx + tipOffset + 7, ty + 4, 6, 3, '#991B1B');
      pxRect(ctx, sx + tipOffset + 11, ty + 5, 3, 2, '#FCA5A5');
    }
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 7. OBSTACLE B: HUJAN BIJI EK (ACORN RAIN — PERIODIC WAVES FROM SKY)
// ---------------------------------------------------------------------------
export function drawAcornRainZoneHint(
  ctx: CanvasRenderingContext2D,
  zone: AcornRainZoneRenderState,
  time: number
) {
  if (zone.phase === 'calm') return;

  const spanW = zone.zoneMaxX - zone.zoneMinX;
  if (zone.phase === 'warning') {
    const blink = 0.4 + 0.5 * Math.sin(time * 20);
    ctx.save();
    ctx.fillStyle = `rgba(245, 158, 11, ${0.22 * blink})`;
    ctx.fillRect(zone.zoneMinX, 0, spanW, 38);
    // Leafy warning rustle bar at top of screen
    pxRect(ctx, zone.zoneMinX, 4, spanW, 6, '#D97706');
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('AWAS! HUJAN BIJI EK', Math.round((zone.zoneMinX + zone.zoneMaxX) / 2), 26);
    ctx.restore();
  } else if (zone.phase === 'active') {
    ctx.save();
    ctx.fillStyle = 'rgba(180, 83, 9, 0.14)';
    ctx.fillRect(zone.zoneMinX, 0, spanW, 20);
    ctx.restore();
  }
}

export function drawFallingAcornObstacle(
  ctx: CanvasRenderingContext2D,
  acorn: FallingAcornRenderState
) {
  ctx.save();
  ctx.translate(Math.round(acorn.x), Math.round(acorn.y));
  ctx.rotate(acorn.rotationRad);

  // Subtle vertical streak above falling acorn
  pxRect(ctx, -1, -18, 2, 10, 'rgba(253, 224, 71, 0.55)');
  // Cap
  pxRect(ctx, -7, -8, 14, 6, '#451A03');
  pxRect(ctx, -5, -7, 10, 4, '#78350F');
  pxRect(ctx, -1, -11, 2, 3, '#451A03');
  // Golden-brown acorn body
  pxRect(ctx, -5, -2, 10, 10, '#B45309');
  pxRect(ctx, -3, 0, 6, 7, '#F59E0B');
  pxRect(ctx, -1, 8, 2, 2, '#78350F');

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 8. NPC LEVEL 8: RAJA ORANG-ORANGAN SAWAH (PUMPKIN-HEADED SCARECROW KING)
// ---------------------------------------------------------------------------
export function drawScarecrowKingNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  nearPlayer: boolean,
  examPassed: boolean,
  reaction: NpcReactionState,
  npcFacing: -1 | 1,
  exclaimProgress: number
) {
  const bob =
    reaction === 'pass'
      ? Math.round(Math.abs(Math.sin(time * 8)) * 5)
      : Math.round(Math.sin(time * 2.4) * 1.5);
  const headX = Math.round(x);
  const headY = Math.round(y - bob);

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.beginPath();
  ctx.ellipse(headX, y + 4, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(headX, headY);
  ctx.scale(npcFacing, 1);

  // Royal Harvest Wooden Cross-Post behind Scarecrow King
  pxRect(ctx, -4, -56, 8, 58, '#451A03');
  pxRect(ctx, -32, -48, 64, 7, '#5C260A');

  // Royal Crimson Autumn Cloak draped behind straw body
  pxRect(ctx, -20, -52, 40, 42, '#7F1D1D');
  pxRect(ctx, -16, -52, 32, 40, '#991B1B');
  pxRect(ctx, -18, -14, 36, 4, '#FACC15'); // Gold cloak trim

  // Bundled Golden Straw Legs & Boots
  pxRect(ctx, -10, -14, 6, 14, '#FACC15');
  pxRect(ctx, 4, -14, 6, 14, '#FACC15');
  pxRect(ctx, -12, -4, 9, 6, '#292524');
  pxRect(ctx, 3, -4, 9, 6, '#292524');

  // Straw Scarecrow Torso + Royal Farmer Tunic & Patched Vest
  pxRect(ctx, -14, -52, 28, 38, '#B45309');
  pxRect(ctx, -11, -50, 22, 32, '#14532D'); // Deep forest farmer vest
  pxRect(ctx, -10, -48, 8, 9, '#D97706'); // Autumn patch 1
  pxRect(ctx, 2, -34, 8, 8, '#EA580C'); // Autumn patch 2
  // Golden Rope Sash & Royal Buckle
  pxRect(ctx, -14, -26, 28, 5, '#F59E0B');
  pxRect(ctx, -4, -27, 8, 7, '#FEF08A');

  // Outstretched Straw Scarecrow Arms & Sleeves
  const armWave = reaction === 'pass' || reaction === 'greet' ? Math.round(Math.sin(time * 9) * 4) : 0;
  pxRect(ctx, -30, -50 + armWave, 16, 10, '#991B1B');
  pxRect(ctx, -36, -51 + armWave, 7, 12, '#FACC15'); // Bursting straw cuffs
  pxRect(ctx, 14, -50 - armWave, 16, 10, '#991B1B');
  pxRect(ctx, 29, -51 - armWave, 7, 12, '#FACC15');

  // Straw Collar Ruff around neck
  pxRect(ctx, -15, -56, 30, 7, '#FACC15');
  pxRect(ctx, -13, -54, 26, 4, '#FDE047');

  // Royal Pumpkin Scepter with Glowing Mini-Lantern held on right side
  pxRect(ctx, 26, -84 - armWave, 4, 82, '#78350F');
  pxRect(ctx, 22, -92 - armWave, 12, 10, '#EA580C');
  pxRect(ctx, 24, -90 - armWave, 8, 6, '#FEF08A');
  pxRect(ctx, 26, -95 - armWave, 4, 3, '#15803D');

  // CARVED PUMPKIN HEAD (Round ribbed jack-o'-lantern head)
  pxRect(ctx, -15, -80, 30, 24, '#C2410C');
  pxRect(ctx, -12, -82, 24, 26, '#EA580C');
  pxRect(ctx, -6, -82, 12, 26, '#F97316'); // Central pumpkin rib highlight
  // Pumpkin vine stem base
  pxRect(ctx, -3, -86, 6, 5, '#15803D');
  // Glowing carved royal eyes & friendly notched smile
  const eyeGlow = reaction === 'fail' ? '#EF4444' : '#FEF08A';
  pxRect(ctx, -8, -74, 5, 5, '#1C1917');
  pxRect(ctx, -7, -73, 3, 3, eyeGlow);
  pxRect(ctx, 3, -74, 5, 5, '#1C1917');
  pxRect(ctx, 4, -73, 3, 3, eyeGlow);
  pxRect(ctx, -7, -64, 14, 4, '#1C1917');
  pxRect(ctx, -6, -63, 12, 2, '#FACC15');

  // REGAL FARMER HAT + GOLDEN AUTUMN CROWN (making him clearly distinct from ordinary scarecrow)
  pxRect(ctx, -21, -84, 42, 4, '#78350F'); // Wide farmer hat brim
  pxRect(ctx, -19, -86, 38, 3, '#92400E');
  pxRect(ctx, -12, -96, 24, 10, '#451A03');
  // Golden Royal Crown Band + 3 Jewels encircling the hat
  pxRect(ctx, -13, -91, 26, 5, '#FACC15');
  pxRect(ctx, -12, -97, 5, 6, '#FACC15');
  pxRect(ctx, -2, -99, 5, 8, '#FACC15');
  pxRect(ctx, 7, -97, 5, 6, '#FACC15');
  pxRect(ctx, -1, -96, 3, 3, '#EF4444'); // Crimson autumn ruby jewel

  ctx.restore();

  // Animated '!' Exclamation Bubble or '✓' Passed Badge above Scarecrow King
  if (exclaimProgress > 0) {
    const scalePop = Math.min(1.18, 0.7 + Math.sin(exclaimProgress * Math.PI) * 0.5);
    ctx.save();
    ctx.translate(headX, headY - 118);
    ctx.scale(scalePop, scalePop);
    pxRect(ctx, -13, -18, 26, 26, '#0F172A');
    pxRect(ctx, -11, -16, 22, 22, '#FACC15');
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('!', 0, 1);
    ctx.restore();
  } else {
    drawNpcSpeechBanner(ctx, headX, headY - 108, examPassed, nearPlayer, reaction, {
      npcName: 'Raja Sawah',
      nearPrompt: 'RAJA SAWAH [E]',
      passHeadline: 'HEBAT! KAMU MENAKLUKKAN UJIAN AKHIR!',
      passSubtitle: 'Raja Sawah bersorak · Lanjutkan petualanganmu!',
      accentColor: '#F59E0B',
    });
  }
}
