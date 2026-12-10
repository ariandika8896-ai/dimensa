import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

// ==================== LEVEL 4: HUJAN METEOR — BACKGROUND & ENDLESS METEOR SHOWER ====================

interface MeteorTrack {
  seedX: number;
  seedY: number;
  speed: number;
  angleRad: number;
  size: number;
  layerParallax: number;
  tailLen: number;
  alpha: number;
  cycleSec: number;
}

const FAR_METEORS: MeteorTrack[] = Array.from({ length: 12 }, (_, i) => ({
  seedX: (i * 197 + 43) % 1600,
  seedY: -60 - (i % 4) * 35,
  speed: 145 + (i % 5) * 26,
  angleRad: 0.78 + (i % 3) * 0.08,
  size: i % 3 === 0 ? 5 : 4,
  layerParallax: 0.12,
  tailLen: 26 + (i % 4) * 9,
  alpha: 0.52,
  cycleSec: 4.2 + (i % 4) * 0.7,
}));

const MID_METEORS: MeteorTrack[] = Array.from({ length: 10 }, (_, i) => ({
  seedX: (i * 251 + 110) % 1750,
  seedY: -80 - (i % 3) * 40,
  speed: 230 + (i % 4) * 35,
  angleRad: 0.84 + (i % 3) * 0.06,
  size: i % 2 === 0 ? 8 : 7,
  layerParallax: 0.28,
  tailLen: 46 + (i % 3) * 14,
  alpha: 0.72,
  cycleSec: 3.4 + (i % 5) * 0.55,
}));

const NEAR_METEORS: MeteorTrack[] = Array.from({ length: 7 }, (_, i) => ({
  seedX: (i * 317 + 85) % 1800,
  seedY: -100 - (i % 2) * 50,
  speed: 325 + (i % 3) * 45,
  angleRad: 0.88 + (i % 2) * 0.07,
  size: i % 2 === 0 ? 12 : 10,
  layerParallax: 0.52,
  tailLen: 72 + (i % 3) * 18,
  alpha: 0.85,
  cycleSec: 3.0 + (i % 4) * 0.65,
}));

function drawBackgroundMeteorStreak(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  track: MeteorTrack,
  time: number
) {
  const vx = Math.cos(track.angleRad);
  const vy = Math.sin(track.angleRad);
  const steps = Math.max(4, Math.floor(track.tailLen / 7));

  ctx.save();
  ctx.globalAlpha = track.alpha;

  // Fiery stepped pixel trail (drawn back-to-front)
  for (let s = steps; s >= 1; s -= 1) {
    const tFrac = s / steps;
    const tx = Math.round(x - vx * (track.tailLen * tFrac));
    const ty = Math.round(y - vy * (track.tailLen * tFrac));
    const blockSz = Math.max(2, Math.round(track.size * (1 - tFrac * 0.68)));
    const col =
      tFrac < 0.35 ? '#FB923C' : tFrac < 0.72 ? '#DC2626' : '#7F1D1D';
    ctx.globalAlpha = track.alpha * (1 - tFrac * 0.72);
    pxRect(ctx, tx - blockSz / 2, ty - blockSz / 2, blockSz, blockSz, col);

    // Subtle ember sparkle along tail
    if (s % 2 === 0) {
      const jit = Math.round(Math.sin(time * 9 + s + x * 0.05) * 3);
      pxRect(ctx, tx + jit, ty - jit, 2, 2, '#FDE047');
    }
  }

  // Outer fire halo
  ctx.globalAlpha = track.alpha * 0.42;
  const r = track.size;
  pxRect(ctx, Math.round(x - r * 1.15), Math.round(y - r * 1.15), r * 2.3, r * 2.3, '#EA580C');

  // Blocky molten meteor stone + hot core
  ctx.globalAlpha = track.alpha;
  pxRect(ctx, Math.round(x - r * 0.7), Math.round(y - r * 0.7), r * 1.4, r * 1.4, '#451A03');
  pxRect(ctx, Math.round(x - r * 0.5), Math.round(y - r * 0.5), r, r, '#F97316');
  pxRect(ctx, Math.round(x - r * 0.3), Math.round(y - r * 0.3), r * 0.65, r * 0.65, '#FEF08A');
  if (track.size >= 8) {
    pxRect(ctx, Math.round(x - 2), Math.round(y - 2), 4, 4, '#FFFFFF');
  }

  ctx.restore();
}

function drawMeteorStreakPass(
  ctx: CanvasRenderingContext2D,
  tracks: MeteorTrack[],
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  const spanX = Math.max(1400, viewWidth + 420);
  const fallSpanY = logicalHeight + 220;

  for (let i = 0; i < tracks.length; i += 1) {
    const m = tracks[i];
    const phaseTime = (time + i * 0.67) % m.cycleSec;
    const progress = phaseTime / m.cycleSec;
    const dist = progress * (m.speed * m.cycleSec);
    const dx = Math.cos(m.angleRad) * dist;
    const dy = Math.sin(m.angleRad) * dist;

    // Wrap smoothly across viewport using animation time only
    const rawX = m.seedX + dx;
    const sx = ((rawX % spanX) + spanX) % spanX - 180;
    const sy = m.seedY + (dy % fallSpanY);

    if (sx < -120 || sx > viewWidth + 120 || sy > logicalHeight + 60) continue;
    drawBackgroundMeteorStreak(ctx, sx, sy, m, time);
  }
}

