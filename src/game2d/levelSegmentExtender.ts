import {
  AcornRainZoneDef,
  CoinDef,
  CrystalRainZoneDef,
  DragonEnergyHeadDef,
  HazardDef,
  LevelWorldConfig,
  MovingPlatformDef,
  ScenicPropDef,
  StaticPlatformDef,
  ThornyRootObstacleDef,
  VolcanoObstacleDef,
} from './levelTypes';

export interface InsertedSegmentContent {
  /** Platform statis di dalam rentang [baseX, baseX + length] (termasuk ground & jembatan) */
  staticPlatforms: StaticPlatformDef[];
  movingPlatforms?: MovingPlatformDef[];
  hazards?: HazardDef[];
  volcanoes?: VolcanoObstacleDef[];
  thornyRoots?: ThornyRootObstacleDef[];
  acornRainZones?: AcornRainZoneDef[];
  crystalRainZones?: CrystalRainZoneDef[];
  dragonEnergyHeads?: DragonEnergyHeadDef[];
  coins: CoinDef[];
  scenicProps: ScenicPropDef[];
}

export interface LevelSegmentInsertion {
  /** Titik X aman di tengah platform dasar (ground / toxic_bridge) dalam koordinat base (sebelum cut) */
  seamX: number;
  /** Panjang jalur baru (px) yang disisipkan pada seamX */
  length: number;
  build: (baseX: number, length: number, groundY: number) => InsertedSegmentContent;
}

export interface LevelSegmentCut {
  /** Rentang X dalam koordinat base yang dipangkas [startX, endX] */
  startX: number;
  endX: number;
}

const CONTINUOUS_BASE_KINDS = new Set([
  'ground',
  'toxic_bridge',
  'volcanic_ground',
  'desert_ground',
  'gothic_ground',
  'snow_ground',
  'autumn_ground',
  'fog_ground',
  'dragon_ground',
]);

function applyCut(cfg: LevelWorldConfig, cut: LevelSegmentCut): LevelWorldConfig {
  const { startX, endX } = cut;
  const cutLen = endX - startX;
  if (cutLen <= 0) return cfg;

  const updatedStatic: StaticPlatformDef[] = [];
  for (const plat of cfg.staticPlatforms) {
    const x1 = plat.x;
    const x2 = plat.x + plat.w;
    if (x2 <= startX) {
      updatedStatic.push(plat);
    } else if (x1 >= endX) {
      updatedStatic.push({ ...plat, x: x1 - cutLen });
    } else {
      const leftW = Math.max(0, startX - x1);
      const rightW = Math.max(0, x2 - endX);
      if (leftW > 0 && rightW > 0) {
        if (plat.y === cfg.groundY && CONTINUOUS_BASE_KINDS.has(plat.kind) && !plat.isTrap) {
          updatedStatic.push({ ...plat, w: leftW + rightW });
        } else {
          updatedStatic.push({ ...plat, w: leftW });
          updatedStatic.push({ ...plat, id: `${plat.id}_right`, x: startX, w: rightW });
        }
      } else if (leftW > 0) {
        updatedStatic.push({ ...plat, w: leftW });
      } else if (rightW > 0) {
        updatedStatic.push({ ...plat, x: startX, w: rightW });
      }
      // Jika sepenuhnya di dalam [startX, endX], platform dihapus
    }
  }

  const movingPlatforms = cfg.movingPlatforms
    .filter((mp) => mp.x < startX || mp.x >= endX)
    .map((mp) => (mp.x >= endX ? { ...mp, x: mp.x - cutLen } : mp));

  const hazards = cfg.hazards
    .filter((h) => h.x < startX || h.x >= endX)
    .map((h) => {
      if (h.x < endX) return h;
      return {
        ...h,
        x: h.x - cutLen,
        patrolMinX:
          h.patrolMinX !== undefined ? Math.max(startX, h.patrolMinX - cutLen) : undefined,
        patrolMaxX: h.patrolMaxX !== undefined ? h.patrolMaxX - cutLen : undefined,
        chaseMinX:
          h.chaseMinX !== undefined ? Math.max(startX, h.chaseMinX - cutLen) : undefined,
        chaseMaxX: h.chaseMaxX !== undefined ? h.chaseMaxX - cutLen : undefined,
      };
    });

  const swingingAxes = cfg.swingingAxes
    ?.filter((ax) => ax.pivotX < startX || ax.pivotX >= endX)
    .map((ax) => (ax.pivotX >= endX ? { ...ax, pivotX: ax.pivotX - cutLen } : ax));

  const volcanoes = cfg.volcanoes
    ?.filter((v) => v.x < startX || v.x >= endX)
    .map((v) =>
      v.x >= endX
        ? {
            ...v,
            x: v.x - cutLen,
            targetZoneMinX: v.targetZoneMinX - cutLen,
            targetZoneMaxX: v.targetZoneMaxX - cutLen,
          }
        : v
    );

  const sandstorm = cfg.sandstorm
    ? cfg.sandstorm.zoneMinX >= endX
      ? {
          ...cfg.sandstorm,
          triggerX: cfg.sandstorm.triggerX - cutLen,
          zoneMinX: cfg.sandstorm.zoneMinX - cutLen,
          zoneMaxX: cfg.sandstorm.zoneMaxX - cutLen,
          shelterMinX: cfg.sandstorm.shelterMinX - cutLen,
          shelterMaxX: cfg.sandstorm.shelterMaxX - cutLen,
        }
      : cfg.sandstorm
    : undefined;

  const rollingSnowballs = cfg.rollingSnowballs
    ?.filter((sb) => sb.spawnX < startX || sb.spawnX >= endX)
    .map((sb) =>
      sb.spawnX >= endX
        ? { ...sb, spawnX: sb.spawnX - cutLen, despawnX: sb.despawnX - cutLen }
        : sb
    );

  const blizzard = cfg.blizzard
    ? cfg.blizzard.zoneMinX >= endX
      ? {
          ...cfg.blizzard,
          zoneMinX: cfg.blizzard.zoneMinX - cutLen,
          zoneMaxX: cfg.blizzard.zoneMaxX - cutLen,
          shelters: cfg.blizzard.shelters.map((s) => ({ ...s, x: s.x - cutLen })),
        }
      : cfg.blizzard
    : undefined;

  const thornyRoots = cfg.thornyRoots
    ?.filter((r) => r.x < startX || r.x >= endX)
    .map((r) => (r.x >= endX ? { ...r, x: r.x - cutLen } : r));

  const acornRainZones = cfg.acornRainZones
    ?.filter((z) => z.zoneMinX < startX || z.zoneMinX >= endX)
    .map((z) =>
      z.zoneMinX >= endX
        ? { ...z, zoneMinX: z.zoneMinX - cutLen, zoneMaxX: z.zoneMaxX - cutLen }
        : z
    );

  const fogAnomalyZones = cfg.fogAnomalyZones
    ?.filter((z) => z.zoneMinX < startX || z.zoneMinX >= endX)
    .map((z) =>
      z.zoneMinX >= endX
        ? { ...z, zoneMinX: z.zoneMinX - cutLen, zoneMaxX: z.zoneMaxX - cutLen }
        : z
    );

  const crystalRainZones = cfg.crystalRainZones
    ?.filter((z) => z.zoneMinX < startX || z.zoneMinX >= endX)
    .map((z) =>
      z.zoneMinX >= endX
        ? { ...z, zoneMinX: z.zoneMinX - cutLen, zoneMaxX: z.zoneMaxX - cutLen }
        : z
    );

  const dragonEnergyHeads = cfg.dragonEnergyHeads
    ?.filter((d) => d.x < startX || d.x >= endX)
    .map((d) => (d.x >= endX ? { ...d, x: d.x - cutLen } : d));

  const arrowTraps = cfg.arrowTraps
    ?.filter((a) => a.x < startX || a.x >= endX)
    .map((a) => (a.x >= endX ? { ...a, x: a.x - cutLen } : a));

  const mysteryBlocks = cfg.mysteryBlocks.map((mb) =>
    mb.x >= endX ? { ...mb, x: mb.x - cutLen } : mb
  );

  const coins = cfg.coins
    .filter((c) => c.x < startX || c.x >= endX)
    .map((c) => (c.x >= endX ? { ...c, x: c.x - cutLen } : c));

  const scenicProps = cfg.scenicProps
    .filter((sp) => sp.x < startX || sp.x >= endX)
    .map((sp) => (sp.x >= endX ? { ...sp, x: sp.x - cutLen } : sp));

  return {
    ...cfg,
    worldWidth: cfg.worldWidth - cutLen,
    staticPlatforms: updatedStatic,
    movingPlatforms,
    hazards,
    swingingAxes,
    volcanoes,
    sandstorm,
    rollingSnowballs,
    blizzard,
    thornyRoots,
    acornRainZones,
    fogAnomalyZones,
    crystalRainZones,
    dragonEnergyHeads,
    arrowTraps,
    mysteryBlocks,
    coins,
    scenicProps,
    npcPosition:
      cfg.npcPosition.x >= endX
        ? { ...cfg.npcPosition, x: cfg.npcPosition.x - cutLen }
        : cfg.npcPosition,
    npcInteractTriggerX:
      cfg.npcInteractTriggerX >= endX
        ? cfg.npcInteractTriggerX - cutLen
        : cfg.npcInteractTriggerX,
    npcBarrierX: cfg.npcBarrierX >= endX ? cfg.npcBarrierX - cutLen : cfg.npcBarrierX,
    finishFlag:
      cfg.finishFlag.x >= endX
        ? { ...cfg.finishFlag, x: cfg.finishFlag.x - cutLen }
        : cfg.finishFlag,
  };
}

