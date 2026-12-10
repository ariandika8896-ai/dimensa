import {
  BlizzardObstacleDef,
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  RollingSnowballSpawnerDef,
  ScenicPropDef,
  StaticPlatformDef,
} from './levelTypes';

export const LEVEL7_WORLD_WIDTH = 7980;
export const LOGICAL_HEIGHT = 540;
export const GROUND_Y = 440;
export const LEVEL7_PIT_DEATH_Y = 560;
export const LEVEL7_PLAYER_START = { x: 70, y: 374 };

// Level 7: MUSIM DINGIN — Pegunungan Salju Fuji, Desa Tradisional, Es Retak, Bola Salju, Badai Salju, Rubah Salju & Burung Hantu Salju
export const LEVEL7_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // Zona 1: Desa Salju Awal (0..900)
  { id: 'l7_g1', x: 0, y: GROUND_Y, w: 900, h: 120, kind: 'snow_ground' },
  { id: 'l7_p1', x: 290, y: 342, w: 120, h: 24, kind: 'snow_stone' },
  { id: 'l7_p2', x: 465, y: 274, w: 125, h: 24, kind: 'snow_stone' },
  { id: 'l7_p3', x: 640, y: 346, w: 140, h: 24, kind: 'snow_stone' },

  // Chasm 1 (900..1540): Air Dingin + 3 Platform Es Retak (cracked_ice)
  { id: 'l7_ice1', x: 945, y: 432, w: 130, h: 22, kind: 'cracked_ice' },
  { id: 'l7_ice2', x: 1140, y: 410, w: 130, h: 22, kind: 'cracked_ice' },
  { id: 'l7_ice3', x: 1335, y: 432, w: 135, h: 22, kind: 'cracked_ice' },

  // Zona 2: Dataran Desa & Lereng Bola Salju Menggelinding (1540..3480)
  { id: 'l7_g2', x: 1540, y: GROUND_Y, w: 1940, h: 120, kind: 'snow_ground' },
  { id: 'l7_p4', x: 1715, y: 344, w: 130, h: 24, kind: 'snow_stone' },
  { id: 'l7_p5', x: 1945, y: 340, w: 155, h: 24, kind: 'snow_stone' },
  { id: 'l7_p6', x: 2180, y: 320, w: 175, h: 22, kind: 'snow_bridge' },
  { id: 'l7_p7', x: 2450, y: 342, w: 135, h: 24, kind: 'snow_stone' },
  // Tanggul batu tinggi tempat Bola Salju Menggelinding diluncurkan + pijakan lompat aman
  { id: 'l7_ledge1', x: 2680, y: 356, w: 125, h: 24, kind: 'snow_stone' },
  { id: 'l7_p8', x: 2925, y: 346, w: 165, h: 24, kind: 'snow_stone' },
  { id: 'l7_p9', x: 3175, y: 332, w: 145, h: 24, kind: 'snow_stone' },

  // Chasm 2 (3480..4460): Danau Air Dingin dengan Es Retak & Jembatan Kayu Salju
  { id: 'l7_br1', x: 3480, y: 422, w: 110, h: 22, kind: 'snow_bridge' },
  { id: 'l7_ice4', x: 3655, y: 404, w: 128, h: 22, kind: 'cracked_ice' },
  { id: 'l7_ice5', x: 3850, y: 380, w: 128, h: 22, kind: 'cracked_ice' },
  { id: 'l7_p10', x: 4040, y: 342, w: 115, h: 24, kind: 'snow_stone' },
  { id: 'l7_ice6', x: 4195, y: 408, w: 120, h: 22, kind: 'cracked_ice' },

  // Zona 3 & 4: Kampung Salju Tengah & Lembah Badai Salju (4460..6660)
  { id: 'l7_g3', x: 4460, y: GROUND_Y, w: 2200, h: 120, kind: 'snow_ground' },
  { id: 'l7_p11', x: 4655, y: 342, w: 135, h: 24, kind: 'snow_stone' },
  { id: 'l7_p12', x: 4880, y: 280, w: 135, h: 24, kind: 'snow_stone' },
  { id: 'l7_p13', x: 5110, y: 344, w: 130, h: 24, kind: 'snow_stone' },
  // Pijakan di area Badai Salju + tempat berlindung
  { id: 'l7_p14', x: 5690, y: 342, w: 150, h: 24, kind: 'snow_stone' },
  { id: 'l7_p15', x: 5890, y: 286, w: 135, h: 24, kind: 'snow_stone' },
  { id: 'l7_p16', x: 6180, y: 346, w: 140, h: 24, kind: 'snow_stone' },
  { id: 'l7_p17', x: 6415, y: 372, w: 145, h: 24, kind: 'snow_stone' },

  // Zona 5: Pelataran Kastil Salju & Boneka Salju + Runway Finis (6660..7980)
  { id: 'l7_g4', x: 6660, y: GROUND_Y, w: 1320, h: 120, kind: 'snow_ground' },
];