export function drawMeteorStormSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Dramatic dark volcanic-apocalypse sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#05030B');
  skyGrad.addColorStop(0.32, '#130719');
  skyGrad.addColorStop(0.68, '#2C0D16');
  skyGrad.addColorStop(1, '#5B1A12');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Subtle flickering amber-red sky heat pulse
  const skyPulse = 0.08 + Math.sin(time * 2.2) * 0.03;
  ctx.fillStyle = `rgba(234, 88, 12, ${skyPulse})`;
  ctx.fillRect(0, logicalHeight * 0.45, viewWidth, logicalHeight * 0.55);

  // Screen-fixed burning crimson planetoid moon cracked by impact
  const moonX = Math.round(Math.max(160, viewWidth * 0.8));
  const moonY = 78;
  const moonGlow = ctx.createRadialGradient(moonX, moonY, 14, moonX, moonY, 150);
  moonGlow.addColorStop(0, 'rgba(251, 146, 60, 0.36)');
  moonGlow.addColorStop(0.45, 'rgba(220, 38, 38, 0.16)');
  moonGlow.addColorStop(1, 'rgba(127, 29, 29, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 150, 0, Math.PI * 2);
  ctx.fill();

  pxRect(ctx, moonX - 24, moonY - 18, 48, 36, '#7C2D12');
  pxRect(ctx, moonX - 18, moonY - 24, 36, 48, '#7C2D12');
  pxRect(ctx, moonX - 16, moonY - 16, 32, 32, '#9A3412');
  // Glowing impact cracks on moon
  pxRect(ctx, moonX - 10, moonY - 6, 14, 3, '#F97316');
  pxRect(ctx, moonX - 2, moonY - 3, 12, 3, '#FEF08A');
  pxRect(ctx, moonX + 4, moonY + 2, 8, 6, '#EA580C');

  // Far falling meteor streaks behind ash clouds
  drawMeteorStreakPass(ctx, FAR_METEORS, 0, viewWidth, logicalHeight, time);

  // Dark volcanic ash clouds drifting steadily via animation time only
  for (let i = 0; i < 7; i += 1) {
    const span = viewWidth + 520;
    const rawX = i * 310 - time * 11;
    const cx = ((rawX % span) + span) % span - 200;
    const cy = 44 + (i % 3) * 24;
    drawAshCloud(ctx, cx, cy, 0.86 + (i % 2) * 0.14, 0.86);
  }

  // Mid falling meteor streaks
  drawMeteorStreakPass(ctx, MID_METEORS, 0, viewWidth, logicalHeight, time);

  ctx.restore();
}

function drawAshCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  const p = 6;
  pxRect(ctx, -2 * p, p, 18 * p, 2 * p, '#1C1917');
  pxRect(ctx, -3 * p, -p, 20 * p, 2 * p, '#292524');
  pxRect(ctx, -2 * p, -2 * p, 18 * p, 2 * p, '#44403C');
  pxRect(ctx, 1 * p, -4 * p, 7 * p, 2 * p, '#44403C');
  pxRect(ctx, 6 * p, -5 * p, 6 * p, 3 * p, '#57534E');
  // Warm magma underglow reflection
  pxRect(ctx, -p, 2 * p, 15 * p, 2, '#9A3412');
  ctx.restore();
}

