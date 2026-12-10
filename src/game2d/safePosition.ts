import { LEVEL_1_CONFIG } from './levelConfigs';
import { LevelWorldConfig } from './levelTypes';
import { computeBoxSafeZones, isRectInBoxSafeZone } from './boxSafeZone';

export interface SafePoint {
  x: number;
  y: number;
}

export interface SafePositionCheckInput {
  playerX: number;
  playerY: number;
  playerW: number;
  playerH: number;
  grounded: boolean;
  ridingPlatformId: string | null;
  hurtTimer: number;
  deathLock: boolean;
  inPipeTrap?: boolean;
  gateUnlocked: boolean;
  levelConfig?: LevelWorldConfig;
}

const EDGE_MARGIN = 12;
const SPIKE_BUFFER = 24;
const PATROL_BUFFER = 16;

export function isPositionSafeOnStaticPlatform(
  candidateX: number,
  surfaceY: number,
  playerW: number,
  npcPassed: boolean,
  levelConfig: LevelWorldConfig = LEVEL_1_CONFIG
): boolean {
  if (!npcPassed && candidateX + playerW > levelConfig.npcBarrierX - 8) {
    return false;
  }

  const boxZones = computeBoxSafeZones(levelConfig);
  const inBoxSafeZone = Boolean(
    isRectInBoxSafeZone(candidateX, surfaceY - 64, playerW, 64, boxZones, 0)
  );
  if (inBoxSafeZone) {
    return true;
  }

  for (const hz of levelConfig.hazards) {
    if (hz.kind === 'hanging_spike') {
      const minUnsafe = hz.x - SPIKE_BUFFER;
      const maxUnsafe = hz.x + hz.w + SPIKE_BUFFER;
      if (candidateX + playerW > minUnsafe && candidateX < maxUnsafe) {
        return false;
      }
      continue;
    }

    if (
      hz.kind === 'alien_bat' ||
      hz.kind === 'vulture' ||
      hz.kind === 'snowy_owl' ||
      hz.kind === 'ghost_crow' ||
      hz.kind === 'golden_phoenix' ||
      hz.kind === 'fire_dragon'
    ) {
      const minUnsafe = (hz.patrolMinX ?? hz.x) - PATROL_BUFFER;
      const maxUnsafe = (hz.patrolMaxX ?? hz.x + hz.w) + PATROL_BUFFER;
      if (candidateX + playerW > minUnsafe && candidateX < maxUnsafe) {
        return false;
      }
      continue;
    }

    if (hz.kind === 'lava_geyser') {
      const minUnsafe = hz.x - SPIKE_BUFFER;
      const maxUnsafe = hz.x + hz.w + SPIKE_BUFFER;
      if (candidateX + playerW > minUnsafe && candidateX < maxUnsafe) {
        return false;
      }
      continue;
    }

    const hzBottomY = hz.y + hz.h;
    if (Math.abs(hzBottomY - surfaceY) > 12) continue;

    if (
      hz.kind === 'spike' ||
      hz.kind === 'acid_spike' ||
      hz.kind === 'toxic_thorn_plant'
    ) {
      const minUnsafe = hz.x - SPIKE_BUFFER;
      const maxUnsafe = hz.x + hz.w + SPIKE_BUFFER;
      if (candidateX + playerW > minUnsafe && candidateX < maxUnsafe) {
        return false;
      }
    } else if (
      hz.kind === 'patrol_bot' ||
      hz.kind === 'wild_boar' ||
      hz.kind === 'toxic_salamander' ||
      hz.kind === 'meteor_scorpion' ||
      hz.kind === 'desert_snake' ||
      hz.kind === 'mummy' ||
      hz.kind === 'ghost_bride' ||
      hz.kind === 'cursed_skull' ||
      hz.kind === 'snow_fox' ||
      hz.kind === 'rubah_merah' ||
      hz.kind === 'tupai' ||
      hz.kind === 'ghost_wolf' ||
      hz.kind === 'white_ghost'
    ) {
      const minUnsafe = (hz.patrolMinX ?? hz.x) - PATROL_BUFFER;
      const maxUnsafe = (hz.patrolMaxX ?? hz.x + hz.w) + PATROL_BUFFER;
      if (candidateX + playerW > minUnsafe && candidateX < maxUnsafe) {
        return false;
      }
    }
  }

  for (const root of levelConfig.thornyRoots || []) {
    const minUnsafe = root.x - SPIKE_BUFFER;
    const maxUnsafe = root.x + root.w + root.sweepRangeX + SPIKE_BUFFER;
    if (candidateX + playerW > minUnsafe && candidateX < maxUnsafe && Math.abs(root.y - surfaceY) <= 16) {
      return false;
    }
  }

  for (const rain of levelConfig.acornRainZones || []) {
    if (candidateX + playerW > rain.zoneMinX - 18 && candidateX < rain.zoneMaxX + 18) {
      return false;
    }
  }

  for (const fog of levelConfig.fogAnomalyZones || []) {
    if (
      candidateX + playerW > fog.zoneMinX - 18 &&
      candidateX < fog.zoneMaxX + 18 &&
      surfaceY > fog.safeCeilingY
    ) {
      return false;
    }
  }

  for (const cr of levelConfig.crystalRainZones || []) {
    if (candidateX + playerW > cr.zoneMinX - 18 && candidateX < cr.zoneMaxX + 18) {
      return false;
    }
  }

  for (const dh of levelConfig.dragonEnergyHeads || []) {
    if (Math.abs(dh.x - (candidateX + playerW / 2)) < 75) {
      return false;
    }
  }

  for (const axe of levelConfig.swingingAxes || []) {
    const sweepRadius = Math.sin(axe.maxAngleRad) * axe.chainLength + axe.axeHeadW / 2 + 24;
    if (candidateX + playerW > axe.pivotX - sweepRadius && candidateX < axe.pivotX + sweepRadius) {
      return false;
    }
  }

  for (const trap of levelConfig.arrowTraps || []) {
    if (Math.abs(trap.x - candidateX) < 36) {
      return false;
    }
  }

  for (const volc of levelConfig.volcanoes || []) {
    const minDrop = volc.targetZoneMinX - 24;
    const maxDrop = volc.targetZoneMaxX + 24;
    if (candidateX + playerW > minDrop && candidateX < maxDrop) {
      return false;
    }
  }

  // In Level 5's Sandstorm arena, never save a respawn point inside lower/middle storm paths
  // (only allow saving safely just before triggerX or high up on the top shelter platform)
  if (levelConfig.sandstorm) {
    const st = levelConfig.sandstorm;
    const insideTriggerSpan = candidateX + playerW > st.triggerX - 18 && candidateX < st.zoneMaxX - 20;
    if (insideTriggerSpan && surfaceY > st.safeCeilingY) {
      return false;
    }
  }

  return true;
}

