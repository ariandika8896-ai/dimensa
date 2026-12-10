import { NpcReactionState, PlayerAnimState } from './renderer2d';
import { PlayableCharacterId } from '../types/game';
import { MysteryBuffType } from './buffs';

// ==================== PIXEL-ART BLOCKY TEXTURE CACHE ====================

let cachedDirtPattern: CanvasPattern | null = null;
let cachedStonePattern: CanvasPattern | null = null;
let cachedWoodPattern: CanvasPattern | null = null;

function createOffscreenCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function pxRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function getEarthTexturePattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (cachedDirtPattern) return cachedDirtPattern;
  const tile = createOffscreenCanvas(64, 64);
  if (!tile) return null;
  const tctx = tile.getContext('2d');
  if (!tctx) return null;
  tctx.imageSmoothingEnabled = false;

  // 32x32 voxel soil & subsoil stone blocks
  const blockSize = 32;
  const p = 4; // 4px texel unit (8x8 texels per block)

  for (let by = 0; by < 64; by += blockSize) {
    for (let bx = 0; bx < 64; bx += blockSize) {
      const isDeep = by >= 32;
      tctx.fillStyle = isDeep ? '#572C10' : '#6F3915';
      tctx.fillRect(bx, by, blockSize, blockSize);

      // Block top-left sunlit pixel edge & bottom-right seam
      tctx.fillStyle = isDeep ? '#6B3817' : '#85471D';
      tctx.fillRect(bx, by, blockSize, 2);
      tctx.fillRect(bx, by, 2, blockSize);
      tctx.fillStyle = '#3B1B07';
      tctx.fillRect(bx, by + blockSize - 2, blockSize, 2);
      tctx.fillRect(bx + blockSize - 2, by, 2, blockSize);

      // Authentic pixel soil speckles & stone pebbles
      const specks: [number, number, string][] = isDeep
        ? [
            [1, 1, '#475569'],
            [2, 1, '#64748B'],
            [5, 2, '#43200A'],
            [3, 4, '#8A4D22'],
            [6, 5, '#475569'],
            [2, 6, '#3B1B07'],
            [5, 6, '#7C421C'],
          ]
        : [
            [1, 2, '#8F5023'],
            [4, 1, '#4B240B'],
            [6, 3, '#9A5B2C'],
            [2, 4, '#54290D'],
            [5, 5, '#64748B'],
            [3, 6, '#43200A'],
            [6, 6, '#874A1E'],
          ];
      specks.forEach(([tx, ty, col]) => {
        tctx.fillStyle = col;
        tctx.fillRect(bx + tx * p, by + ty * p, p, p);
      });
    }
  }

  cachedDirtPattern = ctx.createPattern(tile, 'repeat');
  return cachedDirtPattern;
}

export function getStoneMasonryPattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (cachedStonePattern) return cachedStonePattern;
  const tile = createOffscreenCanvas(64, 64);
  if (!tile) return null;
  const tctx = tile.getContext('2d');
  if (!tctx) return null;
  tctx.imageSmoothingEnabled = false;

  tctx.fillStyle = '#334155';
  tctx.fillRect(0, 0, 64, 64);

  const bricks = [
    { x: 0, y: 0, w: 32, h: 32, base: '#64748B', hi: '#94A3B8', sh: '#475569' },
    { x: 32, y: 0, w: 32, h: 32, base: '#5B6A80', hi: '#8C9BB2', sh: '#3F4E63' },
    { x: -16, y: 32, w: 32, h: 32, base: '#56657A', hi: '#8796AB', sh: '#3B4A5E' },
    { x: 16, y: 32, w: 32, h: 32, base: '#697991', hi: '#9FB0C7', sh: '#49586E' },
    { x: 48, y: 32, w: 32, h: 32, base: '#5D6C82', hi: '#8E9DB3', sh: '#415066' },
  ];

  bricks.forEach((b) => {
    tctx.fillStyle = b.base;
    tctx.fillRect(b.x + 2, b.y + 2, b.w - 4, b.h - 4);
    tctx.fillStyle = b.hi;
    tctx.fillRect(b.x + 2, b.y + 2, b.w - 4, 4);
    tctx.fillRect(b.x + 2, b.y + 2, 4, b.h - 4);
    tctx.fillStyle = b.sh;
    tctx.fillRect(b.x + 2, b.y + b.h - 6, b.w - 4, 4);
    tctx.fillRect(b.x + b.w - 6, b.y + 2, 4, b.h - 4);
    // Pixel crack / fleck
    tctx.fillStyle = '#334155';
    tctx.fillRect(b.x + 12, b.y + 12, 4, 4);
    tctx.fillStyle = '#CBD5E1';
    tctx.fillRect(b.x + 8, b.y + 8, 4, 4);
  });

  cachedStonePattern = ctx.createPattern(tile, 'repeat');
  return cachedStonePattern;
}

export function getTimberPattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (cachedWoodPattern) return cachedWoodPattern;
  const tile = createOffscreenCanvas(64, 32);
  if (!tile) return null;
  const tctx = tile.getContext('2d');
  if (!tctx) return null;
  tctx.imageSmoothingEnabled = false;

  // Pixel oak plank rows
  tctx.fillStyle = '#92400E';
  tctx.fillRect(0, 0, 64, 32);

  // Horizontal plank dividers
  tctx.fillStyle = '#451A03';
  tctx.fillRect(0, 14, 64, 2);
  tctx.fillRect(0, 30, 64, 2);
  tctx.fillRect(30, 0, 2, 16);
  tctx.fillRect(10, 16, 2, 16);
  tctx.fillRect(50, 16, 2, 16);

  // Top highlight grain pixels
  tctx.fillStyle = '#B45309';
  tctx.fillRect(2, 2, 26, 4);
  tctx.fillRect(34, 2, 28, 4);
  tctx.fillRect(14, 18, 34, 4);

  tctx.fillStyle = '#D97706';
  tctx.fillRect(6, 7, 12, 3);
  tctx.fillRect(38, 8, 16, 3);
  tctx.fillRect(20, 24, 18, 3);

  cachedWoodPattern = ctx.createPattern(tile, 'repeat');
  return cachedWoodPattern;
}

export function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  _r: number
) {
  ctx.beginPath();
  ctx.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  ctx.closePath();
}

// ==================== PIXEL-ART SKY: MOVING BLOCK CLOUDS & ALPINE PEAKS ====================

export function drawPixelCloud(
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
  // Soft cool pixel shadow underside
  pxRect(ctx, -2 * p, p, 18 * p, 2 * p, '#93C5FD');
  pxRect(ctx, 0, 2 * p, 14 * p, p, '#7DD3FC');

  // Crisp blocky stepped cumulus silhouette
  pxRect(ctx, -3 * p, -p, 20 * p, 2 * p, '#F0F9FF');
  pxRect(ctx, -2 * p, -2 * p, 18 * p, 2 * p, '#FFFFFF');
  pxRect(ctx, 0, -4 * p, 6 * p, 2 * p, '#FFFFFF');
  pxRect(ctx, 5 * p, -5 * p, 7 * p, 3 * p, '#FFFFFF');
  pxRect(ctx, 11 * p, -3 * p, 4 * p, 2 * p, '#FFFFFF');

  // Top sunlit cream pixel rim
  pxRect(ctx, p, -4 * p, 4 * p, p, '#FEFCE8');
  pxRect(ctx, 6 * p, -5 * p, 5 * p, p, '#FEFCE8');

  ctx.restore();
}

export function drawPixelMountainRange(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  time: number
) {
  ctx.save();
  // Layer 1: Static stepped skyline mountains (fixed on screen)
  const farBlock = 36;
  const farStart = -1;
  const farEnd = Math.ceil(viewWidth / farBlock) + 2;
  for (let i = farStart; i <= farEnd; i += 1) {
    const sx = Math.round(i * farBlock);
    const wave =
      Math.sin(i * 0.35) * 48 + Math.cos(i * 0.72) * 26 + ((Math.abs(i * 19) % 3) * 8);
    const topY = Math.round((278 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, farBlock + 1, 440 - topY, '#60A5FA');
    pxRect(ctx, sx, topY, farBlock + 1, 6, '#93C5FD');
  }

  // Layer 2: Static Stepped Voxel Granite Massifs with Pixel Snowcaps
  const span = 420;
  const startIdx = -1;
  const endIdx = Math.ceil(viewWidth / span) + 1;

  for (let idx = startIdx; idx <= endIdx; idx += 1) {
    const baseX = Math.round(idx * span);
    const peakOffset = (Math.abs(idx * 47) % 3) * 18;
    const cx = baseX + 190 + peakOffset;
    const peakY = 144 + (Math.abs(idx * 29) % 42);
    const tierH = 18;

    // Build stepped blocky voxel mountain tiers
    for (let t = 0; t < 15; t += 1) {
      const ty = peakY + t * tierH;
      if (ty > 430) break;
      const halfW = 14 + t * 14;
      const leftX = cx - halfW;

      // Sunlit left face
      pxRect(ctx, leftX, ty, halfW + 4, tierH + 1, t < 3 ? '#F8FAFC' : '#94A3B8');
      // Shaded right face
      pxRect(ctx, cx + 2, ty, halfW - 2, tierH + 1, t < 3 ? '#BFDBFE' : '#475569');
      // Deep shadow border
      pxRect(ctx, cx + halfW - 10, ty, 10, tierH + 1, t < 3 ? '#93C5FD' : '#334155');

      // Asymmetric jagged snow pixels on tier 3-4
      if (t === 3) {
        pxRect(ctx, leftX + 8, ty, Math.round(halfW * 0.8), 10, '#F8FAFC');
        pxRect(ctx, cx + 4, ty, Math.round(halfW * 0.45), 8, '#BFDBFE');
      }
      // Subtle pixel cliff accent
      if (t > 4 && t % 2 === 0) {
        pxRect(ctx, leftX + 12, ty + 4, 10, 6, '#64748B');
      }
    }
  }

  // Layer 3: Subtle pixel valley mist band
  const mistY = Math.round(332 + Math.sin(time * 0.5) * 3);
  ctx.fillStyle = 'rgba(224, 242, 254, 0.34)';
  ctx.fillRect(0, mistY, viewWidth, 26);
  ctx.fillStyle = 'rgba(186, 230, 253, 0.42)';
  ctx.fillRect(0, mistY + 26, viewWidth, 40);

  ctx.restore();
}

// ==================== BLOCKY PIXEL-ART ENVIRONMENT PROPS ====================

export function drawBotanicalOakTree(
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
  const sway = Math.round(Math.sin(time * 1.6 + x * 0.02) * 1.5);

  // Ground pixel shadow
  pxRect(ctx, -40, -2, 80, 6, 'rgba(15, 23, 42, 0.25)');

  // Blocky pixel oak trunk (18px wide + stepped roots)
  pxRect(ctx, -14, -14, 28, 14, '#5C3414');
  pxRect(ctx, -18, -8, 36, 8, '#451A03');
  pxRect(ctx, -10, -116, 20, 106, '#6B3A18');
  pxRect(ctx, -10, -116, 6, 104, '#8C4E22'); // sunlit left bark strip
  pxRect(ctx, 4, -116, 6, 104, '#451A03'); // shaded right bark
  // Pixel bark grain & branch stubs
  pxRect(ctx, -4, -92, 4, 18, '#3B1E08');
  pxRect(ctx, 0, -60, 4, 16, '#3B1E08');
  pxRect(ctx, -22, -108, 14, 8, '#5C3414');
  pxRect(ctx, 8, -112, 16, 8, '#5C3414');
  // Trunk border outline
  ctx.strokeStyle = '#241104';
  ctx.lineWidth = 2;
  ctx.strokeRect(-10, -116, 20, 116);

  // Blocky Voxel Foliage Clusters (Minecraft-inspired pixel blocks)
  const pal =
    variant === 0
      ? { out: '#052E16', dark: '#14532D', mid: '#16A34A', light: '#4ADE80', hi: '#BBF7D0' }
      : { out: '#022C22', dark: '#064E3B', mid: '#059669', light: '#34D399', hi: '#A7F3D0' };

  const blocks = [
    // Lower foliage tier
    { bx: -50 + sway, by: -146, bw: 40, bh: 32 },
    { bx: 10 + sway, by: -148, bw: 42, bh: 32 },
    { bx: -34 + sway, by: -162, bw: 70, bh: 38 },
    // Upper crown tier
    { bx: -26 + sway, by: -190, bw: 54, bh: 32 },
  ];

  // Crisp pixel outline backing
  blocks.forEach((b) => {
    pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, pal.out);
  });

  // Base shadow foliage blocks
  blocks.forEach((b) => {
    pxRect(ctx, b.bx, b.by, b.bw, b.bh, pal.dark);
    pxRect(ctx, b.bx, b.by, b.bw - 4, b.bh - 6, pal.mid);
    // Sunlit top-left voxel face
    pxRect(ctx, b.bx + 2, b.by + 2, b.bw - 12, 10, pal.light);
    pxRect(ctx, b.bx + 4, b.by + 3, 14, 4, pal.hi);
  });

  // Checkerboard voxel leaf texture detail & pixel fruit/blossoms
  const leafSpots: [number, number, string][] = [
    [-40, -138, pal.dark],
    [-20, -152, pal.light],
    [18, -142, pal.dark],
    [-10, -178, pal.light],
    [14, -174, pal.mid],
    [-22, -130, pal.dark],
    [4, -136, pal.light],
  ];
  leafSpots.forEach(([lx, ly, col]) => {
    pxRect(ctx, lx + sway, ly, 6, 6, col);
  });

  // Tiny pixel apples / blossoms
  pxRect(ctx, -34 + sway, -130, 5, 5, variant === 0 ? '#EF4444' : '#FACC15');
  pxRect(ctx, 24 + sway, -134, 5, 5, variant === 0 ? '#EF4444' : '#FACC15');
  pxRect(ctx, -4 + sway, -166, 5, 5, variant === 0 ? '#EF4444' : '#FDE047');

  ctx.restore();
}

export function drawBotanicalBush(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);

  // Stepped blocky pixel bush
  pxRect(ctx, -30, -20, 60, 20, '#052E16');
  pxRect(ctx, -20, -32, 40, 14, '#052E16');

  pxRect(ctx, -28, -18, 56, 16, '#15803D');
  pxRect(ctx, -18, -30, 36, 14, '#22C55E');
  pxRect(ctx, -26, -18, 44, 10, '#22C55E');
  pxRect(ctx, -16, -28, 22, 6, '#86EFAC');

  // Pixel leaf texture & crimson berries
  pxRect(ctx, -18, -12, 6, 6, '#14532D');
  pxRect(ctx, 10, -14, 6, 6, '#14532D');
  pxRect(ctx, -12, -16, 4, 4, '#F43F5E');
  pxRect(ctx, 14, -16, 4, 4, '#F43F5E');
  pxRect(ctx, 0, -24, 4, 4, '#F43F5E');

  ctx.restore();
}

export function drawFacetedBoulder(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  variant: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);

  const dark = variant === 0 ? '#334155' : '#44403C';
  const mid = variant === 0 ? '#64748B' : '#78716C';
  const light = variant === 0 ? '#94A3B8' : '#A8A29E';

  // Stepped voxel stone blocks
  pxRect(ctx, -28, -24, 56, 24, '#0F172A');
  pxRect(ctx, -18, -36, 36, 14, '#0F172A');

  pxRect(ctx, -26, -22, 52, 20, dark);
  pxRect(ctx, -26, -22, 42, 16, mid);
  pxRect(ctx, -16, -34, 32, 14, mid);
  pxRect(ctx, -16, -34, 24, 8, light);
  pxRect(ctx, -24, -20, 12, 8, light);

  // Pixel moss cap blocks
  pxRect(ctx, -16, -36, 26, 6, '#16A34A');
  pxRect(ctx, -14, -36, 14, 3, '#4ADE80');

  ctx.restore();
}

export function drawWildflowerBed(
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
  const sway = Math.round(Math.sin(time * 2.5 + x * 0.05) * 1.5);
  const petal = variant === 0 ? '#F472B6' : '#FB923C';
  const hi = variant === 0 ? '#FBCFE8' : '#FED7AA';

  // Pixel grass tufts
  pxRect(ctx, -12, -10, 3, 10, '#15803D');
  pxRect(ctx, 0, -8, 3, 8, '#16A34A');
  pxRect(ctx, 10, -10, 3, 10, '#15803D');

  // 2 blocky pixel wildflowers
  [
    [-8, 24],
    [8, 18],
  ].forEach(([ox, h]) => {
    pxRect(ctx, ox, -h, 3, h, '#166534');
    pxRect(ctx, ox - 3 + sway, -h - 3, 9, 9, petal);
    pxRect(ctx, ox - 3 + sway, -h - 3, 3, 3, hi);
    pxRect(ctx, ox + sway, -h, 3, 3, '#FACC15');
  });

  ctx.restore();
}

export function drawCraftedSignpost(ctx: CanvasRenderingContext2D, x: number, y: number, text: string) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  // Pixel oak post
  pxRect(ctx, rx - 5, ry - 54, 10, 54, '#451A03');
  pxRect(ctx, rx - 3, ry - 52, 5, 50, '#78350F');

  // Blocky pixel signboard
  pxRect(ctx, rx - 46, ry - 84, 92, 32, '#451A03');
  pxRect(ctx, rx - 43, ry - 81, 86, 26, '#B45309');
  pxRect(ctx, rx - 43, ry - 81, 86, 5, '#D97706');

  // Pixel iron bolts
  pxRect(ctx, rx - 39, ry - 77, 4, 4, '#CBD5E1');
  pxRect(ctx, rx + 35, ry - 77, 4, 4, '#CBD5E1');

  ctx.fillStyle = '#FEF3C7';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rx, ry - 68);
}

export function drawAcademyRuinsArch(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const stonePat = getStoneMasonryPattern(ctx);

  ctx.fillStyle = stonePat || '#64748B';
  ctx.fillRect(-48, -132, 22, 132);
  ctx.fillRect(26, -132, 22, 132);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.strokeRect(-48, -132, 22, 132);
  ctx.strokeRect(26, -132, 22, 132);

  pxRect(ctx, -52, -12, 30, 12, '#475569');
  pxRect(ctx, 22, -12, 30, 12, '#475569');

  pxRect(ctx, -58, -158, 116, 26, '#1E3A8A');
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 3;
  ctx.strokeRect(-58, -158, 116, 26);
  pxRect(ctx, -46, -148, 92, 6, '#38BDF8');

  ctx.restore();
}

// ==================== PIXEL-ART FINISH FLAGPOLE ====================

export function drawPixelFinishFlagpole(
  ctx: CanvasRenderingContext2D,
  flagX: number,
  flagBaseY: number,
  poleHeight: number,
  flagSlideProgress: number,
  time: number
) {
  const stonePat = getStoneMasonryPattern(ctx);
  const poleTopY = flagBaseY - poleHeight;

  // Pixel stone & gold stepped plinth
  ctx.fillStyle = stonePat || '#475569';
  ctx.fillRect(flagX - 28, flagBaseY - 24, 56, 24);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(flagX - 28, flagBaseY - 24, 56, 24);
  pxRect(ctx, flagX - 24, flagBaseY - 28, 48, 6, '#F59E0B');

  // Metallic pixel flagpole
  pxRect(ctx, flagX - 5, poleTopY, 10, poleHeight - 28, '#94A3B8');
  pxRect(ctx, flagX - 3, poleTopY, 4, poleHeight - 28, '#F8FAFC');

  // Blocky pixel gold finial
  pxRect(ctx, flagX - 11, poleTopY - 18, 22, 20, '#B45309');
  pxRect(ctx, flagX - 9, poleTopY - 16, 18, 16, '#FACC15');
  pxRect(ctx, flagX - 7, poleTopY - 14, 6, 6, '#FEF9C3');

  // Flag position: starts near bottom (0) -> rises smoothly to top (1)
  const loweredY = flagBaseY - 84;
  const raisedTopY = poleTopY + 10;
  const flagY = Math.round(loweredY - flagSlideProgress * (loweredY - raisedTopY));
  const tipWave = Math.round(Math.sin(time * 6.5) * 3);

  const isRaised = flagSlideProgress > 0.2;
  const clothColor = isRaised ? '#10B981' : '#EF4444';
  const attachX = flagX + 5;
  const flagLength = 132;
  const flagHeight = 54;
  const tipY = flagY + Math.round(flagHeight / 2) + tipWave;

  // Single-sheet triangular FINISH pennant flag (classic platformer style, no stacked layers)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(attachX, flagY);
  ctx.lineTo(attachX + flagLength, tipY);
  ctx.lineTo(attachX, flagY + flagHeight);
  ctx.closePath();
  ctx.fillStyle = clothColor;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#0F172A';
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Clear crisp FINISH lettering inside the single triangular flag
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const textX = attachX + 42;
  const textY = flagY + Math.round(flagHeight / 2) + Math.round(tipWave * 0.22);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#0F172A';
  ctx.strokeText('FINISH', textX, textY);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('FINISH', textX, textY);
  ctx.restore();
}

// ==================== SHARED NPC RECTANGULAR CONGRATULATIONS & RESPONSE BANNER ====================

export interface NpcSpeechBannerConfig {
  npcName: string;
  nearPrompt: string;
  passHeadline: string;
  passSubtitle: string;
  failHeadline?: string;
  failSubtitle?: string;
  accentColor?: string;
}