export function drawMeteorParallaxLandscape(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Layer 1: Static far jagged obsidian volcanic peaks with faint crater glow
  const farStep = 44;
  const farStart = -1;
  const farEnd = Math.ceil(viewWidth / farStep) + 2;
  for (let i = farStart; i <= farEnd; i += 1) {
    const sx = Math.round(i * farStep);
    const wave = Math.sin(i * 0.36) * 44 + Math.cos(i * 0.72) * 24;
    const topY = Math.round((242 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, farStep + 1, logicalHeight - topY, '#1C1018');
    pxRect(ctx, sx, topY, farStep + 1, 5, '#431417');

    // Distant erupting spire glow every 6 segments
    if (Math.abs(i) % 6 === 2) {
      pxRect(ctx, sx + 12, topY - 26, 20, 28, '#1C1018');
      pxRect(ctx, sx + 16, topY - 30, 12, 6, '#EA580C');
      const puffY = Math.round(topY - 40 - ((time * 16 + Math.abs(i) * 9) % 24));
      ctx.globalAlpha = 0.45;
      pxRect(ctx, sx + 14, puffY, 14, 10, '#44403C');
      ctx.globalAlpha = 1;
    }
  }

  // Layer 2: Static mid rocky basalt ridges with glowing magma veins
  const midStep = 34;
  const midStart = -1;
  const midEnd = Math.ceil(viewWidth / midStep) + 2;
  for (let i = midStart; i <= midEnd; i += 1) {
    const sx = Math.round(i * midStep);
    const wave = Math.sin(i * 0.48 + 1.1) * 32 + Math.cos(i * 0.9) * 14;
    const topY = Math.round((310 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, midStep + 1, logicalHeight - topY, '#1F1315');
    pxRect(ctx, sx, topY, midStep + 1, 6, '#57221B');
    if (Math.abs(i) % 5 === 0) {
      pxRect(ctx, sx + 14, topY + 12, 3, 38, '#C2410C');
      pxRect(ctx, sx + 16, topY + 38, 3, 24, '#EA580C');
    }
  }

  // Near dramatic meteor streaks (animated by time only, clearly behind platforms & hero)
  drawMeteorStreakPass(ctx, NEAR_METEORS, 0, viewWidth, logicalHeight, time);

  // Rising glowing ember dust particles drifting in ambient atmosphere
  for (let e = 0; e < 22; e += 1) {
    const span = viewWidth + 160;
    const rawX = e * 97 + Math.sin(time * 1.4 + e) * 28;
    const ex = ((rawX % span) + span) % span - 40;
    const ey = logicalHeight - 40 - (((time * (28 + (e % 4) * 9) + e * 43) % (logicalHeight - 80)));
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(time * 5 + e);
    pxRect(ctx, Math.round(ex), Math.round(ey), e % 3 === 0 ? 4 : 3, e % 3 === 0 ? 4 : 3, e % 2 === 0 ? '#FB923C' : '#FDE047');
  }
  ctx.globalAlpha = 1;

  // Low magma haze glow above ground horizon
  const mistGrad = ctx.createLinearGradient(0, 360, 0, logicalHeight);
  mistGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
  mistGrad.addColorStop(1, 'rgba(234, 88, 12, 0.24)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 360, viewWidth, logicalHeight - 360);

  ctx.restore();
}

// ==================== LEVEL 4: VOLCANIC GROUND, STEPPING STONES & LAVA POOLS ====================

export function drawBoilingLavaPool(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  groundY: number,
  logicalHeight: number,
  time: number
) {
  const width = endX - startX;
  if (width <= 0) return;

  const lavaSurfaceY = groundY + 28;
  ctx.save();

  // Glow cast upward above lava chasm
  const heatGlow = ctx.createLinearGradient(0, groundY - 36, 0, lavaSurfaceY + 12);
  heatGlow.addColorStop(0, 'rgba(249, 115, 22, 0)');
  heatGlow.addColorStop(1, 'rgba(249, 115, 22, 0.32)');
  ctx.fillStyle = heatGlow;
  ctx.fillRect(startX, groundY - 36, width, lavaSurfaceY - groundY + 48);

  // Molten lava body
  pxRect(ctx, startX, lavaSurfaceY, width, logicalHeight - lavaSurfaceY + 24, '#9A3412');
  pxRect(ctx, startX, lavaSurfaceY, width, 24, '#EA580C');
  pxRect(ctx, startX, lavaSurfaceY, width, 10, '#F97316');

  // Undulating bright yellow-orange molten surface blocks & magma bubbles
  for (let wx = startX; wx < endX; wx += 14) {
    const bw = Math.min(14, endX - wx);
    const wave = Math.round(Math.sin(wx * 0.09 + time * 4.4) * 3);
    pxRect(ctx, wx, lavaSurfaceY + wave - 2, bw, 6, '#FACC15');
    if (Math.floor(wx / 14) % 3 === 0) {
      pxRect(ctx, wx + 3, lavaSurfaceY + wave - 4, Math.min(6, bw - 3), 3, '#FEF08A');
    }
    const bubbleRise = (time * 32 + (wx * 0.37) % 24) % 24;
    if (Math.floor(wx / 14) % 4 === 1) {
      pxRect(ctx, wx + 4, Math.round(lavaSurfaceY - 4 - bubbleRise * 0.7), 4, 4, '#FB923C');
    }
  }

  ctx.restore();
}

export function drawVolcanicMeteorGround(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Deep volcanic basalt body
  pxRect(ctx, x, y + 14, w, h - 14, '#1C1917');
  pxRect(ctx, x + 2, y + 14, w - 4, 18, '#292524');

  // Chasm stone edge pillars
  pxRect(ctx, x, y + 16, 12, h - 16, '#44403C');
  pxRect(ctx, x + w - 12, y + 16, 12, h - 16, '#44403C');

  // Glowing magma cracks inside ground rock (pulsing gently)
  const glow = 0.65 + 0.35 * Math.sin(time * 3.4);
  for (let cx = x + 36; cx < x + w - 36; cx += 88) {
    ctx.globalAlpha = glow;
    pxRect(ctx, cx, y + 18, 4, 24, '#EA580C');
    pxRect(ctx, cx + 4, y + 36, 18, 4, '#F97316');
    pxRect(ctx, cx + 18, y + 38, 4, 22, '#DC2626');
    pxRect(ctx, cx + 6, y + 36, 6, 3, '#FACC15');
  }
  ctx.globalAlpha = 1;

  // Craggy dark rocky top crust with ember flecks
  pxRect(ctx, x, y, w, 16, '#44403C');
  pxRect(ctx, x, y, w, 5, '#78716C');
  pxRect(ctx, x, y + 5, w, 3, '#57534E');

  for (let bx = x + 16; bx < x + w - 16; bx += 42) {
    pxRect(ctx, bx, y + 2, 10, 3, '#292524');
    if (Math.floor(bx / 42) % 3 === 0) {
      pxRect(ctx, bx + 14, y + 8, 8, 3, '#F97316');
    }
  }

  ctx.strokeStyle = '#0C0A09';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, 16);

  ctx.restore();
}

export function drawBasaltSteppingStone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Lava reflection rim beneath stone slab
  const glow = 0.55 + 0.3 * Math.sin(time * 4 + x * 0.05);
  ctx.globalAlpha = glow;
  pxRect(ctx, x + 4, y + h - 2, w - 8, 5, '#F97316');
  ctx.globalAlpha = 1;

  // Heavy basalt rock body
  pxRect(ctx, x, y, w, h, '#292524');
  pxRect(ctx, x + 3, y + 3, w - 6, h - 6, '#44403C');
  // Clear crisp top landing edge so player reads stone surface effortlessly
  pxRect(ctx, x + 2, y, w - 4, 6, '#A8A29E');
  pxRect(ctx, x + 4, y + 2, w - 8, 3, '#D6D3D1');

  // Block cracks + magma fissure accent
  pxRect(ctx, x + Math.round(w * 0.32), y + 8, 3, h - 12, '#1C1917');
  pxRect(ctx, x + Math.round(w * 0.66), y + 6, 3, h - 10, '#EA580C');

  ctx.strokeStyle = '#0C0A09';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  ctx.restore();
}

// ==================== LEVEL 4: SCENIC PROPS ====================

export function drawMeteorCraterProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Crater rim mounds
  pxRect(ctx, -34, -8, 68, 8, '#292524');
  pxRect(ctx, -28, -12, 16, 6, '#57534E');
  pxRect(ctx, 12, -12, 16, 6, '#57534E');

  // Embedded glowing meteorite boulder
  pxRect(ctx, -14, -24, 28, 20, '#1C1917');
  pxRect(ctx, -10, -28, 20, 20, '#44403C');
  const pulse = 0.7 + 0.3 * Math.sin(time * 4.5 + x);
  ctx.globalAlpha = pulse;
  pxRect(ctx, -6, -20, 12, 4, '#F97316');
  pxRect(ctx, -2, -24, 4, 12, '#FACC15');
  ctx.globalAlpha = 1;

  ctx.restore();
}

