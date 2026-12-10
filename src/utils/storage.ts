import {
  ActivityLog,
  CategoryType,
  DailyChallengeTemplate,
  GameSettings,
  GradeLevel,
  LiveQuizSession,
  PlayerProfile,
  QuestionPackageShuffleRecord,
} from '../types/game';
import { DEFAULT_CHARACTER_ID, getNormalizedShopState } from '../data/shopCatalog';
import {
  getDefaultCategoryForGrade,
  getEducationStageFromGrade,
} from '../game2d/levelMechanisms';
import { computeLevelStars } from '../data/worldLevels';
import { TOTAL_MATERIAL_SLIDES } from '../data/cyberSecurityMaterials';

const PROFILE_STORAGE_KEY = 'kq_player_profile_v1';
const ACCOUNTS_STORAGE_KEY = 'kq_saved_accounts_v1';
const SETTINGS_STORAGE_KEY = 'kq_settings_v1';
export const LIVE_QUIZ_SESSION_STORAGE_KEY = 'kq_live_quiz_session_v1';
export const PACKAGE_SHUFFLES_STORAGE_KEY = 'kq_question_package_shuffles_v1';
export const LIVE_SYNC_EVENT = 'kq-live-sync';

export function dispatchLiveSync(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new Event(LIVE_SYNC_EVENT));
  } catch {
    // Ignore event dispatch failures
  }
}

export const DEFAULT_SETTINGS: GameSettings = {
  musicEnabled: true,
  musicUserSet: false,
  sfxEnabled: true,
  volume: 65,
  muted: false,
  animationsEnabled: true,
  showTouchControls: 'auto',
};

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function xpRequiredForLevel(level: number): number {
  // Progressive curve: Level 1 -> 100 XP, Level 2 -> 250 XP, etc.
  return Math.round(100 * Math.pow(level, 1.35));
}

export function computeLevelFromXp(totalXp: number): number {
  let level = 1;
  let threshold = xpRequiredForLevel(level);
  while (totalXp >= threshold && level < 50) {
    level += 1;
    threshold += xpRequiredForLevel(level);
  }
  return level;
}

export function getLevelProgressInfo(totalXp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelRequiredXp: number;
  percent: number;
} {
  let level = 1;
  let accumulated = 0;
  let nextReq = xpRequiredForLevel(level);

  while (totalXp >= accumulated + nextReq && level < 50) {
    accumulated += nextReq;
    level += 1;
    nextReq = xpRequiredForLevel(level);
  }

  const currentLevelXp = totalXp - accumulated;
  const percent = Math.min(100, Math.max(0, Math.round((currentLevelXp / nextReq) * 100)));

  return {
    level,
    currentLevelXp,
    nextLevelRequiredXp: nextReq,
    percent,
  };
}

export function normalizeLegacyGrade(grade: unknown): GradeLevel {
  if (grade === 'X' || grade === 'XI' || grade === 'XII' || grade === 'UMUM') {
    return grade;
  }
  return 'X';
}

