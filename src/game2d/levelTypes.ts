export type StaticPlatformKind =
  | 'ground'
  | 'floating'
  | 'bridge'
  | 'pipe'
  | 'stone'
  | 'haystack'
  | 'fragile'
  | 'toxic_bridge'
  | 'collapsing_bridge'
  | 'volcanic_ground'
  | 'basalt_stone'
  | 'desert_ground'
  | 'sandstone_platform'
  | 'tomb_stone'
  | 'desert_bridge'
  | 'gothic_ground'
  | 'gothic_stone'
  | 'gothic_bridge'
  | 'snow_ground'
  | 'snow_stone'
  | 'snow_bridge'
  | 'cracked_ice'
  | 'autumn_ground'
  | 'autumn_stone'
  | 'autumn_bridge'
  | 'fog_ground'
  | 'fog_stone'
  | 'fog_bridge'
  | 'dragon_ground'
  | 'dragon_bridge'
  | 'dragon_stone';

export interface StaticPlatformDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: StaticPlatformKind;
  isTrap?: boolean;
  crackedVisual?: boolean;
}

export interface MovingPlatformDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  axis: 'x' | 'y';
  range: number;
  speed: number;
  phase?: number;
  kind?: 'sky' | 'harvest_cart' | 'toxic_raft';
}

export interface HazardDef {
  id: string;
  kind:
    | 'spike'
    | 'patrol_bot'
    | 'wild_boar'
    | 'toxic_salamander'
    | 'acid_spike'
    | 'hanging_spike'
    | 'meteor_scorpion'
    | 'alien_bat'
    | 'lava_geyser'
    | 'desert_snake'
    | 'vulture'
    | 'mummy'
    | 'ghost_bride'
    | 'cursed_skull'
    | 'snow_fox'
    | 'snowy_owl'
    | 'tupai'
    | 'rubah_merah'
    | 'ghost_crow'
    | 'ghost_wolf'
    | 'white_ghost'
    | 'toxic_thorn_plant'
    | 'golden_phoenix'
    | 'fire_dragon';
  x: number;
  y: number;
  w: number;
  h: number;
  patrolMinX?: number;
  patrolMaxX?: number;
  chaseMinX?: number;
  chaseMaxX?: number;
  speed?: number;
  chargeSpeed?: number;
  canSpit?: boolean;
  canJump?: boolean;
  canBurrow?: boolean;
  timed?: boolean;
  phase?: number;
  period?: number;
  moveRangeY?: number;
  moveSpeed?: number;
  anchorTopY?: number;
  flyAmpY?: number;
  flySpeed?: number;
  swoopSpeed?: number;
  attackRange?: number;
}

export interface SwingingAxeObstacleDef {
  id: string;
  pivotX: number;
  pivotY: number;
  chainLength: number;
  maxAngleRad: number;
  speed: number;
  phase?: number;
  axeHeadW: number;
  axeHeadH: number;
}

export interface VolcanoObstacleDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  cyclePeriod: number;
  phase?: number;
  targetZoneMinX: number;
  targetZoneMaxX: number;
  rockCount?: number;
}

export interface SandstormObstacleDef {
  id: string;
  triggerX: number;
  zoneMinX: number;
  zoneMaxX: number;
  shelterMinX: number;
  shelterMaxX: number;
  safeCeilingY: number;
  warningDuration: number;
  activeDuration: number;
  fadeDuration: number;
}

export interface RollingSnowballSpawnerDef {
  id: string;
  spawnX: number;
  spawnY: number;
  despawnX: number;
  dir: -1 | 1;
  radius: number;
  speed: number;
  interval: number;
  phase?: number;
}

export interface BlizzardShelterZoneDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BlizzardObstacleDef {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  calmDuration: number;
  warningDuration: number;
  activeDuration: number;
  fadeDuration: number;
  pushForce: number; // horizontal push speed in px/s (negative pushes left/backward)
  shelters: BlizzardShelterZoneDef[];
}

export interface ThornyRootObstacleDef {
  id: string;
  x: number;
  y: number; // surface Y where roots emerge from
  w: number;
  h: number;
  sweepRangeX: number; // horizontal sweep travel distance while emerged
  calmDuration: number;
  warningDuration: number;
  emergeDuration: number;
  activeDuration: number;
  retractDuration: number;
  phase?: number;
}

export interface AcornRainZoneDef {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  calmDuration: number;
  warningDuration: number;
  activeDuration: number;
  acornCount: number;
  fallSpeed: number;
  phase?: number;
}

export interface CrystalRainZoneDef {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  groundY: number;
  calmDuration: number;
  warningDuration: number;
  activeDuration: number;
  crystalCount: number;
  fallSpeed: number;
  phase?: number;
}

export interface FogAnomalyZoneDef {
  id: string;
  zoneMinX: number;
  zoneMaxX: number;
  groundY: number;
  safeCeilingY: number;
  calmDuration: number;
  warningDuration: number;
  activeDuration: number;
  phase?: number;
}