export function drawNpcSpeechBanner(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  anchorY: number,
  examPassed: boolean,
  nearNpc: boolean,
  reaction: NpcReactionState,
  config: NpcSpeechBannerConfig
) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawSpeechBox = (
    w: number,
    h: number,
    bg: string,
    border: string,
    topStripe: string,
    pointerFill: string
  ) => {
    const left = Math.round(centerX - w / 2);
    const top = Math.round(anchorY - h);

    // Subtle ground/sky shadow behind rectangular banner
    ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
    ctx.fillRect(left + 3, top + 3, w, h);

    // Outer dark frame & banner body
    ctx.fillStyle = bg;
    ctx.fillRect(left, top, w, h);

    // Top theme accent bar inside rectangular banner
    ctx.fillStyle = topStripe;
    ctx.fillRect(left + 2, top + 2, w - 4, 4);

    // Crisp outer and inner pixel borders
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(left - 1, top - 1, w + 2, h + 2);
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.strokeRect(left + 1, top + 1, w - 2, h - 2);

    // Speech pointer triangle pointing toward NPC
    ctx.beginPath();
    ctx.moveTo(Math.round(centerX - 7), top + h);
    ctx.lineTo(Math.round(centerX), top + h + 8);
    ctx.lineTo(Math.round(centerX + 7), top + h);
    ctx.closePath();
    ctx.fillStyle = pointerFill;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    return { left, top };
  };

  if (examPassed) {
    const headline = config.passHeadline;
    const subtitle = config.passSubtitle;
    ctx.font = 'bold 11px monospace';
    const hw = ctx.measureText(headline).width;
    ctx.font = 'bold 10px sans-serif';
    const sw = ctx.measureText(subtitle).width;
    const w = Math.max(236, Math.round(Math.max(hw, sw) + 42));
    const h = 42;
    const { left, top } = drawSpeechBox(w, h, '#064E3B', '#34D399', '#FACC15', '#064E3B');

    // Decorative gold star medallion on left (never a bare checkmark alone)
    pxRect(ctx, left + 8, top + 12, 18, 20, '#FACC15');
    ctx.fillStyle = '#064E3B';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('★', left + 17, top + 22);

    // Congratulatory text centered in remaining banner space
    const textCenterX = centerX + 10;
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(headline, textCenterX, top + 16);
    ctx.fillStyle = '#ECFDF5';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(subtitle, textCenterX, top + 31);
  } else if (reaction === 'fail') {
    const headline = config.failHeadline || 'JAWABAN BELUM TEPAT!';
    const subtitle = config.failSubtitle || 'Tekan [E] · Periksa & coba lagi!';
    ctx.font = 'bold 11px monospace';
    const hw = ctx.measureText(headline).width;
    ctx.font = 'bold 10px sans-serif';
    const sw = ctx.measureText(subtitle).width;
    const w = Math.max(214, Math.round(Math.max(hw, sw) + 38));
    const h = 40;
    const { left, top } = drawSpeechBox(w, h, '#450A0A', '#FB7185', '#F59E0B', '#450A0A');

    pxRect(ctx, left + 8, top + 12, 16, 18, '#FB7185');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('!', left + 16, top + 21);

    const textCenterX = centerX + 9;
    ctx.fillStyle = '#FECDD3';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(headline, textCenterX, top + 15);
    ctx.fillStyle = '#FEF3C7';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(subtitle, textCenterX, top + 30);
  } else if (nearNpc) {
    const accent = config.accentColor || '#38BDF8';
    ctx.font = 'bold 11px monospace';
    const tw = ctx.measureText(config.nearPrompt).width;
    const w = Math.max(176, Math.round(tw + 28));
    const h = 26;
    const { top } = drawSpeechBox(w, h, '#0F172A', accent, accent, '#0F172A');
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(config.nearPrompt, centerX, top + 15);
  } else {
    const accent = config.accentColor || '#FACC15';
    ctx.font = 'bold 11px monospace';
    const tw = ctx.measureText(config.npcName).width;
    const w = Math.max(128, Math.round(tw + 24));
    const h = 22;
    const left = Math.round(centerX - w / 2);
    const top = Math.round(anchorY - h);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fillRect(left, top, w, h);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(left, top, w, h);
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(config.npcName, centerX, top + 11);
  }

  ctx.restore();
}

// ==================== BLOCKY PIXEL-ART GUARDIAN NPC (DYNAMIC FACING + `!`) ====================

export function drawIllustratedGuardianNpc(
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
  const bob =
    reaction === 'pass'
      ? Math.round(Math.abs(Math.sin(time * 5.2)) * -4)
      : reaction === 'talk'
        ? Math.round(Math.sin(time * 7.5) * 1.5)
        : Math.round(Math.sin(time * 2.4) * 1);

  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Ground pixel shadow
  pxRect(ctx, -24, -2, 48, 5, 'rgba(15, 23, 42, 0.28)');

  // Flip sprite cleanly so NPC faces the character (-1 = left, 1 = right)
  ctx.save();
  ctx.scale(-facing, 1); // Base art faces LEFT (-1); when facing=1, mirror to face RIGHT

  // Boots & Trousers
  pxRect(ctx, -12, -24, 9, 14, '#0F172A');
  pxRect(ctx, 3, -24, 9, 14, '#0F172A');
  pxRect(ctx, -14, -12, 12, 12, '#1E1B18');
  pxRect(ctx, 2, -12, 12, 12, '#1E1B18');
  pxRect(ctx, -14, -12, 12, 3, '#F59E0B');
  pxRect(ctx, 2, -12, 12, 3, '#F59E0B');

  // Royal Navy Expedition Coat (Blocky Pixel Style)
  pxRect(ctx, -16, -64 + bob, 32, 44, '#0F172A');
  pxRect(ctx, -14, -62 + bob, 28, 40, '#1E3A8A');
  pxRect(ctx, -14, -62 + bob, 10, 38, '#1D4ED8');
  // Ivory cravat & gold buttons
  pxRect(ctx, -4, -62 + bob, 8, 12, '#F8FAFC');
  pxRect(ctx, -5, -48 + bob, 3, 3, '#FACC15');
  pxRect(ctx, -5, -41 + bob, 3, 3, '#FACC15');
  // Crimson waist sash + gold buckle
  pxRect(ctx, -14, -34 + bob, 28, 6, '#B91C1C');
  pxRect(ctx, -4, -35 + bob, 8, 8, '#F59E0B');
  // Gold shoulder pauldrons
  pxRect(ctx, -18, -64 + bob, 8, 6, '#FACC15');
  pxRect(ctx, 10, -64 + bob, 8, 6, '#FACC15');

  // Blocky Pixel Head & Beard
  pxRect(ctx, -12, -88 + bob, 24, 24, '#0F172A');
  pxRect(ctx, -10, -86 + bob, 20, 20, '#FDE68A');
  pxRect(ctx, -10, -76 + bob, 14, 10, '#334155'); // beard facing left
  // Crisp Pixel Eye
  pxRect(ctx, -7, -81 + bob, 4, 5, '#FFFFFF');
  pxRect(ctx, -7, -80 + bob, 3, 4, '#0F172A');

  // Tricorn Navy & Gold Hat + Azure Plume
  pxRect(ctx, -18, -90 + bob, 36, 5, '#FACC15');
  pxRect(ctx, -14, -100 + bob, 28, 10, '#1E3A8A');
  pxRect(ctx, -8, -104 + bob, 16, 4, '#1D4ED8');
  pxRect(ctx, 6, -108 + bob, 14, 6, '#38BDF8');

  // Gesture Arm
  const armLift = reaction === 'pass' || reaction === 'greet' ? -10 : 0;
  pxRect(ctx, -19, -58 + bob + armLift, 7, 16, '#1E40AF');
  pxRect(ctx, -19, -43 + bob + armLift, 7, 5, '#FDE68A');

  // Brass Astrolabe Staff
  const staffLift = reaction === 'pass' ? -8 : 0;
  pxRect(ctx, 18, -96 + bob + staffLift, 5, 96, '#78350F');
  pxRect(ctx, 12, -112 + bob + staffLift, 17, 17, '#FACC15');
  pxRect(ctx, 15, -109 + bob + staffLift, 11, 11, examPassed ? '#10B981' : reaction === 'fail' ? '#FB7185' : '#38BDF8');
  pxRect(ctx, 17, -107 + bob + staffLift, 4, 4, '#FFFFFF');

  ctx.restore();

  // Animated Pixel Exclamation Mark (`!`) on Auto-Trigger Surprise!
  if (exclaimProgress > 0) {
    const bounce = Math.round(Math.sin(exclaimProgress * Math.PI) * 14);
    const ey = -132 + bob - bounce;
    pxRect(ctx, -14, ey - 24, 28, 30, '#0F172A');
    pxRect(ctx, -12, ey - 22, 24, 26, '#FACC15');
    pxRect(ctx, -12, ey - 22, 24, 4, '#FEF08A');
    // `!` pixel glyph
    pxRect(ctx, -3, ey - 18, 6, 11, '#0F172A');
    pxRect(ctx, -3, ey - 4, 6, 5, '#0F172A');
  } else {
    drawNpcSpeechBanner(ctx, 0, -118 + bob, examPassed, nearNpc, reaction, {
      npcName: 'Penjaga Astra',
      nearPrompt: 'PENJAGA ASTRA [E]',
      passHeadline: 'LUAR BIASA! JAWABANMU BENAR!',
      passSubtitle: 'Penjaga Astra bangga · Lanjutkan petualanganmu!',
      accentColor: '#38BDF8',
    });
  }

  ctx.restore();
}

// ==================== BLOCKY PIXEL-ART TRAP PIPE HAZARD ====================

export function drawTrapPipeHazard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Gunmetal pixel shaft
  pxRect(ctx, x + 6, y + 24, w - 12, h - 24, '#334155');
  pxRect(ctx, x + 12, y + 24, 10, h - 24, '#64748B');
  pxRect(ctx, x + w - 18, y + 24, 12, h - 24, '#1E293B');
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 6, y + 24, w - 12, h - 24);

  // Dark pit mouth
  pxRect(ctx, x + 12, y + 2, w - 24, 8, '#020617');

  // Pixel amber-black chevron hazard collar
  pxRect(ctx, x, y + 6, w, 20, '#0F172A');
  for (let cx = x + 4; cx < x + w - 8; cx += 16) {
    pxRect(ctx, cx, y + 8, 8, 16, '#F59E0B');
  }
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x, y + 6, w, 20);

  // Crimson danger rim + pixel `!` badge
  pxRect(ctx, x + 4, y + 25, w - 8, 4, '#EF4444');
  pxRect(ctx, x + w / 2 - 10, y + 38, 20, 20, '#0F172A');
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x + w / 2 - 10, y + 38, 20, 20);
  pxRect(ctx, x + w / 2 - 2, y + 41, 4, 8, '#FACC15');
  pxRect(ctx, x + w / 2 - 2, y + 51, 4, 4, '#FACC15');

  // Rising pixel warning embers
  for (let i = 0; i < 3; i += 1) {
    const phase = (time * 1.1 + i * 0.33) % 1;
    const wy = Math.round(y - 4 - phase * 22);
    const wx = Math.round(x + 16 + i * 16 + Math.sin(time * 4 + i * 2) * 3);
    ctx.globalAlpha = (1 - phase) * 0.7;
    pxRect(ctx, wx, wy, 5, 5, i % 2 === 0 ? '#FB7185' : '#FBBF24');
  }

  ctx.restore();
}

// ==================== BLOCKY PIXEL-ART HERO (36x64, ALL ANIMATIONS PRESERVED) ====================

export interface HeroBuffTrailFrame {
  x: number;
  y: number;
  facing: 1 | -1;
  anim: PlayerAnimState;
  animPhase: number;
}

export function drawIllustratedHero(
  ctx: CanvasRenderingContext2D,
  p: {
    x: number;
    y: number;
    w: number;
    h: number;
    facing: 1 | -1;
    vx?: number;
    vy?: number;
    anim: PlayerAnimState;
    animPhase: number;
    invulnTimer: number;
    hurtTimer: number;
    collectFlashTimer: number;
    pipeTrapClipY?: number;
    characterId?: PlayableCharacterId;
    skinId?: string;
    frontStance?: boolean;
    showCatalogVfx?: boolean;
    activeBuff?: MysteryBuffType | null;
    buffTimer?: number;
    ghostExpireShowSkeleton?: boolean;
    invulnImpactTimer?: number;
    speedTrail?: HeroBuffTrailFrame[];
  },
  time: number
) {
  const isInvincibleBuff = p.activeBuff === 'invincibility';
  const isGhostBuff = p.activeBuff === 'ghost_mode';
  const renderAsSkeleton = isGhostBuff || Boolean(p.ghostExpireShowSkeleton);
  if (
    !isInvincibleBuff &&
    !isGhostBuff &&
    !p.ghostExpireShowSkeleton &&
    p.invulnTimer > 0 &&
    Math.floor(time * 16) % 2 === 0 &&
    p.hurtTimer <= 0 &&
    p.anim !== 'pipe_fall'
  ) {
    return;
  }

  // Ghost Mode stays 100% solid (no premature fade or blink) for the full 8 seconds
  const buffFade =
    p.activeBuff && !isGhostBuff && p.buffTimer !== undefined
      ? Math.min(1, Math.max(0.12, p.buffTimer / 0.75))
      : 1;

  const charId: PlayableCharacterId = p.characterId ?? 'default_explorer';
  const skinId =
    p.skinId ??
    (charId === 'adventurer_male'
      ? 'adventurer_base'
      : charId === 'researcher_female'
        ? 'researcher_base'
        : 'default_base');

  const cx = Math.round(p.x + p.w / 2);
  const bottomY = Math.round(p.y + p.h);
  const blink = time % 3.7 > 3.55;

  ctx.save();
  if (p.pipeTrapClipY !== undefined) {
    ctx.beginPath();
    ctx.rect(p.x - 45, -100, p.w + 90, p.pipeTrapClipY + 100);
    ctx.clip();
  }
  ctx.translate(cx, bottomY);

  if (p.pipeTrapClipY === undefined && !renderAsSkeleton) {
    pxRect(ctx, -16, -2, 32, 4, 'rgba(15, 23, 42, 0.28)');
  }

  let scaleX = 1;
  let scaleY = 1;
  let tilt = 0;
  let bobY = 0;
  let backHip = 0;
  let backKnee = 0;
  let frontHip = 0;
  let frontKnee = 0;
  let backShoulder = 0;
  let frontShoulder = 0;
  let backElbow = -0.4;
  let frontElbow = -0.35;
  let victoryRaise = false;

  if (p.anim === 'pipe_fall') {
    tilt = Math.sin(time * 28) * 0.08;
    scaleX = 0.94;
    scaleY = 1.04;
    frontShoulder = -2.35;
    backShoulder = -2.15;
    frontElbow = -0.25;
  } else if (p.anim === 'hurt') {
    tilt = -0.22 * p.facing;
    scaleX = 1.05;
    scaleY = 0.94;
    backHip = 0.25;
    frontHip = -0.35;
    frontShoulder = -1.2;
  } else if (p.anim === 'victory') {
    victoryRaise = true;
    bobY = -Math.abs(Math.sin(time * 7.2)) * 7;
    frontShoulder = -2.55;
    frontElbow = -0.25;
    backShoulder = -1.9;
    frontHip = Math.sin(time * 7.2) * 0.18;
    backHip = -frontHip;
  } else if (p.anim === 'interact') {
    bobY = Math.sin(time * 4) * 1.2;
    frontShoulder = -1.15 + Math.sin(time * 6) * 0.12;
    frontElbow = -0.2;
  } else if (p.anim === 'jump') {
    scaleX = 0.96;
    scaleY = 1.04;
    frontHip = -0.72;
    frontKnee = 1.0;
    backHip = 0.45;
    backKnee = 0.4;
    frontShoulder = -1.6;
    frontElbow = -0.45;
    backShoulder = 0.55;
  } else if (p.anim === 'fall') {
    scaleX = 0.97;
    scaleY = 1.03;
    frontHip = -0.32;
    frontKnee = 0.4;
    backHip = 0.25;
    backKnee = 0.35;
    frontShoulder = -1.0;
    frontElbow = -0.35;
    backShoulder = -0.65;
  } else if (p.anim === 'land') {
    scaleX = 1.08;
    scaleY = 0.92;
    bobY = 3;
    frontHip = -0.45;
    frontKnee = 0.85;
    backHip = -0.25;
    backKnee = 0.65;
  } else if (p.anim === 'run') {
    const isSpeed = p.activeBuff === 'speed_boost';
    tilt = (isSpeed ? 0.22 : 0.14) * p.facing;
    bobY = -Math.abs(Math.sin(p.animPhase)) * (isSpeed ? 6.5 : 5);
    const s = Math.sin(p.animPhase);
    frontHip = s * (isSpeed ? 1.02 : 0.85);
    backHip = -s * (isSpeed ? 1.02 : 0.85);
    frontKnee = Math.max(0.1, -Math.cos(p.animPhase) * 0.85 + 0.3);
    backKnee = Math.max(0.1, Math.cos(p.animPhase) * 0.85 + 0.3);
    frontShoulder = -s * (isSpeed ? 1.08 : 0.9);
    backShoulder = s * (isSpeed ? 1.08 : 0.9);
    frontElbow = isSpeed ? -0.95 : -0.8;
  } else if (p.anim === 'walk') {
    const isSpeed = p.activeBuff === 'speed_boost';
    tilt = (isSpeed ? 0.1 : 0.04) * p.facing;
    bobY = -Math.abs(Math.sin(p.animPhase)) * (isSpeed ? 3.5 : 2.4);
    const s = Math.sin(p.animPhase);
    frontHip = s * (isSpeed ? 0.72 : 0.55);
    backHip = -s * (isSpeed ? 0.72 : 0.55);
    frontKnee = Math.max(0.05, -Math.cos(p.animPhase) * 0.45 + 0.2);
    backKnee = Math.max(0.05, Math.cos(p.animPhase) * 0.45 + 0.2);
    frontShoulder = -s * (isSpeed ? 0.68 : 0.52);
    backShoulder = s * (isSpeed ? 0.68 : 0.52);
    frontElbow = -0.4;
  } else {
    const breath = Math.sin(time * 2.8);
    if (charId === 'adventurer_male') {
      if (skinId === 'adventurer_explorer_green') {
        // Soul Reaper: Mysterious poised grim-reaper stance holding curved scythe
        tilt = 0.02 * p.facing;
        bobY = Math.sin(time * 2.4) * 1.1;
        backHip = 0.2;
        backKnee = 0.08;
        frontHip = -0.22;
        frontKnee = 0.24;
        backShoulder = 0.22 + breath * 0.03;
        backElbow = -0.35;
        frontShoulder = -0.45 + breath * 0.02;
        frontElbow = -0.58;
      } else {
        // Classic & Arcane Wanderer: Dynamic forward explorer stride holding staff
        tilt = 0.06 * p.facing;
        bobY = 1.2 + breath * 1.0;
        backHip = 0.3;
        backKnee = 0.14;
        frontHip = -0.34;
        frontKnee = 0.4;
        backShoulder = 0.4 + breath * 0.04;
        backElbow = 0.28;
        frontShoulder = -0.6 + breath * 0.02;
        frontElbow = -0.4;
      }
    } else if (charId === 'researcher_female') {
      if (skinId === 'researcher_lab_blue') {
        // Crystal Ranger: Poised high-tech crystal emitter stance
        tilt = -0.02 * p.facing;
        bobY = breath * 0.9;
        backHip = 0.14;
        backKnee = 0.08;
        frontHip = -0.16;
        frontKnee = 0.16;
        backShoulder = -0.74 + Math.sin(time * 2.5) * 0.04;
        backElbow = -0.84;
        frontShoulder = -0.42 + breath * 0.02;
        frontElbow = -0.58;
      } else if (skinId === 'researcher_quantum_tech') {
        // Celestial Researcher: Regal floating stance channeling celestial crystal orb
        tilt = 0;
        bobY = Math.sin(time * 2.3) * 1.1;
        backHip = 0.1;
        backKnee = 0.06;
        frontHip = -0.12;
        frontKnee = 0.12;
        backShoulder = -0.6 + Math.sin(time * 2.6) * 0.04;
        backElbow = -0.8;
        frontShoulder = -0.68 + breath * 0.02;
        frontElbow = -0.84;
      } else {
        // Base Researcher: Poised analytical stance holding notebook & magnifying glass
        tilt = -0.02 * p.facing;
        bobY = breath * 0.9;
        backHip = 0.14;
        backKnee = 0.08;
        frontHip = -0.14;
        frontKnee = 0.18;
        backShoulder = -0.52 + breath * 0.02;
        backElbow = -0.68;
        frontShoulder = -0.72 + Math.sin(time * 2.2) * 0.04;
        frontElbow = -0.88;
      }
    } else {
      // Default explorer upright confident hand-on-hip A-stance
      bobY = breath * 1.1;
      backHip = 0.14;
      backKnee = 0.04;
      frontHip = -0.18;
      frontKnee = 0.12;
      backShoulder = 0.2 + breath * 0.04;
      backElbow = -0.18;
      frontShoulder = 0.36;
      frontElbow = -1.32;
    }
  }

  const pose: HeroSpritePose = {
    scaleX,
    scaleY,
    tilt,
    bobY,
    backHip,
    backKnee,
    frontHip,
    frontKnee,
    backShoulder,
    backElbow,
    frontShoulder,
    frontElbow,
    victoryRaise,
    blink,
    swayOffset: Math.round(Math.sin(time * 10 + p.animPhase) * 4),
    hurt: p.hurtTimer > 0,
    frontStance: Boolean(p.anim === 'idle' && p.frontStance !== false && p.pipeTrapClipY === undefined),
  };

  if (renderAsSkeleton) {
    const floatBob = isGhostBuff ? Math.sin(time * 4.4) * 5.5 - 5 : -2;
    const armSway = Math.sin(time * 4.4) * 0.05;
    const legSway = Math.sin(time * 4.4 + 0.8) * 0.04;
    const ghostFlyPose: HeroSpritePose = {
      ...pose,
      scaleX: 1,
      scaleY: 1,
      tilt: 0.34 * p.facing,
      bobY: floatBob,
      backShoulder: -1.96 - armSway,
      frontShoulder: -1.80 + armSway,
      frontElbow: -0.06,
      backHip: 0.22 + legSway,
      backKnee: 1.12 - legSway,
      frontHip: 0.06 - legSway,
      frontKnee: 1.06 + legSway,
    };
    if (isGhostBuff) {
      drawGhostFlightSpeedLines(ctx, p.h, p.facing, floatBob, time);
    }
    drawSkeletonCharacterModel(
      ctx,
      p.h,
      p.facing,
      ghostFlyPose,
      isGhostBuff ? 1 : 0.85,
      -0.08 - armSway * 0.5
    );
    ctx.restore();
    return;
  }

  // Back-layer Buff Aura (drawn behind character body)
  if (isInvincibleBuff) {
    drawInvincibilityBackAura(ctx, p.h, buffFade, time);
  } else if (p.invulnTimer > 0) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-24, -p.h - 4, 48, p.h + 8);
  } else if (p.activeBuff === 'gold_magnet') {
    drawGoldMagnetBackAura(ctx, p.h, buffFade, time);
  } else if (p.activeBuff === 'speed_boost') {
    drawSpeedBoostSpeedLines(ctx, p.h, p.facing, Math.abs(p.vx ?? 0), p.anim, buffFade, time);
  }

  // Immunity blinks rapidly like post-damage/respawn invulnerability while golden energy circle stays visible
  const invulnBodyBlink =
    isInvincibleBuff &&
    Math.floor(time * 16) % 2 === 0 &&
    p.hurtTimer <= 0 &&
    p.anim !== 'pipe_fall';

  if (!invulnBodyBlink) {
    drawSkinBackVfx(ctx, charId, skinId, time, Boolean(p.showCatalogVfx));
    drawCharacterSpriteModel(ctx, charId, skinId, p.facing, p.anim, pose, time);
  }

  // Front-layer Buff Energy Overlays
  if (isInvincibleBuff) {
    drawInvincibilityFrontOverlay(
      ctx,
      p.h,
      buffFade,
      p.invulnImpactTimer ?? 0,
      time
    );
  } else if (p.activeBuff === 'gold_magnet') {
    drawGoldMagnetFrontOverlay(ctx, p.h, buffFade, time);
  }

  ctx.restore();
}

