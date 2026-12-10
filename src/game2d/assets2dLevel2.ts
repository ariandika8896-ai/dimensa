import { FruitTreeSpecies } from './levelTypes';
import { NpcReactionState } from './renderer2d';
import { drawNpcSpeechBanner, getStoneMasonryPattern, getTimberPattern, pxRect } from './assets2d';

// ==================== LEVEL 2: ROLLING GREEN HILLS & TROPICAL ORCHARD SKYLINE ====================

export function drawPixelGreenHillsRange(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  viewWidth: number,
  time: number
) {
  ctx.save();

  // Layer 1: Static far misty emerald-sage rolling hills
  const farStep = 36;
  const farStart = -1;
  const farEnd = Math.ceil(viewWidth / farStep) + 2;
  for (let i = farStart; i <= farEnd; i += 1) {
    const sx = Math.round(i * farStep);
    const wave =
      Math.sin(i * 0.28) * 34 + Math.cos(i * 0.55) * 18 + (Math.abs(i * 13) % 3) * 6;
    const topY = Math.round((274 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, farStep + 1, 440 - topY, '#34D399');
    pxRect(ctx, sx, topY, farStep + 1, 8, '#6EE7B7');
  }

  // Layer 2: Static lush stepped terraced green hills with distant orchard tree & silo silhouettes
  const midStep = 30;
  const midStart = -1;
  const midEnd = Math.ceil(viewWidth / midStep) + 2;
  for (let i = midStart; i <= midEnd; i += 1) {
    const sx = Math.round(i * midStep);
    const wave = Math.sin(i * 0.24 + 1.1) * 36 + Math.cos(i * 0.48) * 16;
    const topY = Math.round((326 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, midStep + 1, 440 - topY, '#10B981');
    pxRect(ctx, sx, topY, midStep + 1, 8, '#4ADE80');

    // Distant stylized orchard tree clusters & palm/banana tops on ridge
    if (Math.abs(i) % 5 === 2) {
      pxRect(ctx, sx + 10, topY - 12, 6, 12, '#78350F');
      pxRect(ctx, sx + 2, topY - 28, 22, 18, '#047857');
      pxRect(ctx, sx + 5, topY - 32, 16, 8, '#059669');
      pxRect(ctx, sx + 8, topY - 22, 3, 3, '#FBBF24');
    } else if (Math.abs(i) % 7 === 0) {
      // Distant farm silo/roof silhouette
      pxRect(ctx, sx + 4, topY - 20, 22, 20, '#9A3412');
      pxRect(ctx, sx + 2, topY - 26, 26, 8, '#B91C1C');
    }
  }

  // Warm sunlit orchard mist band (animated subtly by time)
  const mistY = Math.round(350 + Math.sin(time * 0.6) * 2.5);
  ctx.fillStyle = 'rgba(236, 253, 245, 0.28)';
  ctx.fillRect(0, mistY, viewWidth, 24);

  // Layer 3: Static near vibrant orchard slopes with distant bushes & golden grass rims
  const nearStep = 26;
  const nearStart = -1;
  const nearEnd = Math.ceil(viewWidth / nearStep) + 2;
  for (let i = nearStart; i <= nearEnd; i += 1) {
    const sx = Math.round(i * nearStep);
    const wave = Math.sin(i * 0.34 + 0.4) * 22 + Math.cos(i * 0.19) * 12;
    const topY = Math.round((382 - wave) / 6) * 6;
    pxRect(ctx, sx, topY, nearStep + 1, 440 - topY, '#15803D');
    pxRect(ctx, sx, topY, nearStep + 1, 7, '#84CC16');

    if (Math.abs(i) % 4 === 1) {
      pxRect(ctx, sx + 6, topY - 12, 14, 12, '#166534');
      pxRect(ctx, sx + 8, topY - 14, 10, 5, '#4ADE80');
    }
  }

  ctx.restore();
}

// ==================== LEVEL 2: 6 DISTINCT TROPICAL FRUIT TREES ====================

export function drawFruitTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  species: FruitTreeSpecies,
  s: number,
  time: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const sway = Math.round(Math.sin(time * 1.8 + x * 0.025) * 1.5);

  // Ground shadow
  pxRect(ctx, -40, -2, 80, 6, 'rgba(15, 23, 42, 0.24)');

  if (species === 'banana') {
    // Pohon Pisang: layered pseudostem + arching segmented fronds + tandan pisang kuning + jantung pisang
    pxRect(ctx, -10, -82, 20, 82, '#365314');
    pxRect(ctx, -8, -82, 8, 82, '#4D7C0F');
    pxRect(ctx, 2, -82, 6, 82, '#65A30D');
    // Stem horizontal leaf-sheath rings
    for (let sy = -70; sy <= -16; sy += 16) {
      pxRect(ctx, -10, sy, 20, 3, '#1A2E05');
    }
    ctx.strokeStyle = '#1A2E05';
    ctx.lineWidth = 2;
    ctx.strokeRect(-10, -82, 20, 82);

    // Broad arching banana fronds (left & right + upper crest)
    // Left lower & upper fronds
    pxRect(ctx, -64 + sway, -96, 56, 14, '#15803D');
    pxRect(ctx, -68 + sway, -90, 26, 12, '#166534');
    pxRect(ctx, -56 + sway, -98, 48, 5, '#4ADE80');
    pxRect(ctx, -46 + sway, -118, 44, 14, '#16A34A');
    pxRect(ctx, -42 + sway, -120, 36, 5, '#86EFAC');

    // Right lower & upper fronds
    pxRect(ctx, 8 + sway, -96, 58, 14, '#15803D');
    pxRect(ctx, 42 + sway, -90, 26, 12, '#166534');
    pxRect(ctx, 10 + sway, -98, 48, 5, '#4ADE80');
    pxRect(ctx, 4 + sway, -118, 46, 14, '#16A34A');
    pxRect(ctx, 8 + sway, -120, 36, 5, '#86EFAC');

    // Center crown sprout
    pxRect(ctx, -6 + sway, -128, 12, 46, '#22C55E');
    pxRect(ctx, -3 + sway, -132, 6, 18, '#86EFAC');

    // Tandan Pisang (Hanging yellow banana cluster) + Jantung Pisang (purple bud)
    pxRect(ctx, 10 + sway, -84, 5, 16, '#365314');
    // Top banana hand
    pxRect(ctx, 4 + sway, -72, 18, 8, '#FACC15');
    pxRect(ctx, 6 + sway, -65, 16, 8, '#EAB308');
    pxRect(ctx, 8 + sway, -58, 13, 8, '#FDE047');
    pxRect(ctx, 10 + sway, -50, 9, 5, '#CA8A04');
    // Jantung pisang (maroon flower bud)
    pxRect(ctx, 11 + sway, -45, 7, 10, '#881337');
    pxRect(ctx, 13 + sway, -36, 4, 4, '#BE123C');

    ctx.restore();
    return;
  }

  if (species === 'mango') {
    // Pohon Mangga: Tall sturdy trunk, deep lush oval-stepped canopy, drooping yellow-orange mangoes
    pxRect(ctx, -14, -14, 28, 14, '#5C3414');
    pxRect(ctx, -9, -116, 18, 106, '#6B3A18');
    pxRect(ctx, -9, -116, 6, 104, '#8C4E22');
    ctx.strokeStyle = '#291406';
    ctx.lineWidth = 2;
    ctx.strokeRect(-9, -116, 18, 116);

    const blocks = [
      { bx: -44 + sway, by: -158, bw: 88, bh: 46 },
      { bx: -34 + sway, by: -186, bw: 68, bh: 34 },
      { bx: -22 + sway, by: -202, bw: 44, bh: 20 },
    ];
    blocks.forEach((b) => pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, '#052E16'));
    blocks.forEach((b) => {
      pxRect(ctx, b.bx, b.by, b.bw, b.bh, '#14532D');
      pxRect(ctx, b.bx, b.by, b.bw - 4, b.bh - 6, '#15803D');
      pxRect(ctx, b.bx + 4, b.by + 2, b.bw - 14, 10, '#22C55E');
    });

    // Hanging Mango fruits (elongated oval teardrop shape: stem + golden-amber body)
    const mangoes = [
      [-30, -118],
      [-6, -134],
      [22, -120],
      [8, -162],
    ];
    mangoes.forEach(([mx, my]) => {
      pxRect(ctx, mx + sway + 3, my - 5, 2, 6, '#365314');
      pxRect(ctx, mx + sway, my, 9, 12, '#0F172A');
      pxRect(ctx, mx + sway + 1, my + 1, 7, 10, '#F59E0B');
      pxRect(ctx, mx + sway + 2, my + 2, 3, 5, '#FDE047');
      pxRect(ctx, mx + sway + 5, my + 8, 3, 3, '#EA580C');
    });

    ctx.restore();
    return;
  }

  if (species === 'apple') {
    // Pohon Apel: Broad classic rounded-crown oak-like orchard tree with bright red apples
    pxRect(ctx, -12, -12, 24, 12, '#451A03');
    pxRect(ctx, -8, -104, 16, 94, '#78350F');
    pxRect(ctx, -8, -104, 5, 92, '#92400E');
    pxRect(ctx, -20, -98, 12, 7, '#78350F');
    pxRect(ctx, 8, -100, 12, 7, '#78350F');
    ctx.strokeStyle = '#291203';
    ctx.lineWidth = 2;
    ctx.strokeRect(-8, -104, 16, 104);

    const blocks = [
      { bx: -46 + sway, by: -138, bw: 38, bh: 34 },
      { bx: 8 + sway, by: -138, bw: 38, bh: 34 },
      { bx: -32 + sway, by: -158, bw: 64, bh: 40 },
      { bx: -20 + sway, by: -178, bw: 40, bh: 24 },
    ];
    blocks.forEach((b) => pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, '#064E3B'));
    blocks.forEach((b) => {
      pxRect(ctx, b.bx, b.by, b.bw, b.bh, '#166534');
      pxRect(ctx, b.bx, b.by, b.bw - 4, b.bh - 6, '#16A34A');
      pxRect(ctx, b.bx + 4, b.by + 2, b.bw - 12, 8, '#4ADE80');
    });

    // Bright crimson apples with white shine & leaf
    const apples = [
      [-34, -124],
      [-12, -142],
      [18, -126],
      [6, -160],
      [-22, -116],
    ];
    apples.forEach(([ax, ay]) => {
      pxRect(ctx, ax + sway, ay, 10, 10, '#7F1D1D');
      pxRect(ctx, ax + sway + 1, ay + 1, 8, 8, '#EF4444');
      pxRect(ctx, ax + sway + 2, ay + 2, 3, 3, '#FCA5A5');
      pxRect(ctx, ax + sway + 4, ay - 3, 3, 3, '#4ADE80');
    });

    ctx.restore();
    return;
  }

  if (species === 'orange') {
    // Pohon Jeruk: Compact dense dome citrus tree, dark glossy leaves, vivid oranges & white blossoms
    pxRect(ctx, -7, -86, 14, 86, '#5C3A21');
    pxRect(ctx, -7, -86, 5, 84, '#7C4F2D');
    ctx.strokeStyle = '#2A180D';
    ctx.lineWidth = 2;
    ctx.strokeRect(-7, -86, 14, 86);

    const blocks = [
      { bx: -38 + sway, by: -124, bw: 76, bh: 44 },
      { bx: -28 + sway, by: -146, bw: 56, bh: 28 },
    ];
    blocks.forEach((b) => pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, '#022C22'));
    blocks.forEach((b) => {
      pxRect(ctx, b.bx, b.by, b.bw, b.bh, '#065F46');
      pxRect(ctx, b.bx + 2, b.by + 2, b.bw - 6, b.bh - 8, '#059669');
      pxRect(ctx, b.bx + 5, b.by + 3, b.bw - 16, 8, '#34D399');
    });

    // Oranges & tiny white citrus blossoms
    const oranges = [
      [-26, -112],
      [-4, -126],
      [20, -110],
      [10, -138],
      [-16, -98],
    ];
    oranges.forEach(([ox, oy]) => {
      pxRect(ctx, ox + sway, oy, 9, 9, '#9A3412');
      pxRect(ctx, ox + sway + 1, oy + 1, 7, 7, '#F97316');
      pxRect(ctx, ox + sway + 2, oy + 2, 3, 3, '#FDE047');
    });
    pxRect(ctx, -18 + sway, -132, 4, 4, '#FFFFFF');
    pxRect(ctx, 26 + sway, -122, 4, 4, '#FFFFFF');

    ctx.restore();
    return;
  }

  if (species === 'guava') {
    // Pohon Jambu: Branching light-brown trunk, airy dual-cluster olive foliage, pink-blushed green guava fruits
    pxRect(ctx, -8, -94, 16, 94, '#8D6E63');
    pxRect(ctx, -8, -94, 5, 92, '#A1887F');
    pxRect(ctx, -28, -92, 22, 8, '#8D6E63');
    pxRect(ctx, 6, -104, 24, 8, '#8D6E63');
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 2;
    ctx.strokeRect(-8, -94, 16, 94);

    const blocks = [
      { bx: -50 + sway, by: -124, bw: 44, bh: 32 },
      { bx: 6 + sway, by: -136, bw: 46, bh: 34 },
      { bx: -24 + sway, by: -154, bw: 52, bh: 34 },
    ];
    blocks.forEach((b) => pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, '#14532D'));
    blocks.forEach((b) => {
      pxRect(ctx, b.bx, b.by, b.bw, b.bh, '#3F6212');
      pxRect(ctx, b.bx + 2, b.by + 2, b.bw - 6, b.bh - 6, '#65A30D');
      pxRect(ctx, b.bx + 4, b.by + 3, b.bw - 14, 8, '#A3E635');
    });

    // Guava fruits (light lime-green with pink cheek)
    const guavas = [
      [-38, -108],
      [-10, -138],
      [26, -120],
      [14, -148],
    ];
    guavas.forEach(([gx, gy]) => {
      pxRect(ctx, gx + sway, gy, 9, 10, '#365314');
      pxRect(ctx, gx + sway + 1, gy + 1, 7, 8, '#BEF264');
      pxRect(ctx, gx + sway + 4, gy + 4, 4, 4, '#FB7185');
    });

    ctx.restore();
    return;
  }

  // 'rambutan': Spreading tropical crown + clusters of bright red spiky rambutan fruits
  pxRect(ctx, -10, -110, 20, 110, '#5C3414');
  pxRect(ctx, -10, -110, 6, 108, '#7C4A21');
  ctx.strokeStyle = '#291406';
  ctx.lineWidth = 2;
  ctx.strokeRect(-10, -110, 20, 110);

  const blocks = [
    { bx: -54 + sway, by: -146, bw: 108, bh: 38 },
    { bx: -38 + sway, by: -172, bw: 76, bh: 32 },
  ];
  blocks.forEach((b) => pxRect(ctx, b.bx - 2, b.by - 2, b.bw + 4, b.bh + 4, '#052E16'));
  blocks.forEach((b) => {
    pxRect(ctx, b.bx, b.by, b.bw, b.bh, '#166534');
    pxRect(ctx, b.bx + 2, b.by + 2, b.bw - 6, b.bh - 6, '#15803D');
    pxRect(ctx, b.bx + 6, b.by + 3, b.bw - 18, 9, '#4ADE80');
  });

  // Red hairy rambutan clusters
  const rambutans = [
    [-40, -124],
    [-30, -118],
    [0, -134],
    [10, -128],
    [32, -122],
    [-16, -158],
  ];
  rambutans.forEach(([rx, ry]) => {
    // Spiky hair pixels
    pxRect(ctx, rx + sway - 2, ry + 2, 12, 4, '#F43F5E');
    pxRect(ctx, rx + sway + 2, ry - 2, 4, 12, '#F43F5E');
    pxRect(ctx, rx + sway, ry, 8, 8, '#DC2626');
    pxRect(ctx, rx + sway + 2, ry + 2, 3, 3, '#FCA5A5');
  });

  ctx.restore();
}