export function drawObsidianSpireProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const hMain = variant % 2 === 0 ? 78 : 62;
  pxRect(ctx, -16, -hMain, 32, hMain, '#1C1917');
  pxRect(ctx, -10, -hMain - 18, 20, 20, '#292524');
  pxRect(ctx, -4, -hMain - 30, 8, 14, '#44403C');
  // Magma highlights on edge
  pxRect(ctx, -12, -hMain + 6, 4, hMain - 14, '#7C2D12');
  pxRect(ctx, 6, -hMain + 18, 3, hMain - 26, '#EA580C');
  // Secondary side shard
  pxRect(ctx, 14, -36, 14, 36, '#292524');
  pxRect(ctx, 18, -46, 6, 12, '#57534E');

  ctx.restore();
}

export function drawLavaCrystalProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const pulse = 0.72 + 0.28 * Math.sin(time * 4.2 + x * 0.1);
  ctx.globalAlpha = 0.28 * pulse;
  pxRect(ctx, -18, -42, 36, 42, '#F97316');
  ctx.globalAlpha = 1;

  pxRect(ctx, -8, -34, 14, 34, '#EA580C');
  pxRect(ctx, -5, -40, 8, 28, '#FB923C');
  pxRect(ctx, -2, -32, 3, 18, '#FEF08A');
  pxRect(ctx, 6, -24, 10, 24, '#DC2626');
  pxRect(ctx, 9, -28, 4, 14, '#FACC15');

  ctx.restore();
}

export function drawCharredPillarProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  pxRect(ctx, -16, -8, 32, 8, '#292524');
  pxRect(ctx, -11, -58, 22, 50, '#44403C');
  pxRect(ctx, -14, -64, 28, 8, '#57534E');
  pxRect(ctx, -3, -44, 6, 20, '#9A3412');
  pxRect(ctx, -1, -40, 2, 12, '#F97316');

  ctx.restore();
}

// ==================== LEVEL 4: ENEMY 1 — KALAJENGKING METEOR ====================

export interface MeteorScorpionRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'patrol' | 'windup' | 'attack' | 'idle';
}