interface HeroSpritePose {
  scaleX: number;
  scaleY: number;
  tilt: number;
  bobY: number;
  backHip: number;
  backKnee: number;
  frontHip: number;
  frontKnee: number;
  backShoulder: number;
  backElbow: number;
  frontShoulder: number;
  frontElbow: number;
  victoryRaise: boolean;
  blink: boolean;
  swayOffset: number;
  hurt: boolean;
  frontStance?: boolean;
}

function drawCharacterSpriteModel(
  ctx: CanvasRenderingContext2D,
  charId: PlayableCharacterId,
  skinId: string,
  facing: 1 | -1,
  anim: PlayerAnimState,
  pose: HeroSpritePose,
  time: number
) {
  const {
    scaleX,
    scaleY,
    tilt,
    bobY,
    backHip,
    backKnee,
    frontHip,
    frontKnee,
    backShoulder,
    backElbow,
    frontShoulder,
    frontElbow,
    victoryRaise,
    blink,
    swayOffset,
    hurt,
    frontStance,
  } = pose;
  const p = { anim };

  if (frontStance) {
    if (charId === 'adventurer_male') {
      drawAdventurerFrontStanceSprite(ctx, skinId, pose, time);
      return;
    }
    if (charId === 'researcher_female') {
      drawResearcherFrontStanceSprite(ctx, skinId, pose, time);
      return;
    }
    drawDefaultFrontStanceSprite(ctx, skinId, pose, time);
    return;
  }

  ctx.save();
  ctx.translate(0, Math.round(bobY));
  ctx.rotate(tilt);
  ctx.scale(facing * scaleX, scaleY);

  if (charId === 'adventurer_male') {
    // ==================== KARAKTER PETUALANG (LAKI-LAKI) ====================
    const isSoulReaper = skinId === 'adventurer_explorer_green';
    const isArcaneWanderer = skinId === 'adventurer_shadow_trekker';

    const skinColor = isSoulReaper ? '#E2E8F0' : '#FCD39D';
    const sleeveBack = isSoulReaper ? '#1E1035' : isArcaneWanderer ? '#065F46' : '#92400E';
    const sleeveFront = isSoulReaper ? '#3B0764' : isArcaneWanderer ? '#15803D' : '#D97706';
    const pantsBack = isSoulReaper ? '#090612' : isArcaneWanderer ? '#451A03' : '#44403C';
    const pantsFront = isSoulReaper ? '#18102B' : isArcaneWanderer ? '#78350F' : '#57534E';
    const shoeBack = isSoulReaper ? '#4C1D95' : isArcaneWanderer ? '#14532D' : '#78350F';
    const shoeFront = isSoulReaper ? '#7E22CE' : isArcaneWanderer ? '#B45309' : '#92400E';

    if (isSoulReaper) {
      // Skin 1: Soul Reaper — Long Dark Fantasy Billowing Cloak + Spectral Mist Wisps
      const wispY = Math.round(Math.sin(time * 3.2) * 3);
      pxRect(ctx, -22, -52 + swayOffset * 0.3, 15, 36, '#090612');
      pxRect(ctx, -20, -50 + swayOffset * 0.3, 12, 32, '#1E1035');
      pxRect(ctx, -27, -38 + swayOffset * 0.75, 11, 26, '#2E1065');
      pxRect(ctx, -29, -18 + swayOffset, 7, 10, '#4C1D95');
      pxRect(ctx, -23, -14 + swayOffset * 0.6, 8, 6, '#A855F7');
      // Floating violet soul wisps behind reaper
      pxRect(ctx, -24, -64 + wispY, 3, 3, '#C084FC');
      pxRect(ctx, -18, -56 - wispY, 2, 2, '#E9D5FF');
    } else if (isArcaneWanderer) {
      // Skin 2: Arcane Wanderer — Emerald & Gold-Bordered Fantasy Traveler Cloak
      pxRect(ctx, -21, -50 + swayOffset * 0.3, 14, 29, '#064E3B');
      pxRect(ctx, -19, -48 + swayOffset * 0.3, 11, 25, '#15803D');
      pxRect(ctx, -26, -40 + swayOffset * 0.7, 10, 18, '#16A34A');
      pxRect(ctx, -26, -24 + swayOffset * 0.85, 10, 3, '#FACC15');
      pxRect(ctx, -18, -22 + swayOffset * 0.4, 9, 3, '#D97706');
    } else {
      // Base: Expedition neckerchief
      pxRect(ctx, -16, -47 + swayOffset * 0.3, 10, 5, '#DC2626');
      pxRect(ctx, -22, -43 + swayOffset * 0.7, 8, 4, '#B91C1C');
    }

    // Back Arm & Leg
    drawPixelLimb(ctx, -3, -45, backShoulder, backElbow, sleeveBack, skinColor, false);
    drawPixelLeg(ctx, -3, -25, backHip, backKnee, pantsBack, shoeBack);

    if (isSoulReaper) {
      // Soul Reaper: Spectral Soul Lantern & Gothic Back Plates
      pxRect(ctx, -16, -49, 8, 20, '#0F0A1A');
      pxRect(ctx, -15, -47, 6, 16, '#3B0764');
      // Hanging soul lantern at hip
      pxRect(ctx, -15, -27, 6, 8, '#0F172A');
      pxRect(ctx, -14, -25, 4, 5, Math.sin(time * 5) > 0 ? '#E9D5FF' : '#A855F7');
    } else if (isArcaneWanderer) {
      // Arcane Wanderer: Leather Expedition Satchel, Rolled Map Scroll & Potion Flask
      pxRect(ctx, -18, -50, 10, 22, '#451A03');
      pxRect(ctx, -16, -48, 7, 18, '#78350F');
      // Rolled parchment map scroll strapped on top
      pxRect(ctx, -20, -56, 13, 6, '#FEF3C7');
      pxRect(ctx, -19, -55, 11, 4, '#FDE68A');
      pxRect(ctx, -15, -56, 3, 6, '#B45309');
      // Hanging emerald mana flask & gold buckle
      pxRect(ctx, -15, -34, 5, 5, '#34D399');
      pxRect(ctx, -14, -41, 4, 3, '#FACC15');
    } else {
      // Base: Canvas explorer pack + rolled bedroll
      pxRect(ctx, -17, -50, 10, 22, '#451A03');
      pxRect(ctx, -15, -48, 7, 18, '#78350F');
      pxRect(ctx, -18, -55, 11, 5, '#F59E0B');
      pxRect(ctx, -14, -40, 4, 3, '#FACC15');
    }

    // Torso: Explorer Vest / Soul Reaper Coat / Arcane Wanderer Mantle
    pxRect(ctx, -10, -50, 20, 26, '#0F172A');
    if (isSoulReaper) {
      pxRect(ctx, -8, -48, 16, 22, hurt ? '#EF4444' : '#18102B');
      pxRect(ctx, -8, -48, 8, 18, hurt ? '#FCA5A5' : '#2E1065');
      // High gothic collar + silver rib-clasp + glowing amethyst soul core
      pxRect(ctx, -11, -54, 6, 8, '#4C1D95');
      pxRect(ctx, -3, -47, 7, 3, '#CBD5E1');
      pxRect(ctx, 1, -43, 4, 5, '#C084FC');
      pxRect(ctx, -9, -29, 18, 4, '#4C1D95');
      pxRect(ctx, 0, -30, 5, 5, '#E9D5FF');
      // Long dark fantasy front coat coattails
      pxRect(ctx, -10, -25, 13, 10, '#090612');
      pxRect(ctx, -8, -25, 10, 8, '#2E1065');
      pxRect(ctx, -8, -19, 10, 2, '#A855F7');
    } else if (isArcaneWanderer) {
      pxRect(ctx, -8, -48, 16, 22, hurt ? '#EF4444' : '#14532D');
      pxRect(ctx, -8, -48, 10, 20, hurt ? '#FCA5A5' : '#15803D');
      // Gold-trimmed mantle collar + leather diagonal strap + gold compass clasp
      pxRect(ctx, -9, -49, 18, 5, '#78350F');
      pxRect(ctx, -9, -45, 18, 2, '#FACC15');
      pxRect(ctx, -7, -46, 14, 3, '#92400E');
      pxRect(ctx, 2, -41, 4, 4, '#FACC15');
      pxRect(ctx, -9, -29, 18, 4, '#451A03');
      pxRect(ctx, 1, -30, 4, 5, '#34D399');
      // Explorer tunic lower hem
      pxRect(ctx, -9, -25, 11, 6, '#065F46');
      pxRect(ctx, -9, -20, 11, 2, '#FACC15');
    } else {
      pxRect(ctx, -8, -48, 16, 22, hurt ? '#EF4444' : '#4D7C0F');
      pxRect(ctx, -8, -48, 9, 20, hurt ? '#FCA5A5' : '#D97706');
      pxRect(ctx, -7, -46, 5, 12, hurt ? '#FECACA' : '#F59E0B');
      pxRect(ctx, -7, -47, 14, 3, '#78350F');
      pxRect(ctx, -9, -29, 18, 4, '#451A03');
      pxRect(ctx, 1, -30, 4, 5, '#FACC15');
    }

    // Front Leg
    drawPixelLeg(ctx, 3, -25, frontHip, frontKnee, pantsFront, shoeFront);

    // Head & Headgear
    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);

    if (isSoulReaper) {
      // Pointed Dark Fantasy Reaper Hood casting shadow + mystical rune crest
      pxRect(ctx, -14, -77, 26, 11, '#090612');
      pxRect(ctx, -16, -79, 10, 5, '#1E1035'); // pointed hood tail back
      pxRect(ctx, -13, -72, 16, 18, '#1E1035'); // deep inner hood drape
      pxRect(ctx, -9, -75, 19, 3, '#7E22CE');
      pxRect(ctx, 5, -75, 4, 3, '#C084FC'); // forehead rune gem
      // Mysterious shadowed upper brow
      pxRect(ctx, -2, -70, 12, 6, 'rgba(15, 6, 30, 0.72)');
    } else if (isArcaneWanderer) {
      // Emerald Fantasy Hooded Mantle + Golden Feather/Leaf Crest + Copper Hair
      pxRect(ctx, -13, -76, 25, 10, '#064E3B');
      pxRect(ctx, -13, -71, 8, 16, '#15803D');
      pxRect(ctx, -9, -74, 19, 3, '#FACC15'); // gold trim along hood rim
      pxRect(ctx, -14, -79, 6, 6, '#F59E0B'); // golden feather ornament
      pxRect(ctx, -13, -78, 4, 4, '#FEF08A');
      pxRect(ctx, 2, -68, 5, 3, '#92400E'); // warm hair bangs peeking out
    } else {
      // Base: Wide-Brim Safari Hat & short rugged hair
      pxRect(ctx, -11, -69, 4, 11, '#451A03');
      pxRect(ctx, 3, -68, 4, 2, '#451A03');
      pxRect(ctx, -16, -73, 32, 4, '#0F172A');
      pxRect(ctx, -15, -72, 30, 3, '#D97706');
      pxRect(ctx, -10, -80, 20, 8, '#0F172A');
      pxRect(ctx, -9, -79, 18, 6, '#B45309');
      pxRect(ctx, -9, -74, 18, 2, '#FACC15');
    }

    // Eyes & Mouth
    if (hurt) {
      pxRect(ctx, 4, -63, 5, 2, '#0F172A');
      pxRect(ctx, 5, -64, 3, 4, '#0F172A');
    } else if (blink) {
      pxRect(ctx, 4, -61, 5, 2, '#0F172A');
    } else if (isSoulReaper) {
      // Luminous mystic amethyst eyes under reaper hood
      pxRect(ctx, 4, -64, 5, 5, '#3B0764');
      pxRect(ctx, 5, -63, 4, 4, '#C084FC');
      pxRect(ctx, 7, -63, 2, 2, '#FFFFFF');
    } else {
      pxRect(ctx, 4, -64, 5, 6, '#FFFFFF');
      pxRect(ctx, 6, -63, 3, 5, isArcaneWanderer ? '#92400E' : '#0F172A');
      pxRect(ctx, 7, -63, 1, 2, '#FFFFFF');
    }
    pxRect(
      ctx,
      5,
      -55,
      4,
      victoryRaise || p.anim === 'jump' ? 3 : 2,
      isSoulReaper ? '#6B21A8' : '#78350F'
    );

    // Front Arm + Skin-Unique Main Staff/Scythe Equipment
    drawPixelLimb(ctx, 1, -45, frontShoulder, frontElbow, sleeveFront, skinColor, true);
    const staffTilt = isSoulReaper
      ? anim === 'idle'
        ? -0.08
        : anim === 'jump' || anim === 'fall'
          ? 0.28
          : frontShoulder * 0.4 - 0.1
      : anim === 'idle'
        ? -0.14
        : anim === 'jump' || anim === 'fall'
          ? 0.25
          : anim === 'victory'
            ? -0.05
            : frontShoulder * 0.45 - 0.15;
    drawAdventurerStaffProp(
      ctx,
      1,
      -45,
      frontShoulder,
      frontElbow,
      staffTilt,
      skinId,
      time
    );
  } else if (charId === 'researcher_female') {
    // ==================== KARAKTER PENELITI (PEREMPUAN) ====================
    const isCrystalRanger = skinId === 'researcher_lab_blue';
    const isCelestial = skinId === 'researcher_quantum_tech';

    const skinColor = '#FDE68A';
    const coatBack = isCelestial ? '#E2E8F0' : isCrystalRanger ? '#1E3A8A' : '#CBD5E1';
    const coatMain = isCelestial ? '#FFFFFF' : isCrystalRanger ? '#1D4ED8' : '#F8FAFC';
    const coatLight = isCelestial ? '#FEF9C3' : isCrystalRanger ? '#38BDF8' : '#FFFFFF';
    const innerShirt = isCelestial ? '#F59E0B' : isCrystalRanger ? '#0EA5E9' : '#0D9488';
    const pantsBack = isCelestial ? '#CBD5E1' : isCrystalRanger ? '#0F172A' : '#1E293B';
    const pantsFront = isCelestial ? '#F8FAFC' : isCrystalRanger ? '#1E293B' : '#334155';
    const shoeBack = isCelestial ? '#D97706' : isCrystalRanger ? '#0284C7' : '#0F766E';
    const shoeFront = isCelestial ? '#FACC15' : isCrystalRanger ? '#38BDF8' : '#14B8A6';

    if (isCelestial) {
      // Skin 2: Celestial Researcher — Radiant Golden Halo + Sweeping White-Gold Celestial Wing Sashes
      const starBob = Math.round(Math.sin(time * 3.4) * 2.5);
      pxRect(ctx, -25, -49 + swayOffset * 0.35, 16, 22, '#FEF3C7');
      pxRect(ctx, -23, -47 + swayOffset * 0.35, 13, 18, '#FFFFFF');
      pxRect(ctx, -28, -32 + swayOffset * 0.75, 12, 16, '#FDE68A');
      pxRect(ctx, -28, -20 + swayOffset, 9, 7, '#F59E0B');
      pxRect(ctx, -23, -63 + starBob, 3, 3, '#FEF08A');
      pxRect(ctx, -18, -56 - starBob, 2, 2, '#38BDF8');
    } else if (isCrystalRanger) {
      // Skin 1 (Skin Utama): Crystal Ranger — Tech Capelet + Crystal Energy Pack + Silver-Blue Hair
      pxRect(ctx, -19, -49 + swayOffset * 0.3, 12, 24, '#0F172A');
      pxRect(ctx, -17, -47 + swayOffset * 0.3, 9, 20, '#0369A1');
      pxRect(ctx, -22, -34 + swayOffset * 0.65, 8, 11, '#0EA5E9');
      pxRect(ctx, -22, -25 + swayOffset * 0.7, 8, 2, '#BAE6FD');
      // Crystal energy pack with glowing cyan shards
      pxRect(ctx, -16, -49, 7, 15, '#0F172A');
      pxRect(ctx, -14, -47, 4, 11, '#38BDF8');
      pxRect(ctx, -15, -53, 4, 5, '#67E8F9');
      // Flowing silver-blue hair tail
      pxRect(ctx, -16, -68, 5, 5, '#38BDF8');
      pxRect(ctx, -22, -65 + swayOffset * 0.3, 8, 14, '#CBD5E1');
      pxRect(ctx, -24, -53 + swayOffset * 0.6, 6, 9, '#94A3B8');
    } else {
      // Base: Swinging Long Female Ponytail behind head + compact lab canister pack
      pxRect(ctx, -16, -67, 5, 5, '#14B8A6');
      pxRect(ctx, -22, -65 + swayOffset * 0.35, 8, 12, '#78350F');
      pxRect(ctx, -25, -55 + swayOffset * 0.75, 7, 10, '#78350F');
      pxRect(ctx, -15, -48, 7, 18, '#0F172A');
      pxRect(ctx, -14, -46, 5, 14, '#0D9488');
    }

    // Back Arm & Leg + Skin-Specific Off-Hand Equipment
    drawPixelLimb(ctx, -3, -45, backShoulder, backElbow, coatBack, skinColor, false);
    if (isCrystalRanger) {
      drawCrystalHoloPadProp(ctx, -3, -45, backShoulder, backElbow, time);
    } else if (isCelestial) {
      drawCelestialChannelingMotes(ctx, -3, -45, backShoulder, backElbow, time);
    } else if (anim === 'idle' || anim === 'interact') {
      drawResearchBookProp(ctx, -3, -45, backShoulder, backElbow, skinId, time);
    }
    drawPixelLeg(ctx, -3, -25, backHip, backKnee, pantsBack, shoeBack);

    // Torso: Lab Coat / Crystal Ranger Armor Coat / Celestial White-Gold Gown
    pxRect(ctx, -10, -50, 20, 27, '#0F172A');
    pxRect(ctx, -8, -48, 16, 23, hurt ? '#EF4444' : coatMain);
    pxRect(ctx, -8, -48, 7, 22, hurt ? '#FCA5A5' : coatLight);

    if (isCelestial) {
      pxRect(ctx, -12, -51, 9, 6, '#F59E0B');
      pxRect(ctx, -11, -50, 7, 4, '#FACC15');
      pxRect(ctx, 4, -51, 8, 6, '#F59E0B');
      pxRect(ctx, 5, -50, 6, 4, '#FACC15');
      pxRect(ctx, -4, -47, 10, 14, '#F59E0B');
      pxRect(ctx, -2, -45, 6, 10, '#FEF08A');
      pxRect(ctx, 0, -43, 4, 4, '#38BDF8');
      pxRect(ctx, -9, -30, 18, 4, '#D97706');
      pxRect(ctx, 0, -31, 5, 6, '#FEF08A');
      pxRect(ctx, -12, -25, 19, 13, '#0F172A');
      pxRect(ctx, -10, -25, 16, 11, hurt ? '#EF4444' : '#FFFFFF');
      pxRect(ctx, -10, -17, 16, 3, '#FACC15');
      pxRect(ctx, -2, -25, 4, 11, '#FEF08A');
    } else if (isCrystalRanger) {
      // Sapphire & Cyan Crystal Ranger Armored Research Coat
      pxRect(ctx, -11, -51, 8, 6, '#0F172A');
      pxRect(ctx, -10, -50, 6, 4, '#38BDF8');
      pxRect(ctx, -9, -49, 4, 2, '#E0F2FE');
      pxRect(ctx, -3, -48, 6, 22, '#0F172A');
      pxRect(ctx, -2, -47, 4, 20, '#E0F2FE');
      pxRect(ctx, -1, -43, 4, 5, '#0EA5E9');
      pxRect(ctx, 0, -42, 2, 3, '#FFFFFF');
      pxRect(ctx, -9, -30, 18, 4, '#0F172A');
      pxRect(ctx, -1, -31, 5, 5, '#38BDF8');
      pxRect(ctx, -11, -25, 15, 10, '#0F172A');
      pxRect(ctx, -9, -25, 12, 8, hurt ? '#EF4444' : '#0369A1');
      pxRect(ctx, -9, -19, 12, 2, '#67E8F9');
    } else {
      pxRect(ctx, 1, -48, 5, 15, hurt ? '#FECACA' : innerShirt);
      pxRect(ctx, -5, -39, 4, 4, '#0284C7');
      pxRect(ctx, -9, -29, 18, 3, '#475569');
      pxRect(ctx, -10, -25, 12, 7, '#0F172A');
      pxRect(ctx, -8, -25, 9, 5, hurt ? '#EF4444' : coatMain);
    }

    // Front Leg
    drawPixelLeg(ctx, 3, -25, frontHip, frontKnee, pantsFront, shoeFront);

    // Head, Hair & Headgear
    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);

    if (isCelestial) {
      pxRect(ctx, -13, -78, 22, 2.5, '#F59E0B');
      pxRect(ctx, -11, -79, 18, 2, '#FEF08A');
      pxRect(ctx, -4, -80, 4, 3, '#FFFFFF');
      pxRect(ctx, -13, -74, 24, 7, '#E2E8F0');
      pxRect(ctx, -13, -68, 6, 16, '#F8FAFC');
      pxRect(ctx, -8, -72, 15, 3, '#FEF9C3');
      pxRect(ctx, -9, -72, 18, 3, '#FACC15');
      pxRect(ctx, 2, -73, 4, 4, '#38BDF8');
    } else if (isCrystalRanger) {
      // Silver-blue asymmetrical hair + Crystal Ranger Headpiece
      pxRect(ctx, -12, -74, 23, 7, '#CBD5E1');
      pxRect(ctx, -12, -68, 5, 13, '#94A3B8');
      pxRect(ctx, -8, -72, 15, 3, '#38BDF8');
      pxRect(ctx, 1, -68, 4, 3, '#E2E8F0');
      // Crystal Ranger sensor ear-fin & forehead shard
      pxRect(ctx, -13, -73, 4, 7, '#0EA5E9');
      pxRect(ctx, 3, -76, 5, 5, '#38BDF8');
      pxRect(ctx, 4, -75, 3, 3, '#E0F2FE');
    } else {
      pxRect(ctx, -12, -74, 23, 7, '#78350F');
      pxRect(ctx, -12, -68, 5, 12, '#78350F');
      pxRect(ctx, -7, -72, 14, 3, '#D97706');
      pxRect(ctx, 1, -68, 4, 3, '#78350F');
    }

    // Eyes & Eyewear
    if (hurt) {
      pxRect(ctx, 4, -63, 5, 2, '#0F172A');
      pxRect(ctx, 5, -64, 3, 4, '#0F172A');
    } else if (blink) {
      pxRect(ctx, 4, -61, 5, 2, '#0F172A');
    } else {
      pxRect(ctx, 4, -64, 5, 6, '#FFFFFF');
      pxRect(ctx, 6, -63, 3, 5, isCelestial ? '#0284C7' : isCrystalRanger ? '#0EA5E9' : '#0F172A');
      pxRect(ctx, 7, -63, 1, 2, '#FFFFFF');
    }

    if (isCelestial) {
      pxRect(ctx, 2, -65, 8, 2, 'rgba(250, 204, 21, 0.72)');
    } else if (isCrystalRanger) {
      // Translucent cyan crystal ranger visor over eye
      pxRect(ctx, 2, -65, 9, 6, 'rgba(56, 189, 248, 0.45)');
      pxRect(ctx, 2, -65, 9, 1.5, '#67E8F9');
      pxRect(ctx, -2, -63, 4, 1.5, '#0EA5E9');
    } else {
      pxRect(ctx, 3, -65, 7, 1, '#0F172A');
      pxRect(ctx, 3, -58, 7, 1, '#0F172A');
      pxRect(ctx, 3, -65, 1, 8, '#0F172A');
      pxRect(ctx, 9, -65, 1, 8, '#0F172A');
      pxRect(ctx, -2, -63, 5, 1, '#0F172A');
    }

    // Rosy cheek & smile
    pxRect(ctx, 1, -58, 2, 2, '#FB7185');
    pxRect(ctx, 5, -55, 4, victoryRaise || p.anim === 'jump' ? 3 : 2, '#9D174D');

    // Front Arm + Skin-Unique Main Equipment (NO magnifying glass on Crystal Ranger / Celestial!)
    drawPixelLimb(ctx, 1, -45, frontShoulder, frontElbow, coatLight, skinColor, true);
    if (isCrystalRanger) {
      drawCrystalResonanceStaffProp(
        ctx,
        1,
        -45,
        frontShoulder,
        frontElbow,
        anim === 'idle' ? -0.1 : 0.2,
        time
      );
    } else if (isCelestial) {
      drawCelestialArtifactProp(ctx, 1, -45, frontShoulder, frontElbow, time);
    } else {
      drawResearchMagnifierProp(
        ctx,
        1,
        -45,
        frontShoulder,
        frontElbow,
        anim === 'idle' ? -0.35 : 0.18,
        skinId,
        time
      );
    }
  } else {
    // ==================== KARAKTER DEFAULT (PENJELAJAH AKADEMI) ====================
    const isLightBlue = skinId === 'default_biru_muda';
    const isNeo = skinId === 'default_neo_explorer';

    if (isNeo) {
      // Skin 2 Premium: Twin Holo-Scarf Ribbons + Jet Thruster Pack + Spiky Cyber Hair + Visor
      pxRect(ctx, -19, -49 + swayOffset * 0.4, 13, 6, '#22D3EE');
      pxRect(ctx, -29, -43 + swayOffset, 13, 6, '#06B6D4');
      pxRect(ctx, -26, -36 + swayOffset * 0.8, 10, 4, '#A78BFA');

      // Back Arm & Leg
      drawPixelLimb(ctx, -3, -45, backShoulder, backElbow, '#1E293B', '#FDE68A', false);
      drawPixelLeg(ctx, -3, -25, backHip, backKnee, '#0F172A', '#0284C7');

      // Jet Booster Pack
      pxRect(ctx, -17, -52, 10, 24, '#0F172A');
      pxRect(ctx, -15, -50, 7, 20, '#334155');
      pxRect(ctx, -16, -34, 6, 4, '#22D3EE');
      pxRect(ctx, -14, -46, 5, 4, '#A78BFA');

      // Sleek Neo Tech Jacket Torso
      pxRect(ctx, -10, -50, 20, 26, '#0F172A');
      pxRect(ctx, -8, -48, 16, 22, hurt ? '#EF4444' : '#1E293B');
      pxRect(ctx, -8, -48, 9, 16, hurt ? '#FCA5A5' : '#0284C7');
      pxRect(ctx, 1, -48, 4, 22, '#22D3EE'); // glowing cyan strip
      pxRect(ctx, -4, -42, 4, 4, '#67E8F9');
      pxRect(ctx, -9, -29, 18, 4, '#334155');
      pxRect(ctx, 1, -30, 4, 5, '#22D3EE');

      // Front Leg
      drawPixelLeg(ctx, 3, -25, frontHip, frontKnee, '#1E293B', '#22D3EE');

      // Head & Spiky Futuristic Hair + Tech Visor
      pxRect(ctx, -11, -72, 22, 22, '#0F172A');
      pxRect(ctx, -9, -70, 18, 18, '#FDE68A');
      pxRect(ctx, -13, -76, 24, 8, '#0F172A');
      pxRect(ctx, -11, -79, 6, 4, '#38BDF8');
      pxRect(ctx, -3, -78, 8, 4, '#1E293B');
      pxRect(ctx, -12, -68, 5, 11, '#0F172A');
      pxRect(ctx, -7, -72, 15, 3, '#22D3EE');

      // Eyes & Mouth
      if (hurt) {
        pxRect(ctx, 4, -63, 5, 2, '#0F172A');
        pxRect(ctx, 5, -64, 3, 4, '#0F172A');
      } else if (blink) {
        pxRect(ctx, 4, -61, 5, 2, '#0F172A');
      } else {
        pxRect(ctx, 4, -64, 5, 6, '#FFFFFF');
        pxRect(ctx, 6, -63, 3, 5, '#0F172A');
        pxRect(ctx, 7, -63, 1, 2, '#FFFFFF');
      }
      // Translucent Cyan Tech Visor across eyes
      pxRect(ctx, 1, -65, 10, 6, 'rgba(34, 211, 238, 0.42)');
      pxRect(ctx, 1, -65, 10, 2, '#22D3EE');

      pxRect(ctx, 5, -55, 4, victoryRaise || p.anim === 'jump' || p.anim === 'collect' ? 3 : 2, '#78350F');
      drawPixelLimb(ctx, 1, -45, frontShoulder, frontElbow, '#06B6D4', '#FDE68A', true);
    } else {
      // Base OR Skin 1 Recolor (Biru Muda) — identical geometry & model, recolored palette when Biru Muda
      const scarfHi = isLightBlue ? '#FACC15' : '#F97316';
      const scarfLo = isLightBlue ? '#EAB308' : '#EA580C';
      const armBack = isLightBlue ? '#0EA5E9' : '#0369A1';
      const armFront = isLightBlue ? '#7DD3FC' : '#38BDF8';
      const pantsBack = isLightBlue ? '#1E3A8A' : '#1E293B';
      const pantsFront = isLightBlue ? '#2563EB' : '#334155';
      const shoeBack = isLightBlue ? '#0369A1' : '#B91C1C';
      const shoeFront = isLightBlue ? '#0284C7' : '#EF4444';
      const packDark = isLightBlue ? '#1E3A8A' : '#451A03';
      const packMid = isLightBlue ? '#2563EB' : '#92400E';
      const rollCol = isLightBlue ? '#38BDF8' : '#D97706';
      const jacketBody = isLightBlue ? '#38BDF8' : '#0284C7';
      const jacketHi = isLightBlue ? '#7DD3FC' : '#38BDF8';
      const jacketTrim = isLightBlue ? '#E0F2FE' : '#F8FAFC';
      const hairCol = isLightBlue ? '#78350F' : '#0F172A';
      const hairStreak = isLightBlue ? '#BAE6FD' : '#38BDF8';

      // 1. Pixel Scarf Tail
      pxRect(ctx, -18, -48 + swayOffset * 0.4, 13, 6, scarfHi);
      pxRect(ctx, -28, -42 + swayOffset, 12, 6, scarfLo);

      // 2. Back Pixel Arm & Leg
      drawPixelLimb(ctx, -3, -45, backShoulder, backElbow, armBack, '#FDE68A', false);
      drawPixelLeg(ctx, -3, -25, backHip, backKnee, pantsBack, shoeBack);

      // 3. Pixel Explorer Backpack & Bedroll
      pxRect(ctx, -17, -51, 10, 24, packDark);
      pxRect(ctx, -15, -49, 7, 20, packMid);
      pxRect(ctx, -17, -55, 11, 5, rollCol);
      pxRect(ctx, -14, -41, 4, 3, '#FACC15');

      // 4. Pixel Adventurer Jacket Torso
      pxRect(ctx, -10, -50, 20, 26, '#0F172A');
      pxRect(ctx, -8, -48, 16, 22, hurt ? '#EF4444' : jacketBody);
      pxRect(ctx, -8, -48, 8, 14, hurt ? '#FCA5A5' : jacketHi);
      pxRect(ctx, 1, -48, 4, 22, jacketTrim);
      pxRect(ctx, -9, -29, 18, 4, '#334155');
      pxRect(ctx, 1, -30, 4, 5, '#FACC15');

      // 5. Front Pixel Leg
      drawPixelLeg(ctx, 3, -25, frontHip, frontKnee, pantsFront, shoeFront);

      // 6. Blocky Pixel Head, Hair & Expressive Eyes
      pxRect(ctx, -11, -72, 22, 22, '#0F172A');
      pxRect(ctx, -9, -70, 18, 18, '#FDE68A');
      pxRect(ctx, -12, -74, 23, 7, hairCol);
      pxRect(ctx, -12, -68, 5, 11, hairCol);
      pxRect(ctx, -7, -72, 14, 3, hairStreak);
      pxRect(ctx, 2, -68, 4, 3, hairCol);

      // Eyes & Mouth
      if (hurt) {
        pxRect(ctx, 4, -63, 5, 2, '#0F172A');
        pxRect(ctx, 5, -64, 3, 4, '#0F172A');
      } else if (blink) {
        pxRect(ctx, 4, -61, 5, 2, '#0F172A');
      } else {
        pxRect(ctx, 4, -64, 5, 6, '#FFFFFF');
        pxRect(ctx, 6, -63, 3, 5, '#0F172A');
        pxRect(ctx, 7, -63, 1, 2, '#FFFFFF');
      }

      if (victoryRaise || p.anim === 'jump' || p.anim === 'collect') {
        pxRect(ctx, 5, -55, 4, 3, '#78350F');
      } else {
        pxRect(ctx, 5, -55, 4, 2, '#78350F');
      }

      // 7. Front Pixel Arm
      drawPixelLimb(ctx, 1, -45, frontShoulder, frontElbow, armFront, '#FDE68A', true);
    }
  }

  ctx.restore();
}