// ==================== LEVEL 2: AGRICULTURAL BUILDINGS & FARM PROPS ====================

export function drawHarvestBarn(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const timberPat = getTimberPattern(ctx);

  // Stone base plinth
  pxRect(ctx, -68, -14, 136, 14, '#475569');
  pxRect(ctx, -68, -14, 136, 4, '#94A3B8');

  // Barn main timber/red-ochre wall
  pxRect(ctx, -64, -92, 128, 78, '#991B1B');
  pxRect(ctx, -60, -88, 120, 72, '#B91C1C');
  // Vertical plank lines
  for (let wx = -48; wx <= 48; wx += 16) {
    pxRect(ctx, wx, -88, 2, 72, '#7F1D1D');
  }

  // Stepped blocky pitched roof
  pxRect(ctx, -74, -104, 148, 14, '#451A03');
  pxRect(ctx, -62, -118, 124, 16, '#78350F');
  pxRect(ctx, -46, -132, 92, 16, '#92400E');
  pxRect(ctx, -26, -144, 52, 14, '#B45309');
  pxRect(ctx, -26, -144, 52, 4, '#F59E0B');

  // Hay loft window & protruding straw
  pxRect(ctx, -16, -118, 32, 22, '#1E1B18');
  pxRect(ctx, -13, -104, 26, 8, '#FACC15');
  pxRect(ctx, -18, -98, 8, 5, '#EAB308');

  // Double wooden barn doors with X-bracing
  ctx.fillStyle = timberPat || '#78350F';
  ctx.fillRect(-28, -62, 56, 48);
  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 2;
  ctx.strokeRect(-28, -62, 56, 48);
  pxRect(ctx, -1, -62, 2, 48, '#F8FAFC');
  // Warm lantern beside door
  pxRect(ctx, -40, -56, 8, 12, '#FDE047');
  pxRect(ctx, -42, -58, 12, 3, '#0F172A');

  ctx.restore();
}

