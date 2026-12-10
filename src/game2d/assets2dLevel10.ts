import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

export interface GoldenPhoenixRenderState {
  mode: 'hover' | 'approach' | 'flap_windup' | 'wind_attack' | 'cooldown';
}

export interface FireDragonRenderState {
  mode: 'patrol' | 'approach' | 'mouth_open' | 'breath' | 'cooldown';
  breathProgress: number; // 0..1 while breathing fire
}

export type CrystalRainPhase = 'calm' | 'warning' | 'active';
export type CrystalColorVariant = 'blue' | 'cyan' | 'purple';

export interface CrystalRainZoneRenderState {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  groundY: number;
  phase: CrystalRainPhase;
  warningProgress: number;
  upcomingSlots?: number[];
}

export interface FallingCrystalRenderState {
  x: number;
  y: number;
  targetGroundY: number;
  size: number; // ~0.85..1.35 scale
  colorVariant: CrystalColorVariant;
  rotationRad: number;
}

export type DragonHeadPhase = 'hidden' | 'emerging' | 'charging' | 'firing' | 'submerging';

export interface GiantDragonHeadRenderState {
  id: string;
  x: number;
  baseY: number;
  emergeY: number;
  dir: 1 | -1;
  phase: DragonHeadPhase;
  emergeRatio: number; // 0 = hidden, 1 = fully surfaced
  chargeRatio: number; // 0..1 while gathering purple-blue energy
}

// ---------------------------------------------------------------------------
// 1. SCREEN-FIXED SKY, MOON, AURORA, FLOATING ISLANDS, WATERFALLS & PALACE
// ---------------------------------------------------------------------------
export function drawDragonRealmSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  // Deep purple & dark blue night fantasy sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#070316');
  skyGrad.addColorStop(0.32, '#140933');
  skyGrad.addColorStop(0.68, '#23104C');
  skyGrad.addColorStop(1, '#1A1747');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Twinkling fantasy stars (screen-fixed)
  for (let i = 0; i < 48; i += 1) {
    const sx = ((i * 193 + 37) % Math.max(840, Math.ceil(viewWidth) + 80)) % (viewWidth + 10);
    const sy = 12 + ((i * 67 + 23) % 230);
    const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2.1 + i * 1.4));
    ctx.fillStyle =
      i % 6 === 0
        ? `rgba(253, 224, 71, ${tw})`
        : i % 4 === 0
          ? `rgba(192, 132, 252, ${tw})`
          : `rgba(224, 242, 254, ${tw})`;
    const sz = i % 8 === 0 ? 2.2 : 1.5;
    ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
  }

  // Subtle fantasy sky aurora ribbons (violet, indigo-cyan & gold shimmer)
  ctx.save();
  const auroraBands = [
    {
      baseY: 46,
      amp: 13,
      freq: 0.008,
      speed: 0.48,
      h: 96,
      c1: 'rgba(168, 85, 247, 0.04)',
      c2: 'rgba(139, 92, 246, 0.20)',
      c3: 'rgba(56, 189, 248, 0.14)',
    },
    {
      baseY: 74,
      amp: 10,
      freq: 0.011,
      speed: -0.36,
      h: 78,
      c1: 'rgba(244, 114, 182, 0.05)',
      c2: 'rgba(250, 204, 21, 0.12)',
      c3: 'rgba(168, 85, 247, 0.16)',
    },
  ];
  auroraBands.forEach((band, bIdx) => {
    const stepX = 18;
    for (let x = -stepX; x <= viewWidth + stepX; x += stepX) {
      const w1 = Math.sin(x * band.freq + time * band.speed + bIdx) * band.amp;
      const yTop = band.baseY + w1;
      const grad = ctx.createLinearGradient(0, yTop, 0, yTop + band.h);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.3, band.c1);
      grad.addColorStop(0.6, band.c2);
      grad.addColorStop(0.86, band.c3);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, yTop, stepX + 1, band.h);
    }
  });
  ctx.restore();

  // Large glowing fantasy moon (screen-fixed)
  const moonX = Math.max(220, viewWidth * 0.78);
  const moonY = 88;
  const moonR = 40;
  ctx.save();
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.6, moonX, moonY, moonR * 3.1);
  halo.addColorStop(0, 'rgba(254, 249, 195, 0.55)');
  halo.addColorStop(0.32, 'rgba(216, 180, 254, 0.28)');
  halo.addColorStop(0.68, 'rgba(129, 140, 248, 0.1)');
  halo.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR * 3.1, 0, Math.PI * 2);
  ctx.fill();

  const diskGrad = ctx.createRadialGradient(moonX - 10, moonY - 10, 4, moonX, moonY, moonR);
  diskGrad.addColorStop(0, '#FFFBEB');
  diskGrad.addColorStop(0.7, '#FEF08A');
  diskGrad.addColorStop(1, '#E9D5FF');
  ctx.fillStyle = diskGrad;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
  ctx.fill();

  // Subtle lunar craters
  ctx.fillStyle = 'rgba(147, 51, 234, 0.14)';
  ctx.beginPath();
  ctx.arc(moonX - 12, moonY - 6, 7, 0, Math.PI * 2);
  ctx.arc(moonX + 14, moonY + 10, 9, 0, Math.PI * 2);
  ctx.arc(moonX + 4, moonY - 16, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawChineseRoofTier(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  halfW: number,
  h: number,
  roofColor: string,
  trimColor: string
) {
  ctx.fillStyle = roofColor;
  ctx.beginPath();
  ctx.moveTo(cx - halfW - 8, y + h);
  ctx.quadraticCurveTo(cx - halfW * 0.55, y + h * 0.85, cx - halfW * 0.35, y);
  ctx.lineTo(cx + halfW * 0.35, y);
  ctx.quadraticCurveTo(cx + halfW * 0.55, y + h * 0.85, cx + halfW + 8, y + h);
  ctx.closePath();
  ctx.fill();

  // Upturned dragon eaves + gold trim
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - halfW - 10, y + h - 2);
  ctx.quadraticCurveTo(cx - halfW * 0.5, y + h + 2, cx, y + h);
  ctx.quadraticCurveTo(cx + halfW * 0.5, y + h + 2, cx + halfW + 10, y + h - 2);
  ctx.stroke();
}

function drawFloatingIslandWithWaterfall(
  ctx: CanvasRenderingContext2D,
  ix: number,
  iy: number,
  iw: number,
  ih: number,
  hasMiniPagoda: boolean,
  time: number
) {
  ctx.save();
  const hover = Math.sin(time * 1.15 + ix * 0.02) * 4;
  const y = iy + hover;

  // Rocky tapered underbelly
  ctx.fillStyle = '#2B1F4E';
  ctx.beginPath();
  ctx.moveTo(ix, y);
  ctx.lineTo(ix + iw, y);
  ctx.lineTo(ix + iw * 0.78, y + ih * 0.6);
  ctx.lineTo(ix + iw * 0.54, y + ih);
  ctx.lineTo(ix + iw * 0.34, y + ih * 0.76);
  ctx.lineTo(ix + iw * 0.14, y + ih * 0.55);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#3F2D6B';
  ctx.beginPath();
  ctx.moveTo(ix + iw * 0.12, y);
  ctx.lineTo(ix + iw * 0.72, y);
  ctx.lineTo(ix + iw * 0.54, y + ih * 0.75);
  ctx.lineTo(ix + iw * 0.25, y + ih * 0.5);
  ctx.closePath();
  ctx.fill();

  // Jade/mossy island crest
  pxRect(ctx, ix - 2, y - 5, iw + 4, 7, '#0F766E');
  pxRect(ctx, ix + 2, y - 7, iw - 4, 4, '#2DD4BF');

  if (hasMiniPagoda) {
    const px = ix + iw * 0.42;
    pxRect(ctx, px - 10, y - 22, 20, 15, '#7F1D1D');
    pxRect(ctx, px - 4, y - 16, 8, 9, '#FACC15');
    drawChineseRoofTier(ctx, px, y - 32, 16, 11, '#991B1B', '#FACC15');
    drawChineseRoofTier(ctx, px, y - 41, 10, 9, '#B91C1C', '#FDE047');
    pxRect(ctx, px - 1, y - 46, 2, 6, '#FACC15');
  }

  // Animated Waterfall cascading from island edge
  const wfX = ix + iw * 0.66;
  const wfW = Math.max(8, Math.round(iw * 0.12));
  const wfLen = 145;
  const wfGrad = ctx.createLinearGradient(0, y, 0, y + wfLen);
  wfGrad.addColorStop(0, 'rgba(186, 230, 253, 0.85)');
  wfGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.52)');
  wfGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
  ctx.fillStyle = wfGrad;
  ctx.fillRect(wfX, y, wfW, wfLen);

  // Shimmering falling water foam streaks
  const flow = (time * 68) % 24;
  ctx.fillStyle = 'rgba(240, 249, 255, 0.72)';
  for (let fy = flow; fy < wfLen - 18; fy += 24) {
    ctx.fillRect(wfX + 2, y + fy, Math.max(2, wfW - 4), 10);
  }
  // Mist puff under waterfall
  ctx.fillStyle = 'rgba(196, 181, 253, 0.22)';
  ctx.beginPath();
  ctx.ellipse(wfX + wfW / 2, y + wfLen - 14, wfW * 1.4, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawDistantFlyingDragon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  facing: 1 | -1,
  time: number,
  phase: number
) {
  ctx.save();
  ctx.translate(x, y + Math.sin(time * 2 + phase) * 5);
  ctx.scale(facing * scale, scale);
  const flap = Math.sin(time * 5.5 + phase) * 11;

  ctx.fillStyle = 'rgba(15, 10, 38, 0.82)';
  // Serpentine body + tail
  ctx.beginPath();
  ctx.moveTo(-26, 2);
  ctx.quadraticCurveTo(-12, -5, 4, 0);
  ctx.lineTo(18, -3);
  ctx.lineTo(25, -7);
  ctx.lineTo(21, 1);
  ctx.lineTo(4, 5);
  ctx.quadraticCurveTo(-12, 8, -26, 2);
  ctx.fill();
  // Wings
  ctx.beginPath();
  ctx.moveTo(-2, -1);
  ctx.lineTo(-10, -18 + flap);
  ctx.lineTo(7, -14 + flap * 0.7);
  ctx.lineTo(8, 0);
  ctx.closePath();
  ctx.fill();

  // Tiny glowing eye
  ctx.fillStyle = '#FACC15';
  ctx.fillRect(20, -5, 2, 1.5);
  ctx.restore();
}

