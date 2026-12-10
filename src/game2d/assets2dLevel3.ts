import { drawNpcSpeechBanner, pxRect } from './assets2d';
import { NpcReactionState } from './renderer2d';

// ==================== LEVEL 3: TOXIC STORM SKY & ANIMATED ACID RAIN ====================

export function drawToxicForestSky(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Overcast toxic twilight sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  skyGrad.addColorStop(0, '#050B0E');
  skyGrad.addColorStop(0.32, '#0B1D1B');
  skyGrad.addColorStop(0.68, '#122E24');
  skyGrad.addColorStop(1, '#1A452C');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewWidth, logicalHeight);

  // Screen-fixed toxic moon/halo behind storm clouds
  const moonX = Math.round(Math.max(160, viewWidth * 0.78));
  const moonY = 76;
  const moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 130);
  moonGlow.addColorStop(0, 'rgba(190, 242, 100, 0.36)');
  moonGlow.addColorStop(0.45, 'rgba(74, 222, 128, 0.14)');
  moonGlow.addColorStop(1, 'rgba(22, 163, 74, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
  ctx.fill();

  pxRect(ctx, moonX - 18, moonY - 14, 36, 28, '#86EFAC');
  pxRect(ctx, moonX - 14, moonY - 18, 28, 36, '#86EFAC');
  pxRect(ctx, moonX - 12, moonY - 12, 24, 24, '#D9F99D');

  // Dark storm clouds drifting steadily via animation time only (independent of camera)
  for (let i = 0; i < 8; i += 1) {
    const span = viewWidth + 460;
    const rawX = i * 285 - time * 12;
    const cx = ((rawX % span) + span) % span - 180;
    const cy = 42 + (i % 3) * 22;
    drawDarkStormCloud(ctx, cx, cy, 0.85 + (i % 2) * 0.14, 0.88);
  }
  for (let i = 0; i < 6; i += 1) {
    const span = viewWidth + 520;
    const rawX = i * 350 - time * 20;
    const cx = ((rawX % span) + span) % span - 220;
    const cy = 86 + ((i * 31) % 52);
    drawDarkStormCloud(ctx, cx, cy, 1.05 + (i % 2) * 0.18, 0.92);
  }

  ctx.restore();
}

function drawDarkStormCloud(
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
  pxRect(ctx, -2 * p, p, 18 * p, 2 * p, '#0F172A');
  pxRect(ctx, -3 * p, -p, 20 * p, 2 * p, '#1E293B');
  pxRect(ctx, -2 * p, -2 * p, 18 * p, 2 * p, '#334155');
  pxRect(ctx, 0, -4 * p, 6 * p, 2 * p, '#334155');
  pxRect(ctx, 5 * p, -5 * p, 7 * p, 3 * p, '#475569');
  pxRect(ctx, 11 * p, -3 * p, 4 * p, 2 * p, '#334155');
  // Subtle toxic green under-reflection from acid below
  pxRect(ctx, -p, 2 * p, 15 * p, 2, '#166534');
  ctx.restore();
}