export function drawHarvestWarehouse(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const stonePat = getStoneMasonryPattern(ctx);

  // Foundation
  ctx.fillStyle = stonePat || '#64748B';
  ctx.fillRect(-56, -24, 112, 24);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.strokeRect(-56, -24, 112, 24);

  // Upper timber wall
  pxRect(ctx, -54, -84, 108, 60, '#B45309');
  pxRect(ctx, -50, -80, 100, 52, '#D97706');
  pxRect(ctx, -54, -84, 108, 6, '#78350F');

  // Slanted warehouse roof
  pxRect(ctx, -62, -96, 124, 14, '#334155');
  pxRect(ctx, -54, -104, 108, 10, '#475569');
  pxRect(ctx, -54, -104, 108, 3, '#94A3B8');

  // Signboard & stacked crates in front
  pxRect(ctx, -28, -74, 56, 14, '#0F172A');
  ctx.fillStyle = '#FEF08A';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GUDANG', 0, -64);

  pxRect(ctx, -38, -38, 22, 22, '#92400E');
  ctx.strokeStyle = '#451A03';
  ctx.strokeRect(-38, -38, 22, 22);
  pxRect(ctx, 18, -34, 20, 18, '#78350F');
  ctx.strokeRect(18, -34, 20, 18);

  ctx.restore();
}