export function drawDragonRealmBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Distant purple/indigo high mountain range (screen-fixed)
  const mountainPeaks = [
    { x: -30, w: 230, h: 190, col: '#18103D' },
    { x: 140, w: 260, h: 230, col: '#1E144B' },
    { x: 340, w: 220, h: 175, col: '#160E38' },
    { x: 510, w: 290, h: 245, col: '#221754' },
    { x: 740, w: 250, h: 200, col: '#1A1142' },
    { x: 930, w: 260, h: 220, col: '#1E144B' },
  ];
  mountainPeaks.forEach((m) => {
    if (m.x > viewWidth + 60) return;
    const baseY = logicalHeight - 75;
    ctx.fillStyle = m.col;
    ctx.beginPath();
    ctx.moveTo(m.x, baseY);
    ctx.lineTo(m.x + m.w * 0.48, baseY - m.h);
    ctx.lineTo(m.x + m.w, baseY);
    ctx.closePath();
    ctx.fill();
  });

  // Floating rocky islands with cascading waterfalls (screen-fixed horizon)
  drawFloatingIslandWithWaterfall(ctx, Math.round(viewWidth * 0.1), 134, 96, 44, true, time);
  drawFloatingIslandWithWaterfall(ctx, Math.round(viewWidth * 0.44), 104, 118, 52, true, time);
  drawFloatingIslandWithWaterfall(ctx, Math.round(viewWidth * 0.86), 152, 86, 40, false, time);

  // Distant flying dragons gliding across the sky (background decoration only)
  const d1X = ((time * 36 + 110) % (viewWidth + 180)) - 90;
  const d2X = viewWidth + 80 - ((time * 28 + 300) % (viewWidth + 180));
  drawDistantFlyingDragon(ctx, d1X, 82, 0.95, 1, time, 0);
  drawDistantFlyingDragon(ctx, d2X, 138, 0.72, -1, time, 2.2);

  // Grand multi-tiered Chinese Royal Palace silhouette (anchored near center-right horizon)
  const palX = Math.round(viewWidth * 0.62);
  const palBaseY = logicalHeight - 96;
  ctx.fillStyle = '#190E36';
  pxRect(ctx, palX - 115, palBaseY - 46, 230, 56, '#190E36');
  // Side watch turrets
  pxRect(ctx, palX - 122, palBaseY - 76, 36, 76, '#231347');
  drawChineseRoofTier(ctx, palX - 104, palBaseY - 94, 24, 18, '#7F1D1D', '#D97706');
  pxRect(ctx, palX + 86, palBaseY - 76, 36, 76, '#231347');
  drawChineseRoofTier(ctx, palX + 104, palBaseY - 94, 24, 18, '#7F1D1D', '#D97706');

  // Grand multi-tiered central palace keep
  pxRect(ctx, palX - 66, palBaseY - 92, 132, 92, '#2B1652');
  drawChineseRoofTier(ctx, palX, palBaseY - 106, 86, 20, '#991B1B', '#F59E0B');
  pxRect(ctx, palX - 42, palBaseY - 134, 84, 34, '#361A64');
  drawChineseRoofTier(ctx, palX, palBaseY - 150, 58, 18, '#B91C1C', '#FACC15');
  pxRect(ctx, palX - 22, palBaseY - 174, 44, 26, '#431F78');
  drawChineseRoofTier(ctx, palX, palBaseY - 190, 34, 17, '#DC2626', '#FEF08A');
  pxRect(ctx, palX - 2, palBaseY - 204, 4, 14, '#FACC15');

  // Warm palace lantern windows
  ctx.fillStyle = '#FBBF24';
  for (let wx = palX - 48; wx <= palX + 40; wx += 22) {
    ctx.fillRect(wx, palBaseY - 72, 8, 12);
    ctx.fillRect(wx, palBaseY - 42, 8, 14);
  }
  for (let wx = palX - 28; wx <= palX + 20; wx += 18) {
    ctx.fillRect(wx, palBaseY - 122, 6, 10);
  }

  // Midground dark purple-indigo ridge & temple roofs (slow subtle parallax)
  const pShift = (cameraX * 0.14) % 320;
  ctx.fillStyle = '#120B2B';
  for (let rx = -320 - pShift; rx < viewWidth + 320; rx += 320) {
    ctx.beginPath();
    ctx.moveTo(rx, logicalHeight);
    ctx.lineTo(rx + 90, logicalHeight - 136);
    ctx.lineTo(rx + 210, logicalHeight - 110);
    ctx.lineTo(rx + 320, logicalHeight);
    ctx.closePath();
    ctx.fill();
  }

  // Drifting misty cloud veil along lower horizon
  const cloudDrift = (time * 16) % 260;
  ctx.fillStyle = 'rgba(139, 92, 246, 0.16)';
  for (let cx = -260 + cloudDrift; cx < viewWidth + 260; cx += 260) {
    ctx.beginPath();
    ctx.ellipse(cx, logicalHeight - 86, 130, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 2. MYSTICAL ABYSS MIST POOL & MAIN CHINESE DRAGON BRIDGE + PLATFORMS
// ---------------------------------------------------------------------------
export function drawDragonMistAbyssPool(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, '#1B1040');
  grad.addColorStop(0.45, '#11092B');
  grad.addColorStop(1, '#060314');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Rolling mystical purple-gold mist on the abyss top
  for (let mx = x; mx < x + w; mx += 26) {
    const wave = Math.sin(time * 2.1 + mx * 0.04) * 3;
    ctx.fillStyle = 'rgba(167, 139, 250, 0.25)';
    ctx.beginPath();
    ctx.ellipse(mx + 13, y + 6 + wave, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawDragonGroundPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  // Deep indigo-slate stone masonry base
  pxRect(ctx, x, y, w, h, '#1E1638');
  pxRect(ctx, x, y + 14, w, h - 14, '#150F2B');

  // Carved stone masonry blocks
  for (let bx = x; bx < x + w; bx += 44) {
    const bw = Math.min(42, x + w - bx);
    pxRect(ctx, bx + 1, y + 16, bw - 2, 22, '#2B204C');
    pxRect(ctx, bx + 2, y + 40, bw - 4, 24, '#21183D');
  }

  // Ornate Chinese royal courtyard top slab (Crimson-gold border + polished jade-slate)
  pxRect(ctx, x, y, w, 14, '#43386B');
  pxRect(ctx, x, y, w, 4, '#A78BFA');
  pxRect(ctx, x, y + 10, w, 4, '#991B1B');
  for (let gx = x + 12; gx < x + w - 16; gx += 48) {
    pxRect(ctx, gx, y + 5, 16, 4, '#FACC15');
  }
  ctx.restore();
}

export function drawDragonBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Vertical stone bridge arch pillars descending into the abyss
  const pillarStep = 136;
  for (let px = x + 28; px < x + w - 24; px += pillarStep) {
    pxRect(ctx, px - 10, y + h, 20, 140, '#2B2248');
    pxRect(ctx, px - 6, y + h, 10, 140, '#43356E');
    pxRect(ctx, px - 12, y + h, 24, 8, '#7F1D1D');
  }

  // Red railings + decorative carved balustrade behind the walkable deck
  pxRect(ctx, x + 6, y - 24, w - 12, 4, '#DC2626');
  pxRect(ctx, x + 6, y - 24, w - 12, 2, '#FACC15');
  pxRect(ctx, x + 6, y - 12, w - 12, 3, '#991B1B');
  for (let rx = x + 16; rx < x + w - 12; rx += 30) {
    pxRect(ctx, rx, y - 22, 4, 22, '#B91C1C');
  }

  // Decorative carved stone pillars + hanging lanterns + dragon flags & reliefs along bridge
  let postIdx = 0;
  for (let px = x + 14; px < x + w - 14; px += 92) {
    postIdx += 1;
    // Ornate dragon pillar
    pxRect(ctx, px - 6, y - 38, 12, 38, '#3B2F63');
    pxRect(ctx, px - 4, y - 36, 6, 36, '#645496');
    // Carved stone dragon head finial on top of pillar
    pxRect(ctx, px - 7, y - 46, 14, 9, '#94A3B8');
    pxRect(ctx, px - 5, y - 48, 4, 3, '#FACC15');
    pxRect(ctx, px + 1, y - 48, 4, 3, '#FACC15');
    pxRect(ctx, px - 2, y - 43, 4, 3, '#F59E0B');

    // Alternating Chinese hanging lantern or dragon banner on posts
    if (postIdx % 2 === 1) {
      const lx = px + 14;
      const ly = y - 34 + Math.sin(time * 2.8 + postIdx) * 1.5;
      pxRect(ctx, px + 4, y - 40, 12, 3, '#FACC15');
      pxRect(ctx, lx - 1, y - 37, 2, 5, '#FACC15');
      // Glow
      const glow = ctx.createRadialGradient(lx, ly + 8, 2, lx, ly + 8, 18);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
      glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly + 8, 18, 0, Math.PI * 2);
      ctx.fill();
      pxRect(ctx, lx - 5, ly + 2, 10, 12, '#DC2626');
      pxRect(ctx, lx - 3, ly + 4, 6, 8, '#FBBF24');
      pxRect(ctx, lx - 4, ly + 1, 8, 2, '#FACC15');
      pxRect(ctx, lx - 4, ly + 13, 8, 2, '#FACC15');
    } else {
      // Royal dragon pennant banner
      const wave = Math.sin(time * 3.5 + postIdx) * 2;
      pxRect(ctx, px - 1, y - 64, 2, 20, '#FACC15');
      pxRect(ctx, px + 1, y - 62, 14, 10 + wave * 0.2, '#991B1B');
      pxRect(ctx, px + 4, y - 59, 6, 4, '#FACC15');
    }
  }

  // Main walkable Chinese stone bridge deck (crisp solid surface)
  pxRect(ctx, x, y, w, h, '#473B72');
  pxRect(ctx, x, y, w, 5, '#C4B5FD');
  pxRect(ctx, x, y + 5, w, 4, '#7C3AED');
  pxRect(ctx, x, y + h - 5, w, 5, '#1E1638');

  // Stone slab seams + carved stone dragon relief medallions on bridge side
  for (let bx = x; bx < x + w; bx += 36) {
    const bw = Math.min(34, x + w - bx);
    pxRect(ctx, bx + bw - 2, y + 2, 2, h - 4, '#291E4B');
  }
  for (let rx = x + 54; rx < x + w - 36; rx += 110) {
    // Dragon relief medallion & crimson-gold ornament
    pxRect(ctx, rx - 10, y + 8, 20, 10, '#7F1D1D');
    pxRect(ctx, rx - 7, y + 10, 14, 6, '#F59E0B');
    pxRect(ctx, rx - 3, y + 11, 6, 4, '#FEF08A');
  }

  ctx.restore();
}

export function drawDragonStonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  pxRect(ctx, x, y, w, h, '#2E2354');
  pxRect(ctx, x + 2, y, w - 4, 5, '#DDD6FE');
  pxRect(ctx, x, y + 5, w, 3, '#B91C1C');
  pxRect(ctx, x + 4, y + 2, 10, 4, '#FACC15');
  pxRect(ctx, x + w - 14, y + 2, 10, 4, '#FACC15');
  pxRect(ctx, x + Math.round(w / 2) - 8, y + 10, 16, 6, '#7C3AED');
  pxRect(ctx, x + Math.round(w / 2) - 4, y + 12, 8, 2, '#5EEAD4');
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 3. WORLD-LAYER CHINESE BUILDINGS, LANTERNS, STATUES, FLAGS & CRYSTALS
// ---------------------------------------------------------------------------
export function drawDragonSignProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text = 'MULAI'
) {
  ctx.save();
  pxRect(ctx, x - 4, y - 54, 8, 54, '#78350F');
  pxRect(ctx, x - 34, y - 64, 68, 26, '#7F1D1D');
  pxRect(ctx, x - 32, y - 62, 64, 22, '#991B1B');
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 32, y - 62, 64, 22);
  // Mini upturned dragon eaves
  drawChineseRoofTier(ctx, x, y - 74, 34, 10, '#B91C1C', '#FACC15');
  ctx.fillStyle = '#FEF08A';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - 51);
  ctx.restore();
}