export function drawToxicForestParallax(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();

  // Layer 1: Static far toxic purple-charcoal canopy ridges & dead twisted spires
  const farStep = 36;
  const farStart = -1;
  const farEnd = Math.ceil(viewWidth / farStep) + 2;
  for (let i = farStart; i <= farEnd; i += 1) {
    const sx = Math.round(i * farStep);
    const wave = Math.sin(i * 0.31) * 38 + Math.cos(i * 0.62) * 20;
    const topY = Math.round((235 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, farStep + 1, logicalHeight - topY, '#1E1B4B');
    pxRect(ctx, sx, topY, farStep + 1, 7, '#3B0764');

    if (Math.abs(i) % 4 === 1) {
      // Distant giant polluted tree silhouette
      pxRect(ctx, sx + 10, topY - 46, 12, 48, '#17153B');
      pxRect(ctx, sx - 6, topY - 72, 44, 28, '#2E1065');
      pxRect(ctx, sx + 2, topY - 84, 28, 16, '#3B0764');
    }
  }

  // Layer 2: Static polluted forest trees (dark green, dark purple, dry branches & swaying vines)
  const treeSpan = 190;
  const tStart = -1;
  const tEnd = Math.ceil(viewWidth / treeSpan) + 2;
  for (let i = tStart; i <= tEnd; i += 1) {
    const tx = Math.round(i * treeSpan + ((Math.abs(i * 37) % 5) - 2) * 14);
    const hVar = (Math.abs(i * 23) % 4) * 20;
    const trunkTop = 188 + hVar;
    const isPurple = Math.abs(i) % 3 === 1;

    // Gnarled dark trunk
    pxRect(ctx, tx - 14, trunkTop, 28, logicalHeight - trunkTop, '#1C1917');
    pxRect(ctx, tx - 10, trunkTop, 8, logicalHeight - trunkTop, '#292524');
    // Dry crooked branches
    pxRect(ctx, tx - 38, trunkTop + 34, 26, 8, '#1C1917');
    pxRect(ctx, tx + 12, trunkTop + 20, 30, 8, '#1C1917');
    pxRect(ctx, tx + 34, trunkTop + 8, 8, 16, '#292524');

    // Canopy clusters (dark toxic green or dark polluted violet)
    const darkC = isPurple ? '#2E1065' : '#052E16';
    const midC = isPurple ? '#4C1D95' : '#14532D';
    const hiC = isPurple ? '#6B21A8' : '#166534';
    const toxC = '#4ADE80';

    pxRect(ctx, tx - 56, trunkTop - 22, 112, 44, darkC);
    pxRect(ctx, tx - 44, trunkTop - 48, 88, 34, midC);
    pxRect(ctx, tx - 28, trunkTop - 62, 56, 20, hiC);
    // Toxic glowing moss spots
    pxRect(ctx, tx - 32, trunkTop - 16, 10, 6, toxC);
    pxRect(ctx, tx + 18, trunkTop - 36, 12, 6, '#A3E635');

    // Hanging creeping vines swaying gently via time
    const vineSway = Math.round(Math.sin(time * 1.9 + i) * 2);
    pxRect(ctx, tx - 36 + vineSway, trunkTop + 20, 4, 46, '#15803D');
    pxRect(ctx, tx - 36 + vineSway, trunkTop + 58, 4, 8, '#4ADE80');
    pxRect(ctx, tx + 26 - vineSway, trunkTop + 22, 4, 54, '#3F6212');
    pxRect(ctx, tx + 26 - vineSway, trunkTop + 68, 4, 8, '#A3E635');
  }

  // Layer 3: Drifting greenish toxic fog band among trees
  const fogY = Math.round(318 + Math.sin(time * 0.8) * 4);
  const fogGrad = ctx.createLinearGradient(0, fogY - 30, 0, fogY + 75);
  fogGrad.addColorStop(0, 'rgba(34, 197, 94, 0)');
  fogGrad.addColorStop(0.5, 'rgba(74, 222, 128, 0.16)');
  fogGrad.addColorStop(1, 'rgba(22, 163, 74, 0.06)');
  ctx.fillStyle = fogGrad;
  ctx.fillRect(0, fogY - 30, viewWidth, 105);

  // Layer 4: Static dark jagged rocks bordering the distant acid shoreline
  const rockStep = 44;
  const rStart = -1;
  const rEnd = Math.ceil(viewWidth / rockStep) + 2;
  for (let i = rStart; i <= rEnd; i += 1) {
    const rx = Math.round(i * rockStep);
    const rh = 34 + (Math.abs(i * 17) % 4) * 14;
    const ry = logicalHeight - 62 - rh;
    pxRect(ctx, rx, ry, rockStep + 2, rh + 62, '#0F172A');
    pxRect(ctx, rx + 4, ry + 4, rockStep - 6, 8, '#1E293B');
    if (Math.abs(i) % 3 === 0) {
      pxRect(ctx, rx + 8, ry + 2, 14, 4, '#22C55E');
    }
  }

  ctx.restore();
}

export function drawAcidRainOverlay(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();
  // Diagonal falling green-tinted acid rain streaks (animated by time only)
  const dropCount = 56;
  for (let i = 0; i < dropCount; i += 1) {
    const seedX = (i * 97.3) % (viewWidth + 160);
    const speed = 380 + (i % 5) * 45;
    const rawY = (time * speed + i * 73) % (logicalHeight + 40);
    const y = rawY - 20;
    const x =
      (((seedX - time * 85) % (viewWidth + 120)) + (viewWidth + 120)) %
        (viewWidth + 120) -
      60;
    const len = 10 + (i % 3) * 4;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(163, 230, 53, 0.42)' : 'rgba(74, 222, 128, 0.32)';
    ctx.fillRect(Math.round(x), Math.round(y), 2, len);
    ctx.fillRect(Math.round(x - 1), Math.round(y + len * 0.5), 2, len * 0.5);
  }
  ctx.restore();
}

// ==================== LEVEL 3: CONTINUOUS BOILING ACID OCEAN ====================

export function drawAcidOcean(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  viewWidth: number,
  groundY: number,
  logicalHeight: number,
  time: number
) {
  ctx.save();
  const acidTopY = groundY + 28; // 468
  const acidH = logicalHeight - acidTopY + 14;

  // Neon green upward ambient glow from the acid lake
  const glowGrad = ctx.createLinearGradient(0, acidTopY - 76, 0, acidTopY + 8);
  glowGrad.addColorStop(0, 'rgba(74, 222, 128, 0)');
  glowGrad.addColorStop(1, 'rgba(74, 222, 128, 0.28)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(cameraX - 20, acidTopY - 76, viewWidth + 40, 84);

  // Main neon green acid body
  pxRect(ctx, cameraX - 20, acidTopY, viewWidth + 40, acidH, '#16A34A');
  pxRect(ctx, cameraX - 20, acidTopY + 18, viewWidth + 40, acidH - 18, '#15803D');
  pxRect(ctx, cameraX - 20, acidTopY + 36, viewWidth + 40, acidH - 36, '#14532D');

  // Animated wavy neon surface aligned to world coordinates
  const startWx = Math.floor((cameraX - 20) / 14) * 14;
  const endWx = cameraX + viewWidth + 32;
  for (let wx = startWx; wx < endWx; wx += 14) {
    const wave = Math.round(Math.sin(wx * 0.08 - time * 5.4) * 3);
    pxRect(ctx, wx, acidTopY + wave, 14, 7, '#4ADE80');
    pxRect(ctx, wx, acidTopY + wave, 14, 3, '#BEF264');
  }

  // Rising acid bubbles & toxic vapor wisps
  const bubbleSpan = 88;
  const bStart = Math.floor((cameraX - 40) / bubbleSpan);
  const bEnd = Math.ceil((cameraX + viewWidth + 40) / bubbleSpan);
  for (let bi = bStart; bi <= bEnd; bi += 1) {
    const phase = (time * (0.75 + (Math.abs(bi) % 3) * 0.2) + bi * 0.37) % 1;
    const bx = bi * bubbleSpan + ((Math.abs(bi * 29) % 5) - 2) * 10;
    const by = Math.round(acidTopY + 28 - phase * 42);
    const sz = phase < 0.7 ? 6 : 8;
    if (phase < 0.85) {
      pxRect(ctx, bx, by, sz, sz, '#86EFAC');
      pxRect(ctx, bx + 1, by + 1, 2, 2, '#ECFCCB');
    } else {
      // Popping bubble droplets
      pxRect(ctx, bx - 4, by - 2, 3, 3, '#BEF264');
      pxRect(ctx, bx + 6, by - 4, 3, 3, '#BEF264');
    }

    // Rising toxic steam wisps
    const steamPhase = (time * 0.48 + bi * 0.53) % 1;
    const sy = Math.round(acidTopY - 6 - steamPhase * 34);
    const sx = Math.round(bx + 28 + Math.sin(time * 2 + bi) * 5);
    ctx.globalAlpha = (1 - steamPhase) * 0.34;
    pxRect(ctx, sx, sy, 12, 6, '#86EFAC');
    ctx.globalAlpha = 1;
  }

  // Dark foreground submerged rocks poking out of acid edges
  const rockSpan = 260;
  const rkStart = Math.floor((cameraX - 40) / rockSpan);
  const rkEnd = Math.ceil((cameraX + viewWidth + 40) / rockSpan);
  for (let ri = rkStart; ri <= rkEnd; ri += 1) {
    const rx = ri * rockSpan + 45;
    pxRect(ctx, rx, acidTopY + 12, 34, 44, '#0F172A');
    pxRect(ctx, rx + 4, acidTopY + 8, 22, 10, '#1E293B');
    pxRect(ctx, rx + 6, acidTopY + 8, 12, 3, '#22C55E');
  }

  ctx.restore();
}

// ==================== LEVEL 3: TOXIC BRIDGE DECK & COLLAPSING SEGMENTS ====================

export function drawToxicBridgeDeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  crackedVisual = false,
  logicalHeight = 540
) {
  const rx = Math.round(x);
  const ry = Math.round(y);

  // Heavy wooden pilings plunging down into the acid lake every ~160px
  for (let px = rx + 26; px < rx + w - 20; px += 160) {
    pxRect(ctx, px, ry + h - 2, 14, logicalHeight - ry, '#1C1917');
    pxRect(ctx, px + 3, ry + h - 2, 5, logicalHeight - ry, '#44403C');
    // Toxic green waterline stain near acid surface
    pxRect(ctx, px - 1, 462, 16, 10, '#15803D');
  }

  // Back bridge railing posts & rope rail
  for (let px = rx + 12; px < rx + w - 12; px += 96) {
    pxRect(ctx, px, ry - 34, 8, 34, '#291709');
    pxRect(ctx, px + 2, ry - 32, 4, 30, '#5C3414');
    pxRect(ctx, px - 2, ry - 36, 12, 5, '#78350F');
  }
  pxRect(ctx, rx + 12, ry - 26, Math.max(0, w - 24), 4, '#451A03');
  pxRect(ctx, rx + 12, ry - 26, Math.max(0, w - 24), 2, '#92400E');

  // Under-beam timber stringer
  pxRect(ctx, rx, ry + h - 8, w, 8, '#1C1917');
  pxRect(ctx, rx + 2, ry + h - 6, w - 4, 4, '#451A03');

  // Individual weathered wooden planks across deck
  for (let px = rx; px < rx + w; px += 24) {
    const pw = Math.min(22, rx + w - px);
    pxRect(ctx, px, ry, pw, h - 6, '#3B1E08');
    pxRect(ctx, px + 1, ry + 2, pw - 2, h - 10, '#78350F');
    pxRect(ctx, px + 1, ry + 2, pw - 2, 5, '#B45309');
    // Nails
    if (pw >= 12) {
      pxRect(ctx, px + 3, ry + 6, 3, 3, '#94A3B8');
      pxRect(ctx, px + pw - 6, ry + 6, 3, 3, '#94A3B8');
    }
    // Toxic moss speckles on weathered planks
    if (((Math.floor(px / 24) * 7) % 5) === 0) {
      pxRect(ctx, px + 3, ry, Math.min(8, pw - 4), 3, '#22C55E');
    }
    // Crack line detail on crackedVisual sections
    if (crackedVisual && ((Math.floor(px / 24) * 3) % 4) === 1 && pw >= 14) {
      pxRect(ctx, px + Math.floor(pw / 2), ry + 3, 2, 12, '#0F172A');
      pxRect(ctx, px + Math.floor(pw / 2) + 2, ry + 9, 3, 2, '#0F172A');
    }
  }
}

export interface CollapsingBridgeRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  status: 'normal' | 'cracking' | 'collapsing' | 'fallen';
  crackRatio: number; // 0..1
  fallOffsetY: number;
  fallVelY: number;
  splitTilt: number;
}