export const LEVEL7_MOVING_PLATFORMS: MovingPlatformDef[] = [
  { id: 'l7_mp1', x: 2260, y: 256, w: 110, h: 20, axis: 'x', range: 130, speed: 1.5, phase: 0.3, kind: 'sky' },
  { id: 'l7_mp2', x: 4355, y: 378, w: 92, h: 20, axis: 'y', range: -60, speed: 1.8, phase: 1.0, kind: 'sky' },
];

// Musuh Aktif Level 7: Rubah Salju (darat) & Burung Hantu Salju (jumlah dikurangi menjadi 1)
export const LEVEL7_HAZARDS: HazardDef[] = [
  // Zona 1: Rubah Salju #1
  {
    id: 'l7_fox1',
    kind: 'snow_fox',
    x: 495,
    y: GROUND_Y - 34,
    w: 44,
    h: 34,
    patrolMinX: 380,
    patrolMaxX: 615,
    speed: 78,
    chargeSpeed: 165,
    attackRange: 175,
  },
  // Zona 2: Rubah Salju #2
  {
    id: 'l7_fox2',
    kind: 'snow_fox',
    x: 1940,
    y: GROUND_Y - 34,
    w: 44,
    h: 34,
    patrolMinX: 1760,
    patrolMaxX: 2150,
    speed: 82,
    chargeSpeed: 170,
    attackRange: 180,
  },
  // Zona 3: 1 Burung Hantu Salju di atas Danau Air Dingin
  {
    id: 'l7_owl2',
    kind: 'snowy_owl',
    x: 3860,
    y: 206,
    w: 46,
    h: 38,
    patrolMinX: 3650,
    patrolMaxX: 4160,
    speed: 80,
    flyAmpY: 16,
    flySpeed: 2.0,
    swoopSpeed: 168,
    attackRange: 145,
  },
  // Zona 4: Rubah Salju #3
  {
    id: 'l7_fox3',
    kind: 'snow_fox',
    x: 4720,
    y: GROUND_Y - 34,
    w: 44,
    h: 34,
    patrolMinX: 4540,
    patrolMaxX: 5040,
    speed: 84,
    chargeSpeed: 175,
    attackRange: 180,
  },
];

// Bola Salju Menggelinding / Berputar dihapus sesuai revisi Pulau Salju / Hutan Salju
export const LEVEL7_ROLLING_SNOWBALLS: RollingSnowballSpawnerDef[] = [];

// Rintangan 3: Badai Salju Periodik dengan hembusan lembut & Shelter Berlindung
export const LEVEL7_BLIZZARD: BlizzardObstacleDef = {
  id: 'l7_blizzard_1',
  zoneMinX: 5220,
  zoneMaxX: 6380,
  calmDuration: 6.0,
  warningDuration: 2.2,
  activeDuration: 2.8,
  fadeDuration: 1.0,
  pushForce: -80, // Hembusan ringan agar ramah pemain seperti Level 1-2
  shelters: [
    { id: 'l7_sh1', x: 5470, y: GROUND_Y - 110, w: 128, h: 110 },
    { id: 'l7_sh2', x: 5975, y: GROUND_Y - 110, w: 128, h: 110 },
  ],
};

// Strictly 3 Mystery Blocks
export const LEVEL7_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 690, y: 236, size: 42 },
  { id: 'mb_2', order: 2, x: 2990, y: 236, size: 42 },
  { id: 'mb_3', order: 3, x: 6465, y: 262, size: 42 },
];