export function drawFarmWindmill(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, time: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);

  // Tapered wooden tower
  pxRect(ctx, -24, -40, 48, 40, '#78350F');
  pxRect(ctx, -20, -90, 40, 50, '#92400E');
  pxRect(ctx, -16, -130, 32, 40, '#B45309');
  pxRect(ctx, -20, -142, 40, 14, '#991B1B');
  pxRect(ctx, -12, -150, 24, 10, '#B91C1C');

  // Door & window
  pxRect(ctx, -9, -30, 18, 30, '#451A03');
  pxRect(ctx, -6, -80, 12, 14, '#FDE047');

  // Rotating 4 windmill sails
  ctx.save();
  ctx.translate(0, -118);
  ctx.rotate(time * 1.15);
  for (let b = 0; b < 4; b += 1) {
    ctx.rotate(Math.PI / 2);
    pxRect(ctx, -2, -52, 4, 52, '#451A03');
    pxRect(ctx, 2, -50, 12, 36, '#FEFCE8');
    pxRect(ctx, 2, -38, 12, 2, '#CBD5E1');
    pxRect(ctx, 2, -26, 12, 2, '#CBD5E1');
  }
  pxRect(ctx, -5, -5, 10, 10, '#F59E0B');
  ctx.restore();

  ctx.restore();
}

export function drawFruitBasket(ctx: CanvasRenderingContext2D, x: number, y: number, variant = 0) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  // Woven basket
  pxRect(ctx, rx - 18, ry - 20, 36, 20, '#78350F');
  pxRect(ctx, rx - 16, ry - 18, 32, 16, '#B45309');
  pxRect(ctx, rx - 20, ry - 22, 40, 5, '#D97706');
  // Fruits piled on top
  const c1 = variant === 0 ? '#EF4444' : '#FACC15';
  const c2 = variant === 0 ? '#F97316' : '#F97316';
  pxRect(ctx, rx - 14, ry - 30, 9, 9, c1);
  pxRect(ctx, rx - 4, ry - 32, 9, 10, c2);
  pxRect(ctx, rx + 6, ry - 29, 9, 9, c1);
  pxRect(ctx, rx - 8, ry - 36, 8, 8, '#FACC15');
}