function applyInsertion(
  cfg: LevelWorldConfig,
  insertion: LevelSegmentInsertion
): LevelWorldConfig {
  const { seamX, length, build } = insertion;
  if (length <= 0) return cfg;

  let splitHost = false;
  const updatedStatic: StaticPlatformDef[] = [];

  for (const plat of cfg.staticPlatforms) {
    if (
      !splitHost &&
      plat.y === cfg.groundY &&
      !plat.isTrap &&
      CONTINUOUS_BASE_KINDS.has(plat.kind) &&
      plat.x < seamX &&
      plat.x + plat.w > seamX
    ) {
      splitHost = true;
      const leftW = seamX - plat.x;
      const rightW = plat.x + plat.w - seamX;
      if (leftW > 0) {
        updatedStatic.push({ ...plat, w: leftW });
      }
      if (rightW > 0) {
        updatedStatic.push({
          ...plat,
          id: `${plat.id}_after_${seamX}`,
          x: seamX + length,
          w: rightW,
        });
      }
    } else if (plat.x >= seamX) {
      updatedStatic.push({ ...plat, x: plat.x + length });
    } else {
      updatedStatic.push(plat);
    }
  }

  if (!splitHost) {
    throw new Error(
      `[insertLevelSegments] Level ${cfg.levelNumber}: Tidak ditemukan platform ground kontinu di seamX=${seamX}`
    );
  }

  const seg = build(seamX, length, cfg.groundY);

  const movingPlatforms = [
    ...cfg.movingPlatforms.map((mp) => (mp.x >= seamX ? { ...mp, x: mp.x + length } : mp)),
    ...(seg.movingPlatforms ?? []),
  ];

  const hazards = [
    ...cfg.hazards.map((h) => {
      if (h.x < seamX) return h;
      return {
        ...h,
        x: h.x + length,
        patrolMinX: h.patrolMinX !== undefined ? h.patrolMinX + length : undefined,
        patrolMaxX: h.patrolMaxX !== undefined ? h.patrolMaxX + length : undefined,
        chaseMinX: h.chaseMinX !== undefined ? h.chaseMinX + length : undefined,
        chaseMaxX: h.chaseMaxX !== undefined ? h.chaseMaxX + length : undefined,
      };
    }),
    ...(seg.hazards ?? []),
  ];

  const swingingAxes = cfg.swingingAxes?.map((ax) =>
    ax.pivotX >= seamX ? { ...ax, pivotX: ax.pivotX + length } : ax
  );

  const volcanoes = [
    ...(cfg.volcanoes?.map((v) =>
      v.x >= seamX
        ? {
            ...v,
            x: v.x + length,
            targetZoneMinX: v.targetZoneMinX + length,
            targetZoneMaxX: v.targetZoneMaxX + length,
          }
        : v
    ) ?? []),
    ...(seg.volcanoes ?? []),
  ];

  const sandstorm = cfg.sandstorm
    ? cfg.sandstorm.zoneMinX >= seamX
      ? {
          ...cfg.sandstorm,
          triggerX: cfg.sandstorm.triggerX + length,
          zoneMinX: cfg.sandstorm.zoneMinX + length,
          zoneMaxX: cfg.sandstorm.zoneMaxX + length,
          shelterMinX: cfg.sandstorm.shelterMinX + length,
          shelterMaxX: cfg.sandstorm.shelterMaxX + length,
        }
      : cfg.sandstorm
    : undefined;

  const rollingSnowballs = cfg.rollingSnowballs?.map((sb) =>
    sb.spawnX >= seamX ? { ...sb, spawnX: sb.spawnX + length, despawnX: sb.despawnX + length } : sb
  );

  const blizzard = cfg.blizzard
    ? cfg.blizzard.zoneMinX >= seamX
      ? {
          ...cfg.blizzard,
          zoneMinX: cfg.blizzard.zoneMinX + length,
          zoneMaxX: cfg.blizzard.zoneMaxX + length,
          shelters: cfg.blizzard.shelters.map((s) => ({ ...s, x: s.x + length })),
        }
      : cfg.blizzard
    : undefined;

  const thornyRoots = [
    ...(cfg.thornyRoots?.map((r) => (r.x >= seamX ? { ...r, x: r.x + length } : r)) ?? []),
    ...(seg.thornyRoots ?? []),
  ];

  const acornRainZones = [
    ...(cfg.acornRainZones?.map((z) =>
      z.zoneMinX >= seamX
        ? { ...z, zoneMinX: z.zoneMinX + length, zoneMaxX: z.zoneMaxX + length }
        : z
    ) ?? []),
    ...(seg.acornRainZones ?? []),
  ];

  const fogAnomalyZones = cfg.fogAnomalyZones?.map((z) =>
    z.zoneMinX >= seamX
      ? { ...z, zoneMinX: z.zoneMinX + length, zoneMaxX: z.zoneMaxX + length }
      : z
  );

  const crystalRainZones = [
    ...(cfg.crystalRainZones?.map((z) =>
      z.zoneMinX >= seamX
        ? { ...z, zoneMinX: z.zoneMinX + length, zoneMaxX: z.zoneMaxX + length }
        : z
    ) ?? []),
    ...(seg.crystalRainZones ?? []),
  ];

  const dragonEnergyHeads = [
    ...(cfg.dragonEnergyHeads?.map((d) => (d.x >= seamX ? { ...d, x: d.x + length } : d)) ?? []),
    ...(seg.dragonEnergyHeads ?? []),
  ];

  const arrowTraps = cfg.arrowTraps?.map((a) => (a.x >= seamX ? { ...a, x: a.x + length } : a));

  const mysteryBlocks = cfg.mysteryBlocks.map((mb) =>
    mb.x >= seamX ? { ...mb, x: mb.x + length } : mb
  );

  const coins = [
    ...cfg.coins.map((c) => (c.x >= seamX ? { ...c, x: c.x + length } : c)),
    ...seg.coins,
  ];

  const scenicProps = [
    ...cfg.scenicProps.map((sp) => (sp.x >= seamX ? { ...sp, x: sp.x + length } : sp)),
    ...seg.scenicProps,
  ];

  return {
    ...cfg,
    worldWidth: cfg.worldWidth + length,
    staticPlatforms: [...updatedStatic, ...seg.staticPlatforms],
    movingPlatforms,
    hazards,
    swingingAxes,
    volcanoes: cfg.volcanoes || seg.volcanoes ? volcanoes : undefined,
    sandstorm,
    rollingSnowballs,
    blizzard,
    thornyRoots: cfg.thornyRoots || seg.thornyRoots ? thornyRoots : undefined,
    acornRainZones: cfg.acornRainZones || seg.acornRainZones ? acornRainZones : undefined,
    fogAnomalyZones,
    crystalRainZones: cfg.crystalRainZones || seg.crystalRainZones ? crystalRainZones : undefined,
    dragonEnergyHeads: cfg.dragonEnergyHeads || seg.dragonEnergyHeads ? dragonEnergyHeads : undefined,
    arrowTraps,
    mysteryBlocks,
    coins,
    scenicProps,
    npcPosition:
      cfg.npcPosition.x >= seamX
        ? { ...cfg.npcPosition, x: cfg.npcPosition.x + length }
        : cfg.npcPosition,
    npcInteractTriggerX:
      cfg.npcInteractTriggerX >= seamX
        ? cfg.npcInteractTriggerX + length
        : cfg.npcInteractTriggerX,
    npcBarrierX: cfg.npcBarrierX >= seamX ? cfg.npcBarrierX + length : cfg.npcBarrierX,
    finishFlag:
      cfg.finishFlag.x >= seamX
        ? { ...cfg.finishFlag, x: cfg.finishFlag.x + length }
        : cfg.finishFlag,
  };
}