export function drawCollapsingBridgeSegment(
  ctx: CanvasRenderingContext2D,
  seg: CollapsingBridgeRenderState,
  time: number
) {
  if (seg.status === 'fallen' && seg.fallOffsetY > 110) return;

  ctx.save();
  let shakeX = 0;
  let shakeY = 0;
  if (seg.status === 'cracking') {
    const amp = 1.6 + seg.crackRatio * 3.4;
    shakeX = Math.round(Math.sin(time * 58) * amp);
    shakeY = Math.round(Math.cos(time * 48) * (amp * 0.6));
  }

  if (seg.status === 'fallen') {
    ctx.globalAlpha = Math.max(0, 1 - seg.fallOffsetY / 105);
  }

  const dx = Math.round(seg.x + shakeX);
  const dy = Math.round(seg.y + shakeY + seg.fallOffsetY);

  if (seg.status === 'collapsing' || seg.status === 'fallen') {
    // Draw two snapped wooden halves tilting apart as they plunge
    const halfW = Math.floor(seg.w / 2) - 2;
    const tilt = seg.splitTilt;
    // Left half
    ctx.save();
    ctx.translate(dx + halfW / 2, dy + seg.h / 2);
    ctx.rotate(-tilt);
    pxRect(ctx, -halfW / 2, -seg.h / 2, halfW, seg.h, '#451A03');
    pxRect(ctx, -halfW / 2 + 2, -seg.h / 2 + 2, halfW - 4, seg.h - 4, '#92400E');
    pxRect(ctx, -halfW / 2 + 2, -seg.h / 2 + 2, halfW - 4, 5, '#D97706');
    ctx.restore();
    // Right half
    ctx.save();
    ctx.translate(dx + seg.w - halfW / 2, dy + seg.h / 2);
    ctx.rotate(tilt);
    pxRect(ctx, -halfW / 2, -seg.h / 2, halfW, seg.h, '#451A03');
    pxRect(ctx, -halfW / 2 + 2, -seg.h / 2 + 2, halfW - 4, seg.h - 4, '#92400E');
    pxRect(ctx, -halfW / 2 + 2, -seg.h / 2 + 2, halfW - 4, 5, '#D97706');
    ctx.restore();
  } else {
    // Normal or Cracking intact plank
    pxRect(ctx, dx, dy, seg.w, seg.h, '#291203');
    const plankW = Math.floor((seg.w - 4) / 3);
    for (let i = 0; i < 3; i += 1) {
      const px = dx + 2 + i * plankW;
      const drop = seg.status === 'cracking' && i === 1 ? 2 : 0;
      pxRect(ctx, px + 1, dy + 2 + drop, plankW - 2, seg.h - 4, '#78350F');
      pxRect(ctx, px + 1, dy + 2 + drop, plankW - 2, 5, '#B45309');
      pxRect(ctx, px + 4, dy + 5 + drop, 3, 3, '#CBD5E1');
      pxRect(ctx, px + plankW - 7, dy + 5 + drop, 3, 3, '#CBD5E1');
    }
    // Subtle amber warning stripe on underside so player spots collapsing section
    pxRect(ctx, dx + 4, dy + seg.h - 5, seg.w - 8, 3, '#D97706');

    if (seg.status === 'cracking') {
      const midX = dx + Math.round(seg.w / 2);
      pxRect(ctx, midX - 2, dy + 1, 4, Math.round(seg.h * (0.4 + seg.crackRatio * 0.6)), '#0F172A');
      pxRect(ctx, midX - 10, dy + 4, 3, 12, '#0F172A');
      pxRect(ctx, midX + 8, dy + 6, 3, 12, '#0F172A');
      if (seg.crackRatio > 0.55 && Math.floor(time * 18) % 2 === 0) {
        ctx.strokeStyle = '#4ADE80';
        ctx.lineWidth = 2;
        ctx.strokeRect(dx, dy, seg.w, seg.h);
      }
    }
  }

  ctx.restore();
}

