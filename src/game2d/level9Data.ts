import {
  CoinDef,
  FogAnomalyZoneDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
} from './levelTypes';

export const LEVEL9_WORLD_WIDTH = 8600;
export const LOGICAL_HEIGHT = 540;
export const GROUND_Y = 440;
export const LEVEL9_PIT_DEATH_Y = 560;
export const LEVEL9_PLAYER_START = { x: 70, y: 374 };

// Level 9: HUTAN AURORA
// - Background: Night sky, luminous green/cyan-blue/purple Aurora Borealis, Black Eclipse, distant mountain ridges & pine silhouettes.
// - Terrain: Varied forest elevations (fog_ground), rustic wooden bridges (fog_bridge), and selective mossy stone ledges (fog_stone).
// - Environment & Trees: Diverse aurora_pine and aurora_tree clusters, weathered wooden houses, watchtower, lanterns, fences, ghost flames & crystals.
// - Enemies: Serigala Putih Hantu (ghost_wolf) & Hantu Putih Melayang (white_ghost patrol horizontal only, attackRange: 0).
// - NPC (Strictly 1): Penjaga Hutan Aurora
export const LEVEL9_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // Zona 1: Gerbang Hutan Aurora & Kotak Misteri #1 (0..1580)
  { id: 'l9_g1', x: 0, y: GROUND_Y, w: 740, h: 120, kind: 'fog_ground' },
  { id: 'l9_g1_hi', x: 740, y: 392, w: 280, h: 168, kind: 'fog_ground' },
  { id: 'l9_g1b', x: 1020, y: 414, w: 560, h: 146, kind: 'fog_ground' },

  // Jurang Sungai Cahaya 1 + Jembatan Kayu Hutan (1580..2000)
  { id: 'l9_br1', x: 1660, y: 404, w: 260, h: 22, kind: 'fog_bridge' },

  // Zona 2: Permukiman Hutan Aurora & Kotak Misteri #2 (2000..3560)
  { id: 'l9_g2', x: 2000, y: GROUND_Y, w: 640, h: 120, kind: 'fog_ground' },
  { id: 'l9_p_step1', x: 2260, y: 346, w: 140, h: 24, kind: 'fog_stone' },
  { id: 'l9_g2_hi', x: 2640, y: 412, w: 440, h: 148, kind: 'fog_ground' },
  { id: 'l9_p_box2', x: 2720, y: 340, w: 180, h: 24, kind: 'fog_stone' },
  { id: 'l9_g2b', x: 3080, y: GROUND_Y, w: 480, h: 120, kind: 'fog_ground' },

  // Jurang Lembah 2 + Jembatan Kayu & Platform Melayang (3560..4180)
  { id: 'l9_br2', x: 3650, y: 406, w: 220, h: 22, kind: 'fog_bridge' },

  // Zona 3: Bukit Pinus Aurora & Kotak Misteri #3 (4180..5820)
  { id: 'l9_g3', x: 4180, y: GROUND_Y, w: 440, h: 120, kind: 'fog_ground' },
  { id: 'l9_p_mid', x: 4310, y: 344, w: 145, h: 24, kind: 'fog_stone' },
  { id: 'l9_g3_hi', x: 4620, y: 394, w: 400, h: 166, kind: 'fog_ground' },
  { id: 'l9_g3b', x: 5020, y: GROUND_Y, w: 800, h: 120, kind: 'fog_ground' },

  // Jurang Lembah 3 + Jembatan Kayu & Pijakan Batu Lumut (5820..6460)
  { id: 'l9_br3', x: 5900, y: 406, w: 250, h: 22, kind: 'fog_bridge' },
  { id: 'l9_st_mid', x: 6235, y: 378, w: 140, h: 24, kind: 'fog_stone' },

  // Zona 4: Punggung Bukit Aurora & Pos Penjagaan (6460..7340)
  { id: 'l9_g4', x: 6460, y: 420, w: 880, h: 140, kind: 'fog_ground' },
  { id: 'l9_p_high', x: 6820, y: 328, w: 150, h: 24, kind: 'fog_stone' },

  // Jurang Terakhir + Jembatan Penjaga Hutan Aurora (7340..7680)
  { id: 'l9_br4', x: 7420, y: 406, w: 200, h: 22, kind: 'fog_bridge' },

  // Zona 5: Pelataran Penjaga Hutan Aurora & Bendera Finis (7680..8600)
  { id: 'l9_g5', x: 7680, y: GROUND_Y, w: 920, h: 120, kind: 'fog_ground' },
];