export function drawDecorativeCart(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  // Cart bed
  pxRect(ctx, -38, -36, 76, 20, '#78350F');
  pxRect(ctx, -34, -34, 68, 16, '#B45309');
  // Handles
  pxRect(ctx, 36, -30, 16, 5, '#451A03');
  // Colorful harvest fruits inside
  pxRect(ctx, -28, -46, 12, 10, '#FACC15');
  pxRect(ctx, -14, -48, 12, 12, '#EF4444');
  pxRect(ctx, 0, -46, 12, 10, '#F97316');
  pxRect(ctx, 14, -44, 12, 9, '#22C55E');
  // Wooden spoked wheels
  [-22, 20].forEach((wx) => {
    pxRect(ctx, wx - 9, -18, 18, 18, '#291203');
    pxRect(ctx, wx - 7, -16, 14, 14, '#78350F');
    pxRect(ctx, wx - 2, -11, 4, 4, '#CBD5E1');
  });
  ctx.restore();
}

export function drawDecorativeHaystack(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  pxRect(ctx, -32, -26, 64, 26, '#CA8A04');
  pxRect(ctx, -24, -44, 48, 20, '#EAB308');
  pxRect(ctx, -14, -56, 28, 14, '#FACC15');
  pxRect(ctx, -28, -14, 56, 3, '#92400E');
  pxRect(ctx, -20, -34, 40, 3, '#92400E');
  ctx.restore();
}

export function drawOrchardFence(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  pxRect(ctx, -56, -24, 112, 5, '#B45309');
  pxRect(ctx, -56, -12, 112, 5, '#92400E');
  [-50, -18, 14, 46].forEach((px) => {
    pxRect(ctx, px, -32, 8, 32, '#78350F');
    pxRect(ctx, px + 2, -30, 3, 28, '#D97706');
  });
  ctx.restore();
}

// ==================== LEVEL 2: FLOWING RIVER & IRRIGATION CHANNELS ====================

export function drawFlowingRiverChannel(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  groundY: number,
  logicalHeight: number,
  time: number
) {
  const width = endX - startX;
  const waterTopY = groundY + 28;
  const waterH = logicalHeight - waterTopY + 18;

  // Deep shadow channel behind water
  const bgGrad = ctx.createLinearGradient(0, groundY, 0, logicalHeight);
  bgGrad.addColorStop(0, 'rgba(6, 78, 59, 0.25)');
  bgGrad.addColorStop(0.35, 'rgba(12, 74, 110, 0.55)');
  bgGrad.addColorStop(1, '#082F49');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(startX, groundY + 4, width, logicalHeight - groundY + 16);

  // Riverbed rocks & bank grass tufts along edges
  pxRect(ctx, startX, groundY + 18, 12, logicalHeight - groundY, '#475569');
  pxRect(ctx, endX - 12, groundY + 18, 12, logicalHeight - groundY, '#475569');
  pxRect(ctx, startX - 6, groundY - 12, 8, 14, '#15803D');
  pxRect(ctx, endX - 2, groundY - 12, 8, 14, '#15803D');

  // Main animated flowing turquoise/blue water body
  pxRect(ctx, startX, waterTopY, width, waterH, '#0284C7');
  pxRect(ctx, startX, waterTopY + 18, width, waterH - 18, '#0369A1');

  // Animated flowing pixel surface waves
  for (let wx = startX; wx < endX; wx += 14) {
    const segW = Math.min(14, endX - wx);
    const waveOffset = Math.round(Math.sin(wx * 0.09 - time * 6.5) * 3);
    pxRect(ctx, wx, waterTopY + waveOffset, segW, 6, '#38BDF8');
    pxRect(ctx, wx, waterTopY + waveOffset, segW, 2, '#BAE6FD');
  }

  // Animated moving current foam streaks inside water
  const flowShift = (time * 88) % 64;
  for (let fx = startX - 64 + flowShift; fx < endX; fx += 64) {
    const drawX = Math.max(startX + 4, fx);
    const drawW = Math.min(26, endX - drawX - 4);
    if (drawW > 4) {
      pxRect(ctx, drawX, waterTopY + 16, drawW, 4, '#7DD3FC');
      pxRect(ctx, drawX + 12, waterTopY + 30, Math.max(4, drawW - 6), 3, '#E0F2FE');
    }
  }
}

// ==================== LEVEL 2: SPECIAL PLATFORMS & OBSTACLES ====================

export function drawHaystackPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  pxRect(ctx, x, y, w, h, '#78350F');
  pxRect(ctx, x + 2, y + 2, w - 4, h - 4, '#CA8A04');
  pxRect(ctx, x + 2, y + 2, w - 4, 8, '#FACC15');

  // Bale rows & rope ties
  for (let ry = y + 20; ry < y + h - 4; ry += 24) {
    pxRect(ctx, x + 2, ry, w - 4, 2, '#854D0E');
  }
  for (let rx = x + 16; rx < x + w - 12; rx += 28) {
    pxRect(ctx, rx, y + 2, 4, h - 4, '#92400E');
  }
  // Golden straw speckles
  for (let sx = x + 8; sx < x + w - 10; sx += 16) {
    pxRect(ctx, sx, y + 10, 6, 3, '#FEF08A');
  }
}

export interface FragilePlatformRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  status: 'intact' | 'cracking' | 'collapsed';
  crackRatio: number; // 0..1
  fallOffsetY: number;
}