function drawDefaultFrontStanceSprite(
  ctx: CanvasRenderingContext2D,
  skinId: string,
  pose: HeroSpritePose,
  time: number
) {
  const isLightBlue = skinId === 'default_biru_muda';
  const isNeo = skinId === 'default_neo_explorer';

  const breath = Math.sin(time * 2.8);
  const sway = pose.swayOffset * 0.35;

  const jacketBody = isNeo ? '#1E293B' : isLightBlue ? '#38BDF8' : '#0284C7';
  const jacketHi = isNeo ? '#0284C7' : isLightBlue ? '#7DD3FC' : '#38BDF8';
  const jacketTrim = isNeo ? '#22D3EE' : isLightBlue ? '#E0F2FE' : '#F8FAFC';
  const armLeft = isNeo ? '#1E293B' : isLightBlue ? '#0EA5E9' : '#0369A1';
  const armRight = isNeo ? '#06B6D4' : isLightBlue ? '#7DD3FC' : '#38BDF8';
  const pantsCol = isNeo ? '#0F172A' : isLightBlue ? '#1E3A8A' : '#1E293B';
  const pantsHi = isNeo ? '#1E293B' : isLightBlue ? '#2563EB' : '#334155';
  const shoeCol = isNeo ? '#22D3EE' : isLightBlue ? '#0284C7' : '#EF4444';
  const scarfHi = isNeo ? '#22D3EE' : isLightBlue ? '#FACC15' : '#F97316';
  const scarfLo = isNeo ? '#06B6D4' : isLightBlue ? '#EAB308' : '#EA580C';
  const hairCol = isNeo ? '#0F172A' : isLightBlue ? '#78350F' : '#0F172A';
  const hairStreak = isNeo ? '#22D3EE' : isLightBlue ? '#BAE6FD' : '#38BDF8';
  const packDark = isNeo ? '#0F172A' : isLightBlue ? '#1E3A8A' : '#451A03';
  const packAccent = isNeo ? '#A78BFA' : isLightBlue ? '#38BDF8' : '#D97706';

  ctx.save();
  ctx.translate(0, Math.round(pose.bobY));

  // Backpack & roll peeking behind shoulders
  pxRect(ctx, -14, -52, 28, 19, packDark);
  pxRect(ctx, -12, -55, 24, 5, packAccent);
  if (isNeo) {
    pxRect(ctx, -14, -36, 4, 5, '#22D3EE');
    pxRect(ctx, 10, -36, 4, 5, '#22D3EE');
  }

  // Confident grounded A-stance legs (angled outward slightly)
  ctx.save();
  ctx.translate(-6, -25);
  ctx.rotate(0.09);
  pxRect(ctx, -4, -1, 8, 19, '#0F172A');
  pxRect(ctx, -3, 0, 6, 17, pantsCol);
  pxRect(ctx, -5, 17, 10, 8, '#0F172A');
  pxRect(ctx, -4, 18, 8, 5, shoeCol);
  pxRect(ctx, -4, 23, 8, 2, '#FFFFFF');
  ctx.restore();

  ctx.save();
  ctx.translate(6, -25);
  ctx.rotate(-0.09);
  pxRect(ctx, -4, -1, 8, 19, '#0F172A');
  pxRect(ctx, -3, 0, 6, 17, pantsHi);
  pxRect(ctx, -5, 17, 10, 8, '#0F172A');
  pxRect(ctx, -4, 18, 8, 5, shoeCol);
  pxRect(ctx, -4, 23, 8, 2, '#FFFFFF');
  ctx.restore();

  // Front Torso
  pxRect(ctx, -11, -50, 22, 26, '#0F172A');
  pxRect(ctx, -9, -48, 18, 22, pose.hurt ? '#EF4444' : jacketBody);
  pxRect(ctx, -9, -48, 7, 15, pose.hurt ? '#FCA5A5' : jacketHi);
  pxRect(ctx, -1.5, -48, 3, 22, jacketTrim);
  // Backpack shoulder straps
  pxRect(ctx, -8, -48, 2, 16, packDark);
  pxRect(ctx, 6, -48, 2, 16, packDark);
  // Belt + buckle
  pxRect(ctx, -10, -29, 20, 4, '#334155');
  pxRect(ctx, -2.5, -30, 5, 5, isNeo ? '#22D3EE' : '#FACC15');

  // Scarf collar & draping tail on left side
  pxRect(ctx, -10, -50, 20, 5, scarfHi);
  pxRect(ctx, -14, -46 + sway * 0.4, 7, 11, scarfHi);
  pxRect(ctx, -15, -37 + sway * 0.8, 6, 8, scarfLo);
  if (isNeo) {
    pxRect(ctx, 8, -46 + sway * 0.4, 6, 10, '#A78BFA');
  }

  // Viewer-left arm: bent with hand confidently on hip/belt
  drawPixelLimb(ctx, -10, -45, 0.42, -1.18, armLeft, '#FDE68A', true);

  // Viewer-right arm: relaxed forward-out ready gesture
  drawPixelLimb(ctx, 10, -45, -0.22 + breath * 0.03, -0.18, armRight, '#FDE68A', true);

  // Centered Head & Face
  pxRect(ctx, -11, -72, 22, 22, '#0F172A');
  pxRect(ctx, -9, -70, 18, 18, '#FDE68A');

  if (isNeo) {
    pxRect(ctx, -12, -77, 24, 9, '#0F172A');
    pxRect(ctx, -9, -80, 6, 4, '#38BDF8');
    pxRect(ctx, -2, -79, 7, 4, '#1E293B');
    pxRect(ctx, -8, -72, 16, 3, hairStreak);
    pxRect(ctx, -11, -68, 3, 9, '#0F172A');
    pxRect(ctx, 8, -68, 3, 9, '#0F172A');
  } else {
    pxRect(ctx, -12, -75, 24, 8, hairCol);
    pxRect(ctx, -8, -73, 16, 3, hairStreak);
    pxRect(ctx, -11, -68, 3, 9, hairCol);
    pxRect(ctx, 8, -68, 3, 9, hairCol);
  }

  // Both eyes facing viewer
  if (pose.hurt) {
    pxRect(ctx, -6, -63, 4, 2, '#0F172A');
    pxRect(ctx, 2, -63, 4, 2, '#0F172A');
  } else if (pose.blink) {
    pxRect(ctx, -6, -61, 4, 2, '#0F172A');
    pxRect(ctx, 2, -61, 4, 2, '#0F172A');
  } else {
    pxRect(ctx, -6, -64, 4, 6, '#FFFFFF');
    pxRect(ctx, -5, -63, 3, 5, '#0F172A');
    pxRect(ctx, -5, -63, 1, 2, '#FFFFFF');

    pxRect(ctx, 2, -64, 4, 6, '#FFFFFF');
    pxRect(ctx, 2, -63, 3, 5, '#0F172A');
    pxRect(ctx, 3, -63, 1, 2, '#FFFFFF');
  }

  if (isNeo) {
    pxRect(ctx, -8, -65, 16, 6, 'rgba(34, 211, 238, 0.42)');
    pxRect(ctx, -8, -65, 16, 2, '#22D3EE');
  }

  // Friendly smile
  pxRect(ctx, -2, -55, 4, 2, '#78350F');

  ctx.restore();
}