export function drawToxicRaftPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  const rx = Math.round(x);
  const ry = Math.round(y + Math.sin(time * 3.5) * 1.5);

  // Floating timber deck over acid barrels
  pxRect(ctx, rx, ry, w, h - 6, '#291203');
  pxRect(ctx, rx + 2, ry + 2, w - 4, h - 10, '#78350F');
  pxRect(ctx, rx + 2, ry + 2, w - 4, 5, '#B45309');
  // Rope lashes
  pxRect(ctx, rx + 14, ry + 1, 5, h - 8, '#D97706');
  pxRect(ctx, rx + w - 19, ry + 1, 5, h - 8, '#D97706');
  // Buoyant green-stained barrel floats beneath
  [rx + 18, rx + w - 34].forEach((bx) => {
    pxRect(ctx, bx, ry + h - 6, 16, 12, '#1E293B');
    pxRect(ctx, bx + 2, ry + h - 4, 12, 8, '#475569');
    pxRect(ctx, bx + 2, ry + h + 2, 12, 3, '#22C55E');
  });
}

// ==================== LEVEL 3: ACID OCEAN SPIKES & HANGING SPIKES ====================

export function drawAcidSpikeHazard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  emergedRatio: number, // 0 = submerged, 1 = fully emerged
  warningActive: boolean,
  time: number
) {
  ctx.save();
  const rx = Math.round(x);
  const baseAcidY = Math.round(y + h);

  // Warning bubbles/glow on acid surface right before spikes emerge
  if (warningActive && emergedRatio < 0.35) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 22);
    pxRect(ctx, rx + 4, baseAcidY - 12, w - 8, 6, `rgba(250, 204, 21, ${0.4 + pulse * 0.5})`);
    pxRect(ctx, rx + w / 2 - 4, baseAcidY - 20, 8, 8, '#FACC15');
  }

  if (emergedRatio <= 0.05) {
    ctx.restore();
    return;
  }

  const visibleH = Math.round(h * emergedRatio);
  const topY = baseAcidY - visibleH;
  const count = Math.max(2, Math.floor(w / 22));
  const toothW = Math.floor(w / count);

  for (let i = 0; i < count; i += 1) {
    const tx = rx + i * toothW;
    pxRect(ctx, tx + 2, topY + Math.round(visibleH * 0.45), toothW - 4, Math.round(visibleH * 0.55), '#064E3B');
    pxRect(ctx, tx + 5, topY + Math.round(visibleH * 0.2), Math.max(4, toothW - 10), Math.round(visibleH * 0.5), '#22C55E');
    pxRect(ctx, tx + Math.floor(toothW / 2) - 2, topY, 4, Math.max(4, Math.round(visibleH * 0.4)), '#BEF264');
  }

  ctx.restore();
}

