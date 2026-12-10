import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

export interface GhostCrowRenderState {
  mode: 'hover' | 'windup' | 'swoop' | 'return';
}

export interface GhostWolfRenderState {
  mode: 'patrol' | 'idle' | 'windup' | 'chase' | 'return';
}

export interface WhiteGhostRenderState {
  mode: 'hover' | 'windup' | 'attack' | 'cooldown';
  chargeRatio?: number;
}

export type FogAnomalyPhase = 'calm' | 'warning' | 'active';

export interface FogAnomalyZoneRenderState {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  groundY: number;
  safeCeilingY: number;
  phase: FogAnomalyPhase;
  warningProgress: number;
}

// ---------------------------------------------------------------------------
// 1. SCREEN-FIXED NIGHT SKY, VIVID AURORA BOREALIS, BLACK ECLIPSE & PINE BACKDROP
// ---------------------------------------------------------------------------
export function drawFogMysterySky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  // Deep enchanted arctic night sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#020614');
  skyGrad.addColorStop(0.28, '#071429');
  skyGrad.addColorStop(0.62, '#0B2031');
  skyGrad.addColorStop(1, '#0F2E36');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Night stars (screen-fixed)
  for (let i = 0; i < 48; i += 1) {
    const sx = ((i * 197 + 43) % Math.max(820, Math.ceil(viewWidth) + 80)) % (viewWidth + 10);
    const sy = 12 + ((i * 71 + 19) % 215);
    const twinkle = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(time * 2.0 + i * 1.7));
    ctx.fillStyle =
      i % 5 === 0
        ? `rgba(110, 231, 183, ${twinkle})`
        : i % 4 === 0
          ? `rgba(196, 181, 253, ${twinkle})`
          : `rgba(226, 232, 240, ${twinkle})`;
    const sz = i % 7 === 0 ? 2 : 1.4;
    ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
  }

  // Vivid Multi-Layered Aurora Borealis — emerald green, cyan-blue, and violet-purple curtains
  ctx.save();
  const auroraBands = [
    {
      baseY: 36,
      amp: 17,
      freq: 0.0075,
      speed: 0.48,
      height: 145,
      topColor: 'rgba(168, 85, 247, 0.24)',
      midColor: 'rgba(56, 189, 248, 0.32)',
      botColor: 'rgba(52, 211, 153, 0.42)',
    },
    {
      baseY: 70,
      amp: 14,
      freq: 0.0105,
      speed: -0.38,
      height: 118,
      topColor: 'rgba(192, 132, 252, 0.20)',
      midColor: 'rgba(34, 211, 238, 0.30)',
      botColor: 'rgba(16, 185, 129, 0.36)',
    },
    {
      baseY: 22,
      amp: 11,
      freq: 0.006,
      speed: 0.31,
      height: 98,
      topColor: 'rgba(147, 51, 234, 0.22)',
      midColor: 'rgba(99, 102, 241, 0.22)',
      botColor: 'rgba(45, 212, 191, 0.26)',
    },
  ];

  auroraBands.forEach((band, bIdx) => {
    const stepX = 14;
    for (let x = -stepX; x <= viewWidth + stepX; x += stepX) {
      const wave1 = Math.sin(x * band.freq + time * band.speed + bIdx * 1.4) * band.amp;
      const wave2 = Math.cos(x * (band.freq * 1.7) - time * 0.35 + bIdx) * (band.amp * 0.48);
      const yTop = band.baseY + wave1 + wave2;
      const shimmerPulse = 0.78 + 0.22 * Math.sin(x * 0.025 + time * 1.3 + bIdx);
      const curtainH = (band.height + Math.sin(x * 0.014 + time * 0.7 + bIdx) * 20) * shimmerPulse;
      const grad = ctx.createLinearGradient(0, yTop, 0, yTop + curtainH);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.2, band.topColor);
      grad.addColorStop(0.55, band.midColor);
      grad.addColorStop(0.84, band.botColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, yTop, stepX + 1, curtainH);
    }
  });

  // Vertical luminous aurora shimmer rays
  for (let r = 0; r < 14; r += 1) {
    const rx = ((r * 137 + Math.sin(time * 0.4 + r) * 38) % (viewWidth + 80)) - 40;
    const ry = 26 + ((r * 23) % 48);
    const rh = 96 + ((r * 19) % 58);
    const alpha = 0.08 + 0.08 * (0.5 + 0.5 * Math.sin(time * 1.6 + r * 1.3));
    const rayGrad = ctx.createLinearGradient(rx, ry, rx, ry + rh);
    rayGrad.addColorStop(0, 'rgba(192, 132, 252, 0)');
    rayGrad.addColorStop(0.4, `rgba(56, 189, 248, ${alpha})`);
    rayGrad.addColorStop(0.8, `rgba(52, 211, 153, ${alpha * 1.35})`);
    rayGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = rayGrad;
    ctx.fillRect(rx, ry, 18, rh);
  }
  ctx.restore();

  // Black Eclipse (Gerhana Bulan Hitam)
  const eclipseX = Math.max(240, viewWidth * 0.77);
  const eclipseY = 86;
  const eclipseR = 31;

  ctx.save();
  const corona = ctx.createRadialGradient(
    eclipseX,
    eclipseY,
    eclipseR * 0.85,
    eclipseX,
    eclipseY,
    eclipseR * 2.55
  );
  corona.addColorStop(0, 'rgba(110, 231, 183, 0.46)');
  corona.addColorStop(0.32, 'rgba(56, 189, 248, 0.24)');
  corona.addColorStop(0.65, 'rgba(168, 85, 247, 0.14)');
  corona.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = corona;
  ctx.beginPath();
  ctx.arc(eclipseX, eclipseY, eclipseR * 2.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(167, 243, 208, 0.9)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(eclipseX, eclipseY, eclipseR + 1.5, 0, Math.PI * 2);
  ctx.stroke();

  const flareAngle = -0.6 + Math.sin(time * 0.5) * 0.08;
  ctx.strokeStyle = 'rgba(236, 253, 245, 0.96)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(eclipseX, eclipseY, eclipseR + 2, flareAngle - 0.55, flareAngle + 0.55);
  ctx.stroke();

  ctx.fillStyle = '#03060D';
  ctx.beginPath();
  ctx.arc(eclipseX, eclipseY, eclipseR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(eclipseX, eclipseY, eclipseR - 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawFogMysteryBackdrop(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  groundY: number,
  time: number
) {
  // Distant dark mountains with subtle aurora rim
  ctx.fillStyle = '#081726';
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  const farPeaks = [
    [0, 175],
    [120, 250],
    [245, 195],
    [390, 275],
    [530, 188],
    [680, 268],
    [830, 196],
    [980, 255],
    [1140, 184],
    [1320, 248],
  ];
  farPeaks.forEach(([px, h]) => {
    if (px <= viewWidth + 240) ctx.lineTo(px, groundY - h);
  });
  ctx.lineTo(viewWidth + 240, groundY);
  ctx.closePath();
  ctx.fill();

  // Subtle aurora reflection line along far mountain crests
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  farPeaks.forEach(([px, h], idx) => {
    if (px <= viewWidth + 240) {
      if (idx === 0) ctx.moveTo(px, groundY - h);
      else ctx.lineTo(px, groundY - h);
    }
  });
  ctx.stroke();

  // Mid-distance forest ridge
  ctx.fillStyle = '#0A2029';
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = 0; x <= viewWidth + 140; x += 95) {
    const h = 115 + Math.sin(x * 0.015 + 1.2) * 38 + Math.cos(x * 0.03) * 16;
    ctx.lineTo(x, groundY - h);
  }
  ctx.lineTo(viewWidth + 160, groundY);
  ctx.closePath();
  ctx.fill();

  // Screen-fixed tall pine forest silhouettes
  const drawPineSilhouette = (x: number, h: number, w: number, color: string, rimColor?: string) => {
    ctx.fillStyle = color;
    const baseY = groundY;
    ctx.fillRect(Math.round(x - 3), Math.round(baseY - h * 0.25), 6, Math.round(h * 0.25));
    for (let t = 0; t < 4; t += 1) {
      const tierBottom = baseY - h * (0.14 + t * 0.19);
      const tierTop = tierBottom - h * (0.34 - t * 0.03);
      const halfW = w * (0.52 - t * 0.09);
      ctx.beginPath();
      ctx.moveTo(x, tierTop);
      ctx.lineTo(x - halfW, tierBottom);
      ctx.lineTo(x + halfW, tierBottom);
      ctx.closePath();
      ctx.fill();
      if (rimColor && t >= 2) {
        ctx.fillStyle = rimColor;
        ctx.beginPath();
        ctx.moveTo(x, tierTop);
        ctx.lineTo(x - halfW * 0.35, tierTop + (tierBottom - tierTop) * 0.45);
        ctx.lineTo(x + halfW * 0.35, tierTop + (tierBottom - tierTop) * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = color;
      }
    }
  };

  for (let x = -18; x <= viewWidth + 60; x += 44) {
    const idx = Math.round((x + 18) / 44);
    const h = 128 + ((idx * 37) % 62);
    const w = 38 + ((idx * 13) % 16);
    drawPineSilhouette(x, h, w, '#081D23', 'rgba(52, 211, 153, 0.14)');
  }
  for (let x = 6; x <= viewWidth + 60; x += 64) {
    const idx = Math.round(x / 64);
    const h = 98 + ((idx * 29) % 44);
    const w = 34 + ((idx * 11) % 14);
    drawPineSilhouette(x, h, w, '#0C282E', 'rgba(56, 189, 248, 0.12)');
  }

  // Soft translucent aurora haze bands (keeps background pines & aurora crisp)
  ctx.save();
  for (let i = 0; i < 3; i += 1) {
    const bandY = groundY - 108 + i * 30;
    const shift = ((time * (8 + i * 3)) % 280) - 140;
    const fogGrad = ctx.createLinearGradient(0, bandY - 20, 0, bandY + 24);
    fogGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
    fogGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.055 + i * 0.015})`);
    fogGrad.addColorStop(1, 'rgba(15, 38, 44, 0)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(-10, bandY - 20, viewWidth + 20, 44);

    ctx.fillStyle = 'rgba(167, 243, 208, 0.05)';
    for (let wx = -160 + shift; wx < viewWidth + 160; wx += 220) {
      ctx.beginPath();
      ctx.ellipse(wx, bandY, 85, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 2. CHASM MIST POOL, GROUND, STONE PLATFORMS & WOODEN MIST BRIDGE
// ---------------------------------------------------------------------------
export function drawFogMistPool(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, '#0C2D36');
  grad.addColorStop(0.5, '#071D26');
  grad.addColorStop(1, '#020B12');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Rolling mist puffs rising along chasm surface
  for (let px = x + 12; px < x + w - 10; px += 28) {
    const bob = Math.sin(time * 2.1 + px * 0.05) * 4;
    ctx.fillStyle = 'rgba(153, 246, 228, 0.16)';
    ctx.beginPath();
    ctx.ellipse(px, y + 6 + bob, 22, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawFogGround(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Deep mossy earth body
  pxRect(ctx, x, y, w, h, '#101B1E');
  pxRect(ctx, x, y + 14, w, Math.max(8, h - 14), '#0B1317');

  // Soil stone speckles
  for (let sx = x + 10; sx < x + w - 12; sx += 38) {
    pxRect(ctx, sx, y + 26, 12, 6, '#17262A');
    pxRect(ctx, sx + 18, y + 46, 10, 5, '#132024');
  }

  // Damp misty forest moss crust
  pxRect(ctx, x, y, w, 12, '#1B433F');
  pxRect(ctx, x, y, w, 4, '#2D6A62');
  pxRect(ctx, x, y + 12, w, 3, '#0E292B');

  // Small eerie moss & fern tufts along top edge
  for (let tx = x + 8; tx < x + w - 10; tx += 28) {
    pxRect(ctx, tx, y - 3, 6, 3, '#2DD4BF');
    pxRect(ctx, tx + 8, y - 2, 4, 2, '#14B8A6');
  }
}

export function drawFogStonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  pxRect(ctx, x, y, w, h, '#1E293B');
  pxRect(ctx, x + 2, y + 2, w - 4, h - 4, '#293548');
  pxRect(ctx, x, y, w, 5, '#475569');
  // Moss & teal glow seams
  pxRect(ctx, x + 4, y + 1, Math.min(w - 8, 28), 3, '#14B8A6');
  if (w > 84) {
    pxRect(ctx, x + w - 32, y + 1, 24, 3, '#2DD4BF');
  }
  for (let bx = x + 22; bx < x + w - 12; bx += 28) {
    pxRect(ctx, bx, y + 6, 2, h - 8, '#0F172A');
  }
}

export function drawFogBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Support posts at ends
  pxRect(ctx, x + 4, y - 16, 8, h + 22, '#271C15');
  pxRect(ctx, x + w - 12, y - 16, 8, h + 22, '#271C15');
  // Top rope railing
  pxRect(ctx, x + 8, y - 11, w - 16, 2, '#64748B');
  // Main plank deck
  pxRect(ctx, x, y, w, h, '#2E2119');
  for (let px = x + 2; px < x + w - 12; px += 18) {
    pxRect(ctx, px, y + 2, 14, h - 6, '#3E2D22');
    pxRect(ctx, px, y + 2, 14, 3, '#523C2E');
    pxRect(ctx, px + 5, y + 2, 3, 2, '#1E293B');
  }
}

// ---------------------------------------------------------------------------
// 3. BUILDINGS & PROPS (ABANDONED WOODEN HOUSE, STONE WATCHTOWER, LANTERN, FENCE, GHOST FLAME, CRYSTAL, SIGN)
// ---------------------------------------------------------------------------
export function drawFogSignProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text = 'MULAI'
) {
  // Post
  pxRect(ctx, x - 4, y - 54, 8, 54, '#2E2119');
  pxRect(ctx, x - 2, y - 54, 3, 54, '#443226');
  // Board
  pxRect(ctx, x - 34, y - 62, 68, 28, '#1E293B');
  pxRect(ctx, x - 32, y - 60, 64, 24, '#334155');
  pxRect(ctx, x - 30, y - 58, 60, 20, '#0F172A');
  ctx.fillStyle = '#99F6E4';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y - 44);
}

export function drawFogWoodenHouseProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Abandoned crooked wooden house silhouette
  // Foundation stone base
  pxRect(ctx, -64, -12, 128, 12, '#1E293B');
  // Main timber walls (dark weathered wood)
  pxRect(ctx, -56, -92, 112, 80, '#271D17');
  for (let row = -86; row < -14; row += 12) {
    pxRect(ctx, -54, row, 108, 9, row % 24 === 0 ? '#31251E' : '#2B201A');
  }
  // Crooked vertical beam cracks
  pxRect(ctx, -56, -92, 6, 80, '#1B130F');
  pxRect(ctx, 50, -92, 6, 80, '#1B130F');

  // Steep pitched gable roof (sagging slightly on right edge)
  for (let step = 0; step < 38; step += 3) {
    const rw = 136 - step * 3.1;
    const rx = -rw / 2 + (step > 18 ? 1 : 0);
    pxRect(ctx, rx, -94 - step, rw, 4, step % 6 === 0 ? '#1E293B' : '#131C26');
  }
  // Chimney with wispy smoke
  pxRect(ctx, 22, -138, 14, 30, '#334155');
  pxRect(ctx, 20, -142, 18, 5, '#475569');
  const smokeDrift = Math.sin(time * 1.4) * 5;
  ctx.fillStyle = 'rgba(148, 163, 184, 0.24)';
  ctx.beginPath();
  ctx.arc(29 + smokeDrift, -152, 6, 0, Math.PI * 2);
  ctx.arc(34 + smokeDrift * 1.5, -165, 8, 0, Math.PI * 2);
  ctx.fill();

  // Overgrown moss patches on roof & walls
  pxRect(ctx, -44, -95, 18, 5, '#115E59');
  pxRect(ctx, 10, -24, 20, 6, '#134E4A');

  // Old boarded wooden door
  pxRect(ctx, -14, -56, 26, 44, '#18110D');
  pxRect(ctx, -11, -53, 20, 38, '#291E18');
  pxRect(ctx, 4, -36, 3, 4, '#94A3B8');

  // Dim glowing eerie windows (warm amber-teal dim glow)
  const flicker = 0.72 + 0.18 * Math.sin(time * 3.1 + x * 0.05);
  const drawDimWindow = (wx: number, wy: number) => {
    pxRect(ctx, wx - 2, wy - 2, 24, 24, '#140E0B');
    ctx.fillStyle = `rgba(45, 212, 191, ${0.22 * flicker})`;
    ctx.beginPath();
    ctx.arc(wx + 10, wy + 10, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(253, 224, 71, ${0.42 * flicker})`;
    ctx.fillRect(wx, wy, 20, 20);
    ctx.fillStyle = `rgba(94, 234, 212, ${0.35 * flicker})`;
    ctx.fillRect(wx + 2, wy + 2, 16, 16);
    // Cross sash & crooked wooden shutter
    pxRect(ctx, wx + 9, wy, 2, 20, '#1B130F');
    pxRect(ctx, wx, wy + 9, 20, 2, '#1B130F');
    pxRect(ctx, wx - 5, wy + 1, 4, 18, '#261C16');
  };

  drawDimWindow(-44, -74);
  drawDimWindow(24, -74);

  ctx.restore();
}

export function drawFogWatchtowerProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Stone base plinth
  pxRect(ctx, -40, -16, 80, 16, '#1E293B');
  // Tall tapering stone tower body
  pxRect(ctx, -32, -148, 64, 132, '#273445');
  pxRect(ctx, -28, -144, 56, 126, '#334155');

  // Masonry brick highlights & cracks
  for (let row = -138; row < -22; row += 16) {
    pxRect(ctx, -28, row, 56, 2, '#1E293B');
    const offset = ((row / 16) % 2) * 14;
    pxRect(ctx, -18 + offset, row, 2, 14, '#1E293B');
    pxRect(ctx, 10 - offset, row, 2, 14, '#1E293B');
  }
  // Vines / moss climbing left stone side
  pxRect(ctx, -30, -96, 8, 52, '#115E59');
  pxRect(ctx, -24, -72, 10, 14, '#0F766E');

  // Lookout wooden deck & battlements at top
  pxRect(ctx, -40, -158, 80, 12, '#1E293B');
  pxRect(ctx, -40, -172, 14, 14, '#334155');
  pxRect(ctx, -14, -172, 14, 14, '#334155');
  pxRect(ctx, 12, -172, 14, 14, '#334155');
  pxRect(ctx, 30, -172, 10, 14, '#334155');

  // Pointed dark slate watchtower roof
  for (let step = 0; step < 34; step += 3) {
    const rw = 74 - step * 2.1;
    pxRect(ctx, -rw / 2, -175 - step, rw, 4, step % 6 === 0 ? '#0F172A' : '#1E293B');
  }

  // Arched wooden tower gate at ground
  pxRect(ctx, -12, -46, 24, 46, '#0F172A');
  pxRect(ctx, -9, -42, 18, 42, '#261C16');

  // Narrow dim glowing watchtower slit windows
  const glow = 0.65 + 0.25 * Math.sin(time * 2.4 + x * 0.03);
  const drawSlit = (sy: number) => {
    pxRect(ctx, -7, sy - 2, 14, 22, '#0F172A');
    ctx.fillStyle = `rgba(45, 212, 191, ${0.28 * glow})`;
    ctx.beginPath();
    ctx.arc(0, sy + 9, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(153, 246, 228, ${0.58 * glow})`;
    ctx.fillRect(-4, sy, 8, 18);
  };
  drawSlit(-132);
  drawSlit(-86);

  ctx.restore();
}

export function drawFogLanternProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time = 0
) {
  // Crooked iron post
  pxRect(ctx, x - 2, y - 58, 5, 58, '#1E293B');
  pxRect(ctx, x - 5, y - 6, 11, 6, '#334155');
  pxRect(ctx, x - 2, y - 58, 16, 4, '#1E293B');
  // Hanging lantern
  pxRect(ctx, x + 11, y - 54, 2, 8, '#475569');
  const flicker = 0.72 + 0.22 * Math.sin(time * 5.2 + x);
  ctx.save();
  const halo = ctx.createRadialGradient(x + 12, y - 40, 2, x + 12, y - 40, 28);
  halo.addColorStop(0, `rgba(94, 234, 212, ${0.42 * flicker})`);
  halo.addColorStop(0.5, `rgba(20, 184, 166, ${0.16 * flicker})`);
  halo.addColorStop(1, 'rgba(20, 184, 166, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x + 12, y - 40, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  pxRect(ctx, x + 7, y - 47, 10, 14, '#0F172A');
  pxRect(ctx, x + 9, y - 45, 6, 10, `rgba(153, 246, 228, ${0.78 * flicker})`);
}

export function drawFogFenceProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number
) {
  for (let p = 0; p < 3; p += 1) {
    const px = x + p * 22;
    const tilt = p === 1 ? 1 : 0;
    pxRect(ctx, px + tilt, y - 28, 6, 28, '#291E18');
    pxRect(ctx, px + 1 + tilt, y - 30, 4, 3, '#3E2D22');
  }
  pxRect(ctx, x - 4, y - 21, 56, 4, '#36271F');
  pxRect(ctx, x - 4, y - 10, 56, 4, '#2C2019');
}

export function drawGhostFlameProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time = 0
) {
  const sway = Math.sin(time * 4.5 + x * 0.1) * 2.5;
  const bob = Math.cos(time * 3.2 + x * 0.07) * 2;
  ctx.save();
  // Mystical teal-purple ground/air glow
  const glow = ctx.createRadialGradient(x, y - 16 + bob, 2, x, y - 16 + bob, 26);
  glow.addColorStop(0, 'rgba(45, 212, 191, 0.45)');
  glow.addColorStop(0.55, 'rgba(168, 85, 247, 0.22)');
  glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - 16 + bob, 26, 0, Math.PI * 2);
  ctx.fill();

  // Outer purple-teal wisp
  ctx.fillStyle = '#A855F7';
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 6);
  ctx.quadraticCurveTo(x - 10, y - 20 + bob, x + sway, y - 34 + bob);
  ctx.quadraticCurveTo(x + 10, y - 20 + bob, x + 8, y - 6);
  ctx.closePath();
  ctx.fill();

  // Inner bright cyan-green ghost flame
  ctx.fillStyle = '#2DD4BF';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 6);
  ctx.quadraticCurveTo(x - 6, y - 17 + bob, x + sway * 0.7, y - 28 + bob);
  ctx.quadraticCurveTo(x + 6, y - 17 + bob, x + 5, y - 6);
  ctx.closePath();
  ctx.fill();

  // Bright core
  ctx.fillStyle = '#CCFBF1';
  ctx.beginPath();
  ctx.ellipse(x + sway * 0.3, y - 12 + bob, 3, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFogCrystalProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time = 0
) {
  const pulse = 0.65 + 0.3 * Math.sin(time * 3.0 + x * 0.05);
  ctx.save();
  const glow = ctx.createRadialGradient(x, y - 16, 2, x, y - 16, 28);
  glow.addColorStop(0, `rgba(56, 189, 248, ${0.42 * pulse})`);
  glow.addColorStop(0.6, `rgba(168, 85, 247, ${0.2 * pulse})`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - 16, 28, 0, Math.PI * 2);
  ctx.fill();

  // Main teal crystal spire
  ctx.fillStyle = '#14B8A6';
  ctx.beginPath();
  ctx.moveTo(x - 7, y);
  ctx.lineTo(x - 4, y - 28);
  ctx.lineTo(x + 1, y - 34);
  ctx.lineTo(x + 6, y - 24);
  ctx.lineTo(x + 8, y);
  ctx.closePath();
  ctx.fill();

  // Side violet-cyan crystal shard
  ctx.fillStyle = '#A855F7';
  ctx.beginPath();
  ctx.moveTo(x + 4, y);
  ctx.lineTo(x + 8, y - 18);
  ctx.lineTo(x + 13, y - 22);
  ctx.lineTo(x + 14, y);
  ctx.closePath();
  ctx.fill();

  // Facet highlight
  ctx.fillStyle = '#99F6E4';
  ctx.beginPath();
  ctx.moveTo(x - 2, y - 2);
  ctx.lineTo(x - 1, y - 26);
  ctx.lineTo(x + 2, y - 30);
  ctx.lineTo(x + 2, y - 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawAuroraPineProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Dark forest pine trunk
  pxRect(ctx, -6, -34, 12, 34, '#2A1D17');
  pxRect(ctx, -2, -34, 4, 34, '#3D2B22');

  const sway = Math.sin(time * 1.4 + x * 0.02) * 1.2;
  const tiers = [
    { topY: -124, botY: -78, halfW: 24, body: '#0B3A3D', tip: '#34D399' },
    { topY: -98, botY: -50, halfW: 34, body: '#093035', tip: '#22D3EE' },
    { topY: -72, botY: -22, halfW: 42, body: '#07272E', tip: variant % 2 === 0 ? '#10B981' : '#A855F7' },
  ];

  tiers.forEach((tier) => {
    ctx.fillStyle = tier.body;
    ctx.beginPath();
    ctx.moveTo(sway, tier.topY);
    ctx.lineTo(-tier.halfW, tier.botY);
    ctx.lineTo(tier.halfW, tier.botY);
    ctx.closePath();
    ctx.fill();

    // Aurora-lit upper needles rim
    ctx.fillStyle = tier.tip;
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.moveTo(sway, tier.topY);
    ctx.lineTo(-tier.halfW * 0.45, tier.topY + 18);
    ctx.lineTo(tier.halfW * 0.45, tier.topY + 18);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  // Glowing aurora dew specks among needles
  ctx.fillStyle = variant % 2 === 0 ? 'rgba(110, 231, 183, 0.72)' : 'rgba(196, 181, 253, 0.72)';
  ctx.fillRect(-12, -58, 2.5, 2.5);
  ctx.fillRect(9, -76, 2.5, 2.5);
  ctx.fillRect(2, -96, 2.5, 2.5);

  ctx.restore();
}

export function drawAuroraTreeProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  variant = 0,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Broad gnarled enchanted forest trunk & roots
  pxRect(ctx, -11, -56, 22, 56, '#231A1D');
  pxRect(ctx, -4, -56, 8, 56, '#36292E');
  pxRect(ctx, -18, -10, 10, 10, '#231A1D');
  pxRect(ctx, 8, -10, 10, 10, '#231A1D');

  const glowColor = variant % 2 === 0 ? 'rgba(52, 211, 153, 0.25)' : 'rgba(168, 85, 247, 0.22)';
  const halo = ctx.createRadialGradient(0, -82, 8, 0, -82, 56);
  halo.addColorStop(0, glowColor);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -82, 56, 0, Math.PI * 2);
  ctx.fill();

  const sway = Math.sin(time * 1.15 + x * 0.03) * 1.5;
  // Layered mystic canopy blobs
  const blobs = [
    { cx: -24 + sway, cy: -72, r: 22, c: '#0D3B40' },
    { cx: 24 + sway, cy: -74, r: 21, c: '#0F3647' },
    { cx: 0 + sway, cy: -94, r: 28, c: '#114A4B' },
    { cx: -10 + sway, cy: -82, r: 18, c: '#165E57' },
    { cx: 12 + sway, cy: -84, r: 17, c: variant % 2 === 0 ? '#186B62' : '#2C3E6B' },
  ];
  blobs.forEach((b) => {
    ctx.fillStyle = b.c;
    ctx.beginPath();
    ctx.arc(b.cx, b.cy, b.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top aurora-lit sheen + fireflies
  ctx.fillStyle = variant % 2 === 0 ? 'rgba(110, 231, 183, 0.42)' : 'rgba(125, 211, 252, 0.42)';
  ctx.beginPath();
  ctx.arc(-4 + sway, -106, 12, Math.PI, 0);
  ctx.fill();

  const pulse = 0.55 + 0.4 * Math.sin(time * 3.1 + x);
  ctx.fillStyle = `rgba(167, 243, 208, ${pulse})`;
  ctx.beginPath();
  ctx.arc(-18, -68, 2.2, 0, Math.PI * 2);
  ctx.arc(19, -86, 2.4, 0, Math.PI * 2);
  ctx.arc(4, -64, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 4. MYTHICAL CREATURES (STRICTLY 2: GAGAK HITAM HANTU & SERIGALA HANTU)
// ---------------------------------------------------------------------------
export function drawGhostCrowEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: 1 | -1,
  time: number,
  state?: GhostCrowRenderState
) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(dir, 1);

  const flap = Math.sin(time * (state?.mode === 'swoop' ? 20 : 12));
  const wingOffset = flap * 8;

  // Dark eerie aura
  const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
  aura.addColorStop(0, 'rgba(45, 212, 191, 0.24)');
  aura.addColorStop(0.6, 'rgba(15, 23, 42, 0.35)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fill();

  // Dark trailing mist wisps behind crow
  ctx.fillStyle = 'rgba(30, 41, 59, 0.55)';
  ctx.beginPath();
  ctx.ellipse(-18, Math.sin(time * 6) * 2, 7, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tail feathers
  ctx.fillStyle = '#090D16';
  ctx.beginPath();
  ctx.moveTo(-10, 2);
  ctx.lineTo(-22, -4);
  ctx.lineTo(-20, 4);
  ctx.lineTo(-22, 8);
  ctx.closePath();
  ctx.fill();

  // Back wing
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.moveTo(-2, -2);
  ctx.quadraticCurveTo(-8, -14 - wingOffset, 4, -18 - wingOffset);
  ctx.lineTo(8, -2);
  ctx.closePath();
  ctx.fill();

  // Crow torso & sleek head
  ctx.fillStyle = '#05070D';
  ctx.beginPath();
  ctx.ellipse(0, 2, 13, 8, -0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(11, -4, 7, 0, Math.PI * 2);
  ctx.fill();

  // Sharp hooked crow beak
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(16, -5);
  ctx.lineTo(24, -2);
  ctx.lineTo(16, 1);
  ctx.closePath();
  ctx.fill();

  // Front flapping wing with feather tips
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(-4, 0);
  ctx.quadraticCurveTo(-2, -16 + wingOffset, 10, -14 + wingOffset);
  ctx.lineTo(6, 3);
  ctx.closePath();
  ctx.fill();

  // Mysterious glowing eye
  ctx.fillStyle = '#2DD4BF';
  ctx.beginPath();
  ctx.arc(13, -5, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#CCFBF1';
  ctx.fillRect(13, -6, 1.4, 1.4);

  ctx.restore();
}

export function drawGhostWolfEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: 1 | -1,
  time: number,
  state?: GhostWolfRenderState
) {
  const mode = state?.mode ?? 'patrol';
  const isChasing = mode === 'chase';
  const isWindup = mode === 'windup';

  ctx.save();
  ctx.translate(x + w / 2, y + h);
  ctx.scale(dir, 1);

  if (isWindup) {
    ctx.translate(-1.5, 2);
  }

  const stride =
    mode === 'idle'
      ? 0
      : isWindup
        ? Math.sin(time * 22) * 1.5
        : isChasing
          ? Math.sin(time * 18) * 7.5
          : Math.sin(time * 9) * 5;

  // Translucent misty aura beneath wolf (brighter & wider when chasing)
  const aura = ctx.createRadialGradient(0, -16, 4, 0, -16, isChasing || isWindup ? 38 : 32);
  aura.addColorStop(
    0,
    isChasing || isWindup ? 'rgba(56, 189, 248, 0.42)' : 'rgba(148, 210, 230, 0.28)'
  );
  aura.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.ellipse(0, -16, isChasing || isWindup ? 38 : 32, 21, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = isChasing ? 0.94 : 0.84;

  // Bushy translucent ghost tail
  const tailWave = Math.sin(time * (isChasing ? 11 : 5)) * 3.5;
  ctx.fillStyle = isChasing ? '#E0F2FE' : '#CBD5E1';
  ctx.beginPath();
  ctx.moveTo(-16, -20);
  ctx.quadraticCurveTo(-29, -27 + tailWave, -32, -16 + tailWave);
  ctx.quadraticCurveTo(-24, -12, -14, -15);
  ctx.closePath();
  ctx.fill();

  // Far legs
  ctx.fillStyle = '#94A3B8';
  pxRect(ctx, -14 - stride * 0.7, -13, 5, 13, '#94A3B8');
  pxRect(ctx, 8 + stride * 0.7, -13, 5, 13, '#94A3B8');

  // Pale icy-white / blue-gray wolf body
  ctx.fillStyle = isChasing ? '#F0F9FF' : '#E2E8F0';
  ctx.beginPath();
  ctx.roundRect(-18, -26, 32, 15, 6);
  ctx.fill();

  // Chest fur
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.ellipse(11, -20, 8, 8, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Near legs
  pxRect(ctx, -11 + stride, -13, 5, 13, '#F1F5F9');
  pxRect(ctx, 11 - stride, -13, 5, 13, '#F1F5F9');

  // Wolf head + muzzle + pointed ears (leans slightly forward during chase)
  ctx.save();
  if (isChasing) ctx.translate(2, 1);
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.moveTo(8, -32);
  ctx.lineTo(22, -31);
  ctx.lineTo(28, -25);
  ctx.lineTo(26, -20);
  ctx.lineTo(13, -19);
  ctx.closePath();
  ctx.fill();

  // White fangs visible when winding up or chasing
  if (isChasing || isWindup) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(22, -21);
    ctx.lineTo(23.5, -17.5);
    ctx.lineTo(25, -21);
    ctx.closePath();
    ctx.fill();
  }

  // Pointed ears
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.moveTo(9, -31);
  ctx.lineTo(11, -39);
  ctx.lineTo(15, -31);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.moveTo(13, -31);
  ctx.lineTo(16, -38);
  ctx.lineTo(19, -30);
  ctx.closePath();
  ctx.fill();

  // Glowing cyan ghost eye (glows fiercely on windup/chase)
  ctx.globalAlpha = 1;
  ctx.fillStyle = isChasing || isWindup ? '#38BDF8' : '#2DD4BF';
  ctx.fillRect(16, -28, 4, 2.8);
  ctx.fillStyle = '#ECFEFF';
  ctx.fillRect(17.5, -28, 1.8, 1.8);
  ctx.restore();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 5. HP-REDUCING OBSTACLES (STRICTLY 2: HANTU PUTIH MELAYANG & TANAMAN BERACUN)
// ---------------------------------------------------------------------------
export function drawWhiteGhostObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: 1 | -1,
  time: number,
  state?: WhiteGhostRenderState
) {
  const mode = state?.mode ?? 'hover';
  const chargeRatio = state?.chargeRatio ?? 0;
  ctx.save();
  const cx = x + w / 2;
  const topY = y;
  const botY = topY + h;

  // Classic floating white ghost — NO legs, smooth dome top, undulating wavy bottom skirt
  ctx.globalAlpha = 0.9;
  const bodyGrad = ctx.createLinearGradient(cx, topY, cx, botY);
  bodyGrad.addColorStop(0, '#FFFFFF');
  bodyGrad.addColorStop(0.65, '#E0F2FE');
  bodyGrad.addColorStop(1, 'rgba(186, 230, 253, 0.85)');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.arc(cx, topY + w * 0.46, w * 0.45, Math.PI, 0, false);
  ctx.lineTo(x + w - 2, botY - 5);

  // 3 wavy bottom scallops
  const waveShift = Math.sin(time * (mode === 'windup' ? 11 : 6.5)) * 2.6;
  ctx.quadraticCurveTo(x + w * 0.82, botY + 3 + waveShift, x + w * 0.66, botY - 4 - waveShift * 0.5);
  ctx.quadraticCurveTo(x + w * 0.5, botY - 9 + waveShift, x + w * 0.34, botY - 4 + waveShift * 0.5);
  ctx.quadraticCurveTo(x + w * 0.18, botY + 3 - waveShift, x + 2, botY - 5);
  ctx.closePath();
  ctx.fill();

  // Faint bluish-white outline rim
  ctx.strokeStyle = mode === 'windup' || mode === 'attack' ? 'rgba(125, 211, 252, 0.95)' : 'rgba(203, 213, 225, 0.92)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Small spectral arms gesturing forward when charging/firing
  if (mode === 'windup' || mode === 'attack') {
    ctx.fillStyle = 'rgba(224, 242, 254, 0.88)';
    ctx.beginPath();
    ctx.ellipse(cx + dir * (w * 0.44), topY + h * 0.54, 7, 4, dir * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hollow spooky dark eyes & oval mouth (shifted toward facing dir)
  ctx.globalAlpha = 0.96;
  const eyeShift = dir * 3;
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.ellipse(cx - 5 + eyeShift, topY + 16, 2.9, 3.9, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 5 + eyeShift, topY + 16, 2.9, 3.9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spectral eye glow (bright icy blue when charging/attacking)
  ctx.fillStyle = mode === 'windup' || mode === 'attack' ? '#7DD3FC' : '#5EEAD4';
  ctx.fillRect(cx - 5.8 + eyeShift, topY + 15, 1.6, 1.6);
  ctx.fillRect(cx + 4.2 + eyeShift, topY + 15, 1.6, 1.6);

  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(
    cx + eyeShift,
    topY + 25,
    mode === 'attack' ? 3.4 : 2.6,
    mode === 'attack' ? 4.2 : 3.3,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Charging bluish-purple spectral orb in front of ghost during windup
  if (mode === 'windup' && chargeRatio > 0.05) {
    const orbX = cx + dir * 20;
    const orbY = topY + h * 0.52;
    const r = 4 + chargeRatio * 6;
    const chargeGlow = ctx.createRadialGradient(orbX, orbY, 1, orbX, orbY, r * 2.4);
    chargeGlow.addColorStop(0, 'rgba(238, 242, 255, 0.96)');
    chargeGlow.addColorStop(0.4, 'rgba(168, 85, 247, 0.78)');
    chargeGlow.addColorStop(0.75, 'rgba(99, 102, 241, 0.45)');
    chargeGlow.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = chargeGlow;
    ctx.beginPath();
    ctx.arc(orbX, orbY, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#C4B5FD';
    ctx.beginPath();
    ctx.arc(orbX, orbY, r * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawSpectralEnergyProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number,
  time: number
) {
  ctx.save();
  ctx.translate(x, y);

  // Outer mystical bluish-purple aura (ungu kebiruan dengan cahaya mistis)
  const outerGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
  outerGlow.addColorStop(0, 'rgba(238, 242, 255, 0.95)');
  outerGlow.addColorStop(0.32, 'rgba(167, 139, 250, 0.76)');
  outerGlow.addColorStop(0.65, 'rgba(99, 102, 241, 0.44)');
  outerGlow.addColorStop(0.88, 'rgba(147, 51, 234, 0.18)');
  outerGlow.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = outerGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();

  // Anime-style spectral cloud/wisp tail: round head with tapering downward cloud-like energy tail
  ctx.save();
  const dirX = Math.cos(angleRad);
  const dirY = Math.sin(angleRad);
  // Trail behind motion with subtle downward spectral cloud taper
  const tailAngle = Math.atan2(-dirY * 0.65 + 0.72, -dirX * 0.85);
  ctx.rotate(tailAngle - Math.PI / 2);

  const wiggle = Math.sin(time * 18 + x * 0.08) * 2.4;

  // Outer mystical bluish-purple spectral tail
  ctx.fillStyle = 'rgba(129, 140, 248, 0.68)';
  ctx.beginPath();
  ctx.arc(0, 0, 9.8, Math.PI, 0, false);
  ctx.quadraticCurveTo(9, 8, 4.5 + wiggle * 0.4, 17);
  ctx.quadraticCurveTo(1.5 + wiggle * 0.8, 25, wiggle, 30);
  ctx.quadraticCurveTo(-3 + wiggle * 0.6, 23, -5 + wiggle * 0.3, 16);
  ctx.quadraticCurveTo(-9, 8, -9.8, 0);
  ctx.closePath();
  ctx.fill();

  // Inner luminous violet-blue spectral wisp
  ctx.fillStyle = 'rgba(196, 181, 253, 0.88)';
  ctx.beginPath();
  ctx.arc(0, 0, 7.6, Math.PI, 0, false);
  ctx.quadraticCurveTo(6.5, 6, 3 + wiggle * 0.3, 14);
  ctx.quadraticCurveTo(wiggle * 0.5, 20, wiggle * 0.7, 24);
  ctx.quadraticCurveTo(-2.5 + wiggle * 0.3, 18, -3.5, 13);
  ctx.quadraticCurveTo(-6.5, 6, -7.6, 0);
  ctx.closePath();
  ctx.fill();

  // Small detached trailing mystical cloud puffs near tip
  ctx.fillStyle = 'rgba(165, 180, 252, 0.76)';
  ctx.beginPath();
  ctx.arc(wiggle * 0.9, 33, 2.4, 0, Math.PI * 2);
  ctx.arc(-2 + wiggle * 0.5, 27, 1.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Crisp glowing round bluish-purple spectral orb core
  const coreGrad = ctx.createRadialGradient(-1.5, -1.5, 1, 0, 0, 8.2);
  coreGrad.addColorStop(0, '#FFFFFF');
  coreGrad.addColorStop(0.45, '#DDD6FE');
  coreGrad.addColorStop(0.8, '#818CF8');
  coreGrad.addColorStop(1, '#6366F1');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 7.8, 0, Math.PI * 2);
  ctx.fill();

  // Anime specular highlight dot
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-2.5, -2.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawToxicThornPlantObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();
  const baseY = y + h;
  const cx = x + w / 2;

  // Subtle purple-green poison aura at base
  const glow = ctx.createRadialGradient(cx, baseY - 14, 2, cx, baseY - 14, 26);
  glow.addColorStop(0, 'rgba(168, 85, 247, 0.26)');
  glow.addColorStop(0.65, 'rgba(16, 185, 129, 0.14)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, baseY - 14, 26, 0, Math.PI * 2);
  ctx.fill();

  // Mossy dark root base
  pxRect(ctx, x + 6, baseY - 7, w - 12, 7, '#064E3B');

  // Jagged dark-green thorny stems
  const drawThornStem = (sx: number, topX: number, topY: number, width: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(sx - width / 2, baseY - 3);
    ctx.lineTo(topX, topY);
    ctx.lineTo(sx + width / 2, baseY - 3);
    ctx.closePath();
    ctx.fill();
  };

  drawThornStem(cx - 11, x + 6, y + 10, 11, '#14532D');
  drawThornStem(cx + 11, x + w - 6, y + 12, 11, '#14532D');
  drawThornStem(cx, cx, y + 2, 14, '#166534');

  // Sharp toxic purple thorns protruding outward
  ctx.fillStyle = '#A855F7';
  const thorns = [
    [cx - 8, y + 22, cx - 18, y + 18, cx - 7, y + 27],
    [cx + 8, y + 20, cx + 18, y + 16, cx + 7, y + 25],
    [cx - 4, y + 12, cx - 11, y + 7, cx - 2, y + 16],
    [cx + 4, y + 14, cx + 11, y + 9, cx + 2, y + 18],
  ];
  thorns.forEach(([x1, y1, x2, y2, x3, y3]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.fill();
  });

  // Toxic purple-magenta spore bulb tips
  ctx.fillStyle = '#C084FC';
  ctx.beginPath();
  ctx.arc(cx, y + 4, 3.2, 0, Math.PI * 2);
  ctx.arc(x + 7, y + 11, 2.4, 0, Math.PI * 2);
  ctx.arc(x + w - 7, y + 13, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Rising tiny poison spore specks (purely decorative)
  for (let s = 0; s < 3; s += 1) {
    const prog = (time * 0.7 + s * 0.33 + x * 0.01) % 1;
    const spX = cx + Math.sin(time * 3 + s * 2) * 8;
    const spY = y + 8 - prog * 18;
    ctx.fillStyle = `rgba(192, 132, 252, ${(1 - prog) * 0.65})`;
    ctx.fillRect(Math.round(spX), Math.round(spY), 2, 2);
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 6. NPC — PENJAGA KABUT (HOODED DARK BLUE/BLACK CLOAK + GLOWING LANTERN)
// ---------------------------------------------------------------------------
export function drawFogKeeperNpc(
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
  const bob = reaction === 'pass' ? Math.abs(Math.sin(time * 6)) * -3 : Math.sin(time * 2.2) * 1.5;

  // Ground mist pedestal
  ctx.fillStyle = 'rgba(45, 212, 191, 0.22)';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);

  // Long dark blue-black cloak
  pxRect(ctx, -14, -56, 28, 54, '#0B132B');
  pxRect(ctx, -11, -54, 22, 50, '#162447');
  // Cloak trim & teal rune embroidery
  pxRect(ctx, -12, -8, 24, 4, '#0F766E');
  pxRect(ctx, -3, -52, 6, 44, '#0B132B');
  pxRect(ctx, -1, -48, 2, 36, '#14B8A6');

  // Hooded head
  pxRect(ctx, -12, -78, 24, 24, '#0B132B');
  pxRect(ctx, -10, -76, 20, 20, '#162447');
  // Deep shadow inside hood
  pxRect(ctx, -6, -72, 14, 14, '#030712');

  // Calm glowing teal eyes beneath hood
  ctx.fillStyle = '#5EEAD4';
  ctx.fillRect(0, -67, 3, 2.5);
  ctx.fillRect(5, -67, 3, 2.5);

  // Extended arm holding mystical glowing lantern
  pxRect(ctx, 10, -50, 10, 6, '#162447');
  pxRect(ctx, 17, -64, 3, 38, '#475569'); // crooked staff
  const lx = 22;
  const ly = -52 + Math.sin(time * 3.4) * 1.5;

  // Mystical lantern glow
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 28);
  glow.addColorStop(0, 'rgba(94, 234, 212, 0.65)');
  glow.addColorStop(0.5, 'rgba(20, 184, 166, 0.25)');
  glow.addColorStop(1, 'rgba(20, 184, 166, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lx, ly, 28, 0, Math.PI * 2);
  ctx.fill();

  pxRect(ctx, 18, -62, 6, 2, '#94A3B8');
  pxRect(ctx, 22, -62, 2, 7, '#94A3B8');
  pxRect(ctx, lx - 4, ly - 5, 8, 11, '#0F172A');
  pxRect(ctx, lx - 2, ly - 3, 4, 7, '#CCFBF1');

  ctx.restore();

  // Animated '!' Exclamation Bubble or Rectangular Speech Banner above Penjaga Hutan Aurora
  if (exclaimProgress > 0) {
    const scalePop = Math.min(1.18, 0.7 + Math.sin(exclaimProgress * Math.PI) * 0.5);
    ctx.save();
    ctx.translate(x, y - 112 + bob);
    ctx.scale(scalePop, scalePop);
    pxRect(ctx, -13, -18, 26, 26, '#0F172A');
    pxRect(ctx, -11, -16, 22, 22, '#2DD4BF');
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('!', 0, 1);
    ctx.restore();
  } else {
    drawNpcSpeechBanner(ctx, x, y - 94 + bob, examPassed, nearPlayer, reaction, {
      npcName: 'Penjaga Hutan Aurora',
      nearPrompt: 'PENJAGA HUTAN AURORA [E]',
      passHeadline: 'LUAR BIASA! HUTAN AURORA TERKUAK!',
      passSubtitle: 'Penjaga Hutan Aurora kagum · Lanjutkan ke FINISH!',
      failHeadline: 'JAWABAN BELUM TEPAT!',
      failSubtitle: 'Cahaya aurora menunggu · Coba ujian lagi!',
      accentColor: '#34D399',
    });
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 7. FOREGROUND DRIFTING FOG & FLOATING MYSTICAL LIGHT PARTICLES
// ---------------------------------------------------------------------------
export function drawFogMysteriousOverlay(
  ctx: CanvasRenderingContext2D,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Translucent rolling ground mist (keeps player & obstacles crystal clear)
  const fogGrad = ctx.createLinearGradient(0, logicalHeight - 175, 0, logicalHeight);
  fogGrad.addColorStop(0, 'rgba(153, 246, 228, 0)');
  fogGrad.addColorStop(0.55, 'rgba(148, 197, 200, 0.11)');
  fogGrad.addColorStop(1, 'rgba(15, 38, 44, 0.22)');
  ctx.fillStyle = fogGrad;
  ctx.fillRect(0, logicalHeight - 175, viewWidth, 175);

  // Slowly drifting soft mist puffs
  const drift = (time * 18) % 240;
  ctx.fillStyle = 'rgba(204, 251, 241, 0.08)';
  for (let mx = -240 + drift; mx < viewWidth + 240; mx += 240) {
    ctx.beginPath();
    ctx.ellipse(mx, logicalHeight - 78, 115, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny floating forest mist light wisps (teal & faint violet)
  for (let i = 0; i < 20; i += 1) {
    const px = ((i * 157 + time * (12 + (i % 4) * 4)) % (viewWidth + 40)) - 20;
    const py =
      110 +
      ((i * 67) % Math.max(200, logicalHeight - 180)) +
      Math.sin(time * 1.8 + i * 1.3) * 14;
    const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * 2.7 + i * 2.1));
    ctx.fillStyle =
      i % 4 === 0
        ? `rgba(192, 132, 252, ${alpha})`
        : `rgba(94, 234, 212, ${alpha})`;
    ctx.beginPath();
    ctx.arc(px, py, i % 3 === 0 ? 2.4 : 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 8. SPECIAL OBSTACLE ZONE — ZONA ANOMALI KABUT (LEVEL 9 MISTERI KABUT)
// ---------------------------------------------------------------------------
export function drawFogAnomalyZoneEffect(
  ctx: CanvasRenderingContext2D,
  zone: FogAnomalyZoneRenderState,
  time: number
) {
  const { zoneMinX, zoneMaxX, groundY, safeCeilingY, phase, warningProgress } = zone;
  const spanW = Math.max(40, zoneMaxX - zoneMinX);
  const centerX = zoneMinX + spanW / 2;
  const bandTopY = safeCeilingY;
  const bandH = Math.max(24, groundY - bandTopY);

  ctx.save();

  // Boundary rune totems marking start & end of the anomaly zone
  [zoneMinX, zoneMaxX - 10].forEach((tx) => {
    pxRect(ctx, tx, groundY - 34, 10, 34, '#1E293B');
    pxRect(ctx, tx + 2, groundY - 32, 6, 30, '#334155');
    const runeColor =
      phase === 'active'
        ? '#A855F7'
        : phase === 'warning'
          ? '#FBBF24'
          : '#2DD4BF';
    pxRect(ctx, tx + 3, groundY - 27, 4, 9, runeColor);
  });

  if (phase === 'calm') {
    const shimmer = 0.08 + 0.05 * Math.sin(time * 2.5);
    ctx.fillStyle = `rgba(45, 212, 191, ${shimmer})`;
    ctx.fillRect(zoneMinX + 6, groundY - 12, spanW - 12, 12);
  } else if (phase === 'warning') {
    const pulse = 0.45 + 0.55 * Math.abs(Math.sin(time * 9));
    const warnAlpha = (0.14 + 0.16 * warningProgress) * pulse;
    const warnGrad = ctx.createLinearGradient(0, bandTopY, 0, groundY);
    warnGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
    warnGrad.addColorStop(0.5, `rgba(45, 212, 191, ${warnAlpha * 0.7})`);
    warnGrad.addColorStop(1, `rgba(251, 191, 36, ${warnAlpha + 0.12})`);
    ctx.fillStyle = warnGrad;
    ctx.fillRect(zoneMinX, bandTopY, spanW, bandH);

    // Rising dashed threshold line at safeCeilingY
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.45 + 0.4 * pulse})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(zoneMinX + 6, bandTopY + 4);
    ctx.lineTo(zoneMaxX - 6, bandTopY + 4);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FDE68A';
    ctx.fillText('ANOMALI KABUT AKTIF SEBENTAR LAGI - NAIK PLATFORM', centerX, bandTopY - 8);
  } else {
    // Active surging toxic-spectral fog wave from safeCeilingY down to groundY
    const surgeGrad = ctx.createLinearGradient(0, bandTopY, 0, groundY);
    surgeGrad.addColorStop(0, 'rgba(168, 85, 247, 0.25)');
    surgeGrad.addColorStop(0.45, 'rgba(20, 184, 166, 0.58)');
    surgeGrad.addColorStop(1, 'rgba(88, 28, 135, 0.78)');
    ctx.fillStyle = surgeGrad;
    ctx.fillRect(zoneMinX + 4, bandTopY + 4, spanW - 8, bandH - 4);

    // Top energetic crest line showing safe height clearly
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(zoneMinX + 4, bandTopY + 4);
    ctx.lineTo(zoneMaxX - 4, bandTopY + 4);
    ctx.stroke();

    // Swirling energy mist wisps inside active band
    const count = Math.max(4, Math.floor(spanW / 58));
    for (let i = 0; i < count; i += 1) {
      const wx = zoneMinX + 26 + ((i * 58 + time * 85) % Math.max(40, spanW - 52));
      const wy = bandTopY + 18 + Math.sin(time * 6 + i * 1.9) * 14 + (i % 2) * 18;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(94, 234, 212, 0.45)' : 'rgba(192, 132, 252, 0.48)';
      ctx.beginPath();
      ctx.ellipse(wx, wy, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E9D5FF';
    ctx.fillText('GELOMBANG KABUT ANOMALI', centerX, bandTopY - 8);
  }

  ctx.restore();
}

