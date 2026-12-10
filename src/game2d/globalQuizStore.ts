import type { CategoryType, GradeLevel } from '../types/game.ts';
import {
  buildFallbackGlobalQuizConfig,
  isValidGlobalQuizConfig,
  type GlobalLevelQuizConfig,
  type GlobalQuizConfigPayload,
} from './globalQuizConfig.ts';
import { getTrackKey } from './quizConcepts.ts';

let activeGlobalQuizConfig: GlobalQuizConfigPayload | null = null;
let loadedFromServer = false;

export async function initGlobalQuizConfig(): Promise<GlobalQuizConfigPayload> {
  if (activeGlobalQuizConfig && loadedFromServer) {
    return activeGlobalQuizConfig;
  }

  try {
    const response = await fetch('/api/quiz-config', {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (response.ok) {
      const payload = (await response.json()) as { ok?: boolean; config?: unknown };
      if (payload && isValidGlobalQuizConfig(payload.config)) {
        activeGlobalQuizConfig = payload.config;
        loadedFromServer = true;
        return activeGlobalQuizConfig;
      }
    }
  } catch {
    // Offline or standalone Vite fallback handled cleanly below
  }

  if (!activeGlobalQuizConfig) {
    activeGlobalQuizConfig = buildFallbackGlobalQuizConfig();
  }
  return activeGlobalQuizConfig;
}

export function getGlobalQuizConfig(): GlobalQuizConfigPayload {
  if (!activeGlobalQuizConfig) {
    activeGlobalQuizConfig = buildFallbackGlobalQuizConfig();
  }
  return activeGlobalQuizConfig;
}

export function getGlobalTrackLevelQuizConfig(
  levelNumber: number,
  grade: GradeLevel = 'UMUM',
  category: CategoryType = 'UMUM'
): GlobalLevelQuizConfig {
  const safeLevel = Math.min(10, Math.max(1, Math.round(levelNumber)));
  const config = getGlobalQuizConfig();
  const trackKey = getTrackKey(grade, category);
  const trackLevels = config.tracks?.[trackKey] || config.tracks?.UMUM_UMUM || config.levels;
  return trackLevels[safeLevel] || trackLevels[1];
}

export function getGlobalLevelQuizConfig(levelNumber: number): GlobalLevelQuizConfig {
  return getGlobalTrackLevelQuizConfig(levelNumber, 'UMUM', 'UMUM');
}

export function isGlobalQuizConfigSyncedFromServer(): boolean {
  return loadedFromServer;
}