export function drawHangingSpikeHazard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  anchorTopY: number,
  time: number
) {
  ctx.save();
  const rx = Math.round(x);
  const ry = Math.round(y);
  const topAnchor = Math.min(anchorTopY, ry - 12);

  // Overhead gnarled toxic branch / timber support beam
  pxRect(ctx, rx - 10, topAnchor - 12, w + 20, 14, '#1C1917');
  pxRect(ctx, rx - 8, topAnchor - 10, w + 16, 6, '#3F2E21');
  pxRect(ctx, rx + 4, topAnchor - 12, 14, 4, '#22C55E');

  // Hanging shaft/chain if spike oscillates vertically
  if (ry > topAnchor + 2) {
    const midX = rx + Math.round(w / 2);
    pxRect(ctx, midX - 4, topAnchor, 8, ry - topAnchor + 4, '#334155');
    pxRect(ctx, midX - 2, topAnchor, 4, ry - topAnchor + 4, '#64748B');
  }

  // Sharp downward jagged spikes with toxic glowing tips
  const count = Math.max(2, Math.floor(w / 16));
  const toothW = Math.floor(w / count);
  pxRect(ctx, rx - 2, ry, w + 4, 10, '#0F172A');
  pxRect(ctx, rx, ry + 2, w, 6, '#334155');

  for (let i = 0; i < count; i += 1) {
    const tx = rx + i * toothW;
    const tipDrop = i % 2 === 1 ? 0 : -10;
    const spikeLen = Math.max(24, h - 10 + tipDrop);
    // Dark obsidian thorn body
    pxRect(ctx, tx + 2, ry + 8, toothW - 4, Math.round(spikeLen * 0.55), '#1E293B');
    pxRect(ctx, tx + 4, ry + 8, Math.max(4, toothW - 8), Math.round(spikeLen * 0.78), '#991B1B');
    // Razor toxic-crimson tip
    pxRect(ctx, tx + Math.floor(toothW / 2) - 2, ry + 8 + Math.round(spikeLen * 0.68), 4, Math.round(spikeLen * 0.32), '#4ADE80');
    // Dripping acid bead on alternating teeth
    if (i % 2 === 0) {
      const drip = Math.round(((time * 24 + i * 7) % 14));
      if (drip < 10) {
        pxRect(ctx, tx + Math.floor(toothW / 2) - 1, ry + 8 + spikeLen + drip, 3, 4, '#A3E635');
      }
    }
  }

  ctx.restore();
}

// ==================== LEVEL 3: ARROW TRAPS & PROJECTILES ====================

export function drawArrowTrapLauncher(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: 1 | -1,
  warningProgress: number, // 0 = idle, 0..1 = warning telegraph before shot
  time: number
) {
  ctx.save();
  const rx = Math.round(x);
  const ry = Math.round(y);

  // Timber totem post rooted to bridge
  pxRect(ctx, rx - 10, ry - 18, 20, 56, '#1C1917');
  pxRect(ctx, rx - 8, ry - 16, 16, 52, '#451A03');
  pxRect(ctx, rx - 12, ry - 20, 24, 6, '#78350F');

  // Arrow launch muzzle facing dir
  const muzzleX = dir === 1 ? rx + 6 : rx - 18;
  pxRect(ctx, muzzleX, ry - 6, 12, 12, '#0F172A');
  pxRect(ctx, muzzleX + 2, ry - 4, 8, 8, '#334155');

  if (warningProgress > 0) {
    // Bright amber/red warning flash + faint dotted sightline
    const flash = Math.floor(time * 20) % 2 === 0;
    pxRect(ctx, rx - 6, ry - 15, 12, 7, flash ? '#EF4444' : '#FACC15');
    // Exclamation badge above totem
    pxRect(ctx, rx - 7, ry - 42, 14, 16, '#0F172A');
    pxRect(ctx, rx - 5, ry - 40, 10, 12, '#FACC15');
    pxRect(ctx, rx - 1, ry - 38, 2, 5, '#0F172A');
    pxRect(ctx, rx - 1, ry - 31, 2, 2, '#0F172A');

    // Dotted telegraph line showing exact arrow path
    ctx.fillStyle = flash ? 'rgba(248, 113, 113, 0.55)' : 'rgba(250, 204, 21, 0.4)';
    for (let d = 18; d <= 160; d += 18) {
      ctx.fillRect(Math.round(rx + dir * d), Math.round(ry - 1), 8, 2);
    }
  } else {
    pxRect(ctx, rx - 4, ry - 14, 8, 5, '#22C55E');
  }

  ctx.restore();
}

export function drawToxicArrowProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: 1 | -1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(dir, 1);

  // Dark shaft
  pxRect(ctx, -14, -2, 22, 4, '#0F172A');
  pxRect(ctx, -12, -1, 18, 2, '#D97706');
  // Feather fletching
  pxRect(ctx, -15, -4, 6, 3, '#EF4444');
  pxRect(ctx, -15, 1, 6, 3, '#EF4444');
  // Poisoned neon-green arrowhead
  pxRect(ctx, 5, -4, 7, 8, '#16A34A');
  pxRect(ctx, 9, -2, 6, 4, '#BEF264');

  ctx.restore();
}