export interface DragonEnergyHeadDef {
  id: string;
  x: number;
  baseY: number; // hidden baseline Y below screen/bridge underside
  emergeY: number; // peak head center-bottom Y when surfaced
  hiddenDuration: number;
  emergeDuration: number;
  chargeDuration: number;
  submergeDuration: number;
  orbSpeed: number;
  maxRange?: number;
  phase?: number;
}

export interface ArrowTrapDef {
  id: string;
  x: number;
  y: number;
  dir: 1 | -1;
  interval: number;
  phase?: number;
  arrowSpeed?: number;
  maxRange?: number;
}

export interface CoinDef {
  id: string;
  x: number;
  y: number;
  attachedPlatformId?: string;
  offsetX?: number;
  offsetY?: number;
  patrolMotion?: {
    axis: 'x' | 'y';
    range: number;
    speed: number;
    phase?: number;
  };
}

export interface MysteryBlockDef {
  id: string;
  order: number;
  x: number;
  y: number;
  size: number;
}

export type FruitTreeSpecies = 'mango' | 'apple' | 'orange' | 'banana' | 'guava' | 'rambutan';

export interface ScenicPropDef {
  x: number;
  y: number;
  kind:
    | 'tree'
    | 'bush'
    | 'flower'
    | 'rock'
    | 'sign'
    | 'arch'
    | 'fruit_tree'
    | 'barn'
    | 'warehouse'
    | 'windmill'
    | 'fruit_basket'
    | 'deco_cart'
    | 'deco_haystack'
    | 'fence'
    | 'toxic_tree'
    | 'toxic_rock'
    | 'toxic_vine_arch'
    | 'bridge_lantern'
    | 'meteor_crater'
    | 'obsidian_spire'
    | 'lava_crystal'
    | 'charred_pillar'
    | 'cactus'
    | 'palm_tree'
    | 'pyramid'
    | 'sphinx'
    | 'egyptian_temple'
    | 'obelisk'
    | 'desert_rock'
    | 'oasis_bank'
    | 'storm_sign'
    | 'haunted_tree'
    | 'vampire_house'
    | 'vampire_castle'
    | 'iron_fence'
    | 'winter_house'
    | 'snow_castle'
    | 'snow_pine'
    | 'winter_shelter'
    | 'snow_lantern'
    | 'cold_water_bank'
    | 'autumn_sign'
    | 'autumn_lantern'
    | 'autumn_pumpkin_patch'
    | 'autumn_fence'
    | 'autumn_house'
    | 'autumn_haystack'
    | 'fog_sign'
    | 'fog_house'
    | 'fog_tower'
    | 'fog_lantern'
    | 'fog_fence'
    | 'ghost_flame'
    | 'fog_crystal'
    | 'aurora_pine'
    | 'aurora_tree'
    | 'dragon_sign'
    | 'dragon_house'
    | 'dragon_hall'
    | 'dragon_tower'
    | 'dragon_gate'
    | 'dragon_statue'
    | 'dragon_lantern'
    | 'dragon_banner'
    | 'dragon_crystal';
  scale?: number;
  variant?: number;
  species?: FruitTreeSpecies;
  text?: string;
}

export interface LevelWorldConfig {
  levelNumber: number;
  levelName: string;
  theme:
    | 'academy_valley'
    | 'harvest_orchard'
    | 'toxic_bridge'
    | 'meteor_storm'
    | 'egypt_desert'
    | 'blue_moon'
    | 'winter_snow'
    | 'autumn_forest'
    | 'fog_mystery'
    | 'dragon_realm';
  npcName: string;
  worldWidth: number;
  logicalHeight: number;
  groundY: number;
  pitDeathY: number;
  playerStart: { x: number; y: number };
  staticPlatforms: StaticPlatformDef[];
  movingPlatforms: MovingPlatformDef[];
  hazards: HazardDef[];
  swingingAxes?: SwingingAxeObstacleDef[];
  volcanoes?: VolcanoObstacleDef[];
  sandstorm?: SandstormObstacleDef;
  rollingSnowballs?: RollingSnowballSpawnerDef[];
  blizzard?: BlizzardObstacleDef;
  thornyRoots?: ThornyRootObstacleDef[];
  acornRainZones?: AcornRainZoneDef[];
  fogAnomalyZones?: FogAnomalyZoneDef[];
  crystalRainZones?: CrystalRainZoneDef[];
  dragonEnergyHeads?: DragonEnergyHeadDef[];
  arrowTraps?: ArrowTrapDef[];
  mysteryBlocks: MysteryBlockDef[];
  coins: CoinDef[];
  scenicProps: ScenicPropDef[];
  npcPosition: { x: number; y: number };
  npcInteractTriggerX: number;
  npcBarrierX: number;
  finishFlag: { x: number; y: number; poleHeight: number };
  bonusXp: number;
  bonusGold: number;
}
