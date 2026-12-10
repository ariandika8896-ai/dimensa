import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

// ==================== LEVEL 7: MUSIM DINGIN (DESA SALJU GUNUNG FUJI) ====================
// Screen-fixed Winter Night Sky, Large Moon, Snow-Capped Mt. Fuji, Cold Mist, Falling Snow

export type CrackedIceStage = 'intact' | 'cracking' | 'critical' | 'broken';

export interface CrackedIceRenderState {
  state: CrackedIceStage;
  crackProgress: number; // 0..1
  respawnProgress: number; // 0..1 while broken
}

export type BlizzardPhase = 'calm' | 'warning' | 'active' | 'fade';

export interface SnowFoxRenderState {
  mode: 'patrol' | 'windup' | 'lunge';
}

export interface SnowyOwlRenderState {
  mode: 'hover' | 'windup' | 'swoop' | 'recover';
}

export function drawWinterNightSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Deep dark-blue winter night sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#030816');
  skyGrad.addColorStop(0.28, '#081533');
  skyGrad.addColorStop(0.62, '#102752');
  skyGrad.addColorStop(0.86, '#1B3A6B');
  skyGrad.addColorStop(1, '#244A7E');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Subtle aurora shimmer high in the winter sky
  const auroraAlpha = 0.08 + 0.03 * Math.sin(time * 0.7);
  ctx.fillStyle = `rgba(103, 232, 249, ${auroraAlpha.toFixed(3)})`;
  for (let i = 0; i < 16; i += 1) {
    const ax = Math.round((viewWidth * 0.06) + i * (viewWidth * 0.055));
    const ay = Math.round(42 + Math.sin(i * 0.65 + time * 0.8) * 14);
    pxRect(ctx, ax, ay, Math.ceil(viewWidth * 0.06), 14 + (i % 3) * 6, `rgba(125, 211, 252, ${auroraAlpha.toFixed(3)})`);
  }

  // Crisp twinkling winter stars (screen-fixed)
  for (let i = 0; i < 48; i += 1) {
    const sx = (i * 173 + 29) % Math.max(480, Math.round(viewWidth));
    const sy = 14 + ((i * 59) % 190);
    const twinkle = 0.3 + 0.55 * Math.sin(time * 2.1 + i * 1.3);
    ctx.globalAlpha = Math.max(0.15, twinkle);
    const sz = i % 6 === 0 ? 3 : 2;
    pxRect(ctx, sx, sy, sz, sz, i % 4 === 0 ? '#BAE6FD' : '#F8FAFC');
  }
  ctx.globalAlpha = 1;

  // Large Luminous Winter Full Moon (screen-fixed top-right)
  const moonX = Math.round(Math.max(200, viewWidth * 0.78));
  const moonY = 82;
  const moonR = 46;

  const moonGlow = ctx.createRadialGradient(moonX, moonY, 18, moonX, moonY, 220);
  moonGlow.addColorStop(0, 'rgba(224, 242, 254, 0.55)');
  moonGlow.addColorStop(0.32, 'rgba(186, 230, 253, 0.25)');
  moonGlow.addColorStop(0.68, 'rgba(56, 189, 248, 0.08)');
  moonGlow.addColorStop(1, 'rgba(14, 116, 144, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 220, 0, Math.PI * 2);
  ctx.fill();

  // Blocky pixel moon disc
  const step = 4;
  for (let dy = -moonR; dy <= moonR; dy += step) {
    const halfSpan = Math.floor(Math.sqrt(Math.max(0, moonR * moonR - dy * dy)) / step) * step;
    if (halfSpan <= 0) continue;
    pxRect(ctx, moonX - halfSpan, moonY + dy, halfSpan * 2, step, '#CBD5E1');
    const innerSpan = Math.max(0, halfSpan - 6);
    if (innerSpan > 0 && dy < moonR - 6) {
      pxRect(ctx, moonX - innerSpan, moonY + dy, innerSpan * 2 - 4, step, '#E2E8F0');
    }
    if (dy < 12 && dy > -moonR + 10 && halfSpan > 14) {
      pxRect(ctx, moonX - Math.round(halfSpan * 0.78), moonY + dy, Math.round(halfSpan * 1.15), step, '#F8FAFC');
    }
  }
  // Moon craters
  pxRect(ctx, moonX - 18, moonY - 16, 12, 10, '#94A3B8');
  pxRect(ctx, moonX + 12, moonY - 10, 14, 12, '#94A3B8');
  pxRect(ctx, moonX - 8, moonY + 12, 16, 10, '#94A3B8');
  pxRect(ctx, moonX + 18, moonY + 14, 8, 8, '#CBD5E1');

  // Screen-Fixed Distant Drifting Night Clouds
  for (let i = 0; i < 6; i += 1) {
    const span = viewWidth + 520;
    const rawX = i * 320 - time * 9;
    const cx = ((rawX % span) + span) % span - 220;
    const cy = 60 + (i % 3) * 34;
    ctx.globalAlpha = 0.36;
    pxRect(ctx, cx - 44, cy, 88, 12, '#1E3A5F');
    pxRect(ctx, cx - 28, cy - 10, 56, 10, '#2B4C7E');
  }
  ctx.globalAlpha = 1;

  // ==================== GUNUNG FUJI (SCREEN-FIXED MAIN BACKGROUND LANDMARK) ====================
  // Stays locked to the background layer regardless of character/camera scrolling!
  const fujiCenterX = Math.round(viewWidth * 0.44);
  const fujiBaseY = logicalHeight - 78;
  const fujiPeakY = 128;
  const fujiHeight = fujiBaseY - fujiPeakY;
  const fujiHalfBase = Math.min(340, Math.round(viewWidth * 0.36));

  // Flanking secondary misty mountains
  const drawSidePeak = (cx: number, peakY: number, halfW: number, bodyCol: string, snowCol: string) => {
    const h = fujiBaseY - peakY;
    for (let row = 0; row < h; row += 6) {
      const p = row / h;
      const hw = Math.round((8 + Math.pow(p, 1.08) * halfW) / 4) * 4;
      pxRect(ctx, cx - hw, peakY + row, hw * 2, 6, bodyCol);
      if (p < 0.32) {
        const snowW = Math.max(4, hw - (row > h * 0.2 ? ((row % 12) * 2) : 0));
        pxRect(ctx, cx - snowW, peakY + row, snowW * 2, 6, snowCol);
      }
    }
  };

  drawSidePeak(Math.round(viewWidth * 0.14), 245, 190, '#13284B', '#CBD5E1');
  drawSidePeak(Math.round(viewWidth * 0.88), 255, 185, '#13284B', '#CBD5E1');

  // Main Mount Fuji stepped iconic volcanic silhouette
  for (let row = 0; row < fujiHeight; row += 6) {
    const p = row / fujiHeight;
    // Concave graceful Fuji slope curve
    const slope = Math.pow(p, 1.24);
    const halfW = Math.round((28 + slope * fujiHalfBase) / 4) * 4;
    const y = fujiPeakY + row;

    // Left lit slope & right deep indigo shadow
    pxRect(ctx, fujiCenterX - halfW, y, halfW * 2, 6, '#1E3A66');
    pxRect(ctx, fujiCenterX + 4, y, halfW - 4, 6, '#152B4F');

    // Thick iconic snow-capped summit with jagged snow tongues
    const snowLimit = 0.44 + Math.sin((row * 0.08)) * 0.025;
    if (p < snowLimit) {
      const tongueTrim = p > 0.3 ? Math.abs(Math.round(Math.sin(row * 0.4) * 14)) : 0;
      const snowHalf = Math.max(10, halfW - tongueTrim);
      pxRect(ctx, fujiCenterX - snowHalf, y, snowHalf * 2, 6, '#E0F2FE');
      // Moonlit bright snow edge on right/top
      pxRect(ctx, fujiCenterX - Math.round(snowHalf * 0.2), y, Math.round(snowHalf * 1.1), 6, '#F8FAFC');
      // Subtle icy blue shadow on left snow ridges
      if (snowHalf > 22) {
        pxRect(ctx, fujiCenterX - snowHalf, y, Math.round(snowHalf * 0.38), 6, '#BAE6FD');
      }
    }
  }

  // Flat iconic volcanic crater rim on Mt. Fuji summit
  pxRect(ctx, fujiCenterX - 30, fujiPeakY - 4, 60, 6, '#F8FAFC');
  pxRect(ctx, fujiCenterX - 18, fujiPeakY - 6, 36, 3, '#BAE6FD');

  // Cold mountain mist ribbons slowly drifting around Fuji's base (screen-fixed)
  for (let m = 0; m < 4; m += 1) {
    const mistY = fujiBaseY - 58 + m * 22;
    const shift = Math.sin(time * 0.4 + m * 1.3) * 32;
    ctx.globalAlpha = 0.24 - m * 0.03;
    pxRect(ctx, Math.round(viewWidth * 0.05 + shift), mistY, Math.round(viewWidth * 0.9), 18, '#BAE6FD');
    ctx.globalAlpha = 0.14;
    pxRect(ctx, Math.round(viewWidth * 0.12 - shift * 0.7), mistY - 8, Math.round(viewWidth * 0.76), 12, '#E0F2FE');
  }
  ctx.globalAlpha = 1;

  // Ambient slowly falling winter snow particles in night sky (screen-fixed)
  for (let i = 0; i < 55; i += 1) {
    const speedY = 24 + (i % 4) * 9;
    const swayX = Math.sin(time * 1.1 + i * 0.9) * 18;
    const rawX = (i * 97 + time * (10 + (i % 3) * 4) + swayX);
    const sx = ((rawX % (viewWidth + 40)) + (viewWidth + 40)) % (viewWidth + 40) - 20;
    const sy = ((i * 43 + time * speedY) % (logicalHeight - 40));
    const sz = i % 5 === 0 ? 4 : i % 2 === 0 ? 3 : 2;
    ctx.globalAlpha = i % 3 === 0 ? 0.85 : 0.55;
    pxRect(ctx, Math.round(sx), Math.round(sy), sz, sz, '#F0F9FF');
  }

  ctx.restore();
}