export function drawFragileWoodPlatform(
  ctx: CanvasRenderingContext2D,
  plat: FragilePlatformRenderState,
  time: number
) {
  if (plat.status === 'collapsed' && plat.fallOffsetY > 110) return;

  ctx.save();
  let shakeX = 0;
  let shakeY = 0;
  if (plat.status === 'cracking') {
    const intensity = 1.5 + plat.crackRatio * 3.5;
    shakeX = Math.round(Math.sin(time * 52) * intensity);
    shakeY = Math.round(Math.cos(time * 44) * (intensity * 0.5));
  }
  if (plat.status === 'collapsed') {
    ctx.globalAlpha = Math.max(0, 1 - plat.fallOffsetY / 110);
  }

  const dx = Math.round(plat.x + shakeX);
  const dy = Math.round(plat.y + shakeY + plat.fallOffsetY);

  // Dark outline & weathered fragile planks
  pxRect(ctx, dx, dy, plat.w, plat.h, '#451A03');
  const plankW = Math.floor((plat.w - 4) / 3);
  for (let i = 0; i < 3; i += 1) {
    const px = dx + 2 + i * plankW;
    const drop = plat.status === 'cracking' && i === 1 ? 2 : 0;
    pxRect(ctx, px + 1, dy + 2 + drop, plankW - 2, plat.h - 4, '#B45309');
    pxRect(ctx, px + 1, dy + 2 + drop, plankW - 2, 5, '#F59E0B');
    // Pixel nail heads
    pxRect(ctx, px + 4, dy + 5 + drop, 3, 3, '#CBD5E1');
    pxRect(ctx, px + plankW - 7, dy + 5 + drop, 3, 3, '#CBD5E1');
  }

  // Progressive dark crack lines when stepped on
  if (plat.status === 'cracking' || plat.status === 'collapsed') {
    const midX = dx + Math.round(plat.w / 2);
    pxRect(ctx, midX - 2, dy + 2, 4, Math.round(plat.h * (0.35 + plat.crackRatio * 0.6)), '#1C1917');
    if (plat.crackRatio > 0.35) {
      pxRect(ctx, midX - 18, dy + 4, 3, 14, '#1C1917');
      pxRect(ctx, midX + 14, dy + 6, 3, 14, '#1C1917');
    }
    // Red warning shimmer at critical moment
    if (plat.crackRatio > 0.65 && Math.floor(time * 16) % 2 === 0) {
      ctx.strokeStyle = '#FCA5A5';
      ctx.lineWidth = 2;
      ctx.strokeRect(dx, dy, plat.w, plat.h);
    }
  }

  ctx.restore();
}

export function drawHarvestCartPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const rx = Math.round(x);
  const ry = Math.round(y);

  // Subtle wooden track rail line beneath cart
  pxRect(ctx, rx - 18, ry + h + 2, w + 36, 4, '#451A03');

  // Fruit cargo peeking above cart bed (walkable deck stays clean at ry!)
  pxRect(ctx, rx + 10, ry - 7, 14, 7, '#FACC15');
  pxRect(ctx, rx + 28, ry - 9, 14, 9, '#EF4444');
  pxRect(ctx, rx + 46, ry - 7, 14, 7, '#F97316');
  pxRect(ctx, rx + 66, ry - 8, 14, 8, '#22C55E');
  pxRect(ctx, rx + 86, ry - 7, 14, 7, '#FACC15');

  // Wooden harvest cart frame
  pxRect(ctx, rx, ry, w, h - 6, '#451A03');
  pxRect(ctx, rx + 3, ry + 3, w - 6, h - 12, '#B45309');
  pxRect(ctx, rx + 3, ry + 3, w - 6, 5, '#F59E0B');
  // Side slats
  for (let sx = rx + 18; sx < rx + w - 12; sx += 22) {
    pxRect(ctx, sx, ry + 8, 3, h - 17, '#78350F');
  }

  // Animated rotating spoked wooden wheels (rotation driven by x position!)
  const wheelAngle = x * 0.06;
  const wheelCenters = [rx + 22, rx + w - 22];
  wheelCenters.forEach((wx) => {
    const wy = ry + h - 4;
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(wheelAngle);
    pxRect(ctx, -11, -11, 22, 22, '#291203');
    pxRect(ctx, -9, -9, 18, 18, '#92400E');
    pxRect(ctx, -8, -2, 16, 4, '#D97706');
    pxRect(ctx, -2, -8, 4, 16, '#D97706');
    pxRect(ctx, -3, -3, 6, 6, '#CBD5E1');
    ctx.restore();
  });
}

// ==================== LEVEL 2: WILD BOAR ENEMY (BABI LIAR) ====================

export interface WildBoarRenderState {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 1 | -1;
  mode: 'idle' | 'patrol' | 'windup' | 'charge';
}