export function drawDragonHouseProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Stone foundation & red timber columns
  pxRect(ctx, -46, -8, 92, 8, '#334155');
  pxRect(ctx, -40, -64, 80, 56, '#451A03');
  pxRect(ctx, -36, -60, 72, 52, '#78350F');
  pxRect(ctx, -40, -64, 6, 56, '#B91C1C');
  pxRect(ctx, 34, -64, 6, 56, '#B91C1C');

  // Door & glowing lattice windows
  pxRect(ctx, -10, -40, 20, 32, '#991B1B');
  pxRect(ctx, -6, -36, 12, 24, '#F59E0B');
  pxRect(ctx, -30, -48, 14, 16, '#FDE047');
  pxRect(ctx, 16, -48, 14, 16, '#FDE047');

  // Curved Chinese roofs
  drawChineseRoofTier(ctx, 0, -82, 48, 20, '#991B1B', '#FACC15');
  drawChineseRoofTier(ctx, 0, -96, 30, 14, '#B91C1C', '#FDE047');

  // Glowing hanging lanterns under eaves
  const sw = Math.sin(time * 2.5 + x * 0.02) * 1.5;
  pxRect(ctx, -45 + sw, -58, 7, 10, '#EF4444');
  pxRect(ctx, -43 + sw, -56, 3, 6, '#FEF08A');
  pxRect(ctx, 38 - sw, -58, 7, 10, '#EF4444');
  pxRect(ctx, 40 - sw, -56, 3, 6, '#FEF08A');

  ctx.restore();
}

export function drawDragonHallProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Two-stepped jade stone terrace
  pxRect(ctx, -56, -12, 112, 12, '#3B2F63');
  pxRect(ctx, -50, -20, 100, 8, '#4C3D80');

  // Royal crimson audience pavilion
  pxRect(ctx, -46, -78, 92, 58, '#7F1D1D');
  pxRect(ctx, -38, -74, 76, 54, '#450A0A');
  // Four golden-crimson pillars
  [-42, -16, 12, 38].forEach((px) => {
    pxRect(ctx, px, -76, 5, 56, '#DC2626');
    pxRect(ctx, px + 1, -76, 2, 56, '#FACC15');
  });

  // Glowing golden inner sanctum
  const pulse = 0.75 + 0.25 * Math.sin(time * 3);
  ctx.fillStyle = `rgba(251, 191, 36, ${pulse})`;
  ctx.fillRect(-12, -58, 24, 38);

  // Multi-tiered grand royal roof
  drawChineseRoofTier(ctx, 0, -96, 56, 20, '#991B1B', '#FACC15');
  pxRect(ctx, -28, -116, 56, 20, '#581C87');
  drawChineseRoofTier(ctx, 0, -132, 36, 17, '#DC2626', '#FEF08A');
  pxRect(ctx, -2, -142, 4, 11, '#FACC15');

  ctx.restore();
}