export const LEVEL_CUTS_BY_NUMBER: Record<number, LevelSegmentCut[]> = {
  // L1: pangkas area jembatan berlebih (2560..3260 = 700px) -> d23 = 2035px
  1: [{ startX: 2560, endX: 3260 }],
  // L2: pangkas jurang irigasi ke-2 (3780..4800 = 1020px) -> d23 = 2040px
  2: [{ startX: 3780, endX: 4800 }],
  // L3: pangkas jembatan runtuh #1 & #2 berlebih -> d12 = 1988px, d23 = 1997px
  3: [
    { startX: 1554, endX: 2184 },
    { startX: 4377, endX: 5027 },
  ],
  // L4: pangkas batu vulkanik #1 & #2 berlebih -> d12 = 2035px, d23 = 2005px
  4: [
    { startX: 1355, endX: 1950 },
    { startX: 3760, endX: 4510 },
  ],
  // L5: pangkas celah oasis #1 & dataran mumi-oasis #2 -> d12 = 2000px, d23 = 1890px
  5: [
    { startX: 1310, endX: 1870 },
    { startX: 3335, endX: 4735 },
  ],
  // L6: pangkas celah kabut #1 & jembatan gothic #2 -> d12 = 2000px, d23 = 2050px
  6: [
    { startX: 1320, endX: 1870 },
    { startX: 3665, endX: 4955 },
  ],
  // L7: pangkas danau es berlebih -> d12 = 1960px, d23 = 1910px
  7: [
    { startX: 1135, endX: 1475 },
    { startX: 3480, endX: 5045 },
  ],
  // L8: pangkas batu jurang kabut ke-2 -> d23 = 1865px
  8: [{ startX: 3465, endX: 5015 }],
  // L9: level9Data.ts sudah terkompaksi langsung
  9: [],
  // L10: pangkas jembatan naga tengah berlebih -> d23 = 2069px
  10: [{ startX: 3280, endX: 4980 }],
};

export function insertLevelSegments(
  baseConfig: LevelWorldConfig,
  insertions: LevelSegmentInsertion[],
  cuts?: LevelSegmentCut[]
): LevelWorldConfig {
  const resolvedCuts = cuts ?? LEVEL_CUTS_BY_NUMBER[baseConfig.levelNumber] ?? [];
  const sortedCuts = [...resolvedCuts].sort((a, b) => b.startX - a.startX);

  let result = baseConfig;
  for (const cut of sortedCuts) {
    result = applyCut(result, cut);
  }

  const adjustedInsertions = insertions.map((ins) => {
    const insideCut = resolvedCuts.some((c) => ins.seamX > c.startX && ins.seamX < c.endX);
    if (insideCut) {
      throw new Error(
        `[insertLevelSegments] Level ${baseConfig.levelNumber}: seamX=${ins.seamX} berada di dalam area cut`
      );
    }
    const cutBefore = resolvedCuts
      .filter((c) => c.endX <= ins.seamX)
      .reduce((sum, c) => sum + (c.endX - c.startX), 0);
    return {
      ...ins,
      seamX: ins.seamX - cutBefore,
    };
  });

  const sorted = [...adjustedInsertions].sort((a, b) => b.seamX - a.seamX);
  for (const ins of sorted) {
    result = applyInsertion(result, ins);
  }
  return result;
}

// Helper kecil untuk membuat deretan koin Gold (+10 Gold per koin)
function coinRow(prefix: string, startX: number, y: number, count: number, gap = 46): CoinDef[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `${prefix}_${idx}`,
    x: startX + idx * gap,
    y,
  }));
}

function coinArc(prefix: string, centerX: number, baseY: number, span: number, height: number, count = 5): CoinDef[] {
  return Array.from({ length: count }, (_, idx) => {
    const t = count === 1 ? 0.5 : idx / (count - 1);
    const arc = Math.sin(t * Math.PI);
    return {
      id: `${prefix}_${idx}`,
      x: Math.round(centerX - span / 2 + span * t),
      y: Math.round(baseY - height * arc),
    };
  });
}