function drawAdventurerFrontStanceSprite(
  ctx: CanvasRenderingContext2D,
  skinId: string,
  pose: HeroSpritePose,
  time: number
) {
  const isSoulReaper = skinId === 'adventurer_explorer_green';
  const isArcaneWanderer = skinId === 'adventurer_shadow_trekker';

  const breath = Math.sin(time * 2.6);
  const sway = pose.swayOffset * 0.35;

  const skinColor = isSoulReaper ? '#E2E8F0' : '#FCD39D';
  const sleeveBack = isSoulReaper ? '#1E1035' : isArcaneWanderer ? '#065F46' : '#92400E';
  const sleeveFront = isSoulReaper ? '#3B0764' : isArcaneWanderer ? '#15803D' : '#D97706';
  const pantsBack = isSoulReaper ? '#090612' : isArcaneWanderer ? '#451A03' : '#44403C';
  const pantsFront = isSoulReaper ? '#18102B' : isArcaneWanderer ? '#78350F' : '#57534E';
  const shoeBack = isSoulReaper ? '#4C1D95' : isArcaneWanderer ? '#14532D' : '#78350F';
  const shoeFront = isSoulReaper ? '#7E22CE' : isArcaneWanderer ? '#B45309' : '#92400E';

  ctx.save();
  ctx.translate(0, Math.round(pose.bobY));

  if (isSoulReaper) {
    // ==================== SKIN ALTERNATIF 1 (UNGGULAN): SOUL REAPER ====================
    // 1. Wide asymmetrical tattered dark-fantasy cloak & shadow-wing shoulders
    pxRect(ctx, -26, -52 + sway * 0.3, 46, 36, '#090612');
    pxRect(ctx, -24, -50 + sway * 0.3, 42, 32, '#1E1035');
    pxRect(ctx, -29, -37 + sway * 0.6, 12, 23, '#2E1065');
    pxRect(ctx, 13, -36 - sway * 0.5, 9, 20, '#2E1065');
    // Jagged tattered cloak hem
    pxRect(ctx, -30, -18 + sway * 0.85, 8, 10, '#4C1D95');
    pxRect(ctx, -20, -13 + sway * 0.55, 7, 8, '#7E22CE');
    pxRect(ctx, 12, -16 - sway * 0.5, 7, 8, '#4C1D95');

    // 2. Wide menacing armored reaper boots stance
    ctx.save();
    ctx.translate(-8, -25);
    ctx.rotate(0.16);
    pxRect(ctx, -4, -1, 8, 19, '#0F172A');
    pxRect(ctx, -3, 0, 6, 17, pantsBack);
    pxRect(ctx, -5, 17, 10, 8, '#0F172A');
    pxRect(ctx, -4, 18, 8, 5, shoeBack);
    pxRect(ctx, -4, 23, 8, 2, '#C084FC');
    ctx.restore();

    ctx.save();
    ctx.translate(8, -25);
    ctx.rotate(-0.16);
    pxRect(ctx, -4, -1, 8, 19, '#0F172A');
    pxRect(ctx, -3, 0, 6, 17, pantsFront);
    pxRect(ctx, -5, 17, 10, 8, '#0F172A');
    pxRect(ctx, -4, 18, 8, 5, shoeFront);
    pxRect(ctx, -4, 23, 8, 2, '#C084FC');
    ctx.restore();

    // 3. Long Dark-Fantasy Trench Coat + Flared Winged Gothic Collar + Rib Armor
    pxRect(ctx, -11, -50, 22, 26, '#0F172A');
    pxRect(ctx, -9, -48, 18, 22, pose.hurt ? '#EF4444' : '#18102B');
    pxRect(ctx, -9, -48, 7, 19, pose.hurt ? '#FCA5A5' : '#2E1065');
    // Dramatic flared raven-wing gothic shoulder collars
    pxRect(ctx, -16, -55, 8, 9, '#090612');
    pxRect(ctx, -15, -54, 6, 7, '#4C1D95');
    pxRect(ctx, 8, -55, 8, 9, '#090612');
    pxRect(ctx, 9, -54, 6, 7, '#4C1D95');
    // Silver rib-armor clasps + glowing amethyst soul core
    pxRect(ctx, -5, -47, 10, 2, '#CBD5E1');
    pxRect(ctx, -4, -43, 8, 2, '#94A3B8');
    pxRect(ctx, -2, -41, 4, 5, '#C084FC');
    pxRect(ctx, -1, -40, 2, 2, '#FFFFFF');
    pxRect(ctx, -10, -29, 20, 4, '#4C1D95');
    pxRect(ctx, -2.5, -30, 5, 5, '#E9D5FF');
    // Split long coattails
    pxRect(ctx, -12, -25, 10, 12, '#090612');
    pxRect(ctx, 2, -25, 10, 12, '#090612');
    pxRect(ctx, -10, -25, 8, 10, '#2E1065');
    pxRect(ctx, 2, -25, 8, 10, '#2E1065');
    pxRect(ctx, -10, -17, 8, 2, '#A855F7');
    pxRect(ctx, 2, -17, 8, 2, '#A855F7');

    // 4. Left Arm raised outward channeling levitating Soul Lantern on mystic chain
    drawPixelLimb(ctx, -11, -45, 0.52 + breath * 0.03, -0.72, sleeveBack, skinColor, true);
    const lBob = Math.round(Math.sin(time * 3.5) * 1.5);
    pxRect(ctx, -22, -36, 1.5, 6 + lBob, '#CBD5E1');
    pxRect(ctx, -24.5, -30 + lBob, 7, 9, '#0F172A');
    pxRect(ctx, -23.5, -28 + lBob, 5, 5, Math.sin(time * 5) > 0 ? '#E9D5FF' : '#A855F7');
    pxRect(ctx, -22.5, -27 + lBob, 3, 3, '#FFFFFF');

    // 5. Right Arm wielding DIAGONAL Grim Reaper Scythe (Sabit Besar)
    drawPixelLimb(ctx, 11, -45, -0.45 + breath * 0.02, -0.82, sleeveFront, skinColor, true);
    ctx.save();
    ctx.translate(18, -36);
    ctx.rotate(0.16);
    // Twisted obsidian & silver-wrapped scythe shaft
    pxRect(ctx, -2.5, -36, 4.5, 72, '#090612');
    pxRect(ctx, -1.5, -35, 2.5, 70, '#2E1065');
    pxRect(ctx, -1.5, -35, 1, 70, '#7E22CE');
    pxRect(ctx, -3, -24, 5.5, 2.5, '#CBD5E1');
    pxRect(ctx, -3, -15, 5.5, 2, '#A855F7');
    pxRect(ctx, -2, 33, 3.5, 3, '#A855F7');
    // Skull/soul-orb scythe collar
    pxRect(ctx, -7, -36, 6, 4, '#0F172A');
    pxRect(ctx, -6, -35, 4, 2, '#94A3B8');
    pxRect(ctx, -4, -39, 8, 8, '#0F172A');
    pxRect(ctx, -3, -38, 6, 6, '#581C87');
    pxRect(ctx, -1.5, -36.5, 3, 3, Math.sin(time * 4.5) > 0 ? '#E9D5FF' : '#C084FC');
    // Sweeping crescent reaper scythe blade
    pxRect(ctx, 2, -40, 11, 5.5, '#0F172A');
    pxRect(ctx, 3, -39, 9, 3.5, '#CBD5E1');
    pxRect(ctx, 8, -36, 8, 6, '#0F172A');
    pxRect(ctx, 9, -35, 6, 4, '#E2E8F0');
    pxRect(ctx, 11, -31, 6, 7, '#0F172A');
    pxRect(ctx, 12, -30, 4, 5, '#F8FAFC');
    pxRect(ctx, 12, -24, 4.5, 5, '#0F172A');
    pxRect(ctx, 13, -23, 2.5, 3, '#A855F7');
    pxRect(ctx, 3, -35, 8, 2, '#A855F7');
    const wShift = Math.round(Math.sin(time * 4.2) * 2);
    pxRect(ctx, 15, -37 + wShift, 2, 2, '#E9D5FF');
    // Gripping fingers
    pxRect(ctx, -2.5, -2, 5, 6, '#4C1D95');
    pxRect(ctx, -2, -1, 4, 4, skinColor);
    ctx.restore();

    // 6. Horned Pointed Reaper Hood + Luminous Amethyst Eyes
    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);
    pxRect(ctx, -13, -76, 26, 9, '#090612');
    pxRect(ctx, -6, -80, 12, 5, '#090612');
    pxRect(ctx, -4, -79, 8, 4, '#1E1035');
    // Subtle dark mystic hood horns
    pxRect(ctx, -14, -79, 4, 5, '#4C1D95');
    pxRect(ctx, 10, -79, 4, 5, '#4C1D95');
    pxRect(ctx, -12, -70, 4, 17, '#1E1035');
    pxRect(ctx, 8, -70, 4, 17, '#1E1035');
    pxRect(ctx, -9, -74, 18, 2.5, '#7E22CE');
    pxRect(ctx, -1.5, -75, 3, 3, '#C084FC');
    pxRect(ctx, -9, -70, 18, 6, 'rgba(15, 6, 30, 0.78)');

    if (pose.hurt) {
      pxRect(ctx, -6, -63, 4, 2, '#0F172A');
      pxRect(ctx, 2, -63, 4, 2, '#0F172A');
    } else if (pose.blink) {
      pxRect(ctx, -6, -61, 4, 2, '#0F172A');
      pxRect(ctx, 2, -61, 4, 2, '#0F172A');
    } else {
      pxRect(ctx, -6, -64, 4, 5, '#3B0764');
      pxRect(ctx, -5, -63, 3, 3.5, '#C084FC');
      pxRect(ctx, -4, -63, 1.5, 1.5, '#FFFFFF');
      pxRect(ctx, 2, -64, 4, 5, '#3B0764');
      pxRect(ctx, 2, -63, 3, 3.5, '#C084FC');
      pxRect(ctx, 3, -63, 1.5, 1.5, '#FFFFFF');
    }
    pxRect(ctx, -2, -55, 4, 2, '#6B21A8');
  } else if (isArcaneWanderer) {
    // ==================== SKIN ALTERNATIF 2: ARCANE WANDERER ====================
    // 1. Emerald Traveler Cloak + Oversized Rolled Map Tube across back
    pxRect(ctx, -19, -50 + sway * 0.3, 36, 31, '#064E3B');
    pxRect(ctx, -17, -48 + sway * 0.3, 32, 27, '#15803D');
    pxRect(ctx, -22, -37 + sway * 0.55, 8, 18, '#16A34A');
    pxRect(ctx, -22, -21 + sway * 0.7, 9, 3, '#FACC15');
    pxRect(ctx, 11, -21 - sway * 0.4, 8, 3, '#FACC15');
    // Oversized rolled ancient map tube peeking over left shoulder
    pxRect(ctx, -22, -61, 13, 7, '#0F172A');
    pxRect(ctx, -21, -60, 11, 5, '#FEF3C7');
    pxRect(ctx, -17, -61, 3, 7, '#B45309');
    pxRect(ctx, -21, -60, 2, 5, '#F59E0B');

    // 2. Nimble Ranger Stride Legs (staggered front/back agile posture!)
    ctx.save();
    ctx.translate(-8, -25);
    ctx.rotate(0.2);
    pxRect(ctx, -4, -1, 8, 19, '#0F172A');
    pxRect(ctx, -3, 0, 6, 17, pantsBack);
    pxRect(ctx, -5, 17, 10, 8, '#0F172A');
    pxRect(ctx, -4, 18, 8, 5, shoeBack);
    pxRect(ctx, -4, 23, 8, 2, '#FACC15');
    ctx.restore();

    ctx.save();
    ctx.translate(5, -25);
    ctx.rotate(-0.04);
    pxRect(ctx, -4, -1, 8, 19, '#0F172A');
    pxRect(ctx, -3, 0, 6, 17, pantsFront);
    pxRect(ctx, -5, 17, 10, 8, '#0F172A');
    pxRect(ctx, -4, 18, 8, 5, shoeFront);
    pxRect(ctx, -4, 23, 8, 2, '#FACC15');
    ctx.restore();

    // 3. Asymmetric Emerald Ranger Poncho + Leather Bandolier with Mana Vials
    pxRect(ctx, -11, -50, 22, 26, '#0F172A');
    pxRect(ctx, -9, -48, 18, 22, pose.hurt ? '#EF4444' : '#14532D');
    pxRect(ctx, -9, -48, 9, 20, pose.hurt ? '#FCA5A5' : '#15803D');
    // Asymmetric hooded shoulder poncho capelet with gold zigzag hem
    pxRect(ctx, -13, -51, 26, 10, '#065F46');
    pxRect(ctx, -12, -50, 24, 8, '#16A34A');
    pxRect(ctx, -13, -42, 26, 2, '#FACC15');
    pxRect(ctx, -5, -41, 10, 4, '#15803D');
    pxRect(ctx, -3, -38, 6, 2, '#FACC15');
    // Diagonal bandolier strap with glowing mana vials
    pxRect(ctx, -8, -46, 3.5, 17, '#78350F');
    pxRect(ctx, -7, -41, 3, 4, '#34D399'); // chest mana vial
    pxRect(ctx, -5, -35, 3, 4, '#38BDF8'); // secondary vial
    pxRect(ctx, -10, -29, 20, 4, '#451A03');
    pxRect(ctx, -2, -30, 4, 5, '#FACC15');
    // Lower ranger tunic skirt split
    pxRect(ctx, -10, -25, 20, 6, '#065F46');
    pxRect(ctx, -10, -20, 20, 2, '#FACC15');

    // 4. Left Arm bent across torso holding Glowing Runic Wayfinder Compass
    drawPixelLimb(ctx, -11, -45, 0.36 + breath * 0.03, -1.16, sleeveBack, skinColor, true);
    pxRect(ctx, -15, -36, 9, 9, '#0F172A');
    pxRect(ctx, -14, -35, 7, 7, '#B45309');
    pxRect(ctx, -13, -34, 5, 5, '#064E3B');
    pxRect(ctx, -11.5, -32.5, 2.5, 2.5, '#6EE7B7');

    // 5. Right Arm extended outward planting Gnarled Antler-Branch Crystal Greatstaff
    drawPixelLimb(ctx, 11, -45, -0.52 + breath * 0.02, -0.76, sleeveFront, skinColor, true);
    // Tall gnarled wooden shaft at x = +19
    pxRect(ctx, 17, -58, 4.5, 58, '#0F172A');
    pxRect(ctx, 18, -57, 2.5, 56, '#78350F');
    pxRect(ctx, 16.5, -45, 3.5, 14, '#92400E');
    pxRect(ctx, 18, -24, 3.5, 10, '#B45309');
    pxRect(ctx, 16.5, -50, 5.5, 2.5, '#FACC15');
    pxRect(ctx, 16.5, -16, 5.5, 2.5, '#F59E0B');
    pxRect(ctx, 17.5, -3, 3.5, 3, '#D97706');
    // Hanging golden talisman charm below grip
    pxRect(ctx, 21.5, -48, 2, 6, '#FACC15');
    pxRect(ctx, 21, -42, 3, 3, '#34D399');
    // Antler-like forked wooden branches cradling floating prism crystal
    pxRect(ctx, 13, -67, 3.5, 11, '#0F172A');
    pxRect(ctx, 14, -66, 2, 9, '#92400E');
    pxRect(ctx, 11, -69, 3, 4, '#78350F');
    pxRect(ctx, 22, -67, 3.5, 11, '#0F172A');
    pxRect(ctx, 22.5, -66, 2, 9, '#B45309');
    pxRect(ctx, 24, -69, 3, 4, '#92400E');
    pxRect(ctx, 15.5, -59, 7.5, 2.5, '#FACC15');
    // Radiant levitating Emerald-Cyan Prism Crystal
    const gemBob = Math.round(Math.sin(time * 3.8) * 1.5);
    pxRect(ctx, 16, -74 + gemBob, 6.5, 10, '#0F172A');
    pxRect(ctx, 17, -73 + gemBob, 4.5, 8, '#10B981');
    pxRect(ctx, 18, -72 + gemBob, 2.5, 6, '#6EE7B7');
    pxRect(ctx, 18, -70 + gemBob, 1.5, 2, '#FFFFFF');
    const orbX = Math.round(Math.cos(time * 3.4) * 5.5);
    pxRect(ctx, 18.5 + orbX, -70 - gemBob, 2, 2, '#FEF08A');
    pxRect(ctx, 18.5 - orbX, -67 + gemBob, 2, 2, '#FACC15');
    pxRect(ctx, 16.5, -37, 5, 7, '#451A03');
    pxRect(ctx, 17, -35, 4, 4, skinColor);

    // 6. Emerald Forest Hood + Twin Golden Plumes + Copper Bangs
    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);
    pxRect(ctx, -13, -76, 26, 9, '#064E3B');
    pxRect(ctx, -12, -70, 4, 16, '#15803D');
    pxRect(ctx, 8, -70, 4, 16, '#15803D');
    pxRect(ctx, -9, -74, 18, 2.5, '#FACC15');
    // Twin golden leaf/feather plumes
    pxRect(ctx, -14, -79, 6, 6, '#F59E0B');
    pxRect(ctx, -13, -78, 4, 4, '#FEF08A');
    pxRect(ctx, -10, -80, 4, 4, '#D97706');
    pxRect(ctx, -7, -70, 14, 3, '#92400E');

    if (pose.hurt) {
      pxRect(ctx, -6, -63, 4, 2, '#0F172A');
      pxRect(ctx, 2, -63, 4, 2, '#0F172A');
    } else if (pose.blink) {
      pxRect(ctx, -6, -61, 4, 2, '#0F172A');
      pxRect(ctx, 2, -61, 4, 2, '#0F172A');
    } else {
      pxRect(ctx, -6, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, -5, -63, 3, 5, '#92400E');
      pxRect(ctx, -5, -63, 1, 2, '#FFFFFF');
      pxRect(ctx, 2, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, 2, -63, 3, 5, '#92400E');
      pxRect(ctx, 3, -63, 1, 2, '#FFFFFF');
    }
    pxRect(ctx, -2, -55, 4, 2, '#78350F');
  } else {
    // ==================== SKIN KLASIK/BAWAAN: EKSPEDISI KLASIK ====================
    // Simple grounded classic explorer stance
    pxRect(ctx, -15, -52, 30, 19, '#451A03');
    pxRect(ctx, -14, -56, 28, 5, '#F59E0B');
    pxRect(ctx, -15, -49, 4, 14, '#78350F');
    pxRect(ctx, 11, -49, 4, 14, '#78350F');

    ctx.save();
    ctx.translate(-6, -25);
    ctx.rotate(0.08);
    pxRect(ctx, -4, -1, 8, 19, '#0F172A');
    pxRect(ctx, -3, 0, 6, 17, pantsBack);
    pxRect(ctx, -5, 17, 10, 8, '#0F172A');
    pxRect(ctx, -4, 18, 8, 5, shoeBack);
    pxRect(ctx, -4, 23, 8, 2, '#FFFFFF');
    ctx.restore();

    ctx.save();
    ctx.translate(6, -25);
    ctx.rotate(-0.08);
    pxRect(ctx, -4, -1, 8, 19, '#0F172A');
    pxRect(ctx, -3, 0, 6, 17, pantsFront);
    pxRect(ctx, -5, 17, 10, 8, '#0F172A');
    pxRect(ctx, -4, 18, 8, 5, shoeFront);
    pxRect(ctx, -4, 23, 8, 2, '#FFFFFF');
    ctx.restore();

    pxRect(ctx, -11, -50, 22, 26, '#0F172A');
    pxRect(ctx, -9, -48, 18, 22, pose.hurt ? '#EF4444' : '#4D7C0F');
    pxRect(ctx, -9, -48, 6, 20, pose.hurt ? '#FCA5A5' : '#D97706');
    pxRect(ctx, 3, -48, 6, 20, pose.hurt ? '#FCA5A5' : '#D97706');
    pxRect(ctx, -8, -42, 4, 5, '#B45309');
    pxRect(ctx, 4, -42, 4, 5, '#B45309');
    pxRect(ctx, -9, -50, 18, 4, '#DC2626');
    pxRect(ctx, -3, -47, 6, 7, '#B91C1C');
    pxRect(ctx, -10, -29, 20, 4, '#451A03');
    pxRect(ctx, -2.5, -30, 5, 5, '#FACC15');

    // Left arm relaxed on belt
    drawPixelLimb(ctx, -11, -45, 0.36, -1.08, sleeveBack, skinColor, true);

    // Right arm holding simple straight wooden explorer staff upright
    drawPixelLimb(ctx, 11, -45, -0.34 + breath * 0.02, -0.96, sleeveFront, skinColor, true);
    pxRect(ctx, 15, -62, 4.5, 62, '#0F172A');
    pxRect(ctx, 16, -61, 2.5, 60, '#92400E');
    pxRect(ctx, 16, -61, 1, 60, '#B45309');
    pxRect(ctx, 14.5, -53, 5.5, 2.5, '#FACC15');
    pxRect(ctx, 15.5, -3, 3.5, 3, '#64748B');
    pxRect(ctx, 13.5, -68, 7.5, 7, '#451A03');
    pxRect(ctx, 14.5, -67, 5.5, 5, time % 2 > 1 ? '#FACC15' : '#F59E0B');
    pxRect(ctx, 15.5, -66, 2, 2, '#FFFFFF');
    pxRect(ctx, 14.5, -37, 5, 6, '#D97706');
    pxRect(ctx, 15, -35, 4, 4, skinColor);

    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);
    pxRect(ctx, -11, -69, 3, 8, '#451A03');
    pxRect(ctx, 8, -69, 3, 8, '#451A03');
    pxRect(ctx, -16, -73, 32, 4, '#0F172A');
    pxRect(ctx, -15, -72, 30, 3, '#D97706');
    pxRect(ctx, -10, -80, 20, 8, '#0F172A');
    pxRect(ctx, -9, -79, 18, 6, '#B45309');
    pxRect(ctx, -9, -74, 18, 2, '#FACC15');

    if (pose.hurt) {
      pxRect(ctx, -6, -63, 4, 2, '#0F172A');
      pxRect(ctx, 2, -63, 4, 2, '#0F172A');
    } else if (pose.blink) {
      pxRect(ctx, -6, -61, 4, 2, '#0F172A');
      pxRect(ctx, 2, -61, 4, 2, '#0F172A');
    } else {
      pxRect(ctx, -6, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, -5, -63, 3, 5, '#0F172A');
      pxRect(ctx, -5, -63, 1, 2, '#FFFFFF');
      pxRect(ctx, 2, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, 2, -63, 3, 5, '#0F172A');
      pxRect(ctx, 3, -63, 1, 2, '#FFFFFF');
    }
    pxRect(ctx, -2, -55, 4, 2, '#78350F');
  }

  ctx.restore();
}