export function drawWinterBackdrop(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Distant snow-covered foothills (screen-fixed horizon layer)
  const hillStep = 28;
  for (let px = -hillStep; px <= viewWidth + hillStep; px += hillStep) {
    const rawY = 382 - Math.sin(px * 0.0048) * 26 - Math.cos(px * 0.0025) * 14;
    const hy = Math.round(rawY / 6) * 6;
    pxRect(ctx, px, hy, hillStep + 1, logicalHeight - hy, '#13284A');
    pxRect(ctx, px, hy, hillStep + 1, 8, '#CBD5E1');
    pxRect(ctx, px, hy, hillStep + 1, 4, '#F1F5F9');
  }

  // Distant dark snowy pine silhouettes along foothills
  for (let i = 0; i < 14; i += 1) {
    const tx = Math.round(i * (viewWidth / 12) + ((i % 2) * 22));
    if (tx < -40 || tx > viewWidth + 40) continue;
    const baseH = Math.round((382 - Math.sin(tx * 0.0048) * 26) / 6) * 6;
    pxRect(ctx, tx - 3, baseH - 12, 6, 14, '#1E293B');
    pxRect(ctx, tx - 12, baseH - 22, 24, 12, '#0F2942');
    pxRect(ctx, tx - 9, baseH - 32, 18, 12, '#163A5C');
    pxRect(ctx, tx - 5, baseH - 40, 10, 10, '#1E4970');
    // Snow caps on distant pines
    pxRect(ctx, tx - 10, baseH - 22, 20, 3, '#E2E8F0');
    pxRect(ctx, tx - 7, baseH - 32, 14, 3, '#F8FAFC');
    pxRect(ctx, tx - 3, baseH - 40, 6, 3, '#FFFFFF');
  }

  // Soft cold ground fog band above main gameplay floor
  const mistPulse = 0.16 + 0.05 * Math.sin(time * 0.9);
  ctx.fillStyle = `rgba(186, 230, 253, ${mistPulse.toFixed(3)})`;
  ctx.fillRect(0, 396, viewWidth, 46);

  ctx.restore();
}