export function drawWildBoarEnemy(
  ctx: CanvasRenderingContext2D,
  boar: WildBoarRenderState,
  time: number
) {
  const cx = Math.round(boar.x + boar.w / 2);
  const bottomY = Math.round(boar.y + boar.h);

  ctx.save();
  ctx.translate(cx, bottomY);

  // Ground shadow
  pxRect(ctx, -24, -2, 48, 4, 'rgba(15, 23, 42, 0.3)');

  // Windup / Charge alert icon above boar head (not mirrored)
  if (boar.mode === 'windup' || boar.mode === 'charge') {
    const bounce = boar.mode === 'windup' ? Math.round(Math.sin(time * 24) * 3) : 0;
    pxRect(ctx, -8, -60 + bounce, 16, 16, '#7F1D1D');
    pxRect(ctx, -6, -58 + bounce, 12, 12, '#EF4444');
    pxRect(ctx, -2, -56 + bounce, 4, 6, '#FEF08A');
    pxRect(ctx, -2, -49 + bounce, 4, 2, '#FEF08A');
  }

  ctx.scale(boar.dir, 1); // Base art faces RIGHT (+1)

  const stride =
    boar.mode === 'charge'
      ? Math.sin(time * 24) * 5
      : boar.mode === 'patrol'
        ? Math.sin(time * 12) * 3
        : 0;
  const bob =
    boar.mode === 'charge'
      ? Math.round(Math.abs(Math.sin(time * 24)) * -3)
      : boar.mode === 'windup'
        ? Math.round(Math.sin(time * 36) * 1.5)
        : boar.mode === 'idle'
          ? Math.round(Math.sin(time * 5) * 1)
          : Math.round(Math.abs(Math.sin(time * 12)) * -1.5);
  const headDrop = boar.mode === 'windup' || boar.mode === 'charge' ? 3 : 0;

  // Curly tail
  pxRect(ctx, -26, -28 + bob, 6, 4, '#431407');
  pxRect(ctx, -29, -32 + bob, 4, 5, '#7C2D12');

  // 4 Stocky legs + hooves
  pxRect(ctx, -18 + Math.round(stride), -12, 7, 12, '#431407');
  pxRect(ctx, -18 + Math.round(stride), -3, 7, 3, '#1C1917');
  pxRect(ctx, -8 - Math.round(stride), -12, 7, 12, '#5C240E');
  pxRect(ctx, -8 - Math.round(stride), -3, 7, 3, '#1C1917');
  pxRect(ctx, 4 - Math.round(stride), -12, 7, 12, '#431407');
  pxRect(ctx, 4 - Math.round(stride), -3, 7, 3, '#1C1917');
  pxRect(ctx, 13 + Math.round(stride), -12, 7, 12, '#5C240E');
  pxRect(ctx, 13 + Math.round(stride), -3, 7, 3, '#1C1917');

  // Heavy stocky body (reddish-brown fur)
  pxRect(ctx, -23, -36 + bob, 42, 26, '#431407');
  pxRect(ctx, -21, -34 + bob, 38, 22, '#9A3412');
  pxRect(ctx, -19, -32 + bob, 28, 12, '#B45309');
  // Bristly dark dorsal mane along back
  pxRect(ctx, -18, -40 + bob, 30, 6, '#431407');
  pxRect(ctx, -14, -43 + bob, 6, 4, '#290D04');
  pxRect(ctx, -4, -43 + bob, 8, 4, '#290D04');
  pxRect(ctx, 8, -42 + bob, 6, 3, '#290D04');

  // Big angry head + snout + tusks + furrowed brow
  pxRect(ctx, 6, -34 + bob + headDrop, 21, 22, '#431407');
  pxRect(ctx, 8, -32 + bob + headDrop, 17, 18, '#7C2D12');
  // Pointed ear
  pxRect(ctx, 7, -39 + bob + headDrop, 6, 7, '#431407');
  pxRect(ctx, 8, -37 + bob + headDrop, 4, 4, '#FDA4AF');

  // Pinkish-tan snout (bobs when sniffing in idle)
  const sniff = boar.mode === 'idle' ? Math.round(Math.sin(time * 9) * 1.5) : 0;
  pxRect(ctx, 21, -24 + bob + headDrop + sniff, 9, 10, '#FDBA74');
  pxRect(ctx, 27, -22 + bob + headDrop + sniff, 3, 3, '#431407');

  // Prominent curved white tusks (taring)
  pxRect(ctx, 22, -16 + bob + headDrop, 4, 6, '#FEFCE8');
  pxRect(ctx, 25, -20 + bob + headDrop, 3, 6, '#FFFFFF');

  // Fierce angry eye & sharply angled brow
  pxRect(ctx, 16, -27 + bob + headDrop, 6, 5, '#FEFCE8');
  pxRect(ctx, 19, -26 + bob + headDrop, 3, 3, boar.mode === 'charge' ? '#EF4444' : '#0F172A');
  // Angled dark eyebrow
  pxRect(ctx, 15, -30 + bob + headDrop, 4, 3, '#1C1917');
  pxRect(ctx, 19, -29 + bob + headDrop, 4, 3, '#1C1917');

  ctx.restore();
}

// ==================== LEVEL 2: SCARECROW GUARD NPC (ORANG-ORANGAN SAWAH) ====================