export const LEVEL9_MOVING_PLATFORMS: MovingPlatformDef[] = [
  { id: 'l9_mp1', x: 3950, y: 372, w: 112, h: 20, axis: 'x', range: 75, speed: 1.45, phase: 0.25, kind: 'sky' },
];

// Level 9 Hazards: Serigala Putih Hantu (ghost_wolf) & Hantu Putih (white_ghost patrol horizontal only)
export const LEVEL9_HAZARDS: HazardDef[] = [
  {
    id: 'l9_wolf1',
    kind: 'ghost_wolf',
    x: 1280,
    y: 414 - 36,
    w: 50,
    h: 36,
    patrolMinX: 1140,
    patrolMaxX: 1500,
    chaseMinX: 1060,
    chaseMaxX: 1550,
    speed: 78,
    chargeSpeed: 162,
    attackRange: 185,
  },
  {
    id: 'l9_wghost1',
    kind: 'white_ghost',
    x: 1755,
    y: 252,
    w: 38,
    h: 44,
    patrolMinX: 1665,
    patrolMaxX: 1900,
    speed: 72,
    flyAmpY: 0,
    flySpeed: 0,
    phase: 0.2,
    attackRange: 0,
  },
  {
    id: 'l9_wolf2',
    kind: 'ghost_wolf',
    x: 2340,
    y: GROUND_Y - 36,
    w: 50,
    h: 36,
    patrolMinX: 2150,
    patrolMaxX: 2560,
    chaseMinX: 2050,
    chaseMaxX: 2610,
    speed: 80,
    chargeSpeed: 165,
    attackRange: 185,
  },
  {
    id: 'l9_wolf3',
    kind: 'ghost_wolf',
    x: 3320,
    y: GROUND_Y - 36,
    w: 50,
    h: 36,
    patrolMinX: 3170,
    patrolMaxX: 3500,
    chaseMinX: 3100,
    chaseMaxX: 3535,
    speed: 82,
    chargeSpeed: 168,
    attackRange: 190,
  },
  {
    id: 'l9_wolf4',
    kind: 'ghost_wolf',
    x: 5310,
    y: GROUND_Y - 36,
    w: 50,
    h: 36,
    patrolMinX: 5130,
    patrolMaxX: 5540,
    chaseMinX: 5050,
    chaseMaxX: 5620,
    speed: 84,
    chargeSpeed: 170,
    attackRange: 190,
  },
  {
    id: 'l9_wghost2',
    kind: 'white_ghost',
    x: 5610,
    y: 256,
    w: 38,
    h: 44,
    patrolMinX: 5470,
    patrolMaxX: 5760,
    speed: 76,
    flyAmpY: 0,
    flySpeed: 0,
    phase: 1.3,
    attackRange: 0,
  },
  {
    id: 'l9_wolf5',
    kind: 'ghost_wolf',
    x: 6760,
    y: 420 - 36,
    w: 50,
    h: 36,
    patrolMinX: 6580,
    patrolMaxX: 6960,
    chaseMinX: 6490,
    chaseMaxX: 7020,
    speed: 84,
    chargeSpeed: 172,
    attackRange: 190,
  },
  {
    id: 'l9_wghost3',
    kind: 'white_ghost',
    x: 7120,
    y: 248,
    w: 38,
    h: 44,
    patrolMinX: 6990,
    patrolMaxX: 7260,
    speed: 78,
    flyAmpY: 0,
    flySpeed: 0,
    phase: 2.1,
    attackRange: 0,
  },
];

// Balanced Box Placement: dStart1=770, d12=1950, d23=1950, d3Trig=3025 (exact 11.00s at 275px/s)
export const LEVEL9_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb9_1', order: 1, x: 840, y: 266, size: 42 },
  { id: 'mb9_2', order: 2, x: 2790, y: 204, size: 42 },
  { id: 'mb9_3', order: 3, x: 4740, y: 268, size: 42 },
];