export function evaluateNextSafePosition(
  input: SafePositionCheckInput
): SafePoint | null {
  if (
    !input.grounded ||
    input.ridingPlatformId ||
    input.hurtTimer > 0 ||
    input.deathLock ||
    input.inPipeTrap
  ) {
    return null;
  }

  const levelConfig = input.levelConfig ?? LEVEL_1_CONFIG;
  const feetY = input.playerY + input.playerH;

  for (const plat of levelConfig.staticPlatforms) {
    if (
      plat.isTrap ||
      plat.kind === 'fragile' ||
      plat.kind === 'collapsing_bridge' ||
      plat.kind === 'cracked_ice'
    ) {
      continue;
    }
    if (plat.w < input.playerW + EDGE_MARGIN * 2) continue;
    if (Math.abs(feetY - plat.y) > 2.5) continue;

    const overlapsX =
      input.playerX + input.playerW > plat.x + 2 && input.playerX < plat.x + plat.w - 2;
    if (!overlapsX) continue;

    const minSafeX = plat.x + EDGE_MARGIN;
    const maxSafeX = plat.x + plat.w - input.playerW - EDGE_MARGIN;
    if (maxSafeX < minSafeX) continue;

    let clampedX = Math.max(minSafeX, Math.min(maxSafeX, input.playerX));
    if (!input.gateUnlocked && clampedX + input.playerW > levelConfig.npcBarrierX - 8) {
      const preNpcX = levelConfig.npcBarrierX - 8 - input.playerW;
      if (preNpcX < minSafeX) continue;
      clampedX = Math.min(clampedX, preNpcX);
    }

    if (
      !isPositionSafeOnStaticPlatform(
        clampedX,
        plat.y,
        input.playerW,
        input.gateUnlocked,
        levelConfig
      )
    ) {
      continue;
    }

    return {
      x: Math.round(clampedX),
      y: plat.y - input.playerH,
    };
  }

  return null;
}

export function resolveInitialSafePosition(
  saved: SafePoint | undefined,
  gateUnlocked: boolean,
  levelConfig: LevelWorldConfig = LEVEL_1_CONFIG
): SafePoint {
  if (
    saved &&
    Number.isFinite(saved.x) &&
    Number.isFinite(saved.y) &&
    saved.x >= 0 &&
    saved.y >= 40 &&
    saved.y < levelConfig.groundY
  ) {
    if (gateUnlocked || saved.x <= levelConfig.npcBarrierX - 8) {
      return { x: saved.x, y: saved.y };
    }
  }
  return { x: levelConfig.playerStart.x, y: levelConfig.playerStart.y };
}