export function drawDragonTowerProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Stone tower base + 3 pagoda lookout tiers
  pxRect(ctx, -26, -34, 52, 34, '#332859');
  pxRect(ctx, -22, -30, 44, 30, '#473978');
  pxRect(ctx, -8, -24, 16, 24, '#1E1638');

  pxRect(ctx, -20, -78, 40, 44, '#7F1D1D');
  pxRect(ctx, -7, -64, 14, 16, '#FBBF24');
  drawChineseRoofTier(ctx, 0, -92, 34, 16, '#991B1B', '#FACC15');

  pxRect(ctx, -14, -124, 28, 32, '#991B1B');
  pxRect(ctx, -5, -114, 10, 12, '#FEF08A');
  drawChineseRoofTier(ctx, 0, -138, 26, 15, '#DC2626', '#FEF08A');
  pxRect(ctx, -2, -150, 4, 13, '#FACC15');

  // Beacon flame glow at top spire
  const glow = 0.55 + 0.35 * Math.sin(time * 5);
  ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
  ctx.beginPath();
  ctx.arc(0, -152, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawDragonGateProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Twin crimson-gold Paifang palace pillars (purely decorative background/midground gate)
  pxRect(ctx, -54, -108, 12, 108, '#991B1B');
  pxRect(ctx, 42, -108, 12, 108, '#991B1B');
  pxRect(ctx, -56, -14, 16, 14, '#3B2F63');
  pxRect(ctx, 40, -14, 16, 14, '#3B2F63');

  // Crossbeam & royal dragon plaque
  pxRect(ctx, -58, -104, 116, 14, '#7F1D1D');
  pxRect(ctx, -26, -102, 52, 10, '#FACC15');
  pxRect(ctx, -22, -100, 44, 6, '#450A0A');

  drawChineseRoofTier(ctx, 0, -122, 66, 18, '#B91C1C', '#FACC15');
  drawChineseRoofTier(ctx, 0, -138, 34, 14, '#DC2626', '#FEF08A');
  pxRect(ctx, -2, -146, 4, 8, '#FACC15');

  // Hanging glowing red lanterns
  const sway = Math.sin(time * 2.8) * 1.5;
  pxRect(ctx, -38 + sway, -88, 9, 13, '#EF4444');
  pxRect(ctx, -36 + sway, -85, 5, 7, '#FEF08A');
  pxRect(ctx, 29 - sway, -88, 9, 13, '#EF4444');
  pxRect(ctx, 31 - sway, -85, 5, 7, '#FEF08A');

  ctx.restore();
}

export function drawDragonStatueProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Stone plinth
  pxRect(ctx, -20, -14, 40, 14, '#334155');
  pxRect(ctx, -16, -18, 32, 4, '#64748B');
  // Coiled dragon torso & tail
  pxRect(ctx, -14, -44, 24, 26, '#475569');
  pxRect(ctx, -10, -40, 16, 18, '#64748B');
  pxRect(ctx, -22, -32, 10, 12, '#475569');
  // Dragon head + horns + stone beard
  pxRect(ctx, -10, -64, 24, 20, '#64748B');
  pxRect(ctx, 8, -58, 12, 10, '#94A3B8');
  pxRect(ctx, -8, -72, 4, 8, '#CBD5E1');
  pxRect(ctx, 2, -72, 4, 8, '#CBD5E1');
  // Glowing dragon pearl held in claw
  const glow = 0.55 + 0.35 * Math.sin(time * 4);
  ctx.fillStyle = `rgba(56, 189, 248, ${glow})`;
  ctx.beginPath();
  ctx.arc(16, -34, 5.5, 0, Math.PI * 2);
  ctx.fill();
  pxRect(ctx, 14, -36, 4, 4, '#E0F2FE');

  ctx.restore();
}

export function drawDragonLanternProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  pxRect(ctx, -3, -52, 6, 52, '#7F1D1D');
  pxRect(ctx, -8, -6, 16, 6, '#334155');
  pxRect(ctx, -2, -54, 14, 3, '#FACC15');

  const sway = Math.sin(time * 3 + x * 0.04) * 1.5;
  const lx = 10 + sway;
  const ly = -38;
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 22);
  glow.addColorStop(0, 'rgba(251, 191, 36, 0.58)');
  glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lx, ly, 22, 0, Math.PI * 2);
  ctx.fill();

  pxRect(ctx, lx - 1, -51, 2, 6, '#FACC15');
  pxRect(ctx, lx - 6, ly - 7, 12, 15, '#DC2626');
  pxRect(ctx, lx - 4, ly - 5, 8, 11, '#FBBF24');
  pxRect(ctx, lx - 5, ly - 8, 10, 2, '#FACC15');
  pxRect(ctx, lx - 5, ly + 8, 10, 2, '#FACC15');
  ctx.restore();
}

export function drawDragonBannerProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  pxRect(ctx, -2, -74, 4, 74, '#D97706');
  pxRect(ctx, -4, -78, 8, 5, '#FEF08A');
  const wave = Math.sin(time * 4 + x * 0.03) * 2.5;
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.moveTo(2, -72);
  ctx.lineTo(28, -68 + wave);
  ctx.lineTo(22, -52 + wave * 0.7);
  ctx.lineTo(28, -36 + wave);
  ctx.lineTo(2, -32);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Golden dragon emblem
  pxRect(ctx, 9, -58 + wave * 0.4, 10, 10, '#FACC15');
  pxRect(ctx, 12, -55 + wave * 0.4, 4, 4, '#7F1D1D');
  ctx.restore();
}