// ==================== LEVEL 3: TOXIC SALAMANDER ENEMY & ACID SPIT ====================

export interface SalamanderRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'idle' | 'crawl' | 'jump' | 'windup' | 'lunge' | 'spit';
}

export function drawToxicSalamanderEnemy(
  ctx: CanvasRenderingContext2D,
  sal: SalamanderRenderState,
  time: number
) {
  const cx = Math.round(sal.x + sal.w / 2);
  const bottomY = Math.round(sal.y + sal.h);

  ctx.save();
  ctx.translate(cx, bottomY);

  // Shadow
  pxRect(ctx, -28, -2, 56, 4, 'rgba(5, 46, 22, 0.45)');

  // Telegraph `!` warning icon when winding up or lunging/spitting
  if (sal.mode === 'windup' || sal.mode === 'lunge' || sal.mode === 'spit') {
    const bounce = sal.mode === 'windup' ? Math.round(Math.sin(time * 26) * 3) : 0;
    pxRect(ctx, -8, -56 + bounce, 16, 16, '#052E16');
    pxRect(ctx, -6, -54 + bounce, 12, 12, '#4ADE80');
    pxRect(ctx, -2, -52 + bounce, 4, 5, '#052E16');
    pxRect(ctx, -2, -45 + bounce, 4, 2, '#052E16');
  }

  ctx.scale(sal.dir, 1); // Base sprite faces RIGHT (+1)

  const crawlPhase =
    sal.mode === 'lunge'
      ? time * 24
      : sal.mode === 'crawl'
        ? time * 12
        : time * 4;
  const stride = sal.mode === 'crawl' || sal.mode === 'lunge' ? Math.sin(crawlPhase) * 5 : 0;
  const tailWave = Math.round(Math.sin(time * 9) * 2.5);
  const crouch = sal.mode === 'windup' ? 4 : 0;
  const jawOpen =
    sal.mode === 'windup' || sal.mode === 'spit' || sal.mode === 'lunge' ? 5 : 1;

  // Segmented undulating toxic tail
  pxRect(ctx, -40, -14 + tailWave * 0.5 + crouch, 18, 8, '#022C22');
  pxRect(ctx, -38, -12 + tailWave * 0.5 + crouch, 16, 5, '#064E3B');
  pxRect(ctx, -50, -16 + tailWave + crouch, 12, 6, '#052E16');
  pxRect(ctx, -46, -15 + tailWave + crouch, 5, 3, '#4ADE80'); // neon toxic tail spot

  // 4 Reptilian clawed legs
  const legPairs = [
    { lx: -18 + Math.round(stride), col: '#022C22' },
    { lx: -8 - Math.round(stride), col: '#064E3B' },
    { lx: 6 - Math.round(stride), col: '#022C22' },
    { lx: 15 + Math.round(stride), col: '#064E3B' },
  ];
  legPairs.forEach((lg) => {
    pxRect(ctx, lg.lx, -12, 7, 12, lg.col);
    // Sharp pale claws
    pxRect(ctx, lg.lx + 4, -3, 5, 3, '#BEF264');
  });

  // Heavy low-slung reptilian body (dark blackish-green)
  pxRect(ctx, -24, -28 + crouch, 42, 19, '#022C22');
  pxRect(ctx, -22, -26 + crouch, 38, 15, '#064E3B');
  pxRect(ctx, -20, -24 + crouch, 32, 7, '#065F46');

  // Jagged dorsal spine crest along back
  [-18, -10, -2, 6].forEach((sx, idx) => {
    pxRect(ctx, sx, -33 + crouch + (idx % 2), 6, 6, '#16A34A');
    pxRect(ctx, sx + 1, -34 + crouch + (idx % 2), 3, 3, '#BEF264');
  });

  // Neon green toxic spots across flank
  pxRect(ctx, -16, -21 + crouch, 5, 5, '#4ADE80');
  pxRect(ctx, -5, -18 + crouch, 6, 4, '#A3E635');
  pxRect(ctx, 7, -22 + crouch, 5, 5, '#4ADE80');

  // Wide menacing reptilian head & jaws
  pxRect(ctx, 10, -30 + crouch, 22, 16, '#022C22');
  pxRect(ctx, 12, -28 + crouch, 18, 11, '#064E3B');
  // Lower jaw (drops wide on windup/spit/lunge)
  pxRect(ctx, 14, -15 + crouch + jawOpen, 18, 6, '#022C22');
  pxRect(ctx, 16, -14 + crouch + jawOpen, 14, 4, '#14532D');
  // Sharp pixel teeth & glowing acid throat
  if (jawOpen > 2) {
    pxRect(ctx, 17, -18 + crouch, 12, 6, '#4ADE80');
  }
  pxRect(ctx, 20, -18 + crouch, 3, 3, '#FEFCE8');
  pxRect(ctx, 26, -18 + crouch, 3, 3, '#FEFCE8');
  pxRect(ctx, 23, -15 + crouch + jawOpen, 3, 3, '#FEFCE8');

  // Glowing sharp predator eye
  pxRect(ctx, 18, -26 + crouch, 7, 5, '#0F172A');
  pxRect(ctx, 20, -25 + crouch, 5, 4, sal.mode === 'windup' ? '#FACC15' : '#BEF264');
  pxRect(ctx, 22, -25 + crouch, 2, 4, '#052E16'); // slit pupil

  // Dripping toxic slime from jaws
  const dripY = Math.round(((time * 18) % 10));
  pxRect(ctx, 27, -12 + crouch + jawOpen, 3, 4 + Math.min(4, dripY), '#4ADE80');

  ctx.restore();
}