// ==================== COLD WATER POOL (CHASM UNDER CRACKED ICE) ====================
export function drawColdWaterPool(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  // Freezing deep arctic water gradient
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, '#0E7490');
  grad.addColorStop(0.28, '#075985');
  grad.addColorStop(0.7, '#0C4A6E');
  grad.addColorStop(1, '#082F49');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Shimmering icy surface waves
  for (let wx = x; wx < x + w; wx += 14) {
    const waveOffset = Math.round(Math.sin(time * 3.1 + wx * 0.06) * 2);
    pxRect(ctx, wx, y + waveOffset, Math.min(12, x + w - wx), 4, '#67E8F9');
    pxRect(ctx, wx + 2, y + 4 + waveOffset, Math.min(8, x + w - wx), 3, '#38BDF8');
  }

  // Floating small ice chunks drifting on cold water surface
  const chunkCount = Math.max(2, Math.floor(w / 95));
  for (let i = 0; i < chunkCount; i += 1) {
    const cx = x + 18 + i * Math.floor(w / chunkCount) + Math.round(Math.sin(time * 1.4 + i * 2) * 8);
    const cy = y + 6 + (i % 2) * 4;
    if (cx + 22 < x + w) {
      pxRect(ctx, cx, cy, 20, 6, '#E0F2FE');
      pxRect(ctx, cx + 2, cy + 5, 16, 3, '#7DD3FC');
    }
  }

  // Rising cold frost mist wisps
  for (let i = 0; i < Math.max(2, Math.floor(w / 120)); i += 1) {
    const mx = x + 36 + i * 115;
    const rise = ((time * 18 + i * 19) % 24);
    ctx.save();
    ctx.globalAlpha = Math.max(0.08, 0.38 - rise / 65);
    pxRect(ctx, mx, y - 6 - Math.round(rise), 22, 5, '#E0F2FE');
    ctx.restore();
  }
}

// ==================== LEVEL 7 PLATFORMS ====================
export function drawSnowGround(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Frozen earth & slate subsoil
  pxRect(ctx, x, y, w, h, '#1E293B');
  pxRect(ctx, x, y + 14, w, Math.max(0, h - 14), '#0F172A');

  // Stone/frozen soil block seams
  for (let bx = x; bx < x + w; bx += 36) {
    const bw = Math.min(34, x + w - bx);
    pxRect(ctx, bx + 2, y + 20, Math.max(0, bw - 4), 14, '#334155');
    pxRect(ctx, bx + 6, y + 40, Math.max(0, bw - 10), 12, '#1E293B');
  }

  // Thick bright snow blanket on top surface
  pxRect(ctx, x, y, w, 14, '#E0F2FE');
  pxRect(ctx, x, y, w, 8, '#F8FAFC');
  pxRect(ctx, x, y + 12, w, 5, '#93C5FD');

  // Hanging snowdrifts / icicle scalloped edge
  for (let sx = x + 6; sx < x + w - 8; sx += 18) {
    const drop = (sx % 36 === 6) ? 7 : 4;
    pxRect(ctx, sx, y + 14, 8, drop, '#E0F2FE');
    pxRect(ctx, sx + 2, y + 14 + drop, 4, 4, '#BAE6FD');
  }
}

export function drawSnowStonePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Cold carved winter masonry block
  pxRect(ctx, x, y, w, h, '#334155');
  pxRect(ctx, x + 2, y + 4, w - 4, h - 6, '#475569');
  for (let bx = x + 4; bx < x + w - 8; bx += 28) {
    pxRect(ctx, bx, y + 10, Math.min(22, x + w - bx - 4), Math.max(6, h - 14), '#64748B');
  }
  // Thick snow cushion on top
  pxRect(ctx, x - 2, y, w + 4, 8, '#F8FAFC');
  pxRect(ctx, x, y + 6, w, 4, '#BAE6FD');
  // Icicles hanging underneath
  for (let ix = x + 8; ix < x + w - 8; ix += 22) {
    pxRect(ctx, ix, y + h, 4, 6, '#7DD3FC');
    pxRect(ctx, ix + 1, y + h + 6, 2, 4, '#E0F2FE');
  }
}

export function drawSnowBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Frosted East-Asian timber bridge with snow-dusted planks & red-lacquered side rails
  pxRect(ctx, x, y + 4, w, Math.max(8, h - 4), '#451A03');
  for (let px = x; px < x + w; px += 18) {
    const pw = Math.min(15, x + w - px);
    pxRect(ctx, px, y + 4, pw, 10, '#78350F');
    pxRect(ctx, px, y, pw, 5, '#F1F5F9'); // snow cap per plank
  }
  // Low decorative winter railing posts behind
  for (let rx = x + 4; rx < x + w - 6; rx += 46) {
    pxRect(ctx, rx, y - 12, 5, 12, '#991B1B');
    pxRect(ctx, rx - 1, y - 14, 7, 3, '#F8FAFC');
  }
  pxRect(ctx, x, y - 8, w, 3, '#B91C1C');
}

// ==================== OBSTACLE 1: ES RETAK (CRACKED ICE) ====================
export function drawCrackedIcePlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  renderState: CrackedIceRenderState | undefined,
  time: number
) {
  const st = renderState ?? { state: 'intact', crackProgress: 0, respawnProgress: 0 };

  if (st.state === 'broken') {
    // Faint icy shimmer silhouette indicating where the ice platform will reform
    ctx.save();
    ctx.globalAlpha = 0.22 + 0.14 * Math.sin(time * 5);
    pxRect(ctx, x, y, w, h, '#38BDF8');
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return;
  }

  const shakeX =
    st.state === 'critical'
      ? Math.round(Math.sin(time * 52) * 2.5)
      : st.state === 'cracking'
        ? Math.round(Math.sin(time * 28) * 1)
        : 0;
  const shakeY = st.state === 'critical' ? Math.round(Math.cos(time * 44) * 1.5) : 0;

  const dx = x + shakeX;
  const dy = y + shakeY;

  ctx.save();
  // Translucent icy crystal slab
  const baseCol =
    st.state === 'critical'
      ? '#67E8F9'
      : st.state === 'cracking'
        ? '#7DD3FC'
        : '#BAE6FD';
  const midCol =
    st.state === 'critical'
      ? '#0EA5E9'
      : st.state === 'cracking'
        ? '#38BDF8'
        : '#7DD3FC';

  pxRect(ctx, dx, dy, w, h, '#0369A1');
  pxRect(ctx, dx + 1, dy + 1, w - 2, h - 3, midCol);
  pxRect(ctx, dx + 2, dy + 1, w - 4, 6, baseCol);
  pxRect(ctx, dx + 4, dy + 1, w - 8, 3, '#F0F9FF');

  // Diagonal ice facets
  for (let fx = dx + 8; fx < dx + w - 12; fx += 24) {
    pxRect(ctx, fx, dy + 4, 6, h - 7, 'rgba(240, 249, 255, 0.35)');
  }

  // Visible stage-by-stage crack lines
  const crackLevel =
    st.state === 'critical' ? 3 : st.state === 'cracking' ? (st.crackProgress > 0.25 ? 2 : 1) : 0;

  if (crackLevel >= 1) {
    // Stage 1: Initial hairline cracks
    ctx.strokeStyle = '#082F49';
    ctx.lineWidth = 2;
    const midX = dx + Math.round(w * 0.5);
    ctx.beginPath();
    ctx.moveTo(midX - 8, dy + 1);
    ctx.lineTo(midX - 2, dy + 9);
    ctx.lineTo(midX + 6, dy + 14);
    ctx.stroke();
  }

  if (crackLevel >= 2) {
    // Stage 2: Branching fractures spreading across platform
    ctx.strokeStyle = '#041C32';
    ctx.lineWidth = 2.4;
    const leftQ = dx + Math.round(w * 0.28);
    const rightQ = dx + Math.round(w * 0.72);
    ctx.beginPath();
    ctx.moveTo(leftQ, dy + 1);
    ctx.lineTo(leftQ + 8, dy + 10);
    ctx.lineTo(leftQ + 2, dy + h - 2);
    ctx.moveTo(rightQ, dy + 2);
    ctx.lineTo(rightQ - 7, dy + 11);
    ctx.lineTo(rightQ + 5, dy + h - 1);
    ctx.stroke();
  }

  if (crackLevel >= 3) {
    // Stage 3: Critical shattering fissures + bright white/cyan warning flashes
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dx + 10, dy + 4);
    ctx.lineTo(dx + Math.round(w * 0.45), dy + 12);
    ctx.lineTo(dx + Math.round(w * 0.65), dy + 5);
    ctx.lineTo(dx + w - 10, dy + h - 2);
    ctx.stroke();

    // Bright warning crack highlights
    pxRect(ctx, dx + 2, dy, w - 4, 2, time % 0.2 < 0.1 ? '#FEF08A' : '#FFFFFF');
  }

  // Hanging icicles underneath intact/cracking ice
  for (let ix = dx + 10; ix < dx + w - 10; ix += 20) {
    pxRect(ctx, ix, dy + h, 4, 5, '#BAE6FD');
  }

  ctx.restore();
}