export function createInitialProfile(
  nickname: string,
  avatarId: string,
  grade: GradeLevel,
  category: CategoryType
): PlayerProfile {
  const today = getTodayKey();
  const nowIso = new Date().toISOString();
  const safeCategory = getDefaultCategoryForGrade(grade, category);
  const stage = getEducationStageFromGrade(grade);

  const initialLog: ActivityLog = {
    id: `log_${Date.now()}`,
    timestamp: nowIso,
    title: 'Memulai Petualangan',
    detail: 'Profil penjelajah berhasil dibuat',
    xpEarned: 0,
    pointsEarned: 0,
    kind: 'mission',
  };

  return {
    schemaVersion: 7,
    id: `player_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    nickname: nickname.trim() || 'Penjelajah',
    avatarId,
    stage,
    grade,
    category: safeCategory,
    xp: 0,
    lifetimeXp: 0,
    level: 1,
    points: 0,
    gold: 0,
    coins: 0,
    worldCompletions: 0,
    worldBestCoins: 0,
    unlockedWorldLevel: 1,
    completedWorldLevels: [],
    bestLevelStars: {},
    levelQuestionStates: {},
    completedMissionIds: [],
    inProgressMissionIds: [],
    studiedMaterialIds: [],
    materialVisitedSlides: [],
    materialXpAwarded: 0,
    materialLastSlideNumber: 1,
    chapterQuizResults: {},
    watchedVideoIds: [],
    unlockedBadgeIds: [],
    badgeUnlockedDates: {},
    winsCount: 0,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    streakDays: 1,
    lastActiveDate: today,
    dailyProgress: {
      dateKey: today,
      missionsCompletedToday: 0,
      correctAnswersToday: 0,
      materialsStudiedToday: 0,
      simulationsCompletedToday: 0,
      claimedIds: [],
    },
    activityHistory: [initialLog],
    ownedCharacterIds: [DEFAULT_CHARACTER_ID],
    ownedSkinIds: ['default_base'],
    equippedCharacterId: DEFAULT_CHARACTER_ID,
    equippedSkins: {
      default_explorer: 'default_base',
      adventurer_male: 'adventurer_base',
      researcher_female: 'researcher_base',
    },
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function refreshDailyAndStreak(profile: PlayerProfile): PlayerProfile {
  const today = getTodayKey();
  if (profile.dailyProgress.dateKey === today && profile.lastActiveDate === today) {
    return profile;
  }

  const yesterday = getYesterdayKey();
  let nextStreak = profile.streakDays;
  if (profile.lastActiveDate === yesterday) {
    nextStreak += 1;
  } else if (profile.lastActiveDate !== today) {
    nextStreak = 1;
  }

  const nextDaily =
    profile.dailyProgress.dateKey === today
      ? profile.dailyProgress
      : {
          dateKey: today,
          missionsCompletedToday: 0,
          correctAnswersToday: 0,
          materialsStudiedToday: 0,
          simulationsCompletedToday: 0,
          claimedIds: [],
        };

  return {
    ...profile,
    streakDays: nextStreak,
    lastActiveDate: today,
    dailyProgress: nextDaily,
    updatedAt: new Date().toISOString(),
  };
}

export function loadPlayerProfile(): PlayerProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    if (!parsed || typeof parsed !== 'object' || !parsed.nickname || !parsed.grade || !parsed.category) {
      return null;
    }
    const legacy = parsed as Record<string, unknown>;
    const worldComp =
      typeof parsed.worldCompletions === 'number'
        ? parsed.worldCompletions
        : typeof legacy.world3dCompletions === 'number'
          ? legacy.world3dCompletions
          : 0;
    const prevCompletedLevels = Array.isArray(parsed.completedWorldLevels)
      ? parsed.completedWorldLevels
      : worldComp > 0
        ? [1]
        : [];
    const prevUnlocked =
      typeof parsed.unlockedWorldLevel === 'number'
        ? parsed.unlockedWorldLevel
        : prevCompletedLevels.includes(1)
          ? 2
          : 1;

    const rawStates =
      parsed.levelQuestionStates && typeof parsed.levelQuestionStates === 'object'
        ? parsed.levelQuestionStates
        : {};
    const completedSet = new Set<number>(
      prevCompletedLevels.filter((n) => typeof n === 'number' && n >= 1 && n <= 10)
    );
    Object.values(rawStates).forEach((st) => {
      if (
        st &&
        typeof st.levelNumber === 'number' &&
        st.levelNumber >= 1 &&
        st.levelNumber <= 10 &&
        (st.completed || Boolean(st.completionSummary))
      ) {
        completedSet.add(st.levelNumber);
      }
    });
    const normalizedCompletedLevels = Array.from(completedSet).sort((a, b) => a - b);
    const highestCompleted =
      normalizedCompletedLevels.length > 0 ? Math.max(...normalizedCompletedLevels) : 0;

    const safeGrade = normalizeLegacyGrade(parsed.grade);
    const safeCategory = getDefaultCategoryForGrade(safeGrade, parsed.category as CategoryType);
    const coinsVal = typeof parsed.coins === 'number' ? parsed.coins : 0;
    const mergedGold = typeof parsed.gold === 'number' ? parsed.gold : coinsVal * 10;
    const baseDraft = {
      ...(parsed as PlayerProfile),
      schemaVersion: 7,
      stage: getEducationStageFromGrade(safeGrade),
      grade: safeGrade,
      category: safeCategory,
      gold: mergedGold,
      coins: 0,
      worldCompletions: worldComp,
      worldBestCoins:
        typeof parsed.worldBestCoins === 'number'
          ? parsed.worldBestCoins
          : typeof legacy.world3dBestCoins === 'number'
            ? legacy.world3dBestCoins
            : 0,
      unlockedWorldLevel: Math.max(1, prevUnlocked, Math.min(10, highestCompleted + 1)),
      completedWorldLevels: normalizedCompletedLevels,
      levelQuestionStates: rawStates,
    };

    const normalizedBestStars: Record<number, number> = {};
    let starsBackfilled = false;
    normalizedCompletedLevels.forEach((lvl) => {
      const computed = computeLevelStars(baseDraft as PlayerProfile, lvl);
      normalizedBestStars[lvl] = computed;
      if (parsed.bestLevelStars?.[lvl] !== computed) {
        starsBackfilled = true;
      }
    });

    const shopState = getNormalizedShopState(baseDraft);
    const currentXp = typeof baseDraft.xp === 'number' ? baseDraft.xp : 0;
    const lifetimeXpVal = Math.max(
      typeof baseDraft.lifetimeXp === 'number' ? baseDraft.lifetimeXp : 0,
      currentXp
    );
    const studiedList = Array.isArray(baseDraft.studiedMaterialIds)
      ? baseDraft.studiedMaterialIds
      : [];
    const hasCompletedMaterialLegacy = studiedList.length > 0;
    const allSlideNumbers = Array.from({ length: TOTAL_MATERIAL_SLIDES }, (_, i) => i + 1);
    const rawVisitedSlides = Array.isArray(baseDraft.materialVisitedSlides)
      ? baseDraft.materialVisitedSlides.filter(
          (n): n is number => typeof n === 'number' && n >= 1 && n <= TOTAL_MATERIAL_SLIDES
        )
      : [];
    const normalizedVisitedSlides = hasCompletedMaterialLegacy
      ? allSlideNumbers
      : Array.from(new Set(rawVisitedSlides)).sort((a, b) => a - b);
    const normalizedMaterialXp = hasCompletedMaterialLegacy
      ? 100
      : typeof baseDraft.materialXpAwarded === 'number'
        ? Math.min(100, Math.max(0, baseDraft.materialXpAwarded))
        : 0;
    const normalizedLastSlide =
      typeof baseDraft.materialLastSlideNumber === 'number' &&
      baseDraft.materialLastSlideNumber >= 1 &&
      baseDraft.materialLastSlideNumber <= TOTAL_MATERIAL_SLIDES
        ? baseDraft.materialLastSlideNumber
        : 1;

    const migrated: PlayerProfile = {
      ...baseDraft,
      xp: currentXp,
      lifetimeXp: lifetimeXpVal,
      studiedMaterialIds: studiedList,
      materialVisitedSlides: normalizedVisitedSlides,
      materialXpAwarded: normalizedMaterialXp,
      materialLastSlideNumber: normalizedLastSlide,
      chapterQuizResults:
        baseDraft.chapterQuizResults && typeof baseDraft.chapterQuizResults === 'object'
          ? baseDraft.chapterQuizResults
          : {},
      watchedVideoIds: Array.isArray(baseDraft.watchedVideoIds)
        ? baseDraft.watchedVideoIds
        : [],
      unlockedBadgeIds: Array.isArray(baseDraft.unlockedBadgeIds)
        ? baseDraft.unlockedBadgeIds
        : [],
      badgeUnlockedDates:
        baseDraft.badgeUnlockedDates && typeof baseDraft.badgeUnlockedDates === 'object'
          ? baseDraft.badgeUnlockedDates
          : {},
      bestLevelStars: normalizedBestStars,
      ownedCharacterIds: shopState.ownedCharacterIds,
      ownedSkinIds: shopState.ownedSkinIds,
      equippedCharacterId: shopState.equippedCharacterId,
      equippedSkins: shopState.equippedSkins,
    };
    const refreshed = refreshDailyAndStreak(migrated);
    if (refreshed !== migrated || parsed.schemaVersion !== 7 || starsBackfilled) {
      savePlayerProfile(refreshed, true);
    }
    return refreshed;
  } catch {
    return null;
  }
}

export function readActiveProfileSnapshot(): PlayerProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    if (!parsed || typeof parsed !== 'object' || !parsed.id || !parsed.nickname || !parsed.grade || !parsed.category) {
      return null;
    }
    const safeGrade = normalizeLegacyGrade(parsed.grade);
    const safeCategory = getDefaultCategoryForGrade(safeGrade, parsed.category as CategoryType);
    return {
      ...(parsed as PlayerProfile),
      stage: getEducationStageFromGrade(safeGrade),
      grade: safeGrade,
      category: safeCategory,
    };
  } catch {
    return null;
  }
}

export function loadSavedAccounts(): PlayerProfile[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw) as PlayerProfile[];
    if (!Array.isArray(list)) return [];
    return list.map((acc) => {
      const shopState = getNormalizedShopState(acc);
      const safeGrade = normalizeLegacyGrade(acc.grade);
      const accCoins = typeof acc.coins === 'number' ? acc.coins : 0;
      const mergedGold = typeof acc.gold === 'number' ? acc.gold : accCoins * 10;
      const accXp = typeof acc.xp === 'number' ? acc.xp : 0;
      const accLifetimeXp = Math.max(
        typeof acc.lifetimeXp === 'number' ? acc.lifetimeXp : 0,
        accXp
      );
      return {
        ...acc,
        schemaVersion: 7,
        xp: accXp,
        lifetimeXp: accLifetimeXp,
        gold: mergedGold,
        coins: 0,
        studiedMaterialIds: Array.isArray(acc.studiedMaterialIds) ? acc.studiedMaterialIds : [],
        materialVisitedSlides:
          Array.isArray(acc.studiedMaterialIds) && acc.studiedMaterialIds.length > 0
            ? Array.from({ length: TOTAL_MATERIAL_SLIDES }, (_, i) => i + 1)
            : Array.isArray(acc.materialVisitedSlides)
              ? Array.from(
                  new Set(
                    acc.materialVisitedSlides.filter(
                      (n): n is number =>
                        typeof n === 'number' && n >= 1 && n <= TOTAL_MATERIAL_SLIDES
                    )
                  )
                ).sort((a, b) => a - b)
              : [],
        materialXpAwarded:
          Array.isArray(acc.studiedMaterialIds) && acc.studiedMaterialIds.length > 0
            ? 100
            : typeof acc.materialXpAwarded === 'number'
              ? Math.min(100, Math.max(0, acc.materialXpAwarded))
              : 0,
        materialLastSlideNumber:
          typeof acc.materialLastSlideNumber === 'number' &&
          acc.materialLastSlideNumber >= 1 &&
          acc.materialLastSlideNumber <= TOTAL_MATERIAL_SLIDES
            ? acc.materialLastSlideNumber
            : 1,
        watchedVideoIds: Array.isArray(acc.watchedVideoIds) ? acc.watchedVideoIds : [],
        unlockedBadgeIds: Array.isArray(acc.unlockedBadgeIds) ? acc.unlockedBadgeIds : [],
        badgeUnlockedDates:
          acc.badgeUnlockedDates && typeof acc.badgeUnlockedDates === 'object'
            ? acc.badgeUnlockedDates
            : {},
        stage: getEducationStageFromGrade(safeGrade),
        grade: safeGrade,
        category: getDefaultCategoryForGrade(safeGrade, acc.category),
        ownedCharacterIds: shopState.ownedCharacterIds,
        ownedSkinIds: shopState.ownedSkinIds,
        equippedCharacterId: shopState.equippedCharacterId,
        equippedSkins: shopState.equippedSkins,
      };
    });
  } catch {
    return [];
  }
}

export function savePlayerProfile(profile: PlayerProfile, silent = false): void {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    const existing = loadSavedAccounts();
    const idx = existing.findIndex((a) => a.id === profile.id);
    if (idx >= 0) existing[idx] = profile;
    else existing.unshift(profile);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(existing.slice(0, 12)));
    if (!silent) {
      dispatchLiveSync();
    }
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function switchActiveAccount(accountId: string): PlayerProfile | null {
  const accounts = loadSavedAccounts();
  const found = accounts.find((a) => a.id === accountId);
  if (!found) return null;
  const shopState = getNormalizedShopState(found);
  const safeGrade = normalizeLegacyGrade(found.grade);
  const accCoins = typeof found.coins === 'number' ? found.coins : 0;
  const mergedGold = typeof found.gold === 'number' ? found.gold : accCoins * 10;
  const foundXp = typeof found.xp === 'number' ? found.xp : 0;
  const foundLifetimeXp = Math.max(
    typeof found.lifetimeXp === 'number' ? found.lifetimeXp : 0,
    foundXp
  );
  const refreshed = refreshDailyAndStreak({
    ...found,
    schemaVersion: 7,
    xp: foundXp,
    lifetimeXp: foundLifetimeXp,
    gold: mergedGold,
    coins: 0,
    studiedMaterialIds: Array.isArray(found.studiedMaterialIds) ? found.studiedMaterialIds : [],
    materialVisitedSlides:
      Array.isArray(found.studiedMaterialIds) && found.studiedMaterialIds.length > 0
        ? Array.from({ length: TOTAL_MATERIAL_SLIDES }, (_, i) => i + 1)
        : Array.isArray(found.materialVisitedSlides)
          ? Array.from(
              new Set(
                found.materialVisitedSlides.filter(
                  (n): n is number =>
                    typeof n === 'number' && n >= 1 && n <= TOTAL_MATERIAL_SLIDES
                )
              )
            ).sort((a, b) => a - b)
          : [],
    materialXpAwarded:
      Array.isArray(found.studiedMaterialIds) && found.studiedMaterialIds.length > 0
        ? 100
        : typeof found.materialXpAwarded === 'number'
          ? Math.min(100, Math.max(0, found.materialXpAwarded))
          : 0,
    materialLastSlideNumber:
      typeof found.materialLastSlideNumber === 'number' &&
      found.materialLastSlideNumber >= 1 &&
      found.materialLastSlideNumber <= TOTAL_MATERIAL_SLIDES
        ? found.materialLastSlideNumber
        : 1,
    watchedVideoIds: Array.isArray(found.watchedVideoIds) ? found.watchedVideoIds : [],
    unlockedBadgeIds: Array.isArray(found.unlockedBadgeIds) ? found.unlockedBadgeIds : [],
    badgeUnlockedDates:
      found.badgeUnlockedDates && typeof found.badgeUnlockedDates === 'object'
        ? found.badgeUnlockedDates
        : {},
    stage: getEducationStageFromGrade(safeGrade),
    grade: safeGrade,
    category: getDefaultCategoryForGrade(safeGrade, found.category),
    ownedCharacterIds: shopState.ownedCharacterIds,
    ownedSkinIds: shopState.ownedSkinIds,
    equippedCharacterId: shopState.equippedCharacterId,
    equippedSkins: shopState.equippedSkins,
  });
  savePlayerProfile(refreshed);
  return refreshed;
}

export function clearPlayerProfile(): void {
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY);
    dispatchLiveSync();
  } catch {
    // Ignore
  }
}

export function saveLiveQuizSession(session: LiveQuizSession): void {
  try {
    localStorage.setItem(LIVE_QUIZ_SESSION_STORAGE_KEY, JSON.stringify(session));
    dispatchLiveSync();
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadLiveQuizSession(): LiveQuizSession | null {
  try {
    const raw = localStorage.getItem(LIVE_QUIZ_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LiveQuizSession>;
    if (!parsed || typeof parsed !== 'object' || !parsed.accountId || !parsed.grade || !parsed.category) {
      return null;
    }
    return parsed as LiveQuizSession;
  } catch {
    return null;
  }
}

export function clearLiveQuizSession(): void {
  try {
    localStorage.removeItem(LIVE_QUIZ_SESSION_STORAGE_KEY);
    dispatchLiveSync();
  } catch {
    // Ignore
  }
}

export function loadPackageShuffleStore(): Record<string, QuestionPackageShuffleRecord> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(PACKAGE_SHUFFLES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, QuestionPackageShuffleRecord>;
  } catch {
    return {};
  }
}

export function getPackageShuffleRecord(bankId: string): QuestionPackageShuffleRecord | null {
  const store = loadPackageShuffleStore();
  const entry = store[bankId];
  if (!entry || typeof entry !== 'object' || entry.bankId !== bankId) {
    return null;
  }
  return entry;
}

export function savePackageShuffleRecord(record: QuestionPackageShuffleRecord): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const store = loadPackageShuffleStore();
    store[record.bankId] = record;
    localStorage.setItem(PACKAGE_SHUFFLES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearPackageShuffleRecord(bankId?: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    if (!bankId) {
      localStorage.removeItem(PACKAGE_SHUFFLES_STORAGE_KEY);
      return;
    }
    const store = loadPackageShuffleStore();
    delete store[bankId];
    localStorage.setItem(PACKAGE_SHUFFLES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore
  }
}

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    const hasExplicitMusicPref = Boolean(parsed.musicUserSet);
    return {
      musicEnabled: hasExplicitMusicPref ? Boolean(parsed.musicEnabled) : true,
      musicUserSet: hasExplicitMusicPref,
      sfxEnabled: parsed.sfxEnabled !== undefined ? Boolean(parsed.sfxEnabled) : true,
      volume: typeof parsed.volume === 'number' ? Math.min(100, Math.max(0, parsed.volume)) : 65,
      muted: Boolean(parsed.muted),
      animationsEnabled:
        parsed.animationsEnabled !== undefined ? Boolean(parsed.animationsEnabled) : true,
      showTouchControls:
        parsed.showTouchControls === 'always' || parsed.showTouchControls === 'off'
          ? parsed.showTouchControls
          : 'auto',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}

export const DAILY_CHALLENGES: DailyChallengeTemplate[] = [
  {
    id: 'daily_mission_1',
    title: 'Penakluk Harian',
    description: 'Selesaikan 1 misi petualangan pada kelas dan kategori aktif.',
    type: 'complete_mission',
    targetCount: 1,
    rewardXp: 80,
    rewardPoints: 120,
  },
  {
    id: 'daily_correct_5',
    title: 'Ketajaman Logika',
    description: 'Jawab 5 pertanyaan atau aktivitas dengan benar hari ini.',
    type: 'answer_correct',
    targetCount: 5,
    rewardXp: 70,
    rewardPoints: 100,
  },
  {
    id: 'daily_correct_2',
    title: 'Penjelajah Cermat',
    description: 'Jawab minimal 2 soal Kotak Misteri atau Ujian NPC dengan benar hari ini.',
    type: 'answer_correct',
    targetCount: 2,
    rewardXp: 60,
    rewardPoints: 90,
  },
  {
    id: 'daily_sim_1',
    title: 'Pengambil Keputusan',
    description: 'Selesaikan minimal 1 aktivitas simulasi pengambilan keputusan hari ini.',
    type: 'complete_simulation',
    targetCount: 1,
    rewardXp: 75,
    rewardPoints: 110,
  },
];