export function drawDragonCrystalProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const pulse = 0.3 + 0.25 * Math.sin(time * 3.5 + x * 0.05);
  ctx.fillStyle = `rgba(168, 85, 247, ${pulse})`;
  ctx.beginPath();
  ctx.arc(0, -16, 22, 0, Math.PI * 2);
  ctx.fill();

  const shards = [
    { sx: -11, h: 20, w: 8, col: '#38BDF8', hi: '#BAE6FD' },
    { sx: -2, h: 30, w: 10, col: '#A855F7', hi: '#E9D5FF' },
    { sx: 8, h: 18, w: 7, col: '#F43F5E', hi: '#FECDD3' },
  ];
  shards.forEach((s) => {
    ctx.fillStyle = s.col;
    ctx.beginPath();
    ctx.moveTo(s.sx - s.w / 2, 0);
    ctx.lineTo(s.sx, -s.h);
    ctx.lineTo(s.sx + s.w / 2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = s.hi;
    ctx.beginPath();
    ctx.moveTo(s.sx - 1, 0);
    ctx.lineTo(s.sx, -s.h + 2);
    ctx.lineTo(s.sx + s.w * 0.25, 0);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 4. FANTASY CREATURES (STRICTLY 2): GOLDEN PHOENIX & FIRE DRAGON
// ---------------------------------------------------------------------------
export function drawGoldenPhoenixEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: 1 | -1,
  time: number,
  state: GoldenPhoenixRenderState
) {
  ctx.save();
  const cx = x + w / 2;
  const cy = y + h / 2;
  ctx.translate(cx, cy);
  ctx.scale(dir, 1);

  const isWindup = state.mode === 'flap_windup';
  const isAttack = state.mode === 'wind_attack';
  const isApproach = state.mode === 'approach';

  // Continuous wing flap cycle (faster & deeper during approach/windup)
  const flapSpeed = isWindup ? 19 : isApproach ? 13.5 : 10.5;
  const flapPhase = Math.sin(time * flapSpeed);
  const wingLift = isWindup
    ? -20 - Math.sin(time * 24) * 8
    : isAttack
      ? 14
      : flapPhase * 15;

  // Radiant red-orange-gold fire aura around phoenix
  const auraR = isWindup ? 48 : isAttack ? 44 : 36;
  const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, auraR);
  aura.addColorStop(0, isWindup ? 'rgba(254, 240, 138, 0.78)' : 'rgba(251, 146, 60, 0.45)');
  aura.addColorStop(0.5, 'rgba(239, 68, 68, 0.24)');
  aura.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, auraR, 0, Math.PI * 2);
  ctx.fill();

  // Back wing (far wing, slightly deeper crimson-orange for 3D depth)
  const backFlap = wingLift * 0.85 - 4;
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.moveTo(2, -4);
  ctx.lineTo(-14, -26 + backFlap);
  ctx.lineTo(-26, -18 + backFlap * 0.9);
  ctx.lineTo(-16, -6 + backFlap * 0.4);
  ctx.lineTo(8, 0);
  ctx.closePath();
  ctx.fill();

  // Back wing distinct golden feather tips
  ctx.fillStyle = '#F59E0B';
  for (let f = 0; f < 3; f += 1) {
    const fx = -14 - f * 4;
    const fy = -24 + f * 3 + backFlap * (1 - f * 0.12);
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx - 8, fy - 4);
    ctx.lineTo(fx - 2, fy + 4);
    ctx.closePath();
    ctx.fill();
  }

  // Long flowing fiery tail plumes (3 distinct undulating ribbons with flame glow)
  const t1 = Math.sin(time * 9.5) * 6;
  const t2 = Math.cos(time * 8.2) * 5;
  // Upper crimson tail ribbon
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-12, 2);
  ctx.quadraticCurveTo(-28, -6 + t1, -48, -10 + t1 * 1.2);
  ctx.lineTo(-34, 4 + t1 * 0.6);
  ctx.closePath();
  ctx.fill();
  // Middle orange tail plume
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(-12, 5);
  ctx.quadraticCurveTo(-30, 5 + t2, -52, 2 - t1 * 0.8);
  ctx.lineTo(-32, 11 + t2 * 0.5);
  ctx.closePath();
  ctx.fill();
  // Lower radiant gold tail plume
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(-10, 7);
  ctx.quadraticCurveTo(-25, 13 - t2, -42, 16 - t2 * 1.1);
  ctx.lineTo(-22, 10);
  ctx.closePath();
  ctx.fill();

  // Animated glowing flame sparks trailing off tail & wingtips
  for (let s = 0; s < 4; s += 1) {
    const sparkPhase = (time * 6 + s * 0.9) % 1;
    const sx = -26 - sparkPhase * 24;
    const sy = (s - 1.5) * 6 + Math.sin(time * 12 + s) * 3;
    ctx.fillStyle = s % 2 === 0 ? 'rgba(254, 240, 138, 0.85)' : 'rgba(249, 115, 22, 0.8)';
    ctx.beginPath();
    ctx.arc(sx, sy, 2.6 * (1 - sparkPhase * 0.6), 0, Math.PI * 2);
    ctx.fill();
  }

  // Sleek avian phoenix body & arched neck (crimson, orange, golden breast)
  ctx.fillStyle = '#B91C1C';
  ctx.beginPath();
  ctx.ellipse(-1, 2, 15, 9, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Golden-orange breast plumage
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.ellipse(3, 3, 10, 6.5, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.ellipse(6, 3, 6, 4, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Arched neck & distinct sculpted Phoenix Head
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.moveTo(8, 2);
  ctx.quadraticCurveTo(14, -10, 17, -14);
  ctx.lineTo(22, -10);
  ctx.quadraticCurveTo(18, 0, 12, 6);
  ctx.closePath();
  ctx.fill();

  // Head & glowing fiery crest plumes (unmistakably phoenix!)
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.arc(17, -13, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.arc(18, -13, 5, 0, Math.PI * 2);
  ctx.fill();

  // Sweeping crown crest feathers (3 layered flame plumes)
  const crestWave = Math.sin(time * 11) * 2.5;
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.moveTo(14, -18);
  ctx.lineTo(1, -27 + crestWave);
  ctx.lineTo(10, -15);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(16, -19);
  ctx.lineTo(4, -23 + crestWave * 0.7);
  ctx.lineTo(12, -16);
  ctx.closePath();
  ctx.fill();

  // Sharp hooked golden-amber beak & bright glowing eye
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.moveTo(22, -15);
  ctx.lineTo(31, -12);
  ctx.lineTo(27, -9);
  ctx.lineTo(22, -10);
  ctx.closePath();
  ctx.fill();
  // Eye
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(19.5, -14, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Wide Front Wing with clearly defined layered feathers & glowing flame edge
  const wTipX = -22;
  const wTipY = -28 + wingLift;
  // Base red covert feathers
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-4, -2);
  ctx.lineTo(wTipX, wTipY);
  ctx.lineTo(-6, -18 + wingLift * 0.75);
  ctx.lineTo(8, -14 + wingLift * 0.55);
  ctx.lineTo(9, 3);
  ctx.closePath();
  ctx.fill();

  // Mid orange feather tier
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(-3, -1);
  ctx.lineTo(wTipX + 4, wTipY + 4);
  ctx.lineTo(4, -12 + wingLift * 0.6);
  ctx.lineTo(7, 2);
  ctx.closePath();
  ctx.fill();

  // Distinct splayed primary flight feathers in bright gold & fire glow
  for (let i = 0; i < 5; i += 1) {
    const frac = i / 4;
    const bx = -18 + frac * 18;
    const by = -22 + wingLift * (1 - frac * 0.45) + frac * 6;
    ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#FEF08A';
    ctx.beginPath();
    ctx.moveTo(bx + 3, by + 4);
    ctx.lineTo(bx - 10 + frac * 2, by - 8 + wingLift * 0.15);
    ctx.lineTo(bx - 2, by + 1);
    ctx.closePath();
    ctx.fill();
  }

  // Windup / wind-attack crescent shockwave telegraph
  if (isWindup || isAttack) {
    ctx.strokeStyle = isAttack ? 'rgba(254, 240, 138, 0.96)' : 'rgba(251, 146, 60, 0.85)';
    ctx.lineWidth = isAttack ? 3.2 : 2.2;
    ctx.beginPath();
    ctx.arc(10, -2, isAttack ? 30 : 25, -0.95, 0.95);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawPhoenixWindProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: 1 | -1,
  time: number,
  angleRad?: number
) {
  ctx.save();
  ctx.translate(x, y);
  if (angleRad !== undefined) {
    ctx.rotate(angleRad);
  } else if (dir < 0) {
    ctx.scale(-1, 1);
  }

  // Fiery golden-orange wind aura
  const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
  glow.addColorStop(0, 'rgba(254, 249, 195, 0.85)');
  glow.addColorStop(0.5, 'rgba(249, 115, 22, 0.48)');
  glow.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();

  // Leading golden-white wind gust blade crescent
  ctx.strokeStyle = '#FEF9C3';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-4, 0, 16, -1.05, 1.05);
  ctx.stroke();

  // Secondary fiery orange wind wave
  ctx.strokeStyle = '#F97316';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-10, 0, 14, -0.9, 0.9);
  ctx.stroke();

  // Swirling wind-stream streaks & embers
  const wave = Math.sin(time * 22) * 3;
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -6 + wave * 0.4);
  ctx.quadraticCurveTo(-12, -9 - wave * 0.4, -2, -5);
  ctx.moveTo(-22, 6 - wave * 0.4);
  ctx.quadraticCurveTo(-12, 9 + wave * 0.4, -2, 5);
  ctx.stroke();

  pxRect(ctx, -20, -7 + wave, 4, 3, '#FEF08A');
  pxRect(ctx, -24, 4 - wave, 4, 3, '#FB923C');
  ctx.restore();
}

export function drawFireDragonEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: 1 | -1,
  time: number,
  state: FireDragonRenderState
) {
  ctx.save();
  const cx = x + w / 2;
  const cy = y + h / 2;
  ctx.translate(cx, cy);
  ctx.scale(dir, 1);

  const isMouthOpen = state.mode === 'mouth_open';
  const isBreathing = state.mode === 'breath';
  const isApproach = state.mode === 'approach';
  const waveSpd = isBreathing ? 8.5 : isApproach ? 7.5 : 5.4;

  // Helper to draw a clawed oriental dragon leg
  const drawDragonLeg = (
    hipX: number,
    hipY: number,
    stridePhase: number,
    isBack: boolean
  ) => {
    const swing = Math.sin(time * waveSpd + stridePhase) * 5;
    ctx.save();
    ctx.translate(hipX, hipY);
    // Upper thigh & lower shin
    ctx.strokeStyle = isBack ? '#7F1D1D' : '#B91C1C';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-4 + swing * 0.5, 11);
    ctx.lineTo(3 + swing, 19);
    ctx.stroke();

    // Scale highlight on leg
    if (!isBack) {
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.lineTo(-3 + swing * 0.5, 10);
      ctx.stroke();
    }

    // 3 Sharp Golden Claws
    const footX = 3 + swing;
    const footY = 19;
    ctx.fillStyle = isBack ? '#D97706' : '#FACC15';
    for (let c = -1; c <= 1; c += 1) {
      ctx.beginPath();
      ctx.moveTo(footX + c * 2.5, footY - 1);
      ctx.lineTo(footX + c * 4 + 4, footY + 5);
      ctx.lineTo(footX + c * 2 - 1, footY + 2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };

  // Oriental Dragon Long Serpentine Body (tail -> torso -> neck)
  // Compute undulating spine nodes from tail (-62) to chest (+20)
  const spineNodes: { sx: number; sy: number; r: number }[] = [];
  const segCount = 10;
  for (let i = 0; i < segCount; i += 1) {
    const t = i / (segCount - 1); // 0 = tail tip, 1 = chest/shoulders
    const sx = -62 + t * 84;
    const amp = (1 - t * 0.55) * 8;
    const sy = Math.sin(time * waveSpd - (1 - t) * 3.6) * amp + (t > 0.7 ? -4 * (t - 0.7) : 2);
    const r = 3.2 + Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.85) * 9.5;
    spineNodes.push({ sx, sy, r });
  }

  // Far-side 2 legs (drawn behind body)
  const rearNode = spineNodes[4];
  const frontNode = spineNodes[7];
  drawDragonLeg(rearNode.sx - 2, rearNode.sy + 4, 2.2, true);
  drawDragonLeg(frontNode.sx + 2, frontNode.sy + 4, 0.2, true);

  // Fiery golden-crimson tail tuft at tail tip
  const tailTip = spineNodes[0];
  const tailFlicker = Math.sin(time * 14) * 3;
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(tailTip.sx + 2, tailTip.sy);
  ctx.lineTo(tailTip.sx - 15, tailTip.sy - 8 + tailFlicker);
  ctx.lineTo(tailTip.sx - 10, tailTip.sy);
  ctx.lineTo(tailTip.sx - 16, tailTip.sy + 7 + tailFlicker * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(tailTip.sx, tailTip.sy);
  ctx.lineTo(tailTip.sx - 10, tailTip.sy - 4 + tailFlicker * 0.6);
  ctx.lineTo(tailTip.sx - 10, tailTip.sy + 4 + tailFlicker * 0.4);
  ctx.closePath();
  ctx.fill();

  // Serpentine Crimson Scaled Body Segments + Gold Belly Plates + Dorsal Spines
  for (let i = 0; i < spineNodes.length; i += 1) {
    const n = spineNodes[i];
    // Dorsal golden-orange spine fin on each segment
    if (i >= 1 && i <= 8) {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(n.sx - 3, n.sy - n.r + 2);
      ctx.lineTo(n.sx - 5, n.sy - n.r - 7);
      ctx.lineTo(n.sx + 3, n.sy - n.r + 2);
      ctx.closePath();
      ctx.fill();
    }

    // Outer deep ruby-crimson scale body
    ctx.fillStyle = i % 2 === 0 ? '#991B1B' : '#B91C1C';
    ctx.beginPath();
    ctx.arc(n.sx, n.sy, n.r, 0, Math.PI * 2);
    ctx.fill();

    // Bright crimson highlight scale crescent
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(n.sx + 1, n.sy - n.r * 0.25, n.r * 0.55, 0, Math.PI * 2);
    ctx.fill();

    // Imperial gold segmented underbelly
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.ellipse(n.sx, n.sy + n.r * 0.58, n.r * 0.72, n.r * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Near-side 2 legs (4 legs total!)
  drawDragonLeg(rearNode.sx + 3, rearNode.sy + 5, 5.2, false);
  drawDragonLeg(frontNode.sx - 2, frontNode.sy + 5, 3.3, false);

  // Arched Neck & Flowing Crimson-Gold Mane
  const headBob = Math.sin(time * waveSpd + 0.8) * 3;
  const neckBase = spineNodes[spineNodes.length - 1];
  const hx = neckBase.sx + 12;
  const hy = neckBase.sy - 14 + headBob;

  ctx.strokeStyle = '#B91C1C';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(neckBase.sx, neckBase.sy);
  ctx.quadraticCurveTo(neckBase.sx + 8, neckBase.sy - 8, hx - 4, hy + 4);
  ctx.stroke();

  // Gold neck belly
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(neckBase.sx + 2, neckBase.sy + 5);
  ctx.quadraticCurveTo(neckBase.sx + 10, neckBase.sy - 2, hx - 2, hy + 9);
  ctx.stroke();

  // Flowing Oriental Dragon Mane behind neck & head
  const maneWave = Math.sin(time * 9) * 3;
  ctx.fillStyle = '#F97316';
  for (let m = 0; m < 4; m += 1) {
    const mx = hx - 8 - m * 4;
    const my = hy - 2 + m * 3.5;
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(mx - 13, my - 5 + maneWave * 0.5);
    ctx.lineTo(mx - 5, my + 4);
    ctx.closePath();
    ctx.fill();
  }

  // Fierce Oriental Dragon Head (Upper Skull + Snout + Antler Horns + Whiskers + Animated Jaw)
  ctx.save();
  ctx.translate(hx, hy);

  // Twin branching golden antlers sweeping backward
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -9);
  ctx.lineTo(-14, -22);
  ctx.lineTo(-19, -25);
  ctx.moveTo(-11, -18);
  ctx.lineTo(-9, -25);
  ctx.stroke();

  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(2, -10);
  ctx.lineTo(-6, -21);
  ctx.stroke();

  // Upper dragon skull & elongated oriental snout
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.moveTo(-10, -10);
  ctx.lineTo(8, -12);
  ctx.lineTo(24, -7);
  ctx.lineTo(26, -1);
  ctx.lineTo(-8, 1);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-7, -8);
  ctx.lineTo(8, -10);
  ctx.lineTo(22, -6);
  ctx.lineTo(22, -2);
  ctx.lineTo(-6, -1);
  ctx.closePath();
  ctx.fill();

  // Flared dragon nostril & snout ridge
  pxRect(ctx, 19, -8, 4, 3, '#FACC15');
  pxRect(ctx, 21, -6, 2, 2, '#450A0A');

  // Glowing fierce dragon eye (cyan-gold contrast)
  pxRect(ctx, 2, -9, 7, 4, '#0F172A');
  pxRect(ctx, 4, -8, 4, 3, '#FEF08A');
  pxRect(ctx, 6, -8, 2, 2, '#FFFFFF');

  // Hinged Lower Jaw (drops smoothly open during mouth_open & breath!)
  const jawAngle = isBreathing ? 0.58 : isMouthOpen ? 0.48 : 0.06;
  ctx.save();
  ctx.translate(0, 1);
  ctx.rotate(jawAngle);
  ctx.fillStyle = '#7F1D1D';
  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.lineTo(22, 0);
  ctx.lineTo(19, 6);
  ctx.lineTo(-6, 5);
  ctx.closePath();
  ctx.fill();
  // Lower fangs & chin beard tuft
  pxRect(ctx, 17, -3, 2, 3, '#FFFFFF');
  pxRect(ctx, 10, -2, 2, 3, '#FFFFFF');
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(4, 5);
  ctx.lineTo(-4, 11);
  ctx.lineTo(9, 5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Upper fangs
  pxRect(ctx, 20, -1, 2, 4, '#FFFFFF');
  pxRect(ctx, 13, -1, 2, 3, '#FFFFFF');

  // Two long curving Oriental Dragon Whiskers flowing from snout
  const whiskerWave = Math.sin(time * 8) * 4;
  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(21, -4);
  ctx.quadraticCurveTo(10, -18 + whiskerWave, -10, -15 - whiskerWave * 0.5);
  ctx.moveTo(19, -2);
  ctx.quadraticCurveTo(11, 10 - whiskerWave, -8, 12 + whiskerWave * 0.5);
  ctx.stroke();

  // Telegraph glowing magma orb inside open mouth before breathing fire
  if (isMouthOpen) {
    const pulse = 7 + Math.sin(time * 24) * 2.5;
    const g = ctx.createRadialGradient(20, 2, 1, 20, 2, pulse * 2.2);
    g.addColorStop(0, '#FFFBEB');
    g.addColorStop(0.45, '#FACC15');
    g.addColorStop(0.8, '#F97316');
    g.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(20, 2, pulse * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Roaring Red-Orange-Yellow Fire Breath stream moving toward player!
  if (isBreathing) {
    const streamLen = 182 * Math.min(1, 0.3 + state.breathProgress * 2.5);
    const flicker = Math.sin(time * 34) * 6;
    const mouthX = 21;
    const mouthY = 3;

    // Outer vivid crimson-red flame jet
    const outerGrad = ctx.createLinearGradient(mouthX, mouthY, mouthX + streamLen, mouthY);
    outerGrad.addColorStop(0, 'rgba(254, 240, 138, 0.96)');
    outerGrad.addColorStop(0.25, 'rgba(249, 115, 22, 0.92)');
    outerGrad.addColorStop(0.7, 'rgba(220, 38, 38, 0.85)');
    outerGrad.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = outerGrad;
    ctx.beginPath();
    ctx.moveTo(mouthX, mouthY - 6);
    ctx.quadraticCurveTo(
      mouthX + streamLen * 0.5,
      mouthY - 22 - flicker * 0.6,
      mouthX + streamLen,
      mouthY - 28 + flicker
    );
    ctx.lineTo(mouthX + streamLen * 0.92, mouthY + flicker * 0.4);
    ctx.lineTo(mouthX + streamLen, mouthY + 28 + flicker);
    ctx.quadraticCurveTo(
      mouthX + streamLen * 0.5,
      mouthY + 22 + flicker * 0.6,
      mouthX,
      mouthY + 7
    );
    ctx.closePath();
    ctx.fill();

    // Mid bright orange flame layer
    const midGrad = ctx.createLinearGradient(mouthX, mouthY, mouthX + streamLen * 0.85, mouthY);
    midGrad.addColorStop(0, 'rgba(255, 251, 235, 0.98)');
    midGrad.addColorStop(0.45, 'rgba(251, 146, 60, 0.9)');
    midGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = midGrad;
    ctx.beginPath();
    ctx.moveTo(mouthX, mouthY - 4);
    ctx.lineTo(mouthX + streamLen * 0.82, mouthY - 16 - flicker * 0.5);
    ctx.lineTo(mouthX + streamLen * 0.82, mouthY + 17 - flicker * 0.5);
    ctx.lineTo(mouthX, mouthY + 5);
    ctx.closePath();
    ctx.fill();

    // Inner bright yellow / white-hot flame core
    ctx.fillStyle = 'rgba(254, 240, 138, 0.92)';
    ctx.beginPath();
    ctx.moveTo(mouthX, mouthY - 2);
    ctx.lineTo(mouthX + streamLen * 0.58, mouthY - 8 + flicker * 0.4);
    ctx.lineTo(mouthX + streamLen * 0.58, mouthY + 9 + flicker * 0.4);
    ctx.lineTo(mouthX, mouthY + 3);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 5. OBSTACLES (STRICTLY 2): HUJAN KRISTAL & KEPALA NAGA PENEMBAK BOLA ENERGI
// ---------------------------------------------------------------------------
export function drawCrystalRainZoneHint(
  ctx: CanvasRenderingContext2D,
  zone: CrystalRainZoneRenderState,
  time: number
) {
  if (zone.phase === 'calm') return;
  ctx.save();

  const pulse = 0.5 + 0.5 * Math.sin(time * 16);
  const slots = zone.upcomingSlots || [];

  // Show distinct ground shadow, neon danger ring & sky drop indicator under upcoming crystal drop spots
  slots.forEach((sx, idx) => {
    const markerAlpha =
      zone.phase === 'warning' ? 0.35 + 0.55 * zone.warningProgress : 0.45 + 0.25 * pulse;

    const ringStroke =
      idx % 3 === 0
        ? `rgba(59, 130, 246, ${markerAlpha})`
        : idx % 3 === 1
          ? `rgba(34, 211, 238, ${markerAlpha})`
          : `rgba(192, 132, 252, ${markerAlpha})`;

    // Ground dark shadow + glowing blue/cyan/purple danger ring
    ctx.fillStyle = `rgba(15, 23, 42, ${markerAlpha * 0.85})`;
    ctx.beginPath();
    ctx.ellipse(sx, zone.groundY - 2, 16, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = ringStroke;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(sx, zone.groundY - 2, 17, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    if (zone.phase === 'warning') {
      // Sky crystal rift glint + faint falling guide beam during warning so player can dodge
      const riftR = 6 + 6 * zone.warningProgress;
      const riftGlow = ctx.createRadialGradient(sx, 16, 1, sx, 16, riftR * 2);
      riftGlow.addColorStop(
        0,
        idx % 3 === 1 ? 'rgba(165, 243, 252, 0.9)' : 'rgba(196, 181, 253, 0.9)'
      );
      riftGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = riftGlow;
      ctx.beginPath();
      ctx.arc(sx, 16, riftR * 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle =
        idx % 3 === 0
          ? `rgba(96, 165, 250, ${0.22 + zone.warningProgress * 0.3})`
          : idx % 3 === 1
            ? `rgba(34, 211, 238, ${0.22 + zone.warningProgress * 0.3})`
            : `rgba(192, 132, 252, ${0.22 + zone.warningProgress * 0.3})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(sx, 18);
      ctx.lineTo(sx, zone.groundY - 6);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });

  ctx.restore();
}

export function drawFallingCrystalObstacle(
  ctx: CanvasRenderingContext2D,
  cr: FallingCrystalRenderState
) {
  ctx.save();

  // Dynamic ground shadow growing as crystal nears impact
  const distToGround = Math.max(0, cr.targetGroundY - cr.y);
  const prox = Math.max(0.25, 1 - distToGround / 420);
  const shadowRx = (9 + prox * 8) * cr.size;
  ctx.fillStyle = `rgba(15, 23, 42, ${0.28 + prox * 0.45})`;
  ctx.beginPath();
  ctx.ellipse(cr.x, cr.targetGroundY - 2, shadowRx, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle =
    cr.colorVariant === 'blue'
      ? `rgba(59, 130, 246, ${0.4 + prox * 0.5})`
      : cr.colorVariant === 'cyan'
        ? `rgba(34, 211, 238, ${0.4 + prox * 0.5})`
        : `rgba(192, 132, 252, ${0.4 + prox * 0.5})`;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(cr.x, cr.targetGroundY - 2, shadowRx + 2, 5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Falling sharp geometric crystal shard (blue, cyan, purple with luminous glow)
  ctx.translate(Math.round(cr.x), Math.round(cr.y));
  ctx.rotate(cr.rotationRad);
  ctx.scale(cr.size, cr.size);

  const palette =
    cr.colorVariant === 'blue'
      ? { outer: '#1D4ED8', mid: '#60A5FA', hi: '#DBEAFE', glow: 'rgba(59, 130, 246, 0.52)' }
      : cr.colorVariant === 'cyan'
        ? { outer: '#0891B2', mid: '#22D3EE', hi: '#ECFEFF', glow: 'rgba(34, 211, 238, 0.54)' }
        : { outer: '#7E22CE', mid: '#C084FC', hi: '#F3E8FF', glow: 'rgba(192, 132, 252, 0.52)' };

  const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  // Secondary side shard facets for distinct fantasy crystal cluster silhouette
  ctx.fillStyle = palette.outer;
  ctx.beginPath();
  ctx.moveTo(-4, -10);
  ctx.lineTo(-11, -2);
  ctx.lineTo(-5, 9);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(4, -10);
  ctx.lineTo(11, -2);
  ctx.lineTo(5, 9);
  ctx.closePath();
  ctx.fill();

  // Sharp hexagonal spear crystal pointing down
  ctx.fillStyle = palette.outer;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(8.5, -5);
  ctx.lineTo(6.5, 8);
  ctx.lineTo(0, 20);
  ctx.lineTo(-6.5, 8);
  ctx.lineTo(-8.5, -5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = palette.mid;
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.lineTo(5.5, -4);
  ctx.lineTo(3.5, 7);
  ctx.lineTo(0, 17);
  ctx.lineTo(-3.5, 7);
  ctx.lineTo(-5.5, -4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = palette.hi;
  ctx.beginPath();
  ctx.moveTo(-2, -12);
  ctx.lineTo(1.5, -5);
  ctx.lineTo(0, 12);
  ctx.lineTo(-4, 2);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawGiantDragonHeadSpawner(
  ctx: CanvasRenderingContext2D,
  head: GiantDragonHeadRenderState,
  time: number
) {
  if (head.phase === 'hidden' || head.emergeRatio <= 0.02) return;

  ctx.save();
  const currentY = head.baseY + (head.emergeY - head.baseY) * head.emergeRatio;
  ctx.translate(Math.round(head.x), Math.round(currentY));
  ctx.scale(head.dir, 1);

  const mouthOpen =
    head.phase === 'firing'
      ? 16
      : head.phase === 'charging'
        ? 6 + 10 * Math.min(1, head.chargeRatio)
        : 2;

  // Mystical portal mist ring at emergence base
  ctx.fillStyle = 'rgba(139, 92, 246, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 28, 44 * head.emergeRatio, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Giant scaled neck rising from below screen/bridge
  pxRect(ctx, -22, -10, 40, 82, '#1E1B4B');
  pxRect(ctx, -16, -8, 28, 80, '#312E81');
  // Dorsal neck fins
  pxRect(ctx, -27, 2, 9, 13, '#6366F1');
  pxRect(ctx, -27, 20, 9, 13, '#818CF8');
  pxRect(ctx, -27, 38, 9, 13, '#6366F1');

  // Glowing inner mouth plasma throat when open
  if (mouthOpen > 4) {
    ctx.fillStyle = 'rgba(147, 51, 234, 0.72)';
    ctx.fillRect(-4, -22, 34, mouthOpen + 4);
  }

  // Giant Upper Dragon Skull & Sculpted Snout
  ctx.fillStyle = '#1E1B4B';
  ctx.beginPath();
  ctx.moveTo(-24, -48);
  ctx.lineTo(22, -50);
  ctx.lineTo(44, -36);
  ctx.lineTo(42, -21);
  ctx.lineTo(-22, -20);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#3730A3';
  ctx.beginPath();
  ctx.moveTo(-20, -44);
  ctx.lineTo(20, -46);
  ctx.lineTo(40, -34);
  ctx.lineTo(38, -24);
  ctx.lineTo(-18, -23);
  ctx.closePath();
  ctx.fill();

  // Snout bridge highlight & flared nostril
  pxRect(ctx, 20, -39, 18, 7, '#4F46E5');
  pxRect(ctx, 35, -35, 4, 4, '#0F172A');

  // Sweeping Giant Crown Horns
  ctx.fillStyle = '#818CF8';
  ctx.beginPath();
  ctx.moveTo(-16, -48);
  ctx.lineTo(-32, -74);
  ctx.lineTo(-18, -68);
  ctx.lineTo(-6, -48);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#C4B5FD';
  ctx.beginPath();
  ctx.moveTo(-2, -48);
  ctx.lineTo(-12, -68);
  ctx.lineTo(4, -48);
  ctx.closePath();
  ctx.fill();

  // Glowing cyan-violet dragon eye with fierce brow
  pxRect(ctx, 6, -42, 13, 6, '#0F172A');
  pxRect(ctx, 8, -41, 9, 4, '#38BDF8');
  pxRect(ctx, 12, -41, 4, 3, '#FFFFFF');

  // Dragon whisker tendrils
  ctx.strokeStyle = '#A5B4FC';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(32, -32);
  ctx.quadraticCurveTo(18, -48, 2, -46);
  ctx.stroke();

  // Giant Hinged Lower Jaw opening toward player
  ctx.save();
  ctx.translate(-12, -20 + mouthOpen * 0.4);
  ctx.rotate(mouthOpen * 0.022);
  pxRect(ctx, 0, 0, 50, 12, '#1E1B4B');
  pxRect(ctx, 3, 2, 43, 8, '#312E81');
  // Lower fangs
  pxRect(ctx, 42, -5, 4, 5, '#E0F2FE');
  pxRect(ctx, 31, -4, 4, 4, '#E0F2FE');
  ctx.restore();

  // Upper fangs
  pxRect(ctx, 36, -22, 4, 6, '#E0F2FE');
  pxRect(ctx, 24, -22, 4, 5, '#E0F2FE');

  // Charging blue-cyan-purple plasma energy core inside open mouth
  if (head.phase === 'charging' || head.phase === 'firing') {
    const r =
      head.phase === 'firing' ? 16 : 6 + 12 * Math.min(1, head.chargeRatio);
    const orbX = 32;
    const orbY = -17 + mouthOpen * 0.35;
    const g = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, r * 2.4);
    g.addColorStop(0, '#F0F9FF');
    g.addColorStop(0.35, '#22D3EE');
    g.addColorStop(0.68, '#6366F1');
    g.addColorStop(0.88, 'rgba(168, 85, 247, 0.55)');
    g.addColorStop(1, 'rgba(168, 85, 247, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(orbX, orbY, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Solid inner energy ball forming
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(orbX, orbY, r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(orbX, orbY, r * 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Crackling sparks around mouth
    for (let s = 0; s < 5; s += 1) {
      const ang = time * 11 + (s * Math.PI * 2) / 5;
      const sx = orbX + Math.cos(ang) * (r + 6);
      const sy = orbY + Math.sin(ang) * (r + 6);
      pxRect(ctx, sx - 1.5, sy - 1.5, 3, 3, s % 2 === 0 ? '#22D3EE' : '#E879F9');
    }
  }

  ctx.restore();
}

export function drawDragonEnergyOrbProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
) {
  ctx.save();
  ctx.translate(x, y);

  // Outer blue-cyan-purple plasma glow
  const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, 28);
  glow.addColorStop(0, 'rgba(240, 249, 255, 0.96)');
  glow.addColorStop(0.32, 'rgba(34, 211, 238, 0.85)');
  glow.addColorStop(0.62, 'rgba(99, 102, 241, 0.6)');
  glow.addColorStop(0.82, 'rgba(168, 85, 247, 0.35)');
  glow.addColorStop(1, 'rgba(168, 85, 247, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();

  // Rotating energy aura ring
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 11, time * 7, 0, Math.PI * 2);
  ctx.stroke();

  // Solid energy sphere
  ctx.fillStyle = '#7E22CE';
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#06B6D4';
  ctx.beginPath();
  ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#F0F9FF';
  ctx.beginPath();
  ctx.arc(-1.5, -1.5, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Orbiting electric sparks
  for (let i = 0; i < 4; i += 1) {
    const a = time * 14 + (i * Math.PI) / 2;
    const sx = Math.cos(a) * 15;
    const sy = Math.sin(a) * 15;
    pxRect(ctx, sx - 1.5, sy - 1.5, 3, 3, i % 2 === 0 ? '#E879F9' : '#67E8F9');
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 6. NPC (STRICTLY 1): DRAGON KNIGHT
// ---------------------------------------------------------------------------
export function drawDragonKnightNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  time: number,
  nearPlayer: boolean,
  examPassed: boolean,
  reaction: NpcReactionState,
  exclaimProgress = 0
) {
  ctx.save();
  const bob = reaction === 'pass' ? Math.abs(Math.sin(time * 6)) * -3 : Math.sin(time * 2.4) * 1.4;

  // Golden-purple royal aura pedestal
  ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
  ctx.beginPath();
  ctx.ellipse(x, y, 28, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);

  // Flowing royal crimson cape behind armor
  const capeSway = Math.sin(time * 3.4) * 3;
  ctx.fillStyle = '#7F1D1D';
  ctx.beginPath();
  ctx.moveTo(-10, -56);
  ctx.lineTo(-24 - capeSway * 0.4, -4);
  ctx.lineTo(-4, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#B91C1C';
  ctx.beginPath();
  ctx.moveTo(-8, -54);
  ctx.lineTo(-19 - capeSway * 0.3, -6);
  ctx.lineTo(-6, -6);
  ctx.closePath();
  ctx.fill();

  // Armored boots & greaves (Gold & crimson)
  pxRect(ctx, -11, -18, 9, 18, '#B45309');
  pxRect(ctx, 2, -18, 9, 18, '#B45309');
  pxRect(ctx, -10, -16, 7, 6, '#FACC15');
  pxRect(ctx, 3, -16, 7, 6, '#FACC15');

  // Gold & Crimson Dragon-Plate Chestplate
  pxRect(ctx, -14, -56, 28, 38, '#991B1B');
  pxRect(ctx, -12, -54, 24, 32, '#F59E0B');
  pxRect(ctx, -8, -50, 16, 20, '#FDE047');
  // Crimson dragon crest on chest
  pxRect(ctx, -4, -46, 8, 10, '#DC2626');
  pxRect(ctx, -15, -56, 30, 8, '#FACC15'); // pauldrons

  // Dragon-Horned Knight Helmet
  pxRect(ctx, -12, -80, 24, 24, '#D97706');
  pxRect(ctx, -10, -78, 20, 20, '#FACC15');
  // Visor slit with heroic glowing amber eyes
  pxRect(ctx, -6, -71, 16, 6, '#1E1B4B');
  pxRect(ctx, -1, -70, 3, 3, '#38BDF8');
  pxRect(ctx, 5, -70, 3, 3, '#38BDF8');
  // Golden dragon horns sweeping up from helmet
  pxRect(ctx, -14, -90, 5, 12, '#FEF08A');
  pxRect(ctx, -17, -94, 4, 6, '#F59E0B');
  pxRect(ctx, 8, -90, 5, 12, '#FEF08A');
  pxRect(ctx, 12, -94, 4, 6, '#F59E0B');
  // Crimson helmet plume
  pxRect(ctx, -4, -88, 7, 8, '#DC2626');

  // Ornate Royal Dragon Sword held proudly
  const swordLift = reaction === 'pass' ? -8 : 0;
  pxRect(ctx, 13, -44 + swordLift, 6, 8, '#FACC15'); // gauntlet
  pxRect(ctx, 14, -76 + swordLift, 4, 46, '#E2E8F0'); // blade
  pxRect(ctx, 15, -74 + swordLift, 2, 42, '#FFFFFF'); // shine
  pxRect(ctx, 10, -34 + swordLift, 12, 4, '#F59E0B'); // crossguard
  pxRect(ctx, 14, -26 + swordLift, 4, 6, '#DC2626'); // pommel

  ctx.restore();

  if (exclaimProgress > 0) {
    const scalePop = Math.min(1.18, 0.7 + Math.sin(exclaimProgress * Math.PI) * 0.5);
    ctx.save();
    ctx.translate(x, y - 118 + bob);
    ctx.scale(scalePop, scalePop);
    pxRect(ctx, -13, -18, 26, 26, '#0F172A');
    pxRect(ctx, -11, -16, 22, 22, '#FACC15');
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('!', 0, 1);
    ctx.restore();
  } else {
    drawNpcSpeechBanner(ctx, x, y - 102 + bob, examPassed, nearPlayer, reaction, {
      npcName: 'Dragon Knight',
      nearPrompt: 'DRAGON KNIGHT [E]',
      passHeadline: 'LUAR BIASA! KEHORMATAN NAGA MILIKMU!',
      passSubtitle: 'Dragon Knight memberi hormat · Menuju FINISH!',
      failHeadline: 'JAWABAN BELUM TEPAT!',
      failSubtitle: 'Kumpulkan tekad · Ulangi ujian Dragon Knight!',
      accentColor: '#FACC15',
    });
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 7. FOREGROUND CELESTIAL MIST & FLOATING MAGIC EMBERS
// ---------------------------------------------------------------------------
export function drawDragonRealmOverlay(
  ctx: CanvasRenderingContext2D,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Subtle purple-gold fantasy mist near bottom chasm
  const mistGrad = ctx.createLinearGradient(0, logicalHeight - 135, 0, logicalHeight);
  mistGrad.addColorStop(0, 'rgba(139, 92, 246, 0)');
  mistGrad.addColorStop(0.6, 'rgba(76, 29, 149, 0.12)');
  mistGrad.addColorStop(1, 'rgba(15, 10, 38, 0.24)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, logicalHeight - 135, viewWidth, 135);

  // Drifting golden & violet fantasy light embers
  for (let i = 0; i < 20; i += 1) {
    const px = ((i * 173 + time * (16 + (i % 4) * 5)) % (viewWidth + 40)) - 20;
    const py =
      85 +
      ((i * 73) % Math.max(200, logicalHeight - 160)) +
      Math.sin(time * 2 + i * 1.5) * 14;
    const alpha = 0.25 + 0.4 * (0.5 + 0.5 * Math.sin(time * 2.8 + i * 2.1));
    ctx.fillStyle =
      i % 3 === 0
        ? `rgba(250, 204, 21, ${alpha})`
        : i % 3 === 1
          ? `rgba(192, 132, 252, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`;
    ctx.beginPath();
    ctx.arc(px, py, i % 4 === 0 ? 2.5 : 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