// ============================================================================
// LEVEL 1: Lembah Akademi Nusantara (dStart1=452, d12=1975, d23=2035, d3Trig=3025 [11.00s])
// ============================================================================
export const LEVEL_1_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 1 -> Box 2 (+550px -> d12 = 1975px)
  {
    seamX: 1300,
    length: 550,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        { id: 'ext_l1_s1_g1', x, y: gy, w: 230, h: 140, kind: 'ground' },
        { id: 'ext_l1_s1_pipe1', x: x + 115, y: gy - 64, w: 68, h: 64, kind: 'pipe', isTrap: false },
        { id: 'ext_l1_s1_step1', x: x + 285, y: 392, w: 105, h: 24, kind: 'floating' },
        { id: 'ext_l1_s1_g2', x: x + 445, y: gy, w: 105, h: 140, kind: 'ground' },
      ],
      coins: [
        ...coinArc('ext_l1_s1_ca', x + 149, gy - 82, 110, 36, 3),
        ...coinRow('ext_l1_s1_cb', x + 312, 340, 2, 46),
      ],
      scenicProps: [
        { x: x + 55, y: gy, kind: 'tree', scale: 1.02, variant: 0 },
        { x: x + 495, y: gy, kind: 'bush', scale: 1.0 },
      ],
    }),
  },
  // Box 3 -> NPC (+2830px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 4815,
    length: 2830,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..610): Plains + Pipe + Patrol Bot + Elevated Coin Shelf
        { id: 'ext_l1_s3_g1', x, y: gy, w: 610, h: 140, kind: 'ground' },
        { id: 'ext_l1_s3_pipe1', x: x + 165, y: gy - 68, w: 68, h: 68, kind: 'pipe', isTrap: false },
        { id: 'ext_l1_s3_plat1', x: x + 290, y: 336, w: 130, h: 24, kind: 'floating' },
        { id: 'ext_l1_s3_stone1', x: x + 535, y: gy - 46, w: 64, h: 46, kind: 'stone' },
        // Chapter 2 (680..1590): River Chasm + Moving Platform + Bridge
        { id: 'ext_l1_s3_step1', x: x + 680, y: 392, w: 115, h: 24, kind: 'floating' },
        { id: 'ext_l1_s3_g2', x: x + 1060, y: gy, w: 240, h: 140, kind: 'ground' },
        { id: 'ext_l1_s3_br1', x: x + 1300, y: 422, w: 290, h: 22, kind: 'bridge' },
        // Chapter 3 (1590..2190): Academy Courtyard + Spike + Trap Pipe + Bot (tersebar lapang & dapat dilewati)
        { id: 'ext_l1_s3_g3', x: x + 1590, y: gy, w: 600, h: 140, kind: 'ground' },
        { id: 'ext_l1_s3_plat2', x: x + 1745, y: 336, w: 135, h: 24, kind: 'floating' },
        { id: 'ext_l1_s3_pipe2', x: x + 1885, y: gy - 76, w: 68, h: 76, kind: 'pipe', isTrap: true },
        // Chapter 4 (2250..2830): Final Ravine & Guard Approach
        { id: 'ext_l1_s3_step2', x: x + 2250, y: 386, w: 115, h: 24, kind: 'floating' },
        { id: 'ext_l1_s3_g4', x: x + 2440, y: gy, w: 390, h: 140, kind: 'ground' },
        { id: 'ext_l1_s3_pipe3', x: x + 2530, y: gy - 66, w: 68, h: 66, kind: 'pipe', isTrap: false },
      ],
      movingPlatforms: [
        { id: 'ext_l1_s3_mp1', x: x + 840, y: 374, w: 120, h: 24, axis: 'x', range: 110, speed: 1.65, phase: 0.3 },
      ],
      hazards: [
        { id: 'ext_l1_s3_bot1', kind: 'patrol_bot', x: x + 420, y: gy - 38, w: 40, h: 38, patrolMinX: x + 360, patrolMaxX: x + 515, speed: 102 },
        { id: 'ext_l1_s3_spk1', kind: 'spike', x: x + 1165, y: gy - 26, w: 56, h: 26 },
        { id: 'ext_l1_s3_bot2', kind: 'patrol_bot', x: x + 1420, y: 422 - 38, w: 40, h: 38, patrolMinX: x + 1330, patrolMaxX: x + 1560, speed: 102 },
        { id: 'ext_l1_s3_spk2', kind: 'spike', x: x + 1670, y: gy - 26, w: 54, h: 26 },
        { id: 'ext_l1_s3_bot3', kind: 'patrol_bot', x: x + 2095, y: gy - 38, w: 40, h: 38, patrolMinX: x + 2055, patrolMaxX: x + 2165, speed: 100 },
        { id: 'ext_l1_s3_bot4', kind: 'patrol_bot', x: x + 2690, y: gy - 38, w: 40, h: 38, patrolMinX: x + 2615, patrolMaxX: x + 2805, speed: 104 },
      ],
      coins: [
        ...coinRow('ext_l1_s3_ca', x + 55, gy - 48, 3, 42),
        ...coinRow('ext_l1_s3_cb', x + 315, 286, 3, 44),
        ...coinArc('ext_l1_s3_cc', x + 567, gy - 72, 90, 34, 3),
        ...coinRow('ext_l1_s3_cd', x + 895, 310, 3, 46),
        ...coinArc('ext_l1_s3_ce', x + 1445, 345, 160, 40, 4),
        ...coinRow('ext_l1_s3_cf', x + 1770, 286, 3, 44),
        ...coinArc('ext_l1_s3_ch', x + 2305, 336, 90, 28, 3),
        ...coinRow('ext_l1_s3_ci', x + 2545, gy - 115, 2, 42),
      ],
      scenicProps: [
        { x: x + 90, y: gy, kind: 'tree', scale: 1.06, variant: 0 },
        { x: x + 260, y: gy, kind: 'flower', variant: 0 },
        { x: x + 485, y: gy, kind: 'arch', scale: 1.02 },
        { x: x + 1100, y: gy, kind: 'bush', scale: 1.0 },
        { x: x + 1630, y: gy, kind: 'tree', scale: 1.1, variant: 1 },
        { x: x + 1815, y: gy, kind: 'sign', text: 'WASPADA PIPA' },
        { x: x + 2010, y: gy, kind: 'flower', variant: 1 },
        { x: x + 2475, y: gy, kind: 'arch', scale: 1.02 },
        { x: x + 2775, y: gy, kind: 'tree', scale: 1.05, variant: 0 },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 2: Musim Panen Raya (dStart1=552, d12=1975, d23=2040, d3Trig=3025 [11.00s])
// ============================================================================
export const LEVEL_2_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 1 -> Box 2 (+500px -> d12 = 1975px)
  {
    seamX: 1800,
    length: 500,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        { id: 'ext_l2_s1_g1', x, y: gy, w: 500, h: 140, kind: 'ground' },
        { id: 'ext_l2_s1_hay1', x: x + 130, y: gy - 52, w: 74, h: 52, kind: 'haystack' },
      ],
      hazards: [
        { id: 'ext_l2_s1_boar1', kind: 'wild_boar', x: x + 335, y: gy - 40, w: 52, h: 40, patrolMinX: x + 235, patrolMaxX: x + 475, speed: 94, chargeSpeed: 215 },
      ],
      coins: [...coinArc('ext_l2_s1_ca', x + 167, gy - 78, 100, 34, 3)],
      scenicProps: [
        { x: x + 65, y: gy, kind: 'fruit_tree', species: 'mango', scale: 1.04 },
        { x: x + 410, y: gy, kind: 'deco_cart', scale: 0.96 },
      ],
    }),
  },
  // Box 3 -> NPC (+2805px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 5245,
    length: 2805,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..610): Orchard Trail + Haystack + Boar
        { id: 'ext_l2_s3_g1', x, y: gy, w: 610, h: 140, kind: 'ground' },
        { id: 'ext_l2_s3_hay1', x: x + 150, y: gy - 52, w: 74, h: 52, kind: 'haystack' },
        { id: 'ext_l2_s3_hay2', x: x + 245, y: gy - 92, w: 76, h: 92, kind: 'haystack' },
        { id: 'ext_l2_s3_plat1', x: x + 455, y: 342, w: 130, h: 24, kind: 'floating' },
        // Chapter 2 (685..1410): Irrigation Canal + Fragile Planks + Bridge
        { id: 'ext_l2_s3_frag1', x: x + 685, y: 402, w: 110, h: 24, kind: 'fragile' },
        { id: 'ext_l2_s3_frag2', x: x + 870, y: 374, w: 110, h: 24, kind: 'fragile' },
        { id: 'ext_l2_s3_br1', x: x + 1055, y: 422, w: 355, h: 22, kind: 'bridge' },
        // Chapter 3 (1410..1990): Farm Village + Boars + Harvest Cart
        { id: 'ext_l2_s3_g2', x: x + 1410, y: gy, w: 580, h: 140, kind: 'ground' },
        { id: 'ext_l2_s3_hay3', x: x + 1515, y: gy - 52, w: 74, h: 52, kind: 'haystack' },
        { id: 'ext_l2_s3_plat2', x: x + 1785, y: 336, w: 135, h: 24, kind: 'floating' },
        // Chapter 4 (2040..2805): River Cart Crossing + Final Orchard
        { id: 'ext_l2_s3_pier1', x: x + 2275, y: 386, w: 118, h: 154, kind: 'stone' },
        { id: 'ext_l2_s3_g3', x: x + 2475, y: gy, w: 330, h: 140, kind: 'ground' },
        { id: 'ext_l2_s3_hay4', x: x + 2540, y: gy - 50, w: 72, h: 50, kind: 'haystack' },
      ],
      movingPlatforms: [
        { id: 'ext_l2_s3_cart1', x: x + 2040, y: 384, w: 118, h: 30, axis: 'x', range: 115, speed: 1.55, phase: 0.4, kind: 'harvest_cart' },
      ],
      hazards: [
        { id: 'ext_l2_s3_boar1', kind: 'wild_boar', x: x + 425, y: gy - 40, w: 52, h: 40, patrolMinX: x + 345, patrolMaxX: x + 585, speed: 94, chargeSpeed: 215 },
        { id: 'ext_l2_s3_boar2', kind: 'wild_boar', x: x + 1210, y: 422 - 40, w: 52, h: 40, patrolMinX: x + 1095, patrolMaxX: x + 1375, speed: 96, chargeSpeed: 210 },
        { id: 'ext_l2_s3_boar3', kind: 'wild_boar', x: x + 1740, y: gy - 40, w: 52, h: 40, patrolMinX: x + 1620, patrolMaxX: x + 1955, speed: 98, chargeSpeed: 222 },
        { id: 'ext_l2_s3_boar4', kind: 'wild_boar', x: x + 2690, y: gy - 40, w: 52, h: 40, patrolMinX: x + 2630, patrolMaxX: x + 2785, speed: 98, chargeSpeed: 220 },
      ],
      coins: [
        ...coinRow('ext_l2_s3_ca', x + 55, gy - 48, 3, 42),
        ...coinRow('ext_l2_s3_cb', x + 490, 290, 2, 48),
        ...coinRow('ext_l2_s3_cc', x + 718, 348, 2, 45),
        ...coinRow('ext_l2_s3_cd', x + 903, 320, 2, 45),
        ...coinArc('ext_l2_s3_ce', x + 1230, 348, 170, 42, 4),
        ...coinRow('ext_l2_s3_cf', x + 1815, 286, 3, 42),
        ...coinRow('ext_l2_s3_cg', x + 2310, 336, 2, 44),
        ...coinRow('ext_l2_s3_ch', x + 2650, gy - 48, 3, 45),
      ],
      scenicProps: [
        { x: x + 95, y: gy, kind: 'fruit_tree', species: 'orange', scale: 1.04 },
        { x: x + 400, y: gy, kind: 'warehouse', scale: 0.94 },
        { x: x + 570, y: gy, kind: 'sign', text: 'KAYU RAPUH' },
        { x: x + 1460, y: gy, kind: 'barn', scale: 0.96 },
        { x: x + 1715, y: gy, kind: 'fruit_tree', species: 'rambutan', scale: 1.05 },
        { x: x + 1925, y: gy, kind: 'windmill', scale: 0.98 },
        { x: x + 2495, y: gy, kind: 'fruit_tree', species: 'banana', scale: 1.04 },
        { x: x + 2740, y: gy, kind: 'deco_cart', scale: 0.98 },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 3: Hujan Asam Beracun (dStart1=472, d12=1988, d23=1997, d3Trig=3025 [11.00s])
// (TETAP TANPA arrowTraps dan TANPA tombak/duri gantung)
// ============================================================================
export const LEVEL_3_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 3 -> NPC (+2915px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 5885,
    length: 2915,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..580): Cracked Toxic Pier + Salamander
        { id: 'ext_l3_s3_br1', x, y: gy, w: 580, h: 28, kind: 'toxic_bridge', crackedVisual: true },
        { id: 'ext_l3_s3_plat1', x: x + 200, y: 342, w: 130, h: 20, kind: 'floating' },
        // Chapter 2 (655..1103): Acid Sea Crossing + Collapsing Bridges + Island + Raft
        { id: 'ext_l3_s3_col1', x: x + 655, y: gy, w: 78, h: 24, kind: 'collapsing_bridge' },
        { id: 'ext_l3_s3_col2', x: x + 743, y: gy, w: 78, h: 24, kind: 'collapsing_bridge' },
        { id: 'ext_l3_s3_col3', x: x + 831, y: gy, w: 78, h: 24, kind: 'collapsing_bridge' },
        { id: 'ext_l3_s3_isle1', x: x + 985, y: 416, w: 118, h: 24, kind: 'toxic_bridge' },
        // Chapter 3 (1435..2095): Mid Toxic Bridge Citadel + Salamanders
        { id: 'ext_l3_s3_br2', x: x + 1435, y: gy, w: 660, h: 28, kind: 'toxic_bridge' },
        { id: 'ext_l3_s3_plat2', x: x + 1695, y: 338, w: 135, h: 20, kind: 'floating' },
        // Chapter 4 (2180..2915): Acid Chasm Stepping Piers -> Final Bridge
        { id: 'ext_l3_s3_isle2', x: x + 2180, y: 410, w: 118, h: 24, kind: 'toxic_bridge' },
        { id: 'ext_l3_s3_col4', x: x + 2375, y: gy, w: 80, h: 24, kind: 'collapsing_bridge' },
        { id: 'ext_l3_s3_col5', x: x + 2465, y: gy, w: 80, h: 24, kind: 'collapsing_bridge' },
        { id: 'ext_l3_s3_br3', x: x + 2620, y: gy, w: 295, h: 28, kind: 'toxic_bridge' },
      ],
      movingPlatforms: [
        { id: 'ext_l3_s3_raft1', x: x + 1165, y: 418, w: 112, h: 22, axis: 'x', range: 110, speed: 1.55, phase: 0.2, kind: 'toxic_raft' },
      ],
      hazards: [
        { id: 'ext_l3_s3_sal1', kind: 'toxic_salamander', x: x + 410, y: gy - 36, w: 60, h: 36, patrolMinX: x + 340, patrolMaxX: x + 555, speed: 84, chargeSpeed: 168, canSpit: false, canJump: false },
        { id: 'ext_l3_s3_acid1', kind: 'acid_spike', x: x + 590, y: gy + 2, w: 58, h: 36, timed: true, period: 3.8, phase: 0.4 },
        { id: 'ext_l3_s3_acid2', kind: 'acid_spike', x: x + 1170, y: gy + 2, w: 115, h: 36, timed: true, period: 4.0, phase: 1.1 },
        { id: 'ext_l3_s3_sal2', kind: 'toxic_salamander', x: x + 1560, y: gy - 36, w: 60, h: 36, patrolMinX: x + 1475, patrolMaxX: x + 1685, speed: 84, chargeSpeed: 170, canSpit: false, canJump: false },
        { id: 'ext_l3_s3_sal3', kind: 'toxic_salamander', x: x + 1915, y: gy - 36, w: 60, h: 36, patrolMinX: x + 1825, patrolMaxX: x + 2065, speed: 86, chargeSpeed: 172, canSpit: false, canJump: true },
        { id: 'ext_l3_s3_acid3', kind: 'acid_spike', x: x + 2107, y: gy + 2, w: 64, h: 36, timed: false },
        { id: 'ext_l3_s3_sal4', kind: 'toxic_salamander', x: x + 2750, y: gy - 36, w: 60, h: 36, patrolMinX: x + 2655, patrolMaxX: x + 2890, speed: 85, chargeSpeed: 170, canSpit: false, canJump: false },
      ],
      coins: [
        ...coinRow('ext_l3_s3_ca', x + 70, gy - 48, 3, 44),
        ...coinRow('ext_l3_s3_cb', x + 235, 290, 2, 48),
        ...coinRow('ext_l3_s3_cc', x + 760, gy - 48, 2, 90),
        ...coinRow('ext_l3_s3_cd', x + 1020, 364, 2, 44),
        ...coinRow('ext_l3_s3_ce', x + 1730, 286, 3, 42),
        ...coinRow('ext_l3_s3_cf', x + 2215, 358, 2, 44),
        ...coinRow('ext_l3_s3_cg', x + 2685, gy - 48, 3, 46),
      ],
      scenicProps: [
        { x: x + 100, y: gy, kind: 'bridge_lantern', variant: 0 },
        { x: x + 315, y: gy, kind: 'toxic_tree', scale: 1.05, variant: 0 },
        { x: x + 530, y: gy, kind: 'sign', text: 'AWAS ASAM' },
        { x: x + 1495, y: gy, kind: 'toxic_vine_arch', scale: 1.04 },
        { x: x + 1785, y: gy, kind: 'bridge_lantern', variant: 1 },
        { x: x + 2030, y: gy, kind: 'toxic_tree', scale: 1.06, variant: 1 },
        { x: x + 2670, y: gy, kind: 'bridge_lantern', variant: 0 },
        { x: x + 2875, y: gy, kind: 'toxic_vine_arch', scale: 1.02 },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 4: Hujan Meteor (dStart1=472, d12=2035, d23=2005, d3Trig=3025 [11.00s])
// (TETAP TANPA alien_bat!)
// ============================================================================
export const LEVEL_4_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 3 -> NPC (+2850px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 6015,
    length: 2850,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..540): Volcanic Ridge + Basalt Platform + Scorpion
        { id: 'ext_l4_s3_g1', x, y: gy, w: 540, h: 100, kind: 'volcanic_ground' },
        { id: 'ext_l4_s3_plat1', x: x + 180, y: 338, w: 130, h: 20, kind: 'basalt_stone' },
        // Chapter 2 (625..1137): Lava Lake + Basalt Stepping Stones + Alternating Geysers
        { id: 'ext_l4_s3_st1', x: x + 625, y: 416, w: 112, h: 24, kind: 'basalt_stone' },
        { id: 'ext_l4_s3_st2', x: x + 825, y: 400, w: 112, h: 24, kind: 'basalt_stone' },
        { id: 'ext_l4_s3_st3', x: x + 1025, y: 414, w: 112, h: 24, kind: 'basalt_stone' },
        // Chapter 3 (1225..2060): Active Erupting Volcano + Scorpions
        { id: 'ext_l4_s3_g2', x: x + 1225, y: gy, w: 835, h: 100, kind: 'volcanic_ground' },
        { id: 'ext_l4_s3_plat2', x: x + 1690, y: 334, w: 140, h: 20, kind: 'basalt_stone' },
        // Chapter 4 (2145..2850): Second Lava Gap -> Final Volcanic Courtyard
        { id: 'ext_l4_s3_st4', x: x + 2145, y: 412, w: 112, h: 24, kind: 'basalt_stone' },
        { id: 'ext_l4_s3_st5', x: x + 2345, y: 398, w: 112, h: 24, kind: 'basalt_stone' },
        { id: 'ext_l4_s3_g3', x: x + 2540, y: gy, w: 310, h: 100, kind: 'volcanic_ground' },
      ],
      volcanoes: [
        { id: 'ext_l4_s3_volc1', x: x + 1320, y: gy, w: 196, h: 166, cyclePeriod: 8.0, phase: 0.5, targetZoneMinX: x + 1530, targetZoneMaxX: x + 1810, rockCount: 2 },
      ],
      hazards: [
        { id: 'ext_l4_s3_scorp1', kind: 'meteor_scorpion', x: x + 380, y: gy - 46, w: 68, h: 46, patrolMinX: x + 310, patrolMaxX: x + 515, speed: 84, chargeSpeed: 170, attackRange: 150 },
        { id: 'ext_l4_s3_gey1', kind: 'lava_geyser', x: x + 555, y: 274, w: 56, h: 192, timed: true, period: 4.4, phase: 0.0 },
        { id: 'ext_l4_s3_gey2', kind: 'lava_geyser', x: x + 752, y: 274, w: 56, h: 192, timed: true, period: 4.4, phase: 2.2 },
        { id: 'ext_l4_s3_gey3', kind: 'lava_geyser', x: x + 952, y: 274, w: 56, h: 192, timed: true, period: 4.4, phase: 0.0 },
        { id: 'ext_l4_s3_scorp2', kind: 'meteor_scorpion', x: x + 1900, y: gy - 46, w: 68, h: 46, patrolMinX: x + 1810, patrolMaxX: x + 2035, speed: 86, chargeSpeed: 174, attackRange: 150 },
        { id: 'ext_l4_s3_gey4', kind: 'lava_geyser', x: x + 2270, y: 274, w: 56, h: 192, timed: true, period: 4.4, phase: 0.8 },
        { id: 'ext_l4_s3_scorp3', kind: 'meteor_scorpion', x: x + 2690, y: gy - 46, w: 68, h: 46, patrolMinX: x + 2580, patrolMaxX: x + 2825, speed: 85, chargeSpeed: 174, attackRange: 150 },
      ],
      coins: [
        ...coinRow('ext_l4_s3_ca', x + 65, gy - 48, 3, 44),
        ...coinRow('ext_l4_s3_cb', x + 215, 286, 2, 46),
        ...coinRow('ext_l4_s3_cc', x + 658, 366, 2, 42),
        ...coinRow('ext_l4_s3_cd', x + 858, 350, 2, 42),
        ...coinRow('ext_l4_s3_ce', x + 1058, 364, 2, 42),
        ...coinRow('ext_l4_s3_cf', x + 1725, 284, 3, 42),
        ...coinRow('ext_l4_s3_cg', x + 2378, 348, 2, 42),
        ...coinRow('ext_l4_s3_ch', x + 2600, gy - 48, 3, 45),
      ],
      scenicProps: [
        { x: x + 100, y: gy, kind: 'obsidian_spire', scale: 1.04, variant: 1 },
        { x: x + 320, y: gy, kind: 'lava_crystal', scale: 1.0 },
        { x: x + 1265, y: gy, kind: 'charred_pillar', scale: 1.02 },
        { x: x + 1610, y: gy, kind: 'meteor_crater', scale: 1.06 },
        { x: x + 2005, y: gy, kind: 'lava_crystal', scale: 1.08 },
        { x: x + 2575, y: gy, kind: 'obsidian_spire', scale: 1.06, variant: 0 },
        { x: x + 2800, y: gy, kind: 'meteor_crater', scale: 1.04 },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 5: Misteri Gurun Mesir (dStart1=527, d12=2000, d23=1890, d3Trig=3025 [11.00s])
// ============================================================================
export const LEVEL_5_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 3 -> NPC (+2805px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 6540,
    length: 2805,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..560): Pharaoh Ruins Courtyard + Snake + Tomb Stone
        { id: 'ext_l5_s2_g1', x, y: gy, w: 560, h: 100, kind: 'desert_ground' },
        { id: 'ext_l5_s2_plat1', x: x + 185, y: 342, w: 135, h: 22, kind: 'tomb_stone' },
        // Chapter 2 (635..1255): Oasis Crossing + Sandstone Platforms + Desert Bridge + Vulture
        { id: 'ext_l5_s2_oa1', x: x + 635, y: 414, w: 125, h: 24, kind: 'sandstone_platform' },
        { id: 'ext_l5_s2_br1', x: x + 835, y: 422, w: 220, h: 22, kind: 'desert_bridge' },
        { id: 'ext_l5_s2_oa2', x: x + 1130, y: 406, w: 125, h: 24, kind: 'sandstone_platform' },
        // Chapter 3 (1330..2135): Sphinx & Temple Plaza + Mummy + Desert Snake
        { id: 'ext_l5_s2_g2', x: x + 1330, y: gy, w: 805, h: 100, kind: 'desert_ground' },
        { id: 'ext_l5_s2_plat2', x: x + 1690, y: 340, w: 145, h: 22, kind: 'tomb_stone' },
        // Chapter 4 (2210..2805): Oasis Bridge #2 -> Final Palace Avenue
        { id: 'ext_l5_s2_br2', x: x + 2210, y: 420, w: 240, h: 22, kind: 'desert_bridge' },
        { id: 'ext_l5_s2_g3', x: x + 2525, y: gy, w: 280, h: 100, kind: 'desert_ground' },
      ],
      hazards: [
        { id: 'ext_l5_s2_snake1', kind: 'desert_snake', x: x + 405, y: gy - 36, w: 58, h: 36, patrolMinX: x + 315, patrolMaxX: x + 530, speed: 82, chargeSpeed: 168, attackRange: 150, canBurrow: true },
        { id: 'ext_l5_s2_vult1', kind: 'vulture', x: x + 920, y: 196, w: 64, h: 42, patrolMinX: x + 800, patrolMaxX: x + 1110, speed: 84, flyAmpY: 18, flySpeed: 2.1, swoopSpeed: 176 },
        { id: 'ext_l5_s2_mummy1', kind: 'mummy', x: x + 1510, y: gy - 64, w: 42, h: 64, patrolMinX: x + 1385, patrolMaxX: x + 1675, speed: 40, chargeSpeed: 72, attackRange: 125 },
        { id: 'ext_l5_s2_snake2', kind: 'desert_snake', x: x + 1955, y: gy - 36, w: 58, h: 36, patrolMinX: x + 1825, patrolMaxX: x + 2105, speed: 84, chargeSpeed: 170, attackRange: 150, canBurrow: true },
        { id: 'ext_l5_s2_mummy2', kind: 'mummy', x: x + 2665, y: gy - 64, w: 42, h: 64, patrolMinX: x + 2575, patrolMaxX: x + 2775, speed: 42, chargeSpeed: 74, attackRange: 125 },
      ],
      coins: [
        ...coinRow('ext_l5_s2_ca', x + 65, gy - 48, 3, 44),
        ...coinRow('ext_l5_s2_cb', x + 220, 290, 2, 48),
        ...coinRow('ext_l5_s2_cc', x + 670, 364, 2, 44),
        ...coinRow('ext_l5_s2_cd', x + 900, 370, 3, 44),
        ...coinRow('ext_l5_s2_ce', x + 1165, 356, 2, 44),
        ...coinRow('ext_l5_s2_cf', x + 1725, 288, 3, 44),
        ...coinRow('ext_l5_s2_cg', x + 2285, 368, 3, 46),
        ...coinRow('ext_l5_s2_ch', x + 2560, gy - 48, 3, 46),
      ],
      scenicProps: [
        { x: x + 110, y: gy, kind: 'pyramid', scale: 0.94 },
        { x: x + 310, y: gy, kind: 'cactus', scale: 1.0, variant: 1 },
        { x: x + 515, y: gy, kind: 'oasis_bank', scale: 1.06 },
        { x: x + 1375, y: gy, kind: 'palm_tree', scale: 1.06, variant: 0 },
        { x: x + 1600, y: gy, kind: 'egyptian_temple', scale: 0.96 },
        { x: x + 1850, y: gy, kind: 'sphinx', scale: 0.98 },
        { x: x + 2090, y: gy, kind: 'obelisk', scale: 1.02 },
        { x: x + 2560, y: gy, kind: 'oasis_bank', scale: 1.04 },
        { x: x + 2770, y: gy, kind: 'obelisk', scale: 1.06 },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 6: Blue Moon — Kutukan Bulan Merah (dStart1=457, d12=2000, d23=2050, d3Trig=3025 [11.00s])
// (TETAP TANPA swingingAxes!)
// ============================================================================
export const LEVEL_6_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 3 -> NPC (+2775px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 6510,
    length: 2775,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..570): Cursed Outskirts + Ghost Bride
        { id: 'ext_l6_s2_g1', x, y: gy, w: 570, h: 100, kind: 'gothic_ground' },
        { id: 'ext_l6_s2_plat1', x: x + 195, y: 342, w: 135, h: 22, kind: 'gothic_stone' },
        // Chapter 2 (645..1265): Mist Chasm + Gothic Bridge & Stepping Stones
        { id: 'ext_l6_s2_br1', x: x + 645, y: 422, w: 210, h: 22, kind: 'gothic_bridge' },
        { id: 'ext_l6_s2_st1', x: x + 930, y: 404, w: 140, h: 24, kind: 'gothic_stone' },
        { id: 'ext_l6_s2_st2', x: x + 1145, y: 416, w: 120, h: 24, kind: 'gothic_stone' },
        // Chapter 3 (1340..2115): Gothic Village + Cursed Skull + Ghost Bride
        { id: 'ext_l6_s2_g2', x: x + 1340, y: gy, w: 775, h: 100, kind: 'gothic_ground' },
        { id: 'ext_l6_s2_plat2', x: x + 1680, y: 338, w: 140, h: 22, kind: 'gothic_stone' },
        // Chapter 4 (2190..2775): Castle Moat Bridge -> Final Courtyard
        { id: 'ext_l6_s2_br2', x: x + 2190, y: 422, w: 240, h: 22, kind: 'gothic_bridge' },
        { id: 'ext_l6_s2_g3', x: x + 2505, y: gy, w: 270, h: 100, kind: 'gothic_ground' },
      ],
      hazards: [
        { id: 'ext_l6_s2_bride1', kind: 'ghost_bride', x: x + 410, y: gy - 78, w: 54, h: 78, patrolMinX: x + 315, patrolMaxX: x + 540, speed: 78, chargeSpeed: 162, attackRange: 150 },
        { id: 'ext_l6_s2_skull1', kind: 'cursed_skull', x: x + 1500, y: gy - 56, w: 46, h: 48, patrolMinX: x + 1390, patrolMaxX: x + 1665, speed: 82, chargeSpeed: 170, attackRange: 150 },
        { id: 'ext_l6_s2_bride2', kind: 'ghost_bride', x: x + 1945, y: gy - 78, w: 54, h: 78, patrolMinX: x + 1825, patrolMaxX: x + 2085, speed: 80, chargeSpeed: 165, attackRange: 150 },
        { id: 'ext_l6_s2_skull2', kind: 'cursed_skull', x: x + 2640, y: gy - 56, w: 46, h: 48, patrolMinX: x + 2550, patrolMaxX: x + 2745, speed: 84, chargeSpeed: 175, attackRange: 155 },
      ],
      coins: [
        ...coinRow('ext_l6_s2_ca', x + 65, gy - 48, 3, 44),
        ...coinRow('ext_l6_s2_cb', x + 230, 290, 2, 48),
        ...coinRow('ext_l6_s2_cc', x + 710, 372, 2, 46),
        ...coinRow('ext_l6_s2_cd', x + 970, 354, 2, 44),
        ...coinRow('ext_l6_s2_ce', x + 1180, 366, 2, 44),
        ...coinRow('ext_l6_s2_cf', x + 1715, 286, 3, 44),
        ...coinRow('ext_l6_s2_cg', x + 2265, 372, 3, 46),
        ...coinRow('ext_l6_s2_ch', x + 2560, gy - 48, 3, 45),
      ],
      scenicProps: [
        { x: x + 100, y: gy, kind: 'vampire_house', scale: 0.94, variant: 1 },
        { x: x + 310, y: gy, kind: 'haunted_tree', scale: 1.02, variant: 1 },
        { x: x + 520, y: gy, kind: 'iron_fence', scale: 1.0 },
        { x: x + 1410, y: gy, kind: 'haunted_tree', scale: 1.04, variant: 0 },
        { x: x + 1620, y: gy, kind: 'vampire_house', scale: 0.98, variant: 0 },
        { x: x + 1860, y: gy, kind: 'iron_fence', scale: 1.02 },
        { x: x + 2065, y: gy, kind: 'haunted_tree', scale: 1.0, variant: 1 },
        { x: x + 2555, y: gy, kind: 'vampire_house', scale: 0.94, variant: 1 },
        { x: x + 2730, y: gy, kind: 'iron_fence', scale: 1.04 },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 7: Musim Dingin (dStart1=620, d12=1960, d23=1910, d3Trig=3025 [11.00s])
// (TETAP TANPA rollingSnowballs)
// ============================================================================
export const LEVEL_7_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 3 -> NPC (+2805px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 6535,
    length: 2805,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..540): Snow Village Trail + Snow Fox
        { id: 'ext_l7_s2_g1', x, y: gy, w: 540, h: 120, kind: 'snow_ground' },
        { id: 'ext_l7_s2_p1', x: x + 180, y: 342, w: 135, h: 24, kind: 'snow_stone' },
        // Chapter 2 (610..1345): Frozen Lake + Cracked Ice & Snow Bridge & Moving Platform
        { id: 'ext_l7_s2_ice1', x: x + 610, y: 422, w: 130, h: 22, kind: 'cracked_ice' },
        { id: 'ext_l7_s2_ice2', x: x + 810, y: 398, w: 130, h: 22, kind: 'cracked_ice' },
        { id: 'ext_l7_s2_br1', x: x + 1165, y: 420, w: 180, h: 22, kind: 'snow_bridge' },
        // Chapter 3 (1415..2115): Pine Forest Village + 2 Snow Foxes + Elevated Stone Tier
        { id: 'ext_l7_s2_g2', x: x + 1415, y: gy, w: 700, h: 120, kind: 'snow_ground' },
        { id: 'ext_l7_s2_p2', x: x + 1705, y: 338, w: 145, h: 24, kind: 'snow_stone' },
        // Chapter 4 (2180..2805): Icy Gorge Crossing -> Snow Castle Approach
        { id: 'ext_l7_s2_ice3', x: x + 2180, y: 416, w: 125, h: 22, kind: 'cracked_ice' },
        { id: 'ext_l7_s2_br2', x: x + 2370, y: 416, w: 135, h: 22, kind: 'snow_bridge' },
        { id: 'ext_l7_s2_g3', x: x + 2570, y: gy, w: 235, h: 120, kind: 'snow_ground' },
      ],
      movingPlatforms: [
        { id: 'ext_l7_s2_mp1', x: x + 985, y: 380, w: 105, h: 20, axis: 'x', range: 90, speed: 1.55, phase: 0.3, kind: 'sky' },
      ],
      hazards: [
        { id: 'ext_l7_s2_fox1', kind: 'snow_fox', x: x + 380, y: gy - 34, w: 44, h: 34, patrolMinX: x + 290, patrolMaxX: x + 515, speed: 82, chargeSpeed: 170, attackRange: 175 },
        { id: 'ext_l7_s2_fox2', kind: 'snow_fox', x: x + 1570, y: gy - 34, w: 44, h: 34, patrolMinX: x + 1460, patrolMaxX: x + 1690, speed: 84, chargeSpeed: 172, attackRange: 180 },
        { id: 'ext_l7_s2_fox3', kind: 'snow_fox', x: x + 1950, y: gy - 34, w: 44, h: 34, patrolMinX: x + 1835, patrolMaxX: x + 2085, speed: 85, chargeSpeed: 175, attackRange: 180 },
        { id: 'ext_l7_s2_fox4', kind: 'snow_fox', x: x + 2675, y: gy - 34, w: 44, h: 34, patrolMinX: x + 2590, patrolMaxX: x + 2780, speed: 85, chargeSpeed: 175, attackRange: 180 },
      ],
      coins: [
        ...coinRow('ext_l7_s2_ca', x + 65, gy - 48, 3, 44),
        ...coinRow('ext_l7_s2_cb', x + 215, 290, 2, 46),
        ...coinRow('ext_l7_s2_cc', x + 645, 372, 2, 44),
        ...coinRow('ext_l7_s2_cd', x + 845, 348, 2, 44),
        ...coinRow('ext_l7_s2_ce', x + 1220, 370, 2, 46),
        ...coinRow('ext_l7_s2_cf', x + 1740, 286, 3, 44),
        ...coinRow('ext_l7_s2_cg', x + 2220, 366, 2, 44),
        ...coinRow('ext_l7_s2_ch', x + 2415, 366, 2, 46),
      ],
      scenicProps: [
        { x: x + 95, y: gy, kind: 'winter_house', scale: 0.96, variant: 1 },
        { x: x + 310, y: gy, kind: 'snow_pine', scale: 1.04, variant: 0 },
        { x: x + 505, y: gy, kind: 'snow_lantern' },
        { x: x + 1475, y: gy, kind: 'snow_pine', scale: 1.05, variant: 1 },
        { x: x + 1775, y: gy, kind: 'winter_house', scale: 0.98, variant: 0 },
        { x: x + 2060, y: gy, kind: 'snow_pine', scale: 1.02, variant: 0 },
        { x: x + 2620, y: gy, kind: 'winter_house', scale: 0.94, variant: 1 },
        { x: x + 2775, y: gy, kind: 'snow_lantern' },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 8: Musim Gugur — Hutan Senja (dStart1=490, d12=2000, d23=1865, d3Trig=3025 [11.00s])
// ============================================================================
export const LEVEL_8_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 1 -> Box 2 (+365px -> d12 = 2000px)
  {
    seamX: 1805,
    length: 365,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        { id: 'ext_l8_s1_g1', x, y: gy, w: 365, h: 120, kind: 'autumn_ground' },
        { id: 'ext_l8_s1_p1', x: x + 115, y: 342, w: 130, h: 24, kind: 'autumn_stone' },
      ],
      hazards: [
        { id: 'ext_l8_s1_fox1', kind: 'rubah_merah', x: x + 185, y: gy - 34, w: 46, h: 34, patrolMinX: x + 45, patrolMaxX: x + 325, speed: 78 },
      ],
      coins: [
        ...coinRow('ext_l8_s1_ca', x + 145, 292, 2, 46),
        ...coinRow('ext_l8_s1_cb', x + 245, gy - 48, 2, 46),
      ],
      scenicProps: [
        { x: x + 65, y: gy, kind: 'autumn_lantern' },
        { x: x + 295, y: gy, kind: 'autumn_pumpkin_patch' },
      ],
    }),
  },
  // Box 3 -> NPC (+1575px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 6720,
    length: 1575,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..480): Autumn Forest Courtyard + Rubah Merah + Acorn Rain
        { id: 'ext_l8_s2_g1', x, y: gy, w: 480, h: 120, kind: 'autumn_ground' },
        { id: 'ext_l8_s2_p1', x: x + 145, y: 342, w: 130, h: 24, kind: 'autumn_stone' },
        // Chapter 2 (550..1120): Misty Autumn River + Bridge + Moving Platform + Stone Island
        { id: 'ext_l8_s2_br1', x: x + 550, y: 408, w: 195, h: 22, kind: 'autumn_bridge' },
        { id: 'ext_l8_s2_st1', x: x + 995, y: 378, w: 125, h: 24, kind: 'autumn_stone' },
        // Chapter 3 (1195..1575): Final Pumpkin Orchard + Thorny Root + Tupai + Rubah Merah
        { id: 'ext_l8_s2_g2', x: x + 1195, y: gy, w: 380, h: 120, kind: 'autumn_ground' },
        { id: 'ext_l8_s2_p2', x: x + 1355, y: 338, w: 135, h: 24, kind: 'autumn_stone' },
      ],
      movingPlatforms: [
        { id: 'ext_l8_s2_mp1', x: x + 795, y: 368, w: 110, h: 20, axis: 'x', range: 85, speed: 1.5, phase: 0.4, kind: 'sky' },
      ],
      hazards: [
        { id: 'ext_l8_s2_fox1', kind: 'rubah_merah', x: x + 125, y: gy - 34, w: 46, h: 34, patrolMinX: x + 45, patrolMaxX: x + 235, speed: 80 },
        { id: 'ext_l8_s2_tupai1', kind: 'tupai', x: x + 1405, y: 338 - 36, w: 36, h: 36, patrolMinX: x + 1365, patrolMaxX: x + 1480, speed: 44, attackRange: 190 },
        { id: 'ext_l8_s2_fox2', kind: 'rubah_merah', x: x + 1495, y: gy - 34, w: 46, h: 34, patrolMinX: x + 1425, patrolMaxX: x + 1555, speed: 82 },
      ],
      acornRainZones: [
        { id: 'ext_l8_s2_rain1', zoneMinX: x + 255, zoneMaxX: x + 455, calmDuration: 4.4, warningDuration: 1.3, activeDuration: 2.2, acornCount: 4, fallSpeed: 225, phase: 0.7 },
      ],
      thornyRoots: [
        { id: 'ext_l8_s2_root1', x: x + 1265, y: gy, w: 58, h: 60, sweepRangeX: 65, calmDuration: 3.4, warningDuration: 1.4, emergeDuration: 0.35, activeDuration: 1.8, retractDuration: 0.35, phase: 1.1 },
      ],
      coins: [
        ...coinRow('ext_l8_s2_ca', x + 178, 290, 2, 46),
        ...coinRow('ext_l8_s2_cb', x + 305, gy - 48, 3, 46),
        ...coinRow('ext_l8_s2_cc', x + 615, 356, 2, 48),
        ...coinRow('ext_l8_s2_cd', x + 1030, 326, 2, 44),
        ...coinRow('ext_l8_s2_ce', x + 1225, gy - 48, 2, 44),
      ],
      scenicProps: [
        { x: x + 70, y: gy, kind: 'autumn_haystack', scale: 0.94 },
        { x: x + 235, y: gy, kind: 'autumn_sign', text: 'AWAS BIJI EK' },
        { x: x + 445, y: gy, kind: 'autumn_lantern' },
        { x: x + 1225, y: gy, kind: 'autumn_house', scale: 0.94, variant: 1 },
        { x: x + 1530, y: gy, kind: 'autumn_pumpkin_patch' },
      ],
    }),
  },
];