function drawResearcherFrontStanceSprite(
  ctx: CanvasRenderingContext2D,
  skinId: string,
  pose: HeroSpritePose,
  time: number
) {
  const isCrystalRanger = skinId === 'researcher_lab_blue';
  const isCelestial = skinId === 'researcher_quantum_tech';

  const breath = Math.sin(time * 2.5);
  const sway = pose.swayOffset * 0.35;

  const skinColor = '#FDE68A';
  const coatBack = isCelestial ? '#E2E8F0' : isCrystalRanger ? '#1E3A8A' : '#CBD5E1';
  const coatMain = isCelestial ? '#FFFFFF' : isCrystalRanger ? '#1D4ED8' : '#F8FAFC';
  const coatLight = isCelestial ? '#FEF9C3' : isCrystalRanger ? '#38BDF8' : '#FFFFFF';
  const pantsBack = isCelestial ? '#CBD5E1' : isCrystalRanger ? '#0F172A' : '#1E293B';
  const pantsFront = isCelestial ? '#F8FAFC' : isCrystalRanger ? '#1E293B' : '#334155';
  const shoeBack = isCelestial ? '#D97706' : isCrystalRanger ? '#0284C7' : '#0F766E';
  const shoeFront = isCelestial ? '#FACC15' : isCrystalRanger ? '#38BDF8' : '#14B8A6';

  ctx.save();
  ctx.translate(0, Math.round(pose.bobY));

  if (isCrystalRanger) {
    // ==================== SKIN ALTERNATIF 1 (UNGGULAN): CRYSTAL RANGER ====================
    // 1. Tech Ranger Capelet + Twin Crystal Stabilizer Fins + Sleek Silver-Blue Side Tail
    pxRect(ctx, -18, -49 + sway * 0.3, 36, 24, '#0F172A');
    pxRect(ctx, -16, -47 + sway * 0.3, 32, 20, '#0369A1');
    pxRect(ctx, -20, -31 + sway * 0.55, 8, 10, '#0EA5E9');
    pxRect(ctx, 12, -31 - sway * 0.45, 8, 10, '#0EA5E9');
    pxRect(ctx, -20, -23 + sway * 0.65, 8, 2, '#BAE6FD');
    pxRect(ctx, 12, -23 - sway * 0.5, 8, 2, '#BAE6FD');
    pxRect(ctx, -14, -67 + sway * 0.25, 5, 22, '#CBD5E1');
    pxRect(ctx, -15, -49 + sway * 0.5, 4, 8, '#94A3B8');

    // 2. Agile Tactical Wide-Stance Greaves (distinct from Classic & Celestial!)
    ctx.save();
    ctx.translate(-6.5, -25);
    ctx.rotate(0.11);
    pxRect(ctx, -3.5, -1, 7, 19, '#0F172A');
    pxRect(ctx, -2.5, 0, 5, 17, pantsBack);
    pxRect(ctx, -4.5, 17, 9, 8, '#0F172A');
    pxRect(ctx, -3.5, 18, 7, 5, shoeBack);
    pxRect(ctx, -3.5, 23, 7, 2, '#BAE6FD');
    ctx.restore();

    ctx.save();
    ctx.translate(6.5, -25);
    ctx.rotate(-0.12);
    pxRect(ctx, -3.5, -1, 7, 19, '#0F172A');
    pxRect(ctx, -2.5, 0, 5, 17, pantsFront);
    pxRect(ctx, -4.5, 17, 9, 8, '#0F172A');
    pxRect(ctx, -3.5, 18, 7, 5, shoeFront);
    pxRect(ctx, -3.5, 23, 7, 2, '#BAE6FD');
    ctx.restore();

    // 3. Sapphire-Cobalt Armored Coat + Asymmetric Giant Crystal Shoulder Pauldron + Split Diamond Tailcoat
    pxRect(ctx, -10, -50, 20, 27, '#0F172A');
    pxRect(ctx, -8, -48, 16, 23, pose.hurt ? '#EF4444' : coatMain);
    pxRect(ctx, -8, -48, 6, 22, pose.hurt ? '#FCA5A5' : coatLight);
    // Asymmetric glowing crystal pauldron on viewer-left shoulder
    pxRect(ctx, -14, -54, 10, 8, '#0F172A');
    pxRect(ctx, -13, -53, 8, 6, '#0284C7');
    pxRect(ctx, -12, -55, 5, 4, '#67E8F9');
    pxRect(ctx, -11, -54, 2, 2, '#FFFFFF');
    // Silver-cyan armor placket + glowing crystal chest core
    pxRect(ctx, -3.5, -48, 7, 22, '#0F172A');
    pxRect(ctx, -2.5, -47, 5, 20, '#E0F2FE');
    pxRect(ctx, -2, -43, 4, 5, '#0EA5E9');
    pxRect(ctx, -1, -42, 2, 3, '#FFFFFF');
    pxRect(ctx, -9, -30, 18, 4, '#0F172A');
    pxRect(ctx, -2.5, -31, 5, 5, '#38BDF8');
    // Split armored cobalt tailcoat flaps
    pxRect(ctx, -12, -25, 9, 11, '#0F172A');
    pxRect(ctx, 3, -25, 9, 11, '#0F172A');
    pxRect(ctx, -10, -25, 7, 9, '#0369A1');
    pxRect(ctx, 3, -25, 7, 9, '#0369A1');
    pxRect(ctx, -10, -18, 7, 2, '#67E8F9');
    pxRect(ctx, 3, -18, 7, 2, '#67E8F9');

    // 4. Left Arm extended sharply outward projecting Large Holographic Hex-Grid Analysis Screen
    drawPixelLimb(ctx, -10, -45, 0.55, -0.76 + breath * 0.03, coatBack, skinColor, true);
    pxRect(ctx, -26, -47, 15, 11, '#0F172A');
    pxRect(ctx, -25, -46, 13, 9, 'rgba(14, 165, 233, 0.88)');
    pxRect(ctx, -24, -44, 9, 2, '#E0F2FE');
    pxRect(ctx, -24, -41, 6, 1.5, '#67E8F9');
    pxRect(ctx, -17, -41, 3, 2, '#FFFFFF');
    const cBob = Math.round(Math.sin(time * 4) * 1.5);
    pxRect(ctx, -20, -52 + cBob, 3.5, 4.5, '#38BDF8');
    pxRect(ctx, -19.5, -51 + cBob, 2, 2, '#FFFFFF');

    // 5. Right Arm raised boldly wielding Twin-Prong Crystal Resonance Lance (NO magnifying glass!)
    drawPixelLimb(ctx, 10, -45, -0.46 + breath * 0.02, -0.86, coatLight, skinColor, true);
    pxRect(ctx, 16.5, -58, 4, 58, '#0F172A');
    pxRect(ctx, 17.5, -57, 2, 56, '#94A3B8');
    pxRect(ctx, 17.5, -57, 1, 56, '#E2E8F0');
    pxRect(ctx, 15.5, -52, 6, 3, '#0284C7');
    pxRect(ctx, 16, -3, 5, 3, '#38BDF8');
    pxRect(ctx, 13, -64, 3.5, 7, '#0F172A');
    pxRect(ctx, 14, -63, 2, 5, '#CBD5E1');
    pxRect(ctx, 20.5, -64, 3.5, 7, '#0F172A');
    pxRect(ctx, 21, -63, 2, 5, '#CBD5E1');
    const orbBob = Math.round(Math.sin(time * 3.8) * 1.5);
    pxRect(ctx, 15, -75 + orbBob, 7, 11, '#0F172A');
    pxRect(ctx, 16, -74 + orbBob, 5, 9, '#0EA5E9');
    pxRect(ctx, 17, -73 + orbBob, 3, 7, '#67E8F9');
    pxRect(ctx, 17.5, -71 + orbBob, 2, 2, '#FFFFFF');
    const sx = Math.round(Math.cos(time * 3.6) * 5.5);
    pxRect(ctx, 17.5 + sx, -71 - orbBob, 2, 2, '#BAE6FD');
    pxRect(ctx, 17.5 - sx, -67 + orbBob, 2, 2, '#38BDF8');
    pxRect(ctx, 16, -36, 5, 5, '#0EA5E9');
    pxRect(ctx, 16.5, -35, 4, 3.5, skinColor);

    // 6. Silver-Blue Hair + Crystal Headpiece + Cyan Holographic Targeting Visor
    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);
    pxRect(ctx, -12, -74, 24, 7, '#CBD5E1');
    pxRect(ctx, -11, -68, 3, 11, '#94A3B8');
    pxRect(ctx, 8, -68, 3, 12, '#94A3B8');
    pxRect(ctx, -8, -72, 16, 2.5, '#38BDF8');
    pxRect(ctx, -13, -72, 3, 6, '#0EA5E9');
    pxRect(ctx, -2, -76, 4, 5, '#38BDF8');
    pxRect(ctx, -1, -75, 2, 3, '#E0F2FE');

    if (pose.hurt) {
      pxRect(ctx, -6, -63, 4, 2, '#0F172A');
      pxRect(ctx, 2, -63, 4, 2, '#0F172A');
    } else if (pose.blink) {
      pxRect(ctx, -6, -61, 4, 2, '#0F172A');
      pxRect(ctx, 2, -61, 4, 2, '#0F172A');
    } else {
      pxRect(ctx, -6, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, -5, -63, 3, 5, '#0EA5E9');
      pxRect(ctx, -5, -63, 1, 2, '#FFFFFF');
      pxRect(ctx, 2, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, 2, -63, 3, 5, '#0EA5E9');
      pxRect(ctx, 3, -63, 1, 2, '#FFFFFF');
    }
    pxRect(ctx, 1, -65, 7, 6, 'rgba(56, 189, 248, 0.46)');
    pxRect(ctx, 1, -65, 7, 1.5, '#67E8F9');
    pxRect(ctx, 8, -63, 2, 1.5, '#0EA5E9');
    pxRect(ctx, -7, -58, 2, 1.5, '#FB7185');
    pxRect(ctx, 5, -58, 2, 1.5, '#FB7185');
    pxRect(ctx, -2, -55, 4, 2, '#9D174D');
  } else if (isCelestial) {
    // ==================== SKIN ALTERNATIF 2: CELESTIAL RESEARCHER ====================
    // Serene floating oracle posture, golden starlight gown, constellation scroll & golden armillary orrery scepter
    const hoverOffset = Math.round(Math.sin(time * 2.2) * 1.0);
    ctx.translate(0, hoverOffset);

    // 1. Twin Luminous White-Gold Celestial Wing Sashes arching outward behind shoulders
    pxRect(ctx, -23, -51 + sway * 0.3, 14, 24, '#FEF3C7');
    pxRect(ctx, -21, -49 + sway * 0.3, 11, 20, '#FFFFFF');
    pxRect(ctx, -25, -30 + sway * 0.65, 10, 14, '#FDE68A');
    pxRect(ctx, -25, -18 + sway * 0.85, 7, 5, '#F59E0B');

    pxRect(ctx, 9, -51 - sway * 0.3, 14, 24, '#FEF3C7');
    pxRect(ctx, 10, -49 - sway * 0.3, 11, 20, '#FFFFFF');
    pxRect(ctx, 15, -30 - sway * 0.65, 10, 14, '#FDE68A');
    pxRect(ctx, 18, -18 - sway * 0.85, 7, 5, '#F59E0B');
    // Long flowing champagne-platinum hair behind shoulders
    pxRect(ctx, -14, -67 + sway * 0.2, 5, 22, '#E2E8F0');
    pxRect(ctx, 9, -67 - sway * 0.2, 5, 22, '#E2E8F0');

    // 2. Gracefully Poised Hovering Feet Stance (closer together, light floating elegance)
    ctx.save();
    ctx.translate(-3.5, -25);
    ctx.rotate(-0.04);
    pxRect(ctx, -3, -1, 6, 18, '#0F172A');
    pxRect(ctx, -2, 0, 4, 16, pantsBack);
    pxRect(ctx, -4, 16, 8, 7, '#0F172A');
    pxRect(ctx, -3, 17, 6, 4, shoeBack);
    pxRect(ctx, -3, 21, 6, 2, '#FEF08A');
    ctx.restore();

    ctx.save();
    ctx.translate(3.5, -25);
    ctx.rotate(0.04);
    pxRect(ctx, -3, -1, 6, 18, '#0F172A');
    pxRect(ctx, -2, 0, 4, 16, pantsFront);
    pxRect(ctx, -4, 16, 8, 7, '#0F172A');
    pxRect(ctx, -3, 17, 6, 4, shoeFront);
    pxRect(ctx, -3, 21, 6, 2, '#FEF08A');
    ctx.restore();

    // 3. Pearl-Ivory & Solar-Gold Celestial Mantle Gown + Scalloped Star-Collar Capelet
    pxRect(ctx, -10, -50, 20, 27, '#0F172A');
    pxRect(ctx, -8, -48, 16, 23, pose.hurt ? '#EF4444' : coatMain);
    pxRect(ctx, -8, -48, 6, 22, pose.hurt ? '#FCA5A5' : coatLight);
    // Scalloped golden star-collar capelet & twin royal shoulder pauldrons
    pxRect(ctx, -13, -51, 9, 6, '#F59E0B');
    pxRect(ctx, -12, -50, 7, 4, '#FACC15');
    pxRect(ctx, 4, -51, 9, 6, '#F59E0B');
    pxRect(ctx, 5, -50, 7, 4, '#FACC15');
    pxRect(ctx, -9, -48, 18, 5, '#FEF3C7');
    pxRect(ctx, -9, -44, 18, 2, '#F59E0B');
    // Embroidered solar-gold corset + celestial sapphire gem
    pxRect(ctx, -3.5, -44, 7, 13, '#F59E0B');
    pxRect(ctx, -2.5, -43, 5, 10, '#FEF08A');
    pxRect(ctx, -2, -41, 4, 4, '#38BDF8');
    pxRect(ctx, -9, -30, 18, 4, '#D97706');
    pxRect(ctx, -2.5, -31, 5, 6, '#FEF08A');
    // Sweeping celestial ivory-gold gown skirt
    pxRect(ctx, -13, -25, 26, 15, '#0F172A');
    pxRect(ctx, -11, -25, 22, 13, pose.hurt ? '#EF4444' : '#FFFFFF');
    pxRect(ctx, -11, -15, 22, 3, '#FACC15');
    pxRect(ctx, -2, -25, 4, 13, '#FEF08A');

    // 4. Left Arm extended gracefully low-outward holding Golden Star-Chart Constellation Scroll
    drawPixelLimb(ctx, -10, -45, 0.48 + breath * 0.03, -0.56, coatBack, skinColor, true);
    pxRect(ctx, -25, -36, 11, 13, '#0F172A');
    pxRect(ctx, -24, -35, 9, 11, '#FFFBEB');
    pxRect(ctx, -25, -37, 11, 2.5, '#D97706');
    pxRect(ctx, -25, -24, 11, 2.5, '#D97706');
    // Constellation starlight pattern drawn on scroll
    pxRect(ctx, -22, -33, 2, 2, '#0284C7');
    pxRect(ctx, -18, -30, 2, 2, '#F59E0B');
    pxRect(ctx, -21, -28, 2, 2, '#38BDF8');

    // 5. Right Arm holding Golden Celestial Armillary Orrery Scepter (NO book, NO crystal lance!)
    drawPixelLimb(ctx, 10, -45, -0.4 + breath * 0.02, -0.92, coatLight, skinColor, true);
    pxRect(ctx, 16, -47, 3.5, 47, '#0F172A');
    pxRect(ctx, 16.5, -46, 2.5, 45, '#D97706');
    pxRect(ctx, 16.5, -46, 1, 45, '#FEF08A');
    pxRect(ctx, 15, -3, 5, 3, '#FACC15');
    // Golden crescent cradle & concentric rotating astrolabe orrery rings
    const floatY = Math.round(Math.sin(time * 3.2) * 1.4) - 56;
    pxRect(ctx, 13, -49, 9, 3.5, '#F59E0B');
    pxRect(ctx, 11.5, floatY - 5, 12, 12, 'rgba(250, 204, 21, 0.26)');
    const rot = time * 2.6;
    for (let i = 0; i < 4; i += 1) {
      const a = rot + (i * Math.PI) / 2;
      const gx = Math.round(Math.cos(a) * 6.5) + 17.5;
      const gy = Math.round(Math.sin(a) * 4.5) + floatY + 1;
      pxRect(ctx, gx - 1.5, gy - 1.5, 2.5, 2.5, i % 2 === 0 ? '#F59E0B' : '#FEF08A');
    }
    pxRect(ctx, 14, floatY - 2.5, 7, 7, '#0F172A');
    pxRect(ctx, 15, floatY - 1.5, 5, 5, '#38BDF8');
    pxRect(ctx, 16, floatY - 0.5, 3, 3, '#FEF08A');
    pxRect(ctx, 16.5, floatY, 1.5, 1.5, '#FFFFFF');
    pxRect(ctx, 16.5, floatY - 8 - Math.round(Math.sin(time * 4) * 1.5), 2, 2, '#F59E0B');
    pxRect(ctx, 15.5, -36, 4.5, 4.5, '#FACC15');
    pxRect(ctx, 16, -35, 3.5, 3, skinColor);

    // 6. Halo Crown, Sun Diadem, Pearl-Platinum Hair & Luminous Sky Eyes
    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);
    pxRect(ctx, -11, -77, 22, 2.5, '#F59E0B');
    pxRect(ctx, -9, -78, 18, 2, '#FEF08A');
    pxRect(ctx, -2, -79, 4, 3, '#F59E0B');
    pxRect(ctx, -12, -74, 24, 7, '#E2E8F0');
    pxRect(ctx, -11, -68, 3, 13, '#F8FAFC');
    pxRect(ctx, 8, -68, 3, 13, '#F8FAFC');
    pxRect(ctx, -8, -72, 16, 3, '#FEF9C3');
    pxRect(ctx, -9, -72, 18, 2.5, '#FACC15');
    pxRect(ctx, -2, -73, 4, 3.5, '#38BDF8');

    if (pose.hurt) {
      pxRect(ctx, -6, -63, 4, 2, '#0F172A');
      pxRect(ctx, 2, -63, 4, 2, '#0F172A');
    } else if (pose.blink) {
      pxRect(ctx, -6, -61, 4, 2, '#0F172A');
      pxRect(ctx, 2, -61, 4, 2, '#0F172A');
    } else {
      pxRect(ctx, -6, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, -5, -63, 3, 5, '#0284C7');
      pxRect(ctx, -5, -63, 1, 2, '#FFFFFF');
      pxRect(ctx, 2, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, 2, -63, 3, 5, '#0284C7');
      pxRect(ctx, 3, -63, 1, 2, '#FFFFFF');
    }
    pxRect(ctx, -7, -65, 14, 1.5, 'rgba(250, 204, 21, 0.72)');
    pxRect(ctx, -7, -58, 2, 1.5, '#FB7185');
    pxRect(ctx, 5, -58, 2, 1.5, '#FB7185');
    pxRect(ctx, -2, -55, 4, 2, '#9D174D');
  } else {
    // ==================== SKIN KLASIK/BAWAAN: JAS LAB STANDAR ====================
    // Classic white lab coat, neat ponytail, notebook & magnifying glass
    pxRect(ctx, -15, -67 + sway * 0.2, 5, 24, '#78350F');
    pxRect(ctx, -16, -50 + sway * 0.45, 5, 11, '#92400E');
    pxRect(ctx, -14, -67, 4, 3, '#14B8A6');

    ctx.save();
    ctx.translate(-4.5, -25);
    ctx.rotate(0.03);
    pxRect(ctx, -3.5, -1, 7, 19, '#0F172A');
    pxRect(ctx, -2.5, 0, 5, 17, pantsBack);
    pxRect(ctx, -4.5, 17, 9, 8, '#0F172A');
    pxRect(ctx, -3.5, 18, 7, 5, shoeBack);
    pxRect(ctx, -3.5, 23, 7, 2, '#FFFFFF');
    ctx.restore();

    ctx.save();
    ctx.translate(4.5, -25);
    ctx.rotate(-0.03);
    pxRect(ctx, -3.5, -1, 7, 19, '#0F172A');
    pxRect(ctx, -2.5, 0, 5, 17, pantsFront);
    pxRect(ctx, -4.5, 17, 9, 8, '#0F172A');
    pxRect(ctx, -3.5, 18, 7, 5, shoeFront);
    pxRect(ctx, -3.5, 23, 7, 2, '#FFFFFF');
    ctx.restore();

    pxRect(ctx, -10, -50, 20, 27, '#0F172A');
    pxRect(ctx, -8, -48, 16, 23, pose.hurt ? '#EF4444' : coatMain);
    pxRect(ctx, -8, -48, 6, 22, pose.hurt ? '#FCA5A5' : coatLight);
    pxRect(ctx, -3.5, -48, 7, 16, pose.hurt ? '#FECACA' : '#0D9488');
    pxRect(ctx, -2, -48, 4, 6, '#14B8A6');
    pxRect(ctx, 4, -39, 3, 4, '#0284C7');
    pxRect(ctx, -9, -29, 18, 3, '#475569');
    pxRect(ctx, -10, -25, 9, 7, '#0F172A');
    pxRect(ctx, 1, -25, 9, 7, '#0F172A');
    pxRect(ctx, -8, -25, 7, 5, coatMain);
    pxRect(ctx, 1, -25, 7, 5, coatMain);

    drawPixelLimb(ctx, -10, -45, 0.34, -1.08 + breath * 0.02, coatBack, skinColor, true);
    pxRect(ctx, -20, -41, 14, 10, '#0F172A');
    pxRect(ctx, -19, -40, 12, 8, '#0F766E');
    pxRect(ctx, -18, -39, 4.5, 6, '#F8FAFC');
    pxRect(ctx, -12.5, -39, 4.5, 6, '#F8FAFC');
    pxRect(ctx, -17, -38, 2.5, 1, '#64748B');
    pxRect(ctx, -17, -36, 2.5, 1, '#64748B');
    pxRect(ctx, -11.5, -38, 2.5, 1, '#64748B');
    pxRect(ctx, -13.5, -39, 1, 7, '#F59E0B');

    drawPixelLimb(ctx, 10, -45, -0.32 + breath * 0.02, -1.08, coatLight, skinColor, true);
    pxRect(ctx, 15, -42, 3, 7, '#0F172A');
    pxRect(ctx, 15.5, -41, 2, 5, '#78350F');
    pxRect(ctx, 15, -40, 3, 2, skinColor);
    pxRect(ctx, 11.5, -52, 10, 10, '#0F172A');
    pxRect(ctx, 12.5, -51, 8, 8, '#94A3B8');
    pxRect(ctx, 13.5, -50, 6, 6, '#FFFFFF');
    pxRect(ctx, 13.5, -50, 6, 6, 'rgba(125, 211, 252, 0.52)');
    if (Math.sin(time * 4) > -0.6) {
      pxRect(ctx, 14.5, -49, 2, 2, '#FFFFFF');
    }

    pxRect(ctx, -11, -72, 22, 22, '#0F172A');
    pxRect(ctx, -9, -70, 18, 18, skinColor);
    pxRect(ctx, -12, -74, 24, 7, '#78350F');
    pxRect(ctx, -11, -68, 3, 10, '#78350F');
    pxRect(ctx, 8, -68, 3, 10, '#78350F');
    pxRect(ctx, -7, -72, 14, 3, '#D97706');

    if (pose.hurt) {
      pxRect(ctx, -6, -63, 4, 2, '#0F172A');
      pxRect(ctx, 2, -63, 4, 2, '#0F172A');
    } else if (pose.blink) {
      pxRect(ctx, -6, -61, 4, 2, '#0F172A');
      pxRect(ctx, 2, -61, 4, 2, '#0F172A');
    } else {
      pxRect(ctx, -6, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, -5, -63, 3, 5, '#0F172A');
      pxRect(ctx, -5, -63, 1, 2, '#FFFFFF');
      pxRect(ctx, 2, -64, 4, 6, '#FFFFFF');
      pxRect(ctx, 2, -63, 3, 5, '#0F172A');
      pxRect(ctx, 3, -63, 1, 2, '#FFFFFF');
    }

    pxRect(ctx, -7, -65, 6, 1, '#0F172A');
    pxRect(ctx, -7, -58, 6, 1, '#0F172A');
    pxRect(ctx, -7, -65, 1, 8, '#0F172A');
    pxRect(ctx, -2, -65, 1, 8, '#0F172A');
    pxRect(ctx, 1, -65, 6, 1, '#0F172A');
    pxRect(ctx, 1, -58, 6, 1, '#0F172A');
    pxRect(ctx, 1, -65, 1, 8, '#0F172A');
    pxRect(ctx, 6, -65, 1, 8, '#0F172A');
    pxRect(ctx, -1, -63, 2, 1, '#0F172A');
    pxRect(ctx, -7, -58, 2, 1.5, '#FB7185');
    pxRect(ctx, 5, -58, 2, 1.5, '#FB7185');
    pxRect(ctx, -2, -55, 4, 2, '#9D174D');
  }

  ctx.restore();
}