// ==================== FOREGROUND / MIDGROUND EAST ASIAN WINTER VILLAGE PROPS ====================
export function drawWinterHouseProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  scale = 1,
  variant = 0,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));
  ctx.scale(scale, scale);

  // Subtle snow mound at foundation
  pxRect(ctx, -74, -8, 148, 10, '#E2E8F0');
  pxRect(ctx, -64, -14, 128, 8, '#1E293B'); // Stone plinth

  const wallCol = variant === 1 ? '#1E3A5F' : '#243447';
  const wallDark = variant === 1 ? '#152842' : '#182433';
  const beamCol = variant === 1 ? '#7F1D1D' : '#5C2D16';

  // Main wooden-and-plaster East Asian wall structure
  pxRect(ctx, -56, -78, 112, 64, wallCol);
  pxRect(ctx, 20, -78, 36, 64, wallDark);

  // Timber columns & horizontal beams
  pxRect(ctx, -56, -78, 6, 64, beamCol);
  pxRect(ctx, -18, -78, 5, 64, beamCol);
  pxRect(ctx, 16, -78, 5, 64, beamCol);
  pxRect(ctx, 50, -78, 6, 64, beamCol);
  pxRect(ctx, -56, -46, 112, 5, beamCol);

  // Warm glowing paper windows (shoji) contrasting against the cold night
  const flicker = 0.88 + 0.12 * Math.sin(time * 4.2 + x * 0.05);
  ctx.fillStyle = `rgba(253, 224, 71, ${flicker.toFixed(2)})`;
  // Left window
  pxRect(ctx, -46, -68, 22, 18, '#F59E0B');
  ctx.fillRect(-44, -66, 18, 14);
  pxRect(ctx, -36, -66, 2, 14, beamCol);
  pxRect(ctx, -44, -60, 18, 2, beamCol);
  // Right window
  pxRect(ctx, 25, -68, 20, 18, '#F59E0B');
  ctx.fillRect(27, -66, 16, 14);
  pxRect(ctx, 34, -66, 2, 14, beamCol);
  // Warm glowing front sliding door
  pxRect(ctx, -11, -40, 22, 26, '#D97706');
  pxRect(ctx, -9, -38, 18, 24, '#FBBF24');
  pxRect(ctx, -1, -38, 2, 24, beamCol);

  // Lower Tiered Curved Traditional Roof + Snow Accumulation
  pxRect(ctx, -72, -88, 144, 12, '#0F172A');
  pxRect(ctx, -78, -84, 12, 6, '#1E293B'); // upturned left eave
  pxRect(ctx, 66, -84, 12, 6, '#1E293B');  // upturned right eave
  // Heavy snow piled on lower roof
  pxRect(ctx, -76, -92, 152, 7, '#E0F2FE');
  pxRect(ctx, -70, -95, 140, 5, '#FFFFFF');

  // Second story upper room (pagoda/castle-house silhouette)
  pxRect(ctx, -38, -124, 76, 30, wallCol);
  pxRect(ctx, 12, -124, 26, 30, wallDark);
  pxRect(ctx, -38, -124, 5, 30, beamCol);
  pxRect(ctx, 33, -124, 5, 30, beamCol);
  // Upper warm lit window
  pxRect(ctx, -14, -116, 28, 16, '#F59E0B');
  pxRect(ctx, -12, -114, 24, 12, '#FEF08A');
  pxRect(ctx, -1, -114, 2, 12, beamCol);

  // Upper Curved Tiered Roof + Thick Snow Pile
  pxRect(ctx, -56, -134, 112, 12, '#0F172A');
  pxRect(ctx, -62, -130, 10, 6, '#1E293B');
  pxRect(ctx, 52, -130, 10, 6, '#1E293B');
  pxRect(ctx, -42, -144, 84, 10, '#1E293B');
  pxRect(ctx, -26, -152, 52, 8, '#334155');
  // Thick snow accumulation on top roof
  pxRect(ctx, -60, -138, 120, 6, '#BAE6FD');
  pxRect(ctx, -46, -148, 92, 6, '#E0F2FE');
  pxRect(ctx, -30, -156, 60, 6, '#FFFFFF');
  // Roof finial & snow cap
  pxRect(ctx, -3, -166, 6, 10, '#FBBF24');
  pxRect(ctx, -4, -168, 8, 3, '#FFFFFF');

  // Hanging red paper lantern by front eaves
  pxRect(ctx, -24, -78, 2, 6, '#0F172A');
  pxRect(ctx, -27, -72, 8, 10, '#DC2626');
  pxRect(ctx, -25, -70, 4, 6, '#FDE047');

  ctx.restore();
}