export function drawScarecrowNpc(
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
  const windSway = Math.round(Math.sin(time * 2.5) * 1.5);
  const bob =
    reaction === 'pass'
      ? Math.round(Math.abs(Math.sin(time * 5.2)) * -4)
      : reaction === 'talk'
        ? Math.round(Math.sin(time * 7.5) * 1.5)
        : Math.round(Math.sin(time * 2.2) * 1);

  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));

  // Ground shadow
  pxRect(ctx, -24, -2, 48, 5, 'rgba(15, 23, 42, 0.28)');

  // Wooden stake pole slightly peeking at base behind boots
  pxRect(ctx, -3, -30, 6, 30, '#451A03');

  ctx.save();
  ctx.scale(-facing, 1); // Base art faces LEFT (-1)

  // Sturdy Farmer Boots & Simple Trousers
  pxRect(ctx, -12, -26, 9, 14, '#1E293B');
  pxRect(ctx, 3, -26, 9, 14, '#334155');
  // Straw tufts poking out above boots
  pxRect(ctx, -13, -15, 11, 3, '#FACC15');
  pxRect(ctx, 2, -15, 11, 3, '#FACC15');
  // Muddy leather boots
  pxRect(ctx, -14, -12, 12, 12, '#451A03');
  pxRect(ctx, 2, -12, 12, 12, '#451A03');
  pxRect(ctx, -14, -12, 12, 3, '#78350F');
  pxRect(ctx, 2, -12, 12, 3, '#78350F');

  // Patched Farmer Shirt & Straw Waist Tufts
  pxRect(ctx, -16, -64 + bob, 32, 40, '#291203');
  pxRect(ctx, -14, -62 + bob, 28, 36, '#B45309');
  pxRect(ctx, -14, -62 + bob, 12, 34, '#D97706');
  // Colorful stitched fabric patches (tambalan kain)
  pxRect(ctx, -11, -54 + bob, 9, 9, '#0EA5E9');
  pxRect(ctx, 3, -46 + bob, 9, 9, '#10B981');
  pxRect(ctx, -10, -40 + bob, 7, 7, '#F43F5E');
  // Rope belt + swaying straw skirt tufts
  pxRect(ctx, -15, -34 + bob, 30, 4, '#78350F');
  pxRect(ctx, -16 + windSway, -29 + bob, 6, 6, '#FACC15');
  pxRect(ctx, -4 + windSway, -28 + bob, 6, 7, '#EAB308');
  pxRect(ctx, 9 + windSway, -29 + bob, 6, 6, '#FDE047');

  // Straw-stuffed Burlap Head & Expressive Stitched Face
  pxRect(ctx, -12, -88 + bob, 24, 24, '#451A03');
  pxRect(ctx, -10, -86 + bob, 20, 20, '#FDE68A');
  pxRect(ctx, -10, -86 + bob, 20, 6, '#FACC15'); // straw bangs
  // Expressive button eyes, rosy patch & stitched smile
  pxRect(ctx, -7, -80 + bob, 4, 4, '#0F172A');
  pxRect(ctx, 1, -80 + bob, 4, 4, '#0F172A');
  pxRect(ctx, -8, -74 + bob, 3, 3, '#FB7185');
  pxRect(ctx, -4, -73 + bob, 8, 2, '#78350F');
  pxRect(ctx, -5, -75 + bob, 2, 2, '#78350F');

  // Indonesian Conical Topi Caping Petani (woven bamboo hat)
  pxRect(ctx, -24 + windSway * 0.5, -92 + bob, 48, 6, '#92400E');
  pxRect(ctx, -22 + windSway * 0.5, -94 + bob, 44, 6, '#F59E0B');
  pxRect(ctx, -16 + windSway * 0.5, -100 + bob, 32, 6, '#FBBF24');
  pxRect(ctx, -10 + windSway * 0.5, -106 + bob, 20, 6, '#FDE047');
  pxRect(ctx, -4 + windSway * 0.5, -110 + bob, 8, 4, '#CA8A04');

  // Outstretched Scarecrow Arms + Straw Hands
  const armLift = reaction === 'pass' || reaction === 'greet' ? -9 : windSway;
  pxRect(ctx, -24, -58 + bob + armLift, 10, 14, '#B45309');
  pxRect(ctx, -30, -56 + bob + armLift, 7, 8, '#FACC15');
  pxRect(ctx, 14, -58 + bob - windSway, 10, 14, '#D97706');
  pxRect(ctx, 23, -56 + bob - windSway, 7, 8, '#FACC15');

  // Harvest Lantern/Pitchfork Staff held at right side
  const staffLift = reaction === 'pass' ? -8 : 0;
  pxRect(ctx, 20, -96 + bob + staffLift, 5, 96, '#78350F');
  pxRect(ctx, 15, -110 + bob + staffLift, 15, 15, '#451A03');
  pxRect(ctx, 17, -108 + bob + staffLift, 11, 11, examPassed ? '#10B981' : reaction === 'fail' ? '#FB7185' : '#FACC15');

  ctx.restore();

  // Animated Pixel Exclamation Mark (`!`) on Auto-Trigger
  if (exclaimProgress > 0) {
    const bounce = Math.round(Math.sin(exclaimProgress * Math.PI) * 14);
    const ey = -132 + bob - bounce;
    pxRect(ctx, -14, ey - 24, 28, 30, '#0F172A');
    pxRect(ctx, -12, ey - 22, 24, 26, '#FACC15');
    pxRect(ctx, -3, ey - 18, 6, 11, '#0F172A');
    pxRect(ctx, -3, ey - 4, 6, 5, '#0F172A');
  } else {
    drawNpcSpeechBanner(ctx, 0, -118 + bob, examPassed, nearNpc, reaction, {
      npcName: 'Penjaga Sawah',
      nearPrompt: 'PENJAGA SAWAH [E]',
      passHeadline: 'HEBAT! KAMU MENYELESAIKAN MISI!',
      passSubtitle: 'Penjaga Sawah bersorak · Menuju garis FINISH!',
      accentColor: '#FACC15',
    });
  }

  ctx.restore();
}