// ============================================================================
// LEVEL 9: Hutan Aurora (dStart1=770, d12=1950, d23=1950, d3Trig=3025 [11.00s])
// Seluruh tata letak Level 9 sudah dirancang presisi langsung di level9Data.ts
// ============================================================================
export const LEVEL_9_EXTENSIONS: LevelSegmentInsertion[] = [];

// ============================================================================
// LEVEL 10: Dragon Realm (dStart1=824, d12=1981, d23=2069, d3Trig=3025 [11.00s])
// (TETAP menjaga golden_phoenix & fire_dragon attackRange: 0, flyAmpY: 0)
// ============================================================================
export const LEVEL_10_EXTENSIONS: LevelSegmentInsertion[] = [
  // Box 1 -> Box 2 (+500px -> d12 = 1981px, d23 = 2069px setelah cut)
  {
    seamX: 2280,
    length: 500,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        { id: 'ext_l10_s1_g1', x, y: gy, w: 500, h: 120, kind: 'dragon_ground' },
        { id: 'ext_l10_s1_p1', x: x + 185, y: 344, w: 130, h: 24, kind: 'dragon_stone' },
      ],
      crystalRainZones: [
        { id: 'ext_l10_s1_cr1', zoneMinX: x + 120, zoneMaxX: x + 380, groundY: gy, calmDuration: 3.4, warningDuration: 1.5, activeDuration: 2.2, crystalCount: 3, fallSpeed: 230, phase: 0.4 },
      ],
      hazards: [
        { id: 'ext_l10_s1_phoenix1', kind: 'golden_phoenix', x: x + 235, y: 246, w: 58, h: 42, patrolMinX: x + 110, patrolMaxX: x + 390, speed: 78, flyAmpY: 0, flySpeed: 0, attackRange: 0 },
      ],
      coins: [
        ...coinRow('ext_l10_s1_ca', x + 55, gy - 48, 2, 46),
        ...coinRow('ext_l10_s1_cb', x + 215, 294, 2, 48),
      ],
      scenicProps: [
        { x: x + 80, y: gy, kind: 'dragon_lantern', scale: 1 },
        { x: x + 340, y: gy, kind: 'dragon_banner', scale: 0.96 },
        { x: x + 440, y: gy, kind: 'dragon_crystal', scale: 1 },
      ],
    }),
  },
  // Box 3 -> NPC (+1639px -> d3Trig = 3025px = 11.00s)
  {
    seamX: 7055,
    length: 1639,
    build: (x, _len, gy) => ({
      staticPlatforms: [
        // Chapter 1 (0..480): Royal Imperial Plaza + Crystal Rain + Pagoda Stone
        { id: 'ext_l10_s3_g1', x, y: gy, w: 480, h: 120, kind: 'dragon_ground' },
        { id: 'ext_l10_s3_p1', x: x + 140, y: 336, w: 140, h: 24, kind: 'dragon_stone' },
        // Chapter 2 (555..1130): Dragon Bridge Span 4 + Energy Head + Moving Platform
        { id: 'ext_l10_s3_br1', x: x + 555, y: 418, w: 575, h: 24, kind: 'dragon_bridge' },
        { id: 'ext_l10_s3_p2', x: x + 795, y: 318, w: 140, h: 24, kind: 'dragon_stone' },
        // Chapter 3 (1210..1639): Final Dragon Courtyard + Golden Phoenix + Fire Dragon
        { id: 'ext_l10_s3_g2', x: x + 1210, y: gy, w: 429, h: 120, kind: 'dragon_ground' },
        { id: 'ext_l10_s3_p3', x: x + 1270, y: 334, w: 140, h: 24, kind: 'dragon_stone' },
      ],
      movingPlatforms: [
        { id: 'ext_l10_s3_mp1', x: x + 970, y: 290, w: 112, h: 20, axis: 'x', range: 90, speed: 1.5, phase: 0.3, kind: 'sky' },
      ],
      crystalRainZones: [
        { id: 'ext_l10_s3_cr1', zoneMinX: x + 260, zoneMaxX: x + 455, groundY: gy, calmDuration: 3.5, warningDuration: 1.5, activeDuration: 2.2, crystalCount: 3, fallSpeed: 235, phase: 0.3 },
      ],
      dragonEnergyHeads: [
        { id: 'ext_l10_s3_dh1', x: x + 715, baseY: 590, emergeY: 416, hiddenDuration: 2.9, emergeDuration: 0.75, chargeDuration: 1.25, submergeDuration: 0.65, orbSpeed: 220, maxRange: 250, phase: 0.8 },
      ],
      hazards: [
        { id: 'ext_l10_s3_phoenix1', kind: 'golden_phoenix', x: x + 830, y: 242, w: 58, h: 42, patrolMinX: x + 710, patrolMaxX: x + 1070, speed: 80, flyAmpY: 0, flySpeed: 0, attackRange: 0 },
        { id: 'ext_l10_s3_dragon1', kind: 'fire_dragon', x: x + 1410, y: gy - 62, w: 96, h: 58, patrolMinX: x + 1310, patrolMaxX: x + 1545, speed: 78, flyAmpY: 0, flySpeed: 0, attackRange: 0 },
      ],
      coins: [
        ...coinRow('ext_l10_s3_ca', x + 55, gy - 48, 3, 44),
        ...coinRow('ext_l10_s3_cb', x + 180, 284, 2, 48),
        ...coinRow('ext_l10_s3_cc', x + 830, 266, 2, 48),
        ...coinRow('ext_l10_s3_cd', x + 1300, 282, 3, 44),
        ...coinRow('ext_l10_s3_ce', x + 1480, gy - 48, 3, 44),
      ],
      scenicProps: [
        { x: x + 90, y: gy, kind: 'dragon_hall', scale: 0.96 },
        { x: x + 310, y: gy, kind: 'dragon_crystal', scale: 1 },
        { x: x + 445, y: gy, kind: 'dragon_lantern', scale: 1 },
        { x: x + 610, y: 418, kind: 'dragon_banner', scale: 0.94 },
        { x: x + 1255, y: gy, kind: 'dragon_gate', scale: 1.0 },
        { x: x + 1410, y: gy, kind: 'dragon_statue', scale: 1 },
        { x: x + 1595, y: gy, kind: 'dragon_lantern', scale: 1 },
      ],
    }),
  },
];