export const LEVEL9_COINS: CoinDef[] = [
  // Zona 1
  { id: 'c9_1', x: 350, y: 392 },
  { id: 'c9_2', x: 520, y: 392 },
  { id: 'c9_3', x: 1120, y: 366 },
  { id: 'c9_4', x: 1410, y: 366 },
  { id: 'c9_5', x: 1790, y: 356 },

  // Zona 2
  { id: 'c9_6', x: 2310, y: 298 },
  { id: 'c9_7', x: 2360, y: 298 },
  { id: 'c9_8', x: 3150, y: 392 },
  { id: 'c9_9', x: 3440, y: 392 },
  { id: 'c9_10', x: 3760, y: 358 },
  { id: 'c9_11', x: 4005, y: 326, attachedPlatformId: 'l9_mp1', offsetX: 56, offsetY: -40 },

  // Zona 3
  { id: 'c9_12', x: 4380, y: 296 },
  { id: 'c9_13', x: 5180, y: 392 },
  { id: 'c9_14', x: 5470, y: 392 },
  { id: 'c9_15', x: 6025, y: 358 },
  { id: 'c9_16', x: 6305, y: 330 },

  // Zona 4 & 5
  { id: 'c9_17', x: 6875, y: 280 },
  { id: 'c9_18', x: 6920, y: 280 },
  { id: 'c9_19', x: 7520, y: 358 },
  { id: 'c9_20', x: 7710, y: 392 },
];

// Environment, Aurora Trees & Buildings placed cleanly along foreground path
export const LEVEL9_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1
  { x: 140, y: GROUND_Y, kind: 'fog_sign', text: 'MULAI' },
  { x: 270, y: GROUND_Y, kind: 'aurora_pine', scale: 1.05, variant: 0 },
  { x: 420, y: GROUND_Y, kind: 'fog_house', scale: 0.94 },
  { x: 580, y: GROUND_Y, kind: 'aurora_tree', scale: 1.0, variant: 0 },
  { x: 785, y: 392, kind: 'fog_lantern' },
  { x: 960, y: 392, kind: 'fog_crystal' },
  { x: 1090, y: 414, kind: 'aurora_pine', scale: 0.96, variant: 1 },
  { x: 1505, y: 414, kind: 'ghost_flame' },

  // Zona 2
  { x: 2075, y: GROUND_Y, kind: 'aurora_tree', scale: 1.04, variant: 1 },
  { x: 2200, y: GROUND_Y, kind: 'fog_lantern' },
  { x: 2495, y: GROUND_Y, kind: 'fog_tower', scale: 0.96 },
  { x: 2690, y: 412, kind: 'aurora_pine', scale: 1.0, variant: 0 },
  { x: 2990, y: 412, kind: 'fog_fence' },
  { x: 3160, y: GROUND_Y, kind: 'fog_house', scale: 0.98 },
  { x: 3485, y: GROUND_Y, kind: 'aurora_tree', scale: 0.95, variant: 0 },

  // Zona 3
  { x: 4240, y: GROUND_Y, kind: 'aurora_pine', scale: 1.06, variant: 1 },
  { x: 4520, y: GROUND_Y, kind: 'fog_lantern' },
  { x: 4680, y: 394, kind: 'fog_crystal' },
  { x: 4935, y: 394, kind: 'aurora_tree', scale: 1.0, variant: 1 },
  { x: 5115, y: GROUND_Y, kind: 'fog_tower', scale: 1.0 },
  { x: 5340, y: GROUND_Y, kind: 'aurora_pine', scale: 1.08, variant: 0 },
  { x: 5620, y: GROUND_Y, kind: 'fog_house', scale: 0.96 },
  { x: 5755, y: GROUND_Y, kind: 'ghost_flame' },

  // Zona 4
  { x: 6530, y: 420, kind: 'fog_lantern' },
  { x: 6660, y: 420, kind: 'aurora_tree', scale: 1.02, variant: 0 },
  { x: 6895, y: 328, kind: 'fog_crystal' },
  { x: 7075, y: 420, kind: 'aurora_pine', scale: 1.05, variant: 1 },
  { x: 7265, y: 420, kind: 'fog_fence' },

  // Zona 5: Pelataran Penjaga Hutan Aurora
  { x: 7730, y: GROUND_Y, kind: 'fog_lantern' },
  { x: 7820, y: GROUND_Y, kind: 'aurora_pine', scale: 1.02, variant: 0 },
  { x: 8095, y: GROUND_Y, kind: 'fog_tower', scale: 1.0 },
  { x: 8380, y: GROUND_Y, kind: 'aurora_tree', scale: 1.04, variant: 1 },
];

export const LEVEL9_FOG_ANOMALY_ZONES: FogAnomalyZoneDef[] = [];

export const LEVEL9_NPC_POSITION = { x: 7935, y: GROUND_Y };
export const LEVEL9_NPC_INTERACT_TRIGGER_X = 7765;
export const LEVEL9_NPC_BARRIER_X = 7890;
export const LEVEL9_FINISH_FLAG = { x: 8260, y: GROUND_Y, poleHeight: 168 };