export function drawWinterShelterProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  w: number,
  h: number,
  blizzardActive: boolean,
  time: number
) {
  ctx.save();
  // Sturdy Stone & Timber Wind-Shelter Pavilion (clearly reads as safe cover from Badai Salju)
  const topY = groundY - h;

  // Glow aura when blizzard is warning/active so player spots shelter quickly
  if (blizzardActive) {
    const pulse = 0.25 + 0.15 * Math.sin(time * 6);
    ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(2)})`;
    ctx.fillRect(x - 6, topY - 8, w + 12, h + 10);
  }

  // Thick carved stone wind-break left & back wall
  pxRect(ctx, x, topY + 18, 18, h - 18, '#334155');
  pxRect(ctx, x + 2, topY + 20, 12, h - 22, '#475569');
  // Back wall slats
  pxRect(ctx, x + 16, topY + 22, w - 24, h - 22, 'rgba(30, 41, 59, 0.82)');
  pxRect(ctx, x + w - 12, topY + 18, 8, h - 18, '#78350F');

  // Warm brazier / lantern inside shelter
  pxRect(ctx, x + Math.round(w * 0.5) - 6, groundY - 16, 12, 16, '#475569');
  pxRect(ctx, x + Math.round(w * 0.5) - 4, groundY - 22, 8, 8, '#F59E0B');
  pxRect(ctx, x + Math.round(w * 0.5) - 2, groundY - 24, 4, 5, '#FEF08A');

  // Curved shelter roof covered in thick snow
  pxRect(ctx, x - 10, topY + 8, w + 20, 12, '#0F172A');
  pxRect(ctx, x - 6, topY + 2, w + 12, 8, '#E0F2FE');
  pxRect(ctx, x, topY - 2, w, 6, '#FFFFFF');

  // Clear "BERLINDUNG" badge sign on roof fascia
  pxRect(ctx, x + Math.round(w / 2) - 34, topY + 14, 68, 14, '#0EA5E9');
  pxRect(ctx, x + Math.round(w / 2) - 32, topY + 16, 64, 10, '#0F172A');
  ctx.fillStyle = '#E0F2FE';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('BERLINDUNG', x + Math.round(w / 2), topY + 24);

  ctx.restore();
}

export function drawSnowCastleProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));
  ctx.scale(scale, scale);

  // Grand stone rampart base (Japanese tenshu / winter castle keep)
  pxRect(ctx, -155, -72, 310, 72, '#1E293B');
  pxRect(ctx, -145, -66, 290, 66, '#334155');
  for (let sx = -140; sx < 130; sx += 26) {
    pxRect(ctx, sx, -60, 20, 16, '#475569');
    pxRect(ctx, sx + 10, -38, 20, 16, '#3F4E63');
  }
  // Snow drifts along castle walls
  pxRect(ctx, -162, -78, 324, 8, '#E0F2FE');
  pxRect(ctx, -156, -80, 312, 4, '#FFFFFF');

  // Grand arched castle gatehouse
  pxRect(ctx, -36, -64, 72, 64, '#0F172A');
  pxRect(ctx, -28, -56, 56, 56, '#090E1A');
  pxRect(ctx, -40, -68, 80, 8, '#7C2D12');

  // Tier 1 Castle Main Keep
  pxRect(ctx, -110, -154, 220, 76, '#E2E8F0');
  pxRect(ctx, 20, -154, 90, 76, '#CBD5E1');
  pxRect(ctx, -110, -154, 8, 76, '#334155');
  pxRect(ctx, 102, -154, 8, 76, '#1E293B');
  // Glowing castle windows
  const glow = 0.85 + 0.15 * Math.sin(time * 3);
  ctx.fillStyle = `rgba(253, 224, 71, ${glow.toFixed(2)})`;
  [-78, -36, 12, 54].forEach((wx) => {
    pxRect(ctx, wx, -132, 20, 26, '#D97706');
    ctx.fillRect(wx + 3, -129, 14, 20);
  });

  // Tier 1 Curved Snowy Castle Roof
  pxRect(ctx, -138, -170, 276, 18, '#0F172A');
  pxRect(ctx, -148, -164, 16, 10, '#1E293B');
  pxRect(ctx, 132, -164, 16, 10, '#1E293B');
  pxRect(ctx, -144, -176, 288, 9, '#BAE6FD');
  pxRect(ctx, -136, -180, 272, 6, '#FFFFFF');

  // Tier 2 Castle Keep
  pxRect(ctx, -78, -234, 156, 56, '#E2E8F0');
  pxRect(ctx, 14, -234, 64, 56, '#CBD5E1');
  [-48, -8, 32].forEach((wx) => {
    pxRect(ctx, wx, -214, 16, 20, '#D97706');
    ctx.fillRect(wx + 2, -212, 12, 16);
  });

  // Tier 2 Curved Snowy Roof
  pxRect(ctx, -104, -248, 208, 16, '#0F172A');
  pxRect(ctx, -112, -243, 12, 8, '#1E293B');
  pxRect(ctx, 100, -243, 12, 8, '#1E293B');
  pxRect(ctx, -108, -254, 216, 8, '#BAE6FD');
  pxRect(ctx, -100, -258, 200, 6, '#FFFFFF');

  // Tier 3 Top Keep Spire
  pxRect(ctx, -46, -296, 92, 40, '#F1F5F9');
  pxRect(ctx, -10, -284, 20, 18, '#F59E0B');
  pxRect(ctx, -7, -281, 14, 12, '#FEF08A');

  // Top Spire Roof + Golden Winter Finials (Shachihoko)
  pxRect(ctx, -68, -310, 136, 16, '#0F172A');
  pxRect(ctx, -48, -322, 96, 12, '#1E293B');
  pxRect(ctx, -24, -332, 48, 10, '#334155');
  pxRect(ctx, -72, -316, 144, 7, '#E0F2FE');
  pxRect(ctx, -52, -327, 104, 6, '#FFFFFF');
  pxRect(ctx, -28, -336, 56, 5, '#FFFFFF');
  // Golden roof ornaments
  pxRect(ctx, -24, -350, 8, 14, '#FACC15');
  pxRect(ctx, 16, -350, 8, 14, '#FACC15');
  pxRect(ctx, -4, -356, 8, 20, '#FDE047');

  ctx.restore();
}

export function drawSnowPineProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  scale = 1,
  variant = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));
  ctx.scale(scale, scale);

  pxRect(ctx, -6, -26, 12, 26, '#451A03');
  pxRect(ctx, -2, -26, 5, 26, '#78350F');

  const green = variant === 1 ? '#0F3D3E' : '#113F36';
  const tiers = [
    { y: -42, w: 54, h: 20 },
    { y: -64, w: 42, h: 20 },
    { y: -84, w: 30, h: 18 },
    { y: -100, w: 18, h: 14 },
  ];
  tiers.forEach((t) => {
    pxRect(ctx, -t.w / 2, t.y, t.w, t.h, green);
    pxRect(ctx, -t.w / 2 + 2, t.y, t.w - 4, 6, '#E0F2FE');
    pxRect(ctx, -t.w / 2 + 6, t.y - 2, t.w - 12, 4, '#FFFFFF');
  });

  ctx.restore();
}

export function drawSnowLanternProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time = 0
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Traditional Japanese stone snow lantern (Yukimi-doro / Ishidoro)
  pxRect(ctx, -10, -8, 20, 8, '#475569');
  pxRect(ctx, -4, -36, 8, 28, '#64748B');
  pxRect(ctx, -9, -40, 18, 4, '#475569');
  // Glowing warm paper chamber
  const glow = 0.8 + 0.2 * Math.sin(time * 5 + x);
  pxRect(ctx, -7, -54, 14, 14, '#334155');
  ctx.fillStyle = `rgba(253, 224, 71, ${glow.toFixed(2)})`;
  ctx.fillRect(-5, -52, 10, 10);
  // Roof cap covered in snow
  pxRect(ctx, -14, -60, 28, 6, '#334155');
  pxRect(ctx, -15, -64, 30, 5, '#E0F2FE');
  pxRect(ctx, -11, -67, 22, 4, '#FFFFFF');

  ctx.restore();
}

// ==================== OBSTACLE 2: BOLA SALJU MENGGELINDING (ROLLING SNOWBALL) ====================
export function drawRollingSnowball(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotationRad: number,
  dir: -1 | 1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Trailing snow puff behind direction of travel
  pxRect(ctx, -dir * (radius + 6), radius - 8, 10, 6, 'rgba(224, 242, 254, 0.7)');
  pxRect(ctx, -dir * (radius + 14), radius - 4, 8, 4, 'rgba(186, 230, 253, 0.5)');

  ctx.rotate(rotationRad);

  // Pixelated circular snowball
  const step = 4;
  for (let dy = -radius; dy <= radius; dy += step) {
    const hw = Math.floor(Math.sqrt(Math.max(0, radius * radius - dy * dy)) / step) * step;
    if (hw <= 0) continue;
    pxRect(ctx, -hw, dy, hw * 2, step, '#BAE6FD');
    const inner = Math.max(0, hw - 4);
    if (inner > 0) {
      pxRect(ctx, -inner, dy, inner * 2, step, dy < 2 ? '#FFFFFF' : '#E0F2FE');
    }
  }

  // Rotating packed-snow texture ridges so rolling motion is super clear!
  pxRect(ctx, -Math.round(radius * 0.45), -Math.round(radius * 0.45), 8, 6, '#93C5FD');
  pxRect(ctx, Math.round(radius * 0.15), -Math.round(radius * 0.25), 7, 7, '#7DD3FC');
  pxRect(ctx, -Math.round(radius * 0.2), Math.round(radius * 0.22), 9, 6, '#93C5FD');
  pxRect(ctx, -4, -4, 8, 8, '#CBD5E1');

  ctx.restore();
}

// ==================== OBSTACLE 3: BADAI SALJU (BLIZZARD) ====================
export function drawBlizzardWorldEffect(
  ctx: CanvasRenderingContext2D,
  blizzard: {
    phase: BlizzardPhase;
    zoneMinX: number;
    zoneMaxX: number;
    groundY: number;
    shelters: { id: string; x: number; y: number; w: number; h: number }[];
  },
  time: number
) {
  if (blizzard.phase === 'calm') return;

  const isWarning = blizzard.phase === 'warning';
  const isActive = blizzard.phase === 'active';
  const alphaBase = isActive ? 0.85 : isWarning ? 0.35 : 0.35;

  ctx.save();
  // Subtle icy mist tint over the blizzard zone
  ctx.fillStyle = isActive
    ? 'rgba(186, 230, 253, 0.16)'
    : 'rgba(125, 211, 252, 0.08)';
  ctx.fillRect(
    blizzard.zoneMinX,
    0,
    blizzard.zoneMaxX - blizzard.zoneMinX,
    blizzard.groundY
  );

  // Fast directional snow-wind streaks pushing LEFTWARD across blizzard zone
  const streakCount = isActive ? 48 : 18;
  const speed = isActive ? 540 : 210;
  const span = blizzard.zoneMaxX - blizzard.zoneMinX;
  for (let i = 0; i < streakCount; i += 1) {
    const rawX = (i * 73 - time * speed) % span;
    const sx = blizzard.zoneMinX + (rawX < 0 ? rawX + span : rawX);
    const sy = 40 + ((i * 53) % (blizzard.groundY - 56)) + Math.sin(time * 5 + i) * 6;
    const len = isActive ? 22 + (i % 3) * 10 : 12;
    ctx.globalAlpha = alphaBase * (0.55 + (i % 3) * 0.15);
    pxRect(ctx, Math.round(sx), Math.round(sy), len, isActive ? 3 : 2, '#E0F2FE');
    pxRect(ctx, Math.round(sx + 2), Math.round(sy + 4), 4, 4, '#FFFFFF');
  }
  ctx.restore();
}

export function drawBlizzardScreenOverlay(
  ctx: CanvasRenderingContext2D,
  viewWidth: number,
  logicalHeight: number,
  phase: BlizzardPhase,
  inBlizzardZone: boolean,
  inShelter: boolean,
  time: number
) {
  if (phase === 'calm' || !inBlizzardZone) return;

  ctx.save();
  const isWarning = phase === 'warning';
  const isActive = phase === 'active';

  // Screen-space cold icy edges & blowing snow flakes
  const edgeAlpha = isActive ? (inShelter ? 0.12 : 0.3) : 0.12;
  ctx.fillStyle = `rgba(186, 230, 253, ${edgeAlpha.toFixed(2)})`;
  ctx.fillRect(0, 0, viewWidth, 14);
  ctx.fillRect(0, logicalHeight - 14, viewWidth, 14);

  if (isActive && !inShelter) {
    for (let i = 0; i < 36; i += 1) {
      const rawX = (i * 119 - time * 680) % (viewWidth + 80);
      const sx = rawX < 0 ? rawX + viewWidth + 80 : rawX;
      const sy = ((i * 47 + time * 120) % logicalHeight);
      ctx.globalAlpha = 0.55;
      pxRect(ctx, Math.round(sx), Math.round(sy), 14, 3, '#F8FAFC');
    }
  }

  // Clear diegetic status banner inside the blizzard zone
  ctx.globalAlpha = 0.94;
  const pillW = 310;
  const pillX = Math.round(viewWidth / 2 - pillW / 2);
  const pillY = 62;
  pxRect(ctx, pillX, pillY, pillW, 28, '#0F172A');
  pxRect(
    ctx,
    pillX + 2,
    pillY + 2,
    pillW - 4,
    24,
    inShelter ? '#064E3B' : isActive ? '#0C4A6E' : '#1E293B'
  );
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = inShelter ? '#6EE7B7' : isWarning ? '#FDE047' : '#BAE6FD';
  const label = inShelter
    ? 'TERLINDUNG DI SHELTER SALJU'
    : isWarning
      ? 'PERINGATAN: BADAI SALJU MENDEKAT!'
      : 'BADAI SALJU! TAHAN ARAH / CARI SHELTER';
  ctx.fillText(label, viewWidth / 2, pillY + 18);

  ctx.restore();
}

// ==================== ENEMY 1: RUBAH SALJU (SNOW FOX) ====================
export function drawSnowFoxEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: number,
  time: number,
  renderState: SnowFoxRenderState = { mode: 'patrol' }
) {
  ctx.save();
  const cx = Math.round(x + w / 2);
  const bottomY = Math.round(y + h);
  ctx.translate(cx, bottomY);
  if (dir < 0) ctx.scale(-1, 1);

  const isLunge = renderState.mode === 'lunge';
  const isWindup = renderState.mode === 'windup';
  const stride = Math.sin(time * (isLunge ? 22 : 11)) * (isLunge ? 6 : 4);
  const bob = isWindup ? 3 : Math.abs(Math.sin(time * (isLunge ? 22 : 11))) * -2;

  // Bushy white-tipped snow fox tail
  pxRect(ctx, -26, -18 + Math.round(bob), 16, 9, '#E2E8F0');
  pxRect(ctx, -30, -21 + Math.round(bob), 9, 8, '#FFFFFF');
  pxRect(ctx, -22, -16 + Math.round(bob), 8, 5, '#CBD5E1');

  // Four swift dark-pawed legs
  pxRect(ctx, -12 + Math.round(stride), -8, 5, 8, '#CBD5E1');
  pxRect(ctx, -12 + Math.round(stride), -3, 5, 3, '#334155');
  pxRect(ctx, 7 - Math.round(stride), -8, 5, 8, '#CBD5E1');
  pxRect(ctx, 7 - Math.round(stride), -3, 5, 3, '#334155');

  // Sleek white snow-fox body
  pxRect(ctx, -15, -22 + Math.round(bob), 28, 14, '#F8FAFC');
  pxRect(ctx, -12, -20 + Math.round(bob), 20, 6, '#FFFFFF');
  pxRect(ctx, -13, -12 + Math.round(bob), 24, 4, '#BAE6FD'); // cold frost belly shading

  // Head + pointed snout
  pxRect(ctx, 5, -30 + Math.round(bob), 16, 14, '#F8FAFC');
  pxRect(ctx, 18, -24 + Math.round(bob), 9, 7, '#FFFFFF'); // snout
  pxRect(ctx, 25, -24 + Math.round(bob), 3, 3, '#0F172A'); // nose

  // Tall pointed fox ears (white outer, slate-cyan inner)
  pxRect(ctx, 5, -39 + Math.round(bob), 5, 9, '#E2E8F0');
  pxRect(ctx, 6, -37 + Math.round(bob), 3, 5, '#475569');
  pxRect(ctx, 13, -39 + Math.round(bob), 5, 9, '#FFFFFF');
  pxRect(ctx, 14, -37 + Math.round(bob), 3, 5, '#475569');

  // Sharp glowing predator eyes
  pxRect(ctx, 15, -27 + Math.round(bob), 4, 3, isLunge ? '#EF4444' : '#0284C7');
  pxRect(ctx, 17, -27 + Math.round(bob), 2, 2, '#BAE6FD');

  // Windup alert exclamation indicator
  if (isWindup) {
    pxRect(ctx, 9, -51, 4, 8, '#FACC15');
    pxRect(ctx, 9, -41, 4, 3, '#FACC15');
  }

  ctx.restore();
}

// ==================== ENEMY 2: BURUNG HANTU SALJU (SNOWY OWL) ====================
export function drawSnowyOwlEnemy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dir: number,
  time: number,
  renderState: SnowyOwlRenderState = { mode: 'hover' }
) {
  ctx.save();
  const cx = Math.round(x + w / 2);
  const cy = Math.round(y + h / 2);
  ctx.translate(cx, cy);
  if (dir < 0) ctx.scale(-1, 1);

  const isSwoop = renderState.mode === 'swoop';
  const flap = Math.sin(time * (isSwoop ? 18 : 11));
  const wingY = Math.round(flap * 10);

  // Large flapping snowy owl wings (back & front)
  // Left/rear wing
  pxRect(ctx, -26, -6 + wingY, 18, 8, '#E2E8F0');
  pxRect(ctx, -30, -4 + wingY, 10, 6, '#FFFFFF');
  pxRect(ctx, -22, -2 + wingY, 10, 3, '#64748B'); // wing bar speckles

  // Right/front wing
  pxRect(ctx, 8, -6 - wingY, 18, 8, '#F8FAFC');
  pxRect(ctx, 20, -4 - wingY, 10, 6, '#FFFFFF');
  pxRect(ctx, 12, -2 - wingY, 10, 3, '#64748B');

  // Plump white feathered body with dark winter speckles
  pxRect(ctx, -11, -10, 22, 24, '#F8FAFC');
  pxRect(ctx, -9, -4, 18, 16, '#E2E8F0');
  pxRect(ctx, -7, 0, 4, 3, '#475569');
  pxRect(ctx, 3, 2, 4, 3, '#475569');
  pxRect(ctx, -2, 7, 4, 3, '#475569');

  // Rounded owl head & facial disc
  pxRect(ctx, -10, -20, 20, 14, '#FFFFFF');
  pxRect(ctx, -8, -17, 16, 9, '#F1F5F9');

  // Sharp golden-amber owl eyes & dark beak
  pxRect(ctx, -6, -15, 5, 4, '#FACC15');
  pxRect(ctx, -4, -14, 2, 2, '#0F172A');
  pxRect(ctx, 2, -15, 5, 4, '#FACC15');
  pxRect(ctx, 4, -14, 2, 2, '#0F172A');
  pxRect(ctx, -1, -11, 4, 4, '#334155'); // hooked beak

  // Sharp talons tucked or extended in swoop
  pxRect(ctx, -6, 14, 4, isSwoop ? 7 : 4, '#475569');
  pxRect(ctx, 2, 14, 4, isSwoop ? 7 : 4, '#475569');

  ctx.restore();
}

// ==================== FINAL NPC: BONEKA SALJU (SNOWMAN GUARDIAN) ====================
export function drawSnowmanNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  nearNpc: boolean,
  examPassed: boolean,
  reaction: NpcReactionState,
  facing: -1 | 1,
  exclaimProgress: number
) {
  ctx.save();
  const cx = Math.round(x);
  const baseY = Math.round(groundY);
  const bob = reaction === 'pass' ? Math.abs(Math.sin(time * 9)) * -4 : Math.sin(time * 2.2) * 1.5;

  // Mystical frosty aura beneath Boneka Salju
  const auraAlpha = 0.2 + 0.08 * Math.sin(time * 3);
  ctx.fillStyle = `rgba(56, 189, 248, ${auraAlpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 2, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(cx, baseY + Math.round(bob));
  if (facing > 0) ctx.scale(-1, 1); // Default faces left (-1) toward incoming hero

  // Bottom large snowball
  pxRect(ctx, -24, -36, 48, 36, '#CBD5E1');
  pxRect(ctx, -20, -34, 40, 32, '#E2E8F0');
  pxRect(ctx, -16, -32, 28, 24, '#F8FAFC');

  // Middle torso snowball
  pxRect(ctx, -19, -68, 38, 34, '#CBD5E1');
  pxRect(ctx, -16, -66, 32, 30, '#F1F5F9');
  pxRect(ctx, -13, -64, 22, 22, '#FFFFFF');
  // Coal buttons
  pxRect(ctx, -6, -56, 4, 4, '#1E293B');
  pxRect(ctx, -6, -46, 4, 4, '#1E293B');
  pxRect(ctx, -6, -24, 4, 4, '#1E293B');

  // Twig arms (left raised slightly as stern guardian gesture)
  pxRect(ctx, -36, -60, 18, 4, '#5C2D16');
  pxRect(ctx, -40, -66, 6, 8, '#5C2D16');
  pxRect(ctx, 18, -56, 16, 4, '#5C2D16');
  pxRect(ctx, 32, -62, 5, 7, '#5C2D16');

  // Warm crimson & gold winter scarf wrapped around neck with fluttering tail
  pxRect(ctx, -18, -72, 36, 9, '#B91C1C');
  pxRect(ctx, -16, -70, 32, 4, '#EF4444');
  pxRect(ctx, -10, -72, 6, 9, '#FBBF24'); // stripe
  // Fluttering scarf tail
  const scarfWave = Math.round(Math.sin(time * 4.5) * 3);
  pxRect(ctx, 12, -66, 8, 22 + scarfWave, '#DC2626');
  pxRect(ctx, 13, -46 + scarfWave, 6, 4, '#FBBF24');

  // Head snowball (larger & taller than hero)
  pxRect(ctx, -15, -100, 30, 29, '#CBD5E1');
  pxRect(ctx, -13, -98, 26, 25, '#F8FAFC');
  pxRect(ctx, -11, -96, 20, 20, '#FFFFFF');

  // Mystical glowing ice-blue eyes (slightly stern & friendly)
  pxRect(ctx, -9, -90, 5, 5, '#0284C7');
  pxRect(ctx, -8, -89, 3, 3, '#67E8F9');
  pxRect(ctx, 2, -90, 5, 5, '#0284C7');
  pxRect(ctx, 3, -89, 3, 3, '#67E8F9');
  // Slight furrowed brow for serious guardian expression
  pxRect(ctx, -10, -93, 6, 2, '#64748B');
  pxRect(ctx, 1, -93, 6, 2, '#64748B');

  // Bright orange pixel carrot nose pointing toward hero
  pxRect(ctx, -12, -84, 11, 4, '#EA580C');
  pxRect(ctx, -16, -83, 6, 3, '#F97316');

  // Coal smile dots
  pxRect(ctx, -7, -77, 3, 2, '#1E293B');
  pxRect(ctx, -3, -76, 4, 2, '#1E293B');
  pxRect(ctx, 2, -77, 3, 2, '#1E293B');

  // Cozy knitted winter beanie hat with white snow pom-pom
  pxRect(ctx, -17, -106, 34, 7, '#1D4ED8');
  pxRect(ctx, -14, -118, 28, 12, '#1E40AF');
  pxRect(ctx, -14, -112, 28, 3, '#E0F2FE'); // snowflake band
  pxRect(ctx, -5, -125, 10, 7, '#FFFFFF');  // pom-pom

  ctx.restore();

  // Status indicator / Rectangular Speech Banner above Boneka Salju
  if (exclaimProgress > 0) {
    ctx.save();
    const indY = baseY - 144 + Math.round(Math.sin(time * 4) * 3);
    const scalePop = 1 + Math.sin(exclaimProgress * Math.PI) * 0.25;
    ctx.translate(cx, indY + 10);
    ctx.scale(scalePop, scalePop);
    pxRect(ctx, -12, -10, 24, 20, '#0F172A');
    pxRect(ctx, -10, -8, 20, 16, '#38BDF8');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('!', 0, 5);
    ctx.restore();
  } else {
    drawNpcSpeechBanner(
      ctx,
      cx,
      baseY - 134 + Math.round(bob),
      examPassed,
      nearNpc,
      reaction,
      {
        npcName: 'Boneka Salju',
        nearPrompt: 'BONEKA SALJU [E]',
        passHeadline: 'LUAR BIASA! KAMU BERHASIL MENANG!',
        passSubtitle: 'Boneka Salju tersenyum · Terus melaju ke FINISH!',
        accentColor: '#38BDF8',
      }
    );
  }
}