function drawSkinBackVfx(
  ctx: CanvasRenderingContext2D,
  charId: PlayableCharacterId,
  skinId: string,
  time: number,
  isCatalog: boolean
) {
  ctx.save();
  const alphaBoost = isCatalog ? 0.85 : 0.72;
  const cx = 0;
  const cy = -38;

  if (charId === 'adventurer_male') {
    if (skinId === 'adventurer_explorer_green') {
      // SOUL REAPER: Subtle dark-purple energy aura + delicate shadow mist + soft violet wisps
      const pulse = 1 + Math.sin(time * 2.4) * 0.06;
      ctx.fillStyle = `rgba(107, 33, 168, ${(0.16 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 24 * pulse, 31 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(168, 85, 247, ${(0.13 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 2, 16 * pulse, 23 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();

      // Delicate low shadow-mist ribbons behind cloak hem
      const mistShift = Math.sin(time * 1.8) * 4;
      ctx.fillStyle = `rgba(59, 7, 100, ${(0.15 * alphaBoost).toFixed(2)})`;
      ctx.fillRect(-28 + mistShift, -15, 20, 5);
      ctx.fillRect(6 - mistShift, -12, 20, 4);
      ctx.fillStyle = `rgba(147, 51, 234, ${(0.14 * alphaBoost).toFixed(2)})`;
      ctx.fillRect(-22 - mistShift * 0.7, -20, 16, 3.5);
      ctx.fillRect(8 + mistShift * 0.7, -17, 14, 3.5);

      // Gentle rising violet soul flame particles
      for (let i = 0; i < 5; i += 1) {
        const progress = (time * 0.5 + i * 0.2) % 1;
        const py = -10 - progress * 62;
        const px = Math.sin(time * 2.5 + i * 1.4) * 14 + (i % 2 === 0 ? -13 : 13);
        const fade = Math.sin(progress * Math.PI) * 0.75 * alphaBoost;
        ctx.globalAlpha = Math.max(0.05, fade);
        const col = i % 2 === 0 ? '#9333EA' : '#C084FC';
        pxRect(ctx, Math.round(px), Math.round(py), 2.5, 2.5, col);
      }
    } else if (skinId === 'adventurer_shadow_trekker') {
      // ARCANE WANDERER: Subtle emerald arcane ring aura + delicate gold/emerald forest spores
      const pulse = 1 + Math.sin(time * 2.2) * 0.05;
      ctx.fillStyle = `rgba(16, 185, 129, ${(0.14 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 26 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(16, 185, 129, ${(0.32 * alphaBoost).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, 23 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 4; i += 1) {
        const a = time * 1.0 + (i * Math.PI) / 2;
        const nx = Math.round(Math.cos(a) * 23 * pulse);
        const ny = Math.round(cy + Math.sin(a) * 23 * pulse);
        ctx.globalAlpha = 0.78 * alphaBoost;
        pxRect(ctx, nx - 1.5, ny - 1.5, 2.5, 2.5, i % 2 === 0 ? '#D97706' : '#10B981');
      }

      for (let i = 0; i < 4; i += 1) {
        const progress = (time * 0.42 + i * 0.25) % 1;
        const py = -12 - progress * 58;
        const px = Math.cos(time * 2 + i * 1.6) * 20;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.7 * alphaBoost;
        pxRect(ctx, Math.round(px), Math.round(py), 2, 2, i % 2 === 0 ? '#F59E0B' : '#10B981');
      }
    } else {
      // EKSPEDISI KLASIK: Minimal warm sunlit ambient shimmer
      ctx.fillStyle = `rgba(245, 158, 11, ${(0.09 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, 20, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 2; i += 1) {
        const progress = (time * 0.28 + i * 0.5) % 1;
        const py = -16 - progress * 44;
        const px = (i === 0 ? -21 : 20) + Math.sin(time * 1.5 + i) * 3;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.55 * alphaBoost;
        pxRect(ctx, Math.round(px), Math.round(py), 2, 2, '#F59E0B');
      }
    }
  } else if (charId === 'researcher_female') {
    if (skinId === 'researcher_lab_blue') {
      // CRYSTAL RANGER: Subtle blue crystal energy aura + delicate floating crystal shards
      const pulse = 1 + Math.sin(time * 2.8) * 0.05;
      ctx.fillStyle = `rgba(14, 165, 233, ${(0.16 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 24 * pulse, 30 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(2, 132, 199, ${(0.34 * alphaBoost).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, cy - 32 * pulse);
      ctx.lineTo(25 * pulse, cy);
      ctx.lineTo(0, cy + 30 * pulse);
      ctx.lineTo(-25 * pulse, cy);
      ctx.closePath();
      ctx.stroke();

      const shardCoords: [number, number, number][] = [
        [-25, -54, 0],
        [24, -56, 1.3],
        [-26, -28, 2.4],
        [25, -24, 3.8],
      ];
      shardCoords.forEach(([sx, sy, phase], idx) => {
        const bob = Math.round(Math.sin(time * 2.7 + phase) * 3);
        const col = idx % 2 === 0 ? '#0EA5E9' : '#38BDF8';
        ctx.globalAlpha = 0.72 * alphaBoost;
        pxRect(ctx, sx, sy - 2 + bob, 2, 5, '#0369A1');
        pxRect(ctx, sx - 1, sy + bob, 3.5, 2.5, col);
        pxRect(ctx, sx, sy + bob, 1.5, 1.5, '#E0F2FE');
      });

      for (let i = 0; i < 3; i += 1) {
        const progress = (time * 0.58 + i * 0.33) % 1;
        const py = -14 - progress * 54;
        const px = (i % 2 === 0 ? -19 : 19) + Math.cos(time * 2.6 + i) * 3;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.68 * alphaBoost;
        pxRect(ctx, Math.round(px), Math.round(py), 2, 2, '#0EA5E9');
      }
    } else if (skinId === 'researcher_quantum_tech') {
      // CELESTIAL RESEARCHER: Subtle golden celestial aura + soft starlight twinkles
      const pulse = 1 + Math.sin(time * 2.1) * 0.05;
      ctx.fillStyle = `rgba(245, 158, 11, ${(0.14 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx, cy - 2, 27 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(217, 119, 6, ${(0.3 * alphaBoost).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy - 2, 24 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      const starPositions: [number, number, number][] = [
        [-25, -60, 0],
        [24, -62, 1.7],
        [-26, -29, 3.1],
        [25, -26, 4.4],
      ];
      starPositions.forEach(([sx, sy, ph], idx) => {
        const tw = 0.35 + 0.55 * Math.abs(Math.sin(time * 2.8 + ph));
        const drift = Math.round(Math.sin(time * 1.9 + ph) * 2);
        ctx.globalAlpha = tw * alphaBoost;
        const col = idx % 2 === 0 ? '#D97706' : '#F59E0B';
        pxRect(ctx, sx - 2, sy + drift, 4.5, 1.5, col);
        pxRect(ctx, sx - 0.5, sy - 2 + drift, 1.5, 4.5, col);
      });
    } else {
      // JAS LAB STANDAR: Minimal clean teal ambient shimmer
      ctx.fillStyle = `rgba(20, 184, 166, ${(0.09 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 20, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 2; i += 1) {
        const progress = (time * 0.26 + i * 0.5) % 1;
        const py = -18 - progress * 42;
        const px = i === 0 ? -20 : 19;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.5 * alphaBoost;
        pxRect(ctx, px, Math.round(py), 2, 2, '#14B8A6');
      }
    }
  } else {
    // KARAKTER DEFAULT
    if (skinId === 'default_neo_explorer') {
      // NEO EXPLORER: Subtle cyan cyber pulse + gentle cyan-violet sparks
      const pulsePhase = (time * 0.65) % 1;
      const ringR = 14 + pulsePhase * 18;
      ctx.strokeStyle = `rgba(6, 182, 212, ${((1 - pulsePhase) * 0.34 * alphaBoost).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(cx - ringR, cy - ringR, ringR * 2, ringR * 2);

      ctx.fillStyle = `rgba(14, 165, 233, ${(0.12 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 23, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 3; i += 1) {
        const progress = (time * 0.6 + i * 0.33) % 1;
        const py = -10 - progress * 60;
        const px = (i % 2 === 0 ? -22 : 20) + (i > 1 ? 3 : -3);
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.72 * alphaBoost;
        pxRect(ctx, px, Math.round(py), 2, 4, i % 2 === 0 ? '#06B6D4' : '#7C3AED');
      }
    } else if (skinId === 'default_biru_muda') {
      // BIRU MUDA: Soft frost-blue shimmer + subtle ice pixels
      ctx.fillStyle = `rgba(56, 189, 248, ${(0.12 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 23, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 3; i += 1) {
        const progress = (time * 0.36 + i * 0.33) % 1;
        const py = -70 + progress * 58;
        const px = -18 + i * 16 + Math.sin(time * 2 + i) * 3;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.65 * alphaBoost;
        pxRect(ctx, Math.round(px), Math.round(py), 2, 2, '#38BDF8');
      }
    } else {
      // STANDAR KLASIK: Minimal clean sky shimmer + 2 tiny golden motes
      ctx.fillStyle = `rgba(56, 189, 248, ${(0.09 * alphaBoost).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 20, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 2; i += 1) {
        const progress = (time * 0.26 + i * 0.5) % 1;
        const py = -18 - progress * 42;
        const px = i === 0 ? -20 : 19;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.5 * alphaBoost;
        pxRect(ctx, px, Math.round(py), 2, 2, '#F59E0B');
      }
    }
  }

  ctx.restore();
}

function drawAdventurerStaffProp(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  staffWorldAngle: number,
  skinId: string,
  time: number
) {
  const isSoulReaper = skinId === 'adventurer_explorer_green';
  const isArcaneWanderer = skinId === 'adventurer_shadow_trekker';

  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  // Hand grip center
  ctx.translate(0, 11.5);
  ctx.rotate(-(shoulderAngle + elbowAngle) + staffWorldAngle);

  if (isSoulReaper) {
    // UNIQUE EQUIPMENT 1: Soul Reaper Grim Scythe Staff (Dark Obsidian + Curved Silver-Amethyst Blade)
    // Twisted obsidian & silver-wrapped scythe shaft
    pxRect(ctx, -2.5, -33, 5, 65, '#090612');
    pxRect(ctx, -1.5, -32, 3, 63, '#2E1065');
    pxRect(ctx, -1.5, -32, 1, 63, '#7E22CE');
    // Ornate rib-like mystic wrappings along upper shaft
    pxRect(ctx, -3, -24, 6, 3, '#CBD5E1');
    pxRect(ctx, -3, -15, 6, 2, '#A855F7');
    pxRect(ctx, -3, 18, 6, 3, '#4C1D95');
    pxRect(ctx, -2, 30, 4, 3, '#A855F7'); // spiked butt ferrule

    // Back counter-spike & skull/soul-orb collar on scythe head
    pxRect(ctx, -8, -33, 7, 5, '#0F172A');
    pxRect(ctx, -7, -32, 5, 3, '#94A3B8');
    pxRect(ctx, -4, -36, 9, 8, '#0F172A');
    pxRect(ctx, -3, -35, 7, 6, '#581C87');
    pxRect(ctx, -1.5, -34, 4, 4, Math.sin(time * 4.5) > 0 ? '#E9D5FF' : '#C084FC');

    // Huge sweeping Grim Reaper Crescent Scythe Blade curving forward (+x)
    pxRect(ctx, 2, -37, 13, 6, '#0F172A');
    pxRect(ctx, 3, -36, 11, 4, '#CBD5E1');
    pxRect(ctx, 10, -34, 9, 6, '#0F172A');
    pxRect(ctx, 11, -33, 7, 4, '#E2E8F0');
    pxRect(ctx, 14, -29, 7, 7, '#0F172A');
    pxRect(ctx, 15, -28, 5, 5, '#F8FAFC');
    pxRect(ctx, 15, -22, 5, 6, '#0F172A');
    pxRect(ctx, 16, -21, 3, 4, '#A855F7');
    // Glowing purple soul-energy edge inside crescent curve
    pxRect(ctx, 4, -32, 9, 2, '#A855F7');
    pxRect(ctx, 11, -29, 4, 3, '#C084FC');

    // Spectral wisp particles drifting off scythe blade
    const wispShift = Math.round(Math.sin(time * 4.2) * 2.5);
    pxRect(ctx, 18, -34 + wispShift, 2, 2, '#E9D5FF');
    pxRect(ctx, 9, -23 - wispShift, 2, 2, '#C084FC');

    // Gripping fingers over shaft
    pxRect(ctx, -2.5, -3, 5, 7, '#4C1D95');
    pxRect(ctx, -2, -1.5, 4, 4, '#E2E8F0');
  } else if (isArcaneWanderer) {
    // UNIQUE EQUIPMENT 2: Arcane Wanderer Gnarled Crystal Wood Staff (Totally distinct from scythe!)
    // Organic gnarled wooden root shaft (staggered bark segments)
    pxRect(ctx, -2.5, -23, 5, 55, '#0F172A');
    pxRect(ctx, -1.5, -22, 3, 53, '#78350F');
    pxRect(ctx, -3, -10, 4, 16, '#92400E'); // organic wood knot bend
    pxRect(ctx, -2, -1, 4, 12, '#B45309');
    // Golden vine bands wrapped around wood
    pxRect(ctx, -3, -18, 6, 2.5, '#FACC15');
    pxRect(ctx, -3, 10, 6, 2.5, '#F59E0B');
    pxRect(ctx, -2, 29, 4, 4, '#D97706');

    // Forked wooden branch cradle at crown
    pxRect(ctx, -6, -30, 4, 9, '#0F172A');
    pxRect(ctx, -5, -29, 3, 7, '#92400E');
    pxRect(ctx, 2, -30, 4, 9, '#0F172A');
    pxRect(ctx, 2, -29, 3, 7, '#B45309');
    pxRect(ctx, -4, -24, 8, 3, '#FACC15');

    // Levitating Glowing Emerald-Cyan & Gold Arcane Crystal inside cradle
    const gemBob = Math.round(Math.sin(time * 3.8) * 1.5);
    pxRect(ctx, -3.5, -38 + gemBob, 7, 10, '#0F172A');
    pxRect(ctx, -2.5, -37 + gemBob, 5, 8, '#10B981');
    pxRect(ctx, -1.5, -36 + gemBob, 3, 6, '#6EE7B7');
    pxRect(ctx, -1, -35 + gemBob, 2, 2, '#FFFFFF');
    // Orbiting golden arcane sparkles
    const orbX = Math.round(Math.cos(time * 3.4) * 6);
    pxRect(ctx, orbX - 1, -34 - gemBob, 2, 2, '#FEF08A');
    pxRect(ctx, -orbX - 1, -31 + gemBob, 2, 2, '#FACC15');

    // Leather grip & fingers holding wooden staff
    pxRect(ctx, -2.5, -4, 5, 8, '#451A03');
    pxRect(ctx, -2, -1.5, 4, 4, '#FCD39D');
  } else {
    // Base: Classic Straight Wooden Explorer Walking Stick with Brass Finial
    pxRect(ctx, -2.5, -26, 5, 58, '#0F172A');
    pxRect(ctx, -1.5, -25, 3, 56, '#92400E');
    pxRect(ctx, -1.5, -25, 1, 56, '#B45309');
    pxRect(ctx, -2.5, -4, 5, 9, '#D97706');
    pxRect(ctx, -2, -1.5, 4, 4, '#FCD39D');
    pxRect(ctx, -3, -18, 6, 3, '#FACC15');
    pxRect(ctx, -2, 29, 4, 4, '#64748B');
    pxRect(ctx, -4, -32, 8, 7, '#451A03');
    pxRect(ctx, -3, -31, 6, 5, time % 2 > 1 ? '#FACC15' : '#F59E0B');
    pxRect(ctx, -1.5, -30, 2, 2, '#FFFFFF');
  }

  ctx.restore();
}

function drawCrystalHoloPadProp(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  time: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  ctx.translate(0, 11);
  ctx.rotate(-(shoulderAngle + elbowAngle));

  // Glowing cyan crystal wrist scanner cuff + holographic data pad
  pxRect(ctx, -4, -4, 8, 3, '#38BDF8');
  pxRect(ctx, -3, -15, 13, 10, '#0F172A');
  pxRect(ctx, -2, -14, 11, 8, 'rgba(14, 165, 233, 0.85)');
  pxRect(ctx, -1, -12, 8, 2, '#E0F2FE');
  pxRect(ctx, -1, -9, 5, 1.5, '#67E8F9');
  const bob = Math.round(Math.sin(time * 4) * 1.5);
  pxRect(ctx, 2, -19 + bob, 3, 3, '#FFFFFF');
  ctx.restore();
}

function drawCrystalResonanceStaffProp(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  staffTilt: number,
  time: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  ctx.translate(0, 11.5);
  ctx.rotate(-(shoulderAngle + elbowAngle) + staffTilt);

  // Sleek Sapphire & Silver Crystal Resonance Staff
  pxRect(ctx, -2, -26, 4.5, 56, '#0F172A');
  pxRect(ctx, -1, -25, 2.5, 54, '#94A3B8');
  pxRect(ctx, -1, -25, 1, 54, '#E2E8F0');
  pxRect(ctx, -3, -20, 6, 3, '#0284C7');
  pxRect(ctx, -2.5, 27, 5, 3, '#38BDF8');

  // Silver emitter claws cradling floating crystal core
  pxRect(ctx, -5, -31, 3, 6, '#0F172A');
  pxRect(ctx, -4.5, -30, 2, 4, '#CBD5E1');
  pxRect(ctx, 2.5, -31, 3, 6, '#0F172A');
  pxRect(ctx, 3, -30, 2, 4, '#CBD5E1');

  // Levitating Split-Diamond Cyan Crystal Emitter Core
  const gemBob = Math.round(Math.sin(time * 3.8) * 1.5);
  pxRect(ctx, -3.5, -41 + gemBob, 7, 10, '#0F172A');
  pxRect(ctx, -2.5, -40 + gemBob, 5, 8, '#0EA5E9');
  pxRect(ctx, -1.5, -39 + gemBob, 3, 6, '#67E8F9');
  pxRect(ctx, -1, -37 + gemBob, 2, 2, '#FFFFFF');

  const orbX = Math.round(Math.cos(time * 3.6) * 5.5);
  pxRect(ctx, orbX - 1, -37 - gemBob, 2, 2, '#BAE6FD');
  pxRect(ctx, -orbX - 1, -34 + gemBob, 2, 2, '#38BDF8');

  // Gripping fingers
  pxRect(ctx, -2.5, -3, 5, 6, '#0EA5E9');
  pxRect(ctx, -2, -1.5, 4, 4, '#FDE68A');

  ctx.restore();
}

function drawCelestialChannelingMotes(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  time: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  ctx.translate(0, 11);
  ctx.rotate(-(shoulderAngle + elbowAngle));

  // Star-Chart Constellation Scroll held in off-hand
  pxRect(ctx, -4, -4, 8, 3, '#FACC15');
  pxRect(ctx, -5, -13, 10, 10, '#0F172A');
  pxRect(ctx, -4, -12, 8, 8, '#FFFBEB');
  pxRect(ctx, -3, -10, 2, 2, '#0284C7');
  pxRect(ctx, 1, -8, 2, 2, '#F59E0B');
  const bob = Math.round(Math.sin(time * 3.8) * 1.5);
  pxRect(ctx, -1, -17 + bob, 2, 2, '#F59E0B');
  ctx.restore();
}

function drawCelestialArtifactProp(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  time: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  ctx.translate(1, 11);
  ctx.rotate(-(shoulderAngle + elbowAngle) - 0.12);

  // Golden Celestial Armillary Orrery Scepter
  pxRect(ctx, -4, -4, 8, 3, '#FACC15');
  pxRect(ctx, -2, -16, 4, 46, '#0F172A');
  pxRect(ctx, -1, -15, 2, 44, '#D97706');
  pxRect(ctx, -1, -15, 1, 44, '#FEF08A');
  pxRect(ctx, -3, -17, 6, 3, '#F59E0B');

  const floatY = Math.round(Math.sin(time * 3.2) * 1.5) - 24;
  pxRect(ctx, -5, floatY - 5, 12, 12, 'rgba(250, 204, 21, 0.28)');
  const rot = time * 2.8;
  for (let i = 0; i < 4; i += 1) {
    const a = rot + (i * Math.PI) / 2;
    const gx = Math.round(Math.cos(a) * 6.5) + 0.5;
    const gy = Math.round(Math.sin(a) * 4.5) + floatY + 1;
    pxRect(ctx, gx - 1.5, gy - 1.5, 2.5, 2.5, i % 2 === 0 ? '#F59E0B' : '#FEF08A');
  }
  pxRect(ctx, -3, floatY - 2.5, 7, 7, '#0F172A');
  pxRect(ctx, -2, floatY - 1.5, 5, 5, '#38BDF8');
  pxRect(ctx, -1, floatY - 0.5, 3, 3, '#FEF08A');
  pxRect(ctx, 0, floatY, 1.5, 1.5, '#FFFFFF');
  pxRect(ctx, 0, floatY - 8 - Math.round(Math.sin(time * 4) * 1.5), 2, 2, '#F59E0B');

  ctx.restore();
}

function drawResearchBookProp(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  _skinId: string,
  _time: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  ctx.translate(1, 11);
  ctx.rotate(-(shoulderAngle + elbowAngle) - 0.14);

  // Base Researcher's Open Lab Notebook
  pxRect(ctx, -6, -4, 15, 10, '#0F172A');
  pxRect(ctx, -5, -3, 13, 8, '#0F766E');
  pxRect(ctx, -4, -2, 5, 6, '#F8FAFC');
  pxRect(ctx, 2, -2, 5, 6, '#F8FAFC');
  pxRect(ctx, -3, -1, 3, 1, '#64748B');
  pxRect(ctx, -3, 1, 3, 1, '#64748B');
  pxRect(ctx, 3, -1, 3, 1, '#64748B');
  pxRect(ctx, 3, 1, 3, 1, '#64748B');
  pxRect(ctx, 0, -2, 1.5, 8, '#F59E0B');

  ctx.restore();
}

function drawResearchMagnifierProp(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  glassTilt: number,
  _skinId: string,
  time: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  ctx.translate(0, 11);
  ctx.rotate(-(shoulderAngle + elbowAngle) + glassTilt);

  // Magnifying glass handle + fingers gripping handle (Base Researcher only)
  pxRect(ctx, -1.5, -3, 3, 7, '#0F172A');
  pxRect(ctx, -1, -2, 2, 5, '#78350F');
  pxRect(ctx, -1.5, -1, 3, 2.5, '#FDE68A');
  // Lens frame
  pxRect(ctx, -5, -13, 10, 10, '#0F172A');
  pxRect(ctx, -4, -12, 8, 8, '#94A3B8');
  pxRect(ctx, -3, -11, 6, 6, '#FFFFFF');
  pxRect(ctx, -3, -11, 6, 6, 'rgba(125, 211, 252, 0.52)');
  if (Math.sin(time * 4) > -0.6) {
    pxRect(ctx, -2, -10, 2, 2, '#FFFFFF');
  }

  ctx.restore();
}

function drawPixelLimb(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  sleeveColor: string,
  handColor: string,
  outline: boolean
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  if (outline) {
    pxRect(ctx, -4, -1, 8, 11, '#0F172A');
  }
  pxRect(ctx, -3, 0, 6, 9, sleeveColor);
  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  if (outline) {
    pxRect(ctx, -3.5, -1, 7, 10, '#0F172A');
  }
  pxRect(ctx, -2.5, 0, 5, 8, sleeveColor);
  pxRect(ctx, -3, 7, 6, 2, '#F8FAFC');
  pxRect(ctx, -3, 9, 6, 5, handColor);
  ctx.restore();
}

function drawPixelLeg(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  hipAngle: number,
  kneeAngle: number,
  pantsColor: string,
  shoeColor: string
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(hipAngle);
  pxRect(ctx, -4, -1, 8, 11, '#0F172A');
  pxRect(ctx, -3, 0, 6, 9, pantsColor);
  ctx.translate(0, 9);
  ctx.rotate(kneeAngle);
  pxRect(ctx, -4, -1, 8, 11, '#0F172A');
  pxRect(ctx, -3, 0, 6, 9, pantsColor);
  ctx.translate(0, 9);
  pxRect(ctx, -4, -1, 14, 8, '#0F172A');
  pxRect(ctx, -3, 0, 12, 5, shoeColor);
  ctx.translate(0, 0);
  pxRect(ctx, -3, 5, 12, 2, '#FFFFFF');
  ctx.restore();
}

function drawInvincibilityBackAura(
  ctx: CanvasRenderingContext2D,
  h: number,
  fade: number,
  time: number
) {
  const cy = -h * 0.52;
  const pulse = 1 + Math.sin(time * 6.5) * 0.05;
  ctx.save();
  ctx.globalAlpha = fade;

  const aura = ctx.createRadialGradient(0, cy, 10, 0, cy, 46 * pulse);
  aura.addColorStop(0, 'rgba(254, 240, 138, 0.34)');
  aura.addColorStop(0.58, 'rgba(250, 204, 21, 0.24)');
  aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, cy, 46 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawInvincibilityFrontOverlay(
  ctx: CanvasRenderingContext2D,
  h: number,
  fade: number,
  impactTimer: number,
  time: number
) {
  const cy = -h * 0.52;
  const pulse = 1 + Math.sin(time * 7.5) * 0.04;
  const ringR = 38 * pulse;
  ctx.save();
  ctx.globalAlpha = fade;

  // Soft amber outer glow ring
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, cy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Main bright golden energy circle surrounding the character
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.96)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, cy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp pale-gold inner highlight edge
  ctx.strokeStyle = 'rgba(254, 249, 195, 0.85)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, cy, ringR - 2.5, 0, Math.PI * 2);
  ctx.stroke();

  // Smooth rotating golden shimmer arcs along the ring
  const spin = time * 3.2;
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 2; i += 1) {
    const startA = spin + i * Math.PI;
    ctx.beginPath();
    ctx.arc(0, cy, ringR, startA, startA + 0.85);
    ctx.stroke();
  }

  // Golden impact shockwave when colliding with enemy/obstacle while immune
  if (impactTimer > 0) {
    const progress = 1 - Math.min(1, impactTimer / 0.36);
    const waveR = 34 + progress * 30;
    const impactAlpha = (1 - progress) * 0.95;

    ctx.save();
    ctx.globalAlpha = impactAlpha;
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 4 * (1 - progress * 0.6);
    ctx.beginPath();
    ctx.arc(0, cy, waveR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, cy, waveR * 0.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawGoldMagnetBackAura(
  ctx: CanvasRenderingContext2D,
  h: number,
  fade: number,
  time: number
) {
  const cy = -h * 0.5;
  const pulse = 1 + Math.sin(time * 7) * 0.05;
  ctx.save();
  ctx.globalAlpha = fade;

  const aura = ctx.createRadialGradient(0, cy, 8, 0, cy, 46 * pulse);
  aura.addColorStop(0, 'rgba(254, 240, 138, 0.28)');
  aura.addColorStop(0.65, 'rgba(250, 204, 21, 0.18)');
  aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, cy, 46 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawGoldMagnetFrontOverlay(
  ctx: CanvasRenderingContext2D,
  h: number,
  fade: number,
  time: number
) {
  const cy = -h * 0.5;
  const pulse = 1 + Math.sin(time * 7) * 0.04;
  const ringR = 35 * pulse;
  ctx.save();
  ctx.globalAlpha = fade;

  // Golden energy circle surrounding the character
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.36)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, cy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(250, 204, 21, 0.94)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, cy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Small curved inward-pulling magnetic wave arcs all around the circle perimeter (NO straight long beams)
  ctx.lineCap = 'round';
  const arcGroups = 6;
  for (let i = 0; i < arcGroups; i += 1) {
    const theta = (i * Math.PI * 2) / arcGroups + time * 1.15;
    for (let wave = 0; wave < 2; wave += 1) {
      const cycle = (time * 1.9 + wave * 0.5 + i * 0.14) % 1;
      const arcR = 54 - cycle * 17; // pulls inward toward the golden energy circle
      const arcAlpha = Math.sin(cycle * Math.PI) * 0.92;
      const halfSpan = 0.24 - cycle * 0.05;

      ctx.globalAlpha = fade * arcAlpha;
      ctx.strokeStyle = wave === 0 ? '#FEF08A' : '#FACC15';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(0, cy, arcR, theta - halfSpan, theta + halfSpan);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawSpeedBoostSpeedLines(
  ctx: CanvasRenderingContext2D,
  h: number,
  facing: 1 | -1,
  absVx: number,
  anim: PlayerAnimState,
  fade: number,
  time: number
) {
  const isMoving = absVx > 20 || anim === 'run' || anim === 'walk';
  const speedRatio =
    anim === 'run' ? 1 : anim === 'walk' ? 0.84 : isMoving ? Math.min(1, Math.max(0.66, absVx / 260)) : 0.54;
  const backDir = -facing; // extends horizontally behind head, shoulders, back & torso

  // Slightly longer lines & slightly larger vertical silhouette around head, shoulders, back & torso (NO foot lines, NO swirls, NO white)
  const lines = [
    { y: -h + 2, startOffset: 7, baseLen: 30, thickness: 3.4, speed: 26, phase: 0.0 },   // top of head
    { y: -h + 9, startOffset: 9, baseLen: 46, thickness: 4.2, speed: 30, phase: 0.7 },   // head/hair
    { y: -h + 16, startOffset: 8, baseLen: 36, thickness: 3.6, speed: 24, phase: 1.4 },  // neck
    { y: -h + 23, startOffset: 10, baseLen: 56, thickness: 5.2, speed: 34, phase: 2.1 }, // upper shoulder
    { y: -h + 30, startOffset: 9, baseLen: 48, thickness: 4.8, speed: 28, phase: 2.8 },  // shoulder/back
    { y: -h + 37, startOffset: 8, baseLen: 60, thickness: 5.6, speed: 36, phase: 3.5 },  // mid back
    { y: -h + 44, startOffset: 9, baseLen: 42, thickness: 4.2, speed: 27, phase: 4.2 },  // lower back/torso
    { y: -h + 51, startOffset: 8, baseLen: 32, thickness: 3.6, speed: 23, phase: 4.9 },  // waist/hips
    { y: -h + 56, startOffset: 9, baseLen: 24, thickness: 3.2, speed: 22, phase: 5.4 },  // upper hip edge
  ];

  ctx.save();
  ctx.lineCap = 'round';

  // Subtle elongated blue/cyan speed aura hugging behind upper body (NO circle, NO spiral, NO white)
  const wakeLen = 36 * speedRatio;
  const wakeGrad = ctx.createLinearGradient(0, -h * 0.55, backDir * (wakeLen + 14), -h * 0.55);
  wakeGrad.addColorStop(0, 'rgba(0, 229, 255, 0.24)');
  wakeGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
  wakeGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
  ctx.globalAlpha = fade * (isMoving ? 0.9 : 0.65);
  ctx.fillStyle = wakeGrad;
  ctx.beginPath();
  ctx.moveTo(backDir * 4, -h + 2);
  ctx.lineTo(backDir * (wakeLen + 14), -h + 10);
  ctx.lineTo(backDir * (wakeLen + 10), -h + 52);
  ctx.lineTo(backDir * 4, -h + 58);
  ctx.closePath();
  ctx.fill();

  lines.forEach((ln, idx) => {
    const pulse = isMoving
      ? 0.8 + 0.26 * Math.sin(time * ln.speed + ln.phase)
      : 0.84 + 0.14 * Math.sin(time * 8 + ln.phase);
    const shift = isMoving ? ((time * 105 + idx * 17) % 12) : 0;
    const len = ln.baseLen * speedRatio * pulse;
    const x1 = backDir * (ln.startOffset + shift * 0.45);
    const x2 = x1 + backDir * len;

    // Outer electric-blue luminous glow (NO white, NO yellow)
    const glowGrad = ctx.createLinearGradient(x1, ln.y, x2, ln.y);
    glowGrad.addColorStop(0, 'rgba(0, 229, 255, 0.58)');
    glowGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.36)');
    glowGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');

    ctx.globalAlpha = fade * (isMoving ? 0.96 : 0.74);
    ctx.strokeStyle = glowGrad;
    ctx.lineWidth = ln.thickness + 6;
    ctx.beginPath();
    ctx.moveTo(x1, ln.y);
    ctx.lineTo(x2, ln.y);
    ctx.stroke();

    // Crisp bright electric cyan/blue core horizontal speed line
    const coreGrad = ctx.createLinearGradient(x1, ln.y, x2, ln.y);
    coreGrad.addColorStop(0, idx % 2 === 0 ? '#00E5FF' : '#22D3EE');
    coreGrad.addColorStop(0.62, '#38BDF8');
    coreGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');

    ctx.globalAlpha = fade * (isMoving ? 0.98 : 0.82);
    ctx.strokeStyle = coreGrad;
    ctx.lineWidth = ln.thickness;
    ctx.beginPath();
    ctx.moveTo(x1, ln.y);
    ctx.lineTo(x2, ln.y);
    ctx.stroke();
  });

  ctx.restore();
}

function drawGhostFlightSpeedLines(
  ctx: CanvasRenderingContext2D,
  h: number,
  facing: 1 | -1,
  floatBob: number,
  time: number
) {
  const backDir = -facing;
  // Clean horizontal airflow/speed lines trailing behind the flying skeleton (NO swirls, NO circles)
  const lines = [
    { y: -h + 14 + floatBob, offset: 14, len: 30, width: 2.2, phase: 0.0 },
    { y: -h + 26 + floatBob, offset: 16, len: 42, width: 2.8, phase: 1.1 },
    { y: -h + 38 + floatBob, offset: 18, len: 36, width: 2.6, phase: 2.2 },
    { y: -h + 50 + floatBob, offset: 16, len: 44, width: 2.8, phase: 3.3 },
    { y: -h + 61 + floatBob, offset: 18, len: 28, width: 2.2, phase: 4.4 },
  ];

  ctx.save();
  ctx.lineCap = 'round';
  lines.forEach((ln, idx) => {
    const pulse = 0.82 + 0.22 * Math.sin(time * 14 + ln.phase);
    const shift = (time * 55 + idx * 9) % 8;
    const x1 = backDir * (ln.offset + shift * 0.5);
    const x2 = x1 + backDir * ln.len * pulse;

    const grad = ctx.createLinearGradient(x1, ln.y, x2, ln.y);
    grad.addColorStop(0, idx % 2 === 0 ? 'rgba(56, 189, 248, 0.85)' : 'rgba(34, 211, 238, 0.85)');
    grad.addColorStop(0.6, 'rgba(125, 211, 252, 0.45)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = ln.width;
    ctx.beginPath();
    ctx.moveTo(x1, ln.y);
    ctx.lineTo(x2, ln.y);
    ctx.stroke();
  });
  ctx.restore();
}

function drawSkeletonLimb(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  shoulderAngle: number,
  elbowAngle: number,
  isFront: boolean
) {
  const boneFill = isFront ? '#F8FAFC' : '#CBD5E1';
  const jointFill = isFront ? '#E2E8F0' : '#94A3B8';
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(shoulderAngle);
  // Upper arm humerus bone
  pxRect(ctx, -3, -1, 6, 10, '#0F172A');
  pxRect(ctx, -2, 0, 4, 8, boneFill);
  pxRect(ctx, -2.5, 0, 5, 2.5, jointFill); // shoulder joint
  pxRect(ctx, -2.5, 6.5, 5, 2.5, jointFill); // elbow joint

  ctx.translate(0, 8);
  ctx.rotate(elbowAngle);
  // Forearm radius/ulna bone
  pxRect(ctx, -2.5, -1, 5, 9, '#0F172A');
  pxRect(ctx, -1.5, 0, 3, 7.5, boneFill);
  // Outstretched spooky skeletal hand & fingers
  pxRect(ctx, -3, 7, 6, 5, '#0F172A');
  pxRect(ctx, -2, 8, 4, 3, boneFill);
  pxRect(ctx, -2.5, 11, 1.5, 3, boneFill);
  pxRect(ctx, 0, 11, 1.5, 3, boneFill);
  pxRect(ctx, 2, 10.5, 1.5, 2.5, boneFill);
  ctx.restore();
}

function drawSkeletonLeg(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  hipAngle: number,
  kneeAngle: number,
  isBack: boolean
) {
  const boneFill = isBack ? '#CBD5E1' : '#F8FAFC';
  const jointFill = isBack ? '#94A3B8' : '#E2E8F0';
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(hipAngle);
  // Femur bone
  pxRect(ctx, -3.5, -1, 7, 11, '#0F172A');
  pxRect(ctx, -2, 0, 4, 9, boneFill);
  pxRect(ctx, -3, 0, 6, 2.5, jointFill); // hip ball joint

  ctx.translate(0, 9);
  ctx.rotate(kneeAngle);
  // Kneecap & Tibia/Fibula bone
  pxRect(ctx, -3.5, -1, 7, 11, '#0F172A');
  pxRect(ctx, -2.5, -0.5, 5, 3, jointFill); // knee patella
  pxRect(ctx, -2, 2, 4, 7, boneFill);

  ctx.translate(0, 9);
  // Skeletal foot & toe bones
  pxRect(ctx, -4, -1, 13, 8, '#0F172A');
  pxRect(ctx, -3, 0, 11, 5, boneFill);
  pxRect(ctx, 0, 3, 2, 2, '#0F172A');
  pxRect(ctx, 4, 3, 2, 2, '#0F172A');
  ctx.restore();
}

function drawSkeletonCharacterModel(
  ctx: CanvasRenderingContext2D,
  h: number,
  facing: 1 | -1,
  pose: HeroSpritePose,
  glowIntensity: number,
  backElbowAngle = -0.08
) {
  const {
    scaleX,
    scaleY,
    tilt,
    bobY,
    backHip,
    backKnee,
    frontHip,
    frontKnee,
    backShoulder,
    frontShoulder,
    frontElbow,
  } = pose;

  const cy = -h * 0.52 + bobY;

  ctx.save();

  // Subtle thin cyan/blue glow around the skeleton silhouette (no smoke/fog)
  const glow = ctx.createRadialGradient(0, cy, 8, 0, cy, 40);
  glow.addColorStop(0, `rgba(34, 211, 238, ${0.3 * glowIntensity})`);
  glow.addColorStop(0.6, `rgba(56, 189, 248, ${0.14 * glowIntensity})`);
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.ellipse(0, cy, 32, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, Math.round(bobY));
  ctx.rotate(tilt);
  ctx.scale(facing * scaleX, scaleY);

  // Thin crisp cyan halo directly outlining the bones
  ctx.shadowColor = `rgba(34, 211, 238, ${0.84 * glowIntensity})`;
  ctx.shadowBlur = 8;

  // 1. Back Arm (stretched straight forward) & Back Leg (knee bent backward)
  drawSkeletonLimb(ctx, -2, -45, backShoulder, backElbowAngle, false);
  drawSkeletonLeg(ctx, -3, -25, backHip, backKnee, true);

  // 2. Cervical Neck & Spine Column
  pxRect(ctx, -3, -52, 6, 28, '#0F172A');
  pxRect(ctx, -1.5, -51, 3, 3, '#E2E8F0');
  for (let v = 0; v < 5; v += 1) {
    pxRect(ctx, -2, -47 + v * 4.5, 4, 3, '#F1F5F9');
  }

  // 3. Ribcage (Clavicle, Sternum & 3 Pairs of Ribs)
  pxRect(ctx, -10, -49, 20, 17, '#0F172A');
  // Clavicle / collar bone
  pxRect(ctx, -9, -48, 18, 2.5, '#F8FAFC');
  // Rib pairs with crisp dark rib spacing
  pxRect(ctx, -8, -44, 6, 2.5, '#F8FAFC');
  pxRect(ctx, 2, -44, 6, 2.5, '#F8FAFC');
  pxRect(ctx, -8, -40, 6, 2.5, '#E2E8F0');
  pxRect(ctx, 2, -40, 6, 2.5, '#E2E8F0');
  pxRect(ctx, -7, -36, 5, 2.5, '#CBD5E1');
  pxRect(ctx, 2, -36, 5, 2.5, '#CBD5E1');
  // Central sternum
  pxRect(ctx, -1.5, -47, 3, 13, '#FFFFFF');

  // 4. Pelvis / Hip Bone
  pxRect(ctx, -9, -31, 18, 7, '#0F172A');
  pxRect(ctx, -8, -30, 6, 5, '#E2E8F0');
  pxRect(ctx, 2, -30, 6, 5, '#E2E8F0');
  pxRect(ctx, -3, -29, 6, 3, '#CBD5E1');

  // 5. Front Leg (knee bent backward)
  drawSkeletonLeg(ctx, 3, -25, frontHip, frontKnee, false);

  // 6. Human Skull (angled slightly upright toward forward flight direction)
  ctx.save();
  ctx.translate(0, -50);
  ctx.rotate(-0.18);
  pxRect(ctx, -11, -22, 22, 22, '#0F172A');
  ctx.save();
  ctx.shadowBlur = 0;
  // Cranium & facial bone structure
  pxRect(ctx, -9, -20, 18, 14, '#F8FAFC');
  pxRect(ctx, -7, -21, 14, 2, '#FFFFFF'); // top skull highlight
  pxRect(ctx, -9, -18, 4, 10, '#CBD5E1'); // back temple shading
  // Cheekbone & Jaw
  pxRect(ctx, -5, -6, 14, 5, '#E2E8F0');
  pxRect(ctx, -2, -5, 11, 4, '#F8FAFC');
  // Dark hollow eye sockets with subtle cyan spectral glint
  pxRect(ctx, 3, -15, 6, 6, '#0F172A');
  pxRect(ctx, -4, -15, 5, 6, '#0F172A');
  pxRect(ctx, 5, -13, 2, 2, '#22D3EE');
  pxRect(ctx, -2, -13, 2, 2, '#22D3EE');
  // Nasal cavity
  pxRect(ctx, 1, -9, 3, 3, '#0F172A');
  // Jaw teeth row
  pxRect(ctx, 0, -4, 9, 2, '#0F172A');
  pxRect(ctx, 1, -4, 1.5, 2, '#F8FAFC');
  pxRect(ctx, 3.5, -4, 1.5, 2, '#F8FAFC');
  pxRect(ctx, 6, -4, 1.5, 2, '#F8FAFC');
  ctx.restore();
  ctx.restore();

  // 7. Front Arm (stretched straight forward)
  drawSkeletonLimb(ctx, 2, -45, frontShoulder, frontElbow, true);

  ctx.restore();
}
