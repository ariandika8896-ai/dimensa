import { LevelWorldConfig, StaticPlatformDef } from './levelTypes';

export interface BoxSafeZone {
  blockId: string;
  order: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

const FLOOR_KINDS = new Set([
  'ground',
  'volcanic_ground',
  'desert_ground',
  'gothic_ground',
  'snow_ground',
  'autumn_ground',
  'fog_ground',
  'dragon_ground',
  'bridge',
  'toxic_bridge',
  'desert_bridge',
  'gothic_bridge',
  'snow_bridge',
  'autumn_bridge',
  'fog_bridge',
  'dragon_bridge',
  'collapsing_bridge',
  'fragile',
  'cracked_ice',
]);

function findSupportingBoxPlatform(
  mbX: number,
  mbY: number,
  mbSize: number,
  platforms: StaticPlatformDef[]
): StaticPlatformDef | undefined {
  let best: StaticPlatformDef | undefined;
  let bestDist = Infinity;

  const mbCenterX = mbX + mbSize / 2;
  const mbBottom = mbY + mbSize;

  for (const plat of platforms) {
    if (plat.isTrap || FLOOR_KINDS.has(plat.kind)) continue;
    if (plat.y < mbBottom || plat.y > mbBottom + 115) continue;
    if (mbCenterX < plat.x - 36 || mbCenterX > plat.x + plat.w + 36) continue;

    const dy = plat.y - mbBottom;
    if (dy < bestDist) {
      bestDist = dy;
      best = plat;
    }
  }

  return best;
}

export function computeBoxSafeZones(levelConfig: LevelWorldConfig): BoxSafeZone[] {
  return levelConfig.mysteryBlocks.map((mb) => {
    const supportingPlat = findSupportingBoxPlatform(
      mb.x,
      mb.y,
      mb.size,
      levelConfig.staticPlatforms
    );

    if (supportingPlat) {
      return {
        blockId: mb.id,
        order: mb.order,
        minX: Math.min(mb.x - 68, supportingPlat.x - 16),
        maxX: Math.max(mb.x + mb.size + 68, supportingPlat.x + supportingPlat.w + 16),
        minY: Math.max(0, mb.y - 76),
        maxY: supportingPlat.y + 12,
      };
    }

    return {
      blockId: mb.id,
      order: mb.order,
      minX: mb.x - 76,
      maxX: mb.x + mb.size + 76,
      minY: Math.max(0, mb.y - 76),
      maxY: Math.min(levelConfig.groundY + 10, mb.y + mb.size + 130),
    };
  });
}

export function isRectInBoxSafeZone(
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  zones: BoxSafeZone[],
  pad = 0
): BoxSafeZone | null {
  for (const z of zones) {
    if (
      rx < z.maxX + pad &&
      rx + rw > z.minX - pad &&
      ry < z.maxY + pad &&
      ry + rh > z.minY - pad
    ) {
      return z;
    }
  }
  return null;
}

export function isPointInBoxSafeZone(
  px: number,
  py: number,
  zones: BoxSafeZone[],
  pad = 0
): BoxSafeZone | null {
  for (const z of zones) {
    if (
      px >= z.minX - pad &&
      px <= z.maxX + pad &&
      py >= z.minY - pad &&
      py <= z.maxY + pad
    ) {
      return z;
    }
  }
  return null;
}

export function keepHazardOutsideBoxSafeZones(
  hz: {
    x: number;
    y: number;
    w: number;
    h: number;
    dir: 1 | -1;
    patrolMinX?: number;
    patrolMaxX?: number;
  },
  zones: BoxSafeZone[],
  isFlying: boolean
): boolean {
  const pad = isFlying ? 14 : 8;
  const hitZone = isRectInBoxSafeZone(hz.x, hz.y, hz.w, hz.h, zones, pad);
  if (!hitZone) return false;

  const hzCx = hz.x + hz.w / 2;
  const zoneCx = (hitZone.minX + hitZone.maxX) / 2;
  const pushLeftX = hitZone.minX - pad - hz.w;
  const pushRightX = hitZone.maxX + pad;

  const distLeft = Math.abs(hz.x - pushLeftX);
  const distRight = Math.abs(pushRightX - hz.x);
  const distUp = isFlying ? Math.abs(hz.y - (hitZone.minY - pad - hz.h)) : Infinity;

  if (isFlying && distUp < distLeft && distUp < distRight && hitZone.minY - pad - hz.h >= 24) {
    hz.y = hitZone.minY - pad - hz.h;
  } else if (hzCx <= zoneCx || distLeft <= distRight) {
    hz.x = pushLeftX;
    if (hz.patrolMinX !== undefined) {
      hz.x = Math.max(hz.patrolMinX, hz.x);
    }
    hz.dir = -1;
  } else {
    hz.x = pushRightX;
    if (hz.patrolMaxX !== undefined) {
      hz.x = Math.min(hz.patrolMaxX - hz.w, hz.x);
    }
    hz.dir = 1;
  }

  return true;
}