export function drawMeteorScorpionEnemy(
  ctx: CanvasRenderingContext2D,
  scorp: MeteorScorpionRenderState,
  time: number
) {
  const cx = Math.round(scorp.x + scorp.w / 2);
  const cy = Math.round(scorp.y + scorp.h / 2);
  const legStep =
    scorp.mode === 'attack'
      ? Math.sin(time * 24) * 5
      : scorp.mode === 'patrol'
        ? Math.sin(time * 12) * 3.5
        : 0;
  const jitterY = scorp.mode === 'windup' ? Math.round(Math.sin(time * 42) * 2) : 0;
  const clawExtend = scorp.mode === 'attack' ? 12 : scorp.mode === 'windup' ? -4 : 0;
  const tailStrike = scorp.mode === 'attack' ? 10 : scorp.mode === 'windup' ? -6 : 0;

  ctx.save();
  ctx.translate(cx, cy + jitterY);
  ctx.scale(scorp.dir, 1);

  // Heat aura glow on magma cracks
  const emberPulse = 0.65 + 0.35 * Math.sin(time * 6 + cx * 0.05);

  // Articulated 4 rocky legs
  [-16, -6, 4, 14].forEach((lx, idx) => {
    const stride = idx % 2 === 0 ? legStep : -legStep;
    pxRect(ctx, lx - 3 + Math.round(stride * 0.5), 10, 6, 12, '#1C1917');
    pxRect(ctx, lx - 2 + Math.round(stride), 18, 6, 6, '#EA580C');
  });

  // Curved segmented meteor scorpion tail (back left arcing overhead toward front)
  pxRect(ctx, -30, -2, 12, 12, '#292524');
  pxRect(ctx, -28, 2, 6, 4, '#F97316');
  pxRect(ctx, -34, -14, 12, 14, '#1C1917');
  pxRect(ctx, -31, -11, 5, 5, '#EA580C');
  pxRect(ctx, -26 + Math.round(tailStrike * 0.4), -24, 14, 12, '#292524');
  pxRect(ctx, -14 + Math.round(tailStrike * 0.7), -28, 14, 10, '#44403C');
  // Glowing molten stinger tip
  pxRect(ctx, -2 + tailStrike, -28, 10, 8, '#DC2626');
  pxRect(ctx, 5 + tailStrike, -25, 8, 5, '#FEF08A');

  // Heavy dark meteor rock carapace body
  pxRect(ctx, -24, -6, 44, 20, '#1C1917');
  pxRect(ctx, -21, -9, 38, 18, '#292524');
  pxRect(ctx, -16, -12, 28, 8, '#44403C');

  // Glowing red-orange magma cracks across carapace
  ctx.globalAlpha = emberPulse;
  pxRect(ctx, -14, -6, 4, 12, '#F97316');
  pxRect(ctx, -10, -2, 12, 3, '#FEF08A');
  pxRect(ctx, 0, -8, 4, 14, '#EA580C');
  pxRect(ctx, 6, -3, 8, 4, '#EF4444');
  ctx.globalAlpha = 1;

  // Armored scorpion head & glowing menacing eyes
  pxRect(ctx, 12, -8, 16, 16, '#1C1917');
  pxRect(ctx, 15, -6, 12, 12, '#292524');
  pxRect(ctx, 21, -3, 5, 4, '#EF4444');
  pxRect(ctx, 23, -2, 3, 2, '#FEF08A');

  // Large jagged pincer claws (upper & lower jaw blades)
  pxRect(ctx, 22 + clawExtend, -12, 14, 7, '#44403C');
  pxRect(ctx, 28 + clawExtend, -15, 10, 5, '#292524');
  pxRect(ctx, 24 + clawExtend, 2, 14, 7, '#44403C');
  pxRect(ctx, 30 + clawExtend, 6, 10, 5, '#292524');
  // Magma edge inside pincer
  pxRect(ctx, 28 + clawExtend, -5, 8, 3, '#F97316');

  // Windup exclamation warning above scorpion before lunge/strike
  if (scorp.mode === 'windup') {
    pxRect(ctx, -2, -40, 6, 10, '#FACC15');
    pxRect(ctx, -2, -28, 6, 4, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 4: ENEMY 2 — KELELAWAR ALIEN ====================

export interface AlienBatRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'hover' | 'windup' | 'swoop' | 'return';
}

export function drawAlienBatEnemy(
  ctx: CanvasRenderingContext2D,
  bat: AlienBatRenderState,
  time: number
) {
  const cx = Math.round(bat.x + bat.w / 2);
  const cy = Math.round(bat.y + bat.h / 2);
  const flapSpeed = bat.mode === 'windup' ? 24 : bat.mode === 'swoop' ? 18 : 11;
  const wingOffset = Math.round(Math.sin(time * flapSpeed + cx * 0.04) * 10);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(bat.dir, 1);

  // Menacing wide spiky alien wings (left & right membranes)
  // Left wing
  pxRect(ctx, -30, -6 + wingOffset, 22, 5, '#1E1B4B');
  pxRect(ctx, -32, -2 + wingOffset, 24, 9, '#312E81');
  pxRect(ctx, -28, 6 + wingOffset, 18, 6, '#1E1B4B');
  pxRect(ctx, -26, 2 + wingOffset, 14, 2, '#DC2626'); // crimson wing vein
  pxRect(ctx, -34, -8 + wingOffset, 5, 5, '#EF4444'); // wingtip talon

  // Right wing
  pxRect(ctx, 8, -6 + wingOffset, 22, 5, '#1E1B4B');
  pxRect(ctx, 8, -2 + wingOffset, 24, 9, '#312E81');
  pxRect(ctx, 10, 6 + wingOffset, 18, 6, '#1E1B4B');
  pxRect(ctx, 12, 2 + wingOffset, 14, 2, '#DC2626');
  pxRect(ctx, 29, -8 + wingOffset, 5, 5, '#EF4444');

  // Alien spiked horns & dark armored torso
  pxRect(ctx, -10, -10, 20, 22, '#0F0A1E');
  pxRect(ctx, -8, -8, 16, 16, '#2E1065');
  pxRect(ctx, -11, -18, 5, 10, '#4C1D95');
  pxRect(ctx, 6, -18, 5, 10, '#4C1D95');
  pxRect(ctx, -10, -20, 3, 4, '#F43F5E');
  pxRect(ctx, 7, -20, 3, 4, '#F43F5E');

  // Triple glowing menacing alien eyes (crimson + bright core)
  pxRect(ctx, -6, -4, 4, 4, '#F43F5E');
  pxRect(ctx, 2, -4, 4, 4, '#F43F5E');
  pxRect(ctx, -1, -8, 3, 3, '#FACC15');
  pxRect(ctx, -5, -3, 2, 2, '#FEF08A');
  pxRect(ctx, 3, -3, 2, 2, '#FEF08A');

  // Sharp pixel fangs + spiked forked tail
  pxRect(ctx, -5, 4, 10, 4, '#450A0A');
  pxRect(ctx, -4, 4, 2, 4, '#F8FAFC');
  pxRect(ctx, 2, 4, 2, 4, '#F8FAFC');
  pxRect(ctx, -2, 12, 4, 8, '#312E81');
  pxRect(ctx, -5, 18, 3, 4, '#EF4444');
  pxRect(ctx, 2, 18, 3, 4, '#EF4444');

  // Windup danger halo before diving
  if (bat.mode === 'windup') {
    pxRect(ctx, -2, -32, 4, 8, '#F43F5E');
    pxRect(ctx, -2, -22, 4, 3, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 4: OBSTACLE 1 — GUNUNG MELETUS & BATU METEOR ====================

export function drawEruptingVolcanoObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number, // base ground Y (bottom)
  w: number,
  h: number,
  state: 'calm' | 'warning' | 'erupting',
  warningProgress: number,
  time: number
) {
  const shakeX =
    state === 'warning'
      ? Math.round(Math.sin(time * 48) * (1.5 + warningProgress * 2.5))
      : state === 'erupting'
        ? Math.round(Math.sin(time * 60) * 3)
        : 0;
  const vx = Math.round(x + shakeX);
  const topY = Math.round(y - h);
  const craterW = Math.round(w * 0.34);
  const craterX = Math.round(vx + (w - craterW) / 2);

  ctx.save();

  // Rising volcanic smoke / ash plume from summit crater
  const smokeCount = state === 'calm' ? 3 : 6;
  for (let s = 0; s < smokeCount; s += 1) {
    const rise = ((time * (state === 'calm' ? 26 : 58) + s * 22) % 78);
    const drift = Math.sin(time * 2.5 + s) * 10;
    const sz = 14 + Math.round(rise * 0.22);
    ctx.globalAlpha = Math.max(0.15, (1 - rise / 82) * (state === 'calm' ? 0.45 : 0.85));
    const col =
      state === 'erupting' && s % 2 === 0
        ? '#EA580C'
        : state === 'warning' && s % 2 === 0
          ? '#7C2D12'
          : '#44403C';
    pxRect(
      ctx,
      Math.round(craterX + craterW / 2 - sz / 2 + drift),
      Math.round(topY - 12 - rise),
      sz,
      Math.round(sz * 0.72),
      col
    );
  }
  ctx.globalAlpha = 1;

  // Stepped blocky volcanic cone silhouette
  const tiers = 6;
  for (let t = 0; t < tiers; t += 1) {
    const frac = t / (tiers - 1);
    const tierW = Math.round(craterW + (w - craterW) * frac);
    const tierX = Math.round(vx + (w - tierW) / 2);
    const tierY = Math.round(topY + (h / tiers) * t);
    const tierH = Math.ceil(h / tiers) + 2;
    pxRect(ctx, tierX, tierY, tierW, tierH, t < 2 ? '#292524' : '#1C1917');
    pxRect(ctx, tierX + 4, tierY, Math.max(6, tierW - 14), 5, '#44403C');
  }

  // Magma fissures down volcano slope (brighter & pulsing intensely during warning/erupting!)
  const crackIntensity =
    state === 'erupting'
      ? 1
      : state === 'warning'
        ? 0.7 + 0.3 * Math.sin(time * 20)
        : 0.35 + 0.12 * Math.sin(time * 3);
  ctx.globalAlpha = crackIntensity;
  const midX = vx + Math.round(w / 2);
  pxRect(ctx, midX - 6, topY + 12, 8, 28, '#EA580C');
  pxRect(ctx, midX - 18, topY + 38, 16, 6, '#F97316');
  pxRect(ctx, midX - 20, topY + 42, 6, 44, '#DC2626');
  pxRect(ctx, midX + 8, topY + 28, 6, 36, '#F97316');
  pxRect(ctx, midX + 12, topY + 62, 18, 6, '#EA580C');
  if (state !== 'calm') {
    pxRect(ctx, midX - 4, topY + 14, 4, 20, '#FEF08A');
    pxRect(ctx, midX + 10, topY + 32, 3, 24, '#FACC15');
  }
  ctx.globalAlpha = 1;

  // Blazing crater rim & erupting magma fountain
  const rimCol =
    state === 'erupting'
      ? '#FEF08A'
      : state === 'warning'
        ? '#F97316'
        : '#9A3412';
  pxRect(ctx, craterX, topY - 4, craterW, 10, rimCol);
  pxRect(ctx, craterX + 6, topY - 2, craterW - 12, 6, state === 'calm' ? '#EA580C' : '#FFFFFF');

  if (state === 'erupting') {
    const spoutH = 26 + Math.round(Math.sin(time * 28) * 8);
    pxRect(ctx, craterX + 10, topY - spoutH, craterW - 20, spoutH, '#F97316');
    pxRect(ctx, craterX + 16, topY - spoutH - 6, craterW - 32, spoutH + 4, '#FEF08A');
  }

  // Clear crisp warning sign badge over crater during warning phase
  if (state === 'warning') {
    const bob = Math.round(Math.sin(time * 18) * 3);
    pxRect(ctx, midX - 11, topY - 46 + bob, 22, 22, '#0F172A');
    pxRect(ctx, midX - 9, topY - 44 + bob, 18, 18, '#F97316');
    pxRect(ctx, midX - 2, topY - 41 + bob, 4, 8, '#FEF08A');
    pxRect(ctx, midX - 2, topY - 31 + bob, 4, 3, '#FEF08A');
  }

  ctx.restore();
}

export function drawVolcanoRockProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Outer fireball halo
  const pulse = 0.55 + 0.25 * Math.sin(time * 24 + x);
  ctx.globalAlpha = pulse;
  pxRect(ctx, -14, -14, 28, 28, '#EA580C');
  ctx.globalAlpha = 1;

  // Spinning jagged meteor boulder
  ctx.rotate(time * 8 + x * 0.03);
  pxRect(ctx, -10, -10, 20, 20, '#1C1917');
  pxRect(ctx, -8, -8, 16, 16, '#44403C');
  pxRect(ctx, -6, -3, 12, 5, '#F97316');
  pxRect(ctx, -3, -6, 5, 12, '#FACC15');
  pxRect(ctx, -2, -2, 4, 4, '#FEF08A');

  ctx.restore();
}

// ==================== LEVEL 4: OBSTACLE 2 — SEMBURAN LAVA BERGANTIAN ====================

export function drawLavaGeyserHazard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number, // top of full geyser bounds
  w: number,
  h: number,
  emergedRatio: number,
  warningActive: boolean,
  time: number
) {
  const baseY = y + h;
  ctx.save();

  // Lava fissure vent nozzle submerged at lava surface
  pxRect(ctx, x - 4, baseY - 12, w + 8, 14, '#431407');
  pxRect(ctx, x + 2, baseY - 14, w - 4, 6, warningActive || emergedRatio > 0 ? '#F97316' : '#9A3412');

  // Pre-eruption warning glow & bubbling embers before jet erupts
  if (warningActive && emergedRatio < 0.22) {
    const pulse = 0.55 + 0.45 * Math.sin(time * 22);
    ctx.globalAlpha = pulse;
    pxRect(ctx, x + 4, baseY - 24, w - 8, 12, '#FACC15');
    const b1 = Math.round((time * 48) % 26);
    const b2 = Math.round((time * 48 + 13) % 26);
    pxRect(ctx, x + Math.round(w * 0.28), baseY - 18 - b1, 6, 6, '#FB923C');
    pxRect(ctx, x + Math.round(w * 0.62), baseY - 16 - b2, 5, 5, '#FEF08A');
    ctx.globalAlpha = 1;
  }

  // Towering erupting lava jet column
  if (emergedRatio > 0.02) {
    const colH = Math.max(12, Math.round(h * emergedRatio));
    const colTopY = baseY - colH;
    const jitter = Math.round(Math.sin(time * 34 + x) * 2);

    // Outer fiery plasma glow
    ctx.globalAlpha = 0.35;
    pxRect(ctx, x - 4, colTopY - 4, w + 8, colH + 4, '#EA580C');
    ctx.globalAlpha = 1;

    // Crimson border & bright orange lava body
    pxRect(ctx, x + 2 + jitter, colTopY + 4, w - 4, colH - 4, '#DC2626');
    pxRect(ctx, x + 6 - jitter, colTopY + 2, w - 12, colH - 2, '#F97316');

    // White-yellow superheated inner jet core
    pxRect(ctx, x + Math.round(w * 0.32), colTopY + 4, Math.max(8, Math.round(w * 0.36)), colH - 6, '#FACC15');
    pxRect(ctx, x + Math.round(w * 0.4), colTopY + 6, Math.max(4, Math.round(w * 0.2)), Math.max(4, colH - 14), '#FEF9C3');

    // Erupting molten crown splash droplets at top of jet
    pxRect(ctx, x - 2, colTopY - 4, w + 4, 8, '#FB923C');
    pxRect(ctx, x + 4, colTopY - 8, 8, 6, '#FEF08A');
    pxRect(ctx, x + w - 12, colTopY - 8, 8, 6, '#FEF08A');
  }

  ctx.restore();
}

// ==================== LEVEL 4: FINAL GUARDIAN NPC — METEOR TITAN ====================

export function drawMeteorTitanNpc(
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
  const breathe = Math.round(Math.sin(time * 2.4) * 2);
  const floatFist = Math.round(Math.sin(time * 3.8) * 4);
  const nod = reaction === 'talk' ? Math.round(Math.sin(time * 10) * 2) : 0;
  const cheer = reaction === 'pass' ? Math.abs(Math.round(Math.sin(time * 6) * 5)) : 0;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Molten ground shadow & heat aura
  ctx.fillStyle = 'rgba(234, 88, 12, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  const auraGrad = ctx.createRadialGradient(0, -54, 10, 0, -54, 68);
  auraGrad.addColorStop(
    0,
    examPassed ? 'rgba(250, 204, 21, 0.36)' : 'rgba(249, 115, 22, 0.34)'
  );
  auraGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, -54, 68, 0, Math.PI * 2);
  ctx.fill();

  // Rising meteor embers around Meteor Titan
  for (let p = 0; p < 5; p += 1) {
    const py = -16 - ((time * 34 + p * 22) % 88);
    const px = Math.round(Math.sin(time * 2.5 + p * 1.4) * 32);
    pxRect(ctx, px, Math.round(py), 4, 4, p % 2 === 0 ? '#F97316' : '#FEF08A');
  }

  ctx.save();
  ctx.scale(facing, 1);

  // Heavy obsidian pillar legs
  pxRect(ctx, -20, -28, 14, 28, '#1C1917');
  pxRect(ctx, 6, -28, 14, 28, '#1C1917');
  pxRect(ctx, -17, -24, 8, 16, '#292524');
  pxRect(ctx, 9, -24, 8, 16, '#292524');
  pxRect(ctx, -14, -20, 3, 12, '#EA580C');
  pxRect(ctx, 11, -20, 3, 12, '#EA580C');

  // Massive jagged meteor-rock torso & shoulder pauldrons
  const torsoY = -78 + breathe - cheer;
  pxRect(ctx, -26, torsoY, 52, 50, '#1C1917');
  pxRect(ctx, -23, torsoY + 3, 46, 44, '#292524');
  // Jagged rocky shoulder boulders
  pxRect(ctx, -34, torsoY - 4, 18, 22, '#44403C');
  pxRect(ctx, 16, torsoY - 4, 18, 22, '#44403C');
  pxRect(ctx, -32, torsoY + 4, 8, 4, '#F97316');
  pxRect(ctx, 24, torsoY + 4, 8, 4, '#F97316');

  // Magma fissures across chest armor
  pxRect(ctx, -18, torsoY + 10, 12, 3, '#EA580C');
  pxRect(ctx, 8, torsoY + 14, 12, 3, '#EA580C');
  pxRect(ctx, -12, torsoY + 32, 8, 12, '#F97316');
  pxRect(ctx, 6, torsoY + 30, 8, 14, '#F97316');

  // Blazing Meteor Core embedded in center of chest
  const coreCol = examPassed ? '#FEF08A' : '#FB923C';
  pxRect(ctx, -10, torsoY + 14, 20, 20, '#7C2D12');
  pxRect(ctx, -7, torsoY + 17, 14, 14, coreCol);
  pxRect(ctx, -4, torsoY + 20, 8, 8, '#FFFFFF');

  // Floating asteroid-chunk fists
  const leftFistY = torsoY + 22 + floatFist - (reaction === 'greet' || reaction === 'pass' ? 12 : 0);
  const rightFistY = torsoY + 20 - floatFist - (reaction === 'pass' ? 14 : 0);
  pxRect(ctx, -44, leftFistY, 16, 18, '#1C1917');
  pxRect(ctx, -41, leftFistY + 3, 10, 12, '#44403C');
  pxRect(ctx, -39, leftFistY + 7, 6, 4, '#F97316');

  pxRect(ctx, 28, rightFistY, 16, 18, '#1C1917');
  pxRect(ctx, 31, rightFistY + 3, 10, 12, '#44403C');
  pxRect(ctx, 33, rightFistY + 7, 6, 4, '#F97316');

  // Sculpted meteor-stone head with volcanic crown & glowing eyes
  const headY = torsoY - 26 + nod;
  pxRect(ctx, -16, headY, 32, 26, '#1C1917');
  pxRect(ctx, -13, headY + 3, 26, 20, '#292524');
  // Jagged obsidian brow horns
  pxRect(ctx, -18, headY - 8, 8, 10, '#44403C');
  pxRect(ctx, 10, headY - 8, 8, 10, '#44403C');
  pxRect(ctx, -4, headY - 6, 8, 6, '#F97316');
  // Glowing fiery eyes (emerald-gold glow if passed)
  const eyeOuter = reaction === 'fail' ? '#EF4444' : examPassed ? '#34D399' : '#F97316';
  const eyeCore = examPassed ? '#ECFDF5' : '#FEF08A';
  pxRect(ctx, -9, headY + 9, 6, 5, eyeOuter);
  pxRect(ctx, 4, headY + 9, 6, 5, eyeOuter);
  pxRect(ctx, -7, headY + 10, 3, 3, eyeCore);
  pxRect(ctx, 6, headY + 10, 3, 3, eyeCore);

  ctx.restore();

  // Animated '!' Exclamation Badge or Passed '✓' Indicator above Meteor Titan
  if (exclaimProgress > 0) {
    const popScale =
      exclaimProgress < 0.35 ? 0.6 + (exclaimProgress / 0.35) * 0.65 : 1.05;
    const bounceY = Math.round(Math.sin(exclaimProgress * Math.PI) * 7);
    ctx.save();
    ctx.translate(0, -124 - bounceY);
    ctx.scale(popScale, popScale);
    pxRect(ctx, -12, -16, 24, 30, '#0F172A');
    pxRect(ctx, -10, -14, 20, 26, '#F97316');
    pxRect(ctx, -3, -10, 6, 12, '#FEF08A');
    pxRect(ctx, -3, 5, 6, 5, '#FEF08A');
    ctx.restore();
  } else {
    const bob = Math.round(Math.sin(time * 3.5) * 2);
    drawNpcSpeechBanner(ctx, 0, -122 + bob, examPassed, nearPlayer, reaction, {
      npcName: 'Meteor Titan',
      nearPrompt: 'METEOR TITAN [E]',
      passHeadline: 'LUAR BIASA! JAWABANMU SANGAT TEPAT!',
      passSubtitle: 'Meteor Titan memuji ketangguhanmu!',
      accentColor: '#F97316',
    });
  }

  ctx.restore();
}