export const LEVEL7_COINS: CoinDef[] = [
  { id: 'l7_c1', x: 225, y: 392 },
  { id: 'l7_c2', x: 335, y: 298 },
  { id: 'l7_c3', x: 505, y: 228 },
  { id: 'l7_c4', x: 550, y: 228 },
  { id: 'l7_c5', x: 845, y: 392 },
  { id: 'l7_c6', x: 1005, y: 378 },
  { id: 'l7_c7', x: 1200, y: 356 },
  { id: 'l7_c8', x: 1400, y: 378 },
  { id: 'l7_c9', x: 1775, y: 298 },
  { id: 'l7_c10', x: 2015, y: 292 },
  { id: 'l7_c11', x: 2235, y: 272 },
  { id: 'l7_c12', x: 2320, y: 210, attachedPlatformId: 'l7_mp1', offsetX: 55, offsetY: -36 },
  { id: 'l7_c13', x: 2515, y: 294 },
  { id: 'l7_c14', x: 2735, y: 308 },
  { id: 'l7_c15', x: 2955, y: 298 },
  { id: 'l7_c16', x: 3060, y: 298 },
  { id: 'l7_c17', x: 3240, y: 282 },
  { id: 'l7_c18', x: 3530, y: 372 },
  { id: 'l7_c19', x: 3715, y: 350 },
  { id: 'l7_c20', x: 3910, y: 328 },
  { id: 'l7_c21', x: 4095, y: 294 },
  { id: 'l7_c22', x: 4275, y: 356 },
  { id: 'l7_c23', x: 4715, y: 294 },
  { id: 'l7_c24', x: 4940, y: 232 },
  { id: 'l7_c25', x: 5175, y: 296 },
  { id: 'l7_c26', x: 5535, y: 392 },
  { id: 'l7_c27', x: 5765, y: 292 },
  { id: 'l7_c28', x: 5955, y: 236 },
  { id: 'l7_c29', x: 6040, y: 392 },
  { id: 'l7_c30', x: 6245, y: 296 },
  { id: 'l7_c31', x: 6486, y: 226 },
  { id: 'l7_c32', x: 6595, y: 392 },
];

export const LEVEL7_NPC_POSITION = { x: 6820, y: GROUND_Y };
export const LEVEL7_NPC_INTERACT_TRIGGER_X = 6685;
export const LEVEL7_NPC_BARRIER_X = 6760;
export const LEVEL7_FINISH_FLAG = { x: 7090, y: GROUND_Y, poleHeight: 220 };

// Elemen Desa Musim Dingin Asia Timur di dekat karakter (midground/foreground non-blocking) + Kastil Salju di belakang NPC
export const LEVEL7_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1: Gerbang Desa Salju
  { x: 146, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 245, y: GROUND_Y, kind: 'snow_pine', scale: 1.05, variant: 0 },
  { x: 355, y: GROUND_Y, kind: 'winter_house', scale: 0.98, variant: 0 },
  { x: 495, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 645, y: GROUND_Y, kind: 'winter_house', scale: 0.94, variant: 1 },
  { x: 815, y: GROUND_Y, kind: 'snow_pine', scale: 1.0, variant: 1 },

  // Zona 2: Pemukiman Musim Dingin & Jalan Pedesaan
  { x: 1625, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 1765, y: GROUND_Y, kind: 'winter_house', scale: 1.02, variant: 1 },
  { x: 2110, y: GROUND_Y, kind: 'snow_pine', scale: 1.1, variant: 0 },
  { x: 2395, y: GROUND_Y, kind: 'winter_house', scale: 0.96, variant: 0 },
  { x: 2635, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 2990, y: GROUND_Y, kind: 'winter_house', scale: 1.04, variant: 1 },
  { x: 3320, y: GROUND_Y, kind: 'snow_pine', scale: 1.02, variant: 1 },

  // Zona 3 & 4: Desa Salju Tengah & Sektor Badai Salju
  { x: 4545, y: GROUND_Y, kind: 'snow_pine', scale: 1.06, variant: 0 },
  { x: 4725, y: GROUND_Y, kind: 'winter_house', scale: 1.0, variant: 0 },
  { x: 5035, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 5255, y: GROUND_Y, kind: 'storm_sign', text: 'AWAS BADAI SALJU!' },
  { x: 5390, y: GROUND_Y, kind: 'snow_pine', scale: 0.95, variant: 1 },
  { x: 5795, y: GROUND_Y, kind: 'winter_house', scale: 0.94, variant: 1 },
  { x: 6290, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 6565, y: GROUND_Y, kind: 'snow_pine', scale: 1.05, variant: 0 },

  // Zona 5: Pelataran Kastil Salju (di belakang NPC Boneka Salju)
  { x: 6915, y: GROUND_Y, kind: 'snow_castle', scale: 1.05 },
  { x: 6725, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 7020, y: GROUND_Y, kind: 'snow_lantern' },
  { x: 7260, y: GROUND_Y, kind: 'snow_pine', scale: 1.1, variant: 1 },
];