export function drawAcidSpitProjectile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
) {
  const pulse = Math.round(Math.sin(time * 24) * 1.5);
  const rx = Math.round(x);
  const ry = Math.round(y);
  pxRect(ctx, rx - 9 - pulse, ry - 7, 18 + pulse * 2, 14, '#15803D');
  pxRect(ctx, rx - 6, ry - 5, 12, 10, '#4ADE80');
  pxRect(ctx, rx - 3, ry - 3, 6, 6, '#ECFCCB');
}

// ==================== LEVEL 3: TOXIC FOREST SCENIC PROPS ====================

export function drawToxicTreeProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  variant: number,
  time: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const sway = Math.round(Math.sin(time * 1.7 + x * 0.02) * 1.5);

  // Twisted dark trunk rising behind the bridge
  pxRect(ctx, -10, -124, 20, 124, '#1C1917');
  pxRect(ctx, -8, -124, 6, 124, '#292524');
  pxRect(ctx, -28, -98, 20, 8, '#1C1917');
  pxRect(ctx, 8, -108, 22, 8, '#1C1917');

  const isPurple = variant === 1;
  const darkC = isPurple ? '#2E1065' : '#052E16';
  const midC = isPurple ? '#581C87' : '#14532D';
  const hiC = isPurple ? '#7E22CE' : '#166534';

  const blocks = [
    { bx: -48 + sway, by: -152, bw: 44, bh: 32 },
    { bx: 6 + sway, by: -154, bw: 44, bh: 32 },
    { bx: -32 + sway, by: -172, bw: 66, bh: 34 },
    { bx: -20 + sway, by: -194, bw: 40, bh: 24 },
  ];
  blocks.forEach((b) => pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, '#090D16'));
  blocks.forEach((b) => {
    pxRect(ctx, b.bx, b.by, b.bw, b.bh, darkC);
    pxRect(ctx, b.bx + 2, b.by + 2, b.bw - 6, b.bh - 6, midC);
    pxRect(ctx, b.bx + 4, b.by + 3, b.bw - 14, 8, hiC);
  });

  // Glowing toxic berries & dripping vine
  pxRect(ctx, -34 + sway, -138, 6, 6, '#4ADE80');
  pxRect(ctx, 22 + sway, -142, 6, 6, '#A3E635');
  pxRect(ctx, -4 + sway, -180, 5, 5, '#4ADE80');
  pxRect(ctx, -28 + sway, -120, 4, 24, '#15803D');
  pxRect(ctx, -28 + sway, -96, 4, 6, '#A3E635');

  ctx.restore();
}

export function drawToxicVineArchProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  time: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const sway = Math.round(Math.sin(time * 2.1 + x * 0.03) * 1.5);

  pxRect(ctx, -50, -134, 18, 134, '#1C1917');
  pxRect(ctx, 32, -134, 18, 134, '#1C1917');
  pxRect(ctx, -46, -134, 6, 134, '#334155');
  pxRect(ctx, 36, -134, 6, 134, '#334155');

  pxRect(ctx, -58, -156, 116, 24, '#0F172A');
  pxRect(ctx, -54, -152, 108, 16, '#1E293B');
  // Toxic creeping vines across top beam
  pxRect(ctx, -44, -154, 34, 8, '#14532D');
  pxRect(ctx, 8, -154, 38, 8, '#3B0764');
  pxRect(ctx, -28 + sway, -132, 5, 22, '#22C55E');
  pxRect(ctx, 22 - sway, -132, 5, 18, '#4ADE80');

  ctx.restore();
}

export function drawBridgeLanternProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  variant: number,
  time: number
) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const flicker = 0.72 + 0.28 * Math.sin(time * 9 + x * 0.1);

  pxRect(ctx, rx - 4, ry - 72, 8, 72, '#1C1917');
  pxRect(ctx, rx - 2, ry - 70, 3, 68, '#44403C');
  pxRect(ctx, rx - 2, ry - 74, 18, 6, '#292524');

  // Hanging glowing toxic-flame lantern
  ctx.save();
  ctx.globalAlpha = flicker * 0.25;
  pxRect(ctx, rx + 2, ry - 68, 22, 22, variant === 0 ? '#4ADE80' : '#A3E635');
  ctx.restore();

  pxRect(ctx, rx + 7, ry - 66, 12, 14, '#0F172A');
  pxRect(ctx, rx + 9, ry - 64, 8, 10, variant === 0 ? '#4ADE80' : '#BEF264');
  pxRect(ctx, rx + 11, ry - 62, 4, 4, '#ECFCCB');
}

// ==================== LEVEL 3: FINAL GUARDIAN — DEWA KEMATIAN (THE REAPER) ====================

export function drawReaperNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  nearNpc: boolean,
  examPassed: boolean,
  reaction: NpcReactionState,
  facing: -1 | 1 = -1,
  exclaimProgress = 0
) {
  const robeFlow = Math.round(Math.sin(time * 2.6) * 2);
  const floatBob =
    reaction === 'pass'
      ? Math.round(Math.abs(Math.sin(time * 5)) * -4)
      : Math.round(Math.sin(time * 2.1) * 2);
  const scytheSway = Math.sin(time * 2.3) * 0.05;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Swirling green toxic mist aura around base
  for (let m = 0; m < 4; m += 1) {
    const mx = Math.round(Math.sin(time * 2.2 + m * 1.6) * 24);
    const my = Math.round(-6 - ((time * 16 + m * 9) % 24));
    ctx.save();
    ctx.globalAlpha = 0.32;
    pxRect(ctx, mx - 8, my, 16, 6, '#22C55E');
    pxRect(ctx, mx - 4, my - 3, 8, 3, '#86EFAC');
    ctx.restore();
  }

  // Ground shadow
  pxRect(ctx, -26, -3, 52, 5, 'rgba(2, 6, 23, 0.55)');

  ctx.save();
  ctx.scale(-facing, 1); // Base art faces LEFT (-1)

  // Long flowing dark tattered cloak & robe
  pxRect(ctx, -18 + robeFlow, -16 + floatBob, 36, 14, '#020617');
  pxRect(ctx, -16 + robeFlow * 0.5, -36 + floatBob, 32, 24, '#0F172A');
  pxRect(ctx, -15, -70 + floatBob, 30, 38, '#020617');
  pxRect(ctx, -13, -68 + floatBob, 26, 34, '#1E293B');
  pxRect(ctx, -10, -68 + floatBob, 8, 34, '#334155');
  // Tattered bottom hems
  pxRect(ctx, -17 + robeFlow, -6, 7, 5, '#0F172A');
  pxRect(ctx, -4 + robeFlow, -5, 8, 4, '#1E293B');
  pxRect(ctx, 10 + robeFlow, -6, 7, 5, '#0F172A');

  // Spectral rib/chest clasp & toxic belt sigil
  pxRect(ctx, -6, -54 + floatBob, 12, 3, '#64748B');
  pxRect(ctx, -4, -42 + floatBob, 8, 6, '#14532D');
  pxRect(ctx, -2, -40 + floatBob, 4, 3, '#4ADE80');

  // Large Hood covering shadowed face
  pxRect(ctx, -15, -96 + floatBob, 30, 28, '#020617');
  pxRect(ctx, -13, -94 + floatBob, 26, 24, '#1E293B');
  pxRect(ctx, -10, -100 + floatBob, 20, 8, '#0F172A');
  // Deep shadow inside hood
  pxRect(ctx, -11, -88 + floatBob, 18, 16, '#020617');

  // Glowing neon-green eyes peering out from inside the hood!
  const eyeGlow = Math.floor(time * 6) % 8 === 0 ? '#BEF264' : '#4ADE80';
  pxRect(ctx, -8, -82 + floatBob, 5, 4, eyeGlow);
  pxRect(ctx, 0, -82 + floatBob, 5, 4, eyeGlow);
  pxRect(ctx, -7, -81 + floatBob, 2, 2, '#ECFCCB');
  pxRect(ctx, 1, -81 + floatBob, 2, 2, '#ECFCCB');

  // Skeletal/gauntleted arm reaching forward
  const armLift = reaction === 'pass' || reaction === 'greet' ? -8 : 0;
  pxRect(ctx, -22, -62 + floatBob + armLift, 10, 12, '#0F172A');
  pxRect(ctx, -27, -58 + floatBob + armLift, 7, 7, '#CBD5E1');

  // Massive Grim Scythe (Sabit Besar) with glowing toxic green blade!
  ctx.save();
  ctx.translate(18, -56 + floatBob);
  ctx.rotate(scytheSway);
  // Long dark iron/bone shaft
  pxRect(ctx, -3, -58, 6, 114, '#1C1917');
  pxRect(ctx, -1, -58, 3, 114, '#475569');
  // Curved massive pixel scythe blade extending forward/left
  pxRect(ctx, -32, -64, 38, 12, '#0F172A');
  pxRect(ctx, -30, -62, 34, 8, '#94A3B8');
  pxRect(ctx, -38, -56, 16, 10, '#64748B');
  pxRect(ctx, -42, -48, 10, 10, '#475569');
  // Glowing toxic green razor edge on blade
  pxRect(ctx, -32, -55, 32, 3, '#22C55E');
  pxRect(ctx, -40, -48, 10, 4, '#4ADE80');
  pxRect(ctx, -44, -40, 6, 6, '#BEF264');
  // Pommel crystal
  pxRect(ctx, -5, -66, 10, 10, examPassed ? '#10B981' : '#4ADE80');
  ctx.restore();

  ctx.restore();

  // Animated Pixel Exclamation Mark (`!`)
  if (exclaimProgress > 0) {
    const bounce = Math.round(Math.sin(exclaimProgress * Math.PI) * 14);
    const ey = -132 + floatBob - bounce;
    pxRect(ctx, -14, ey - 24, 28, 30, '#020617');
    pxRect(ctx, -12, ey - 22, 24, 26, '#4ADE80');
    pxRect(ctx, -3, ey - 18, 6, 11, '#020617');
    pxRect(ctx, -3, ey - 4, 6, 5, '#020617');
  } else {
    drawNpcSpeechBanner(ctx, 0, -118 + floatBob, examPassed, nearNpc, reaction, {
      npcName: 'Dewa Kematian',
      nearPrompt: 'DEWA KEMATIAN [E]',
      passHeadline: 'KERJA BAGUS! LANJUTKAN PETUALANGANMU!',
      passSubtitle: 'Dewa Kematian kagum · Jalan FINISH terbuka!',
      accentColor: '#4ADE80',
    });
  }

  ctx.restore();
}
