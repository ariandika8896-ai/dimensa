import React, { useEffect, useRef, useState } from 'react';
import {
  AppRoute,
  CategoryType,
  GameSettings,
  GradeLevel,
  LevelCompletionRecord,
  LevelQuestionAssignment,
  MysteryBuffType,
  NpcAttemptQuestionRecord,
  PlayableCharacterId,
  PlayerProfile,
} from './types/game';
import { MYSTERY_BUFFS } from './game2d/buffs';
import {
  clearPlayerProfile,
  computeLevelFromXp,
  createInitialProfile,
  loadPlayerProfile,
  loadSettings,
  refreshDailyAndStreak,
  savePlayerProfile,
  saveSettings,
} from './utils/storage';
import { BADGE_DEFINITIONS, evaluateUnlockedBadges, mergeBadgeUnlockDates } from './data/badges';
import { TOTAL_MATERIAL_SLIDES } from './data/cyberSecurityMaterials';
import { soundEngine } from './utils/audio';
import { TopNavbar } from './components/TopNavbar';
import { WelcomeView } from './components/WelcomeView';
import { HomeView } from './components/HomeView';
import { OnboardingFlow } from './components/OnboardingFlow';
import { DashboardHome } from './components/DashboardHome';
import { MaterialsView } from './components/MaterialsView';
import { VideosView } from './components/VideosView';
import { WorldMapView } from './components/WorldMapView';
import { AchievementsView } from './components/AchievementsView';
import { PlayerProfileView } from './components/PlayerProfileView';
import { SettingsView } from './components/SettingsView';
import { ModeratorView } from './components/ModeratorView';
import { ShopView } from './components/ShopView';
import { RewardNotification, RewardToast } from './components/RewardToast';
import {
  equipShopCharacter,
  equipShopSkin,
  purchaseShopCharacter,
  purchaseShopSkin,
} from './data/shopCatalog';
import { Platformer2DGame } from './game2d/Platformer2DGame';
import { getLevelWorldConfig } from './game2d/levelConfigs';
import {
  calculateCompletionStars,
  calculateStarGoldReward,
  computeLevelStars,
} from './data/worldLevels';
import {
  buildNpcAttemptState,
  createFixedLevelAssignment,
  getLevelAssignmentKey,
  getOrCreateLevelAssignment,
  getQuestionBankForLevel,
  NPC_PASS_SCORE_REQUIRED,
  NPC_QUESTIONS_PER_LEVEL,
  TOTAL_QUESTIONS_PER_LEVEL,
} from './game2d/questionBank';

const MATERIAL_COMPLETE_XP = 100;
const VIDEO_COMPLETE_XP = 80;

export default function App() {
  const [profile, setProfile] = useState<PlayerProfile | null>(() => loadPlayerProfile());
  const profileRef = useRef<PlayerProfile | null>(profile);
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [route, setRoute] = useState<AppRoute>('welcome');
  const [mapVisitId, setMapVisitId] = useState<number>(0);
  const [activeWorldLevel, setActiveWorldLevel] = useState<number>(1);
  const [mapFocusLevel, setMapFocusLevel] = useState<number | undefined>(undefined);
  const [toasts, setToasts] = useState<RewardNotification[]>([]);
  const [gameplayBuffActive, setGameplayBuffActive] = useState(false);

  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  useEffect(() => {
    if (route !== 'play_level') {
      setGameplayBuffActive(false);
    }
  }, [route]);

  // Sync audio settings, gameplay-only music context & animation preference
  useEffect(() => {
    soundEngine.updateSettings(settings);
    soundEngine.setGameplayMusicContext(route === 'play_level', activeWorldLevel);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('reduce-motion', !settings.animationsEnabled);
      document.body.style.backgroundColor = '#F0F8FF';
      document.body.style.color = '#29445A';
    }
  }, [settings, route, activeWorldLevel]);

  const pushToast = (title: string, subtitle: string, kind: RewardNotification['kind']) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, subtitle, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const commitProfileUpdate = (updater: (prev: PlayerProfile) => PlayerProfile) => {
    const current = profileRef.current;
    if (!current) return;
    const base = refreshDailyAndStreak(current);
    const rawNext = updater(base);
    if (rawNext === base) return;
    const next = {
      ...rawNext,
      updatedAt: new Date().toISOString(),
    };
    profileRef.current = next;
    savePlayerProfile(next);
    setProfile(next);
  };

  const handleUpdateSettings = (next: GameSettings) => {
    soundEngine.updateSettings(next);
    setSettings(next);
    saveSettings(next);
  };

  const handleCompleteOnboarding = (data: {
    grade: GradeLevel;
    category: CategoryType;
    nickname: string;
    avatarId: string;
  }) => {
    const created = createInitialProfile(data.nickname, data.avatarId, data.grade, data.category);
    savePlayerProfile(created);
    profileRef.current = created;
    setProfile(created);
    setRoute('dashboard');
    soundEngine.playLevelUp();
    pushToast(
      `Selamat datang, ${created.nickname}!`,
      'Profil penjelajahmu siap. Ayo mulai petualangan!',
      'xp'
    );
  };

  const handleNavigate = (nextRoute: AppRoute) => {
    if (nextRoute === 'onboarding' && profile) {
      setRoute('dashboard');
      window.scrollTo({ top: 0, behavior: settings.animationsEnabled ? 'smooth' : 'auto' });
      return;
    }
    if (
      !profile &&
      nextRoute !== 'welcome' &&
      nextRoute !== 'home' &&
      nextRoute !== 'onboarding' &&
      nextRoute !== 'settings' &&
      nextRoute !== 'moderator'
    ) {
      setRoute('onboarding');
      return;
    }
    if (nextRoute === 'map') {
      setMapFocusLevel(undefined);
      if (route !== 'map') {
        setMapVisitId((v) => v + 1);
      }
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: settings.animationsEnabled ? 'smooth' : 'auto' });
  };

  const handleStartWorldLevel = (levelNumber: number) => {
    const activeProfile = profileRef.current ?? profile;
    if (!activeProfile) {
      setRoute('onboarding');
      return;
    }
    const { assignment, createdNew } = getOrCreateLevelAssignment(activeProfile, levelNumber);
    const key = getLevelAssignmentKey(levelNumber, activeProfile.grade, activeProfile.category);

    // Jika run sebelumnya sudah selesai (atau Game Over), reset progres run dengan susunan soal tetap yang sama
    if (assignment.completed || assignment.livesRemaining <= 0) {
      const fresh = createFixedLevelAssignment(
        activeProfile.id,
        activeProfile.grade,
        activeProfile.category,
        levelNumber,
        assignment.runCount + 1
      );
      commitProfileUpdate((prev) => {
        const isCompleted = (prev.completedWorldLevels || []).includes(levelNumber);
        const preservedBest = isCompleted
          ? Math.max(prev.bestLevelStars?.[levelNumber] ?? 0, computeLevelStars(prev, levelNumber))
          : prev.bestLevelStars?.[levelNumber];
        return {
          ...prev,
          bestLevelStars:
            typeof preservedBest === 'number' && preservedBest > 0
              ? { ...(prev.bestLevelStars || {}), [levelNumber]: preservedBest }
              : prev.bestLevelStars,
          levelQuestionStates: {
            ...prev.levelQuestionStates,
            [key]: fresh,
          },
        };
      });
    } else if (createdNew || !activeProfile.levelQuestionStates?.[key]?.npcAttempt) {
      commitProfileUpdate((prev) => ({
        ...prev,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [key]: assignment,
        },
      }));
    }

    setActiveWorldLevel(levelNumber);
    setRoute('play_level');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayWorldLevel = () => {
    commitProfileUpdate((prev) => {
      const key = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const existing = prev.levelQuestionStates?.[key];
      const nextRunCount = (existing?.runCount ?? 0) + 1;
      const isCompleted = (prev.completedWorldLevels || []).includes(activeWorldLevel);
      const preservedBest = isCompleted
        ? Math.max(
            prev.bestLevelStars?.[activeWorldLevel] ?? 0,
            computeLevelStars(prev, activeWorldLevel)
          )
        : prev.bestLevelStars?.[activeWorldLevel];
      const fresh = createFixedLevelAssignment(
        prev.id,
        prev.grade,
        prev.category,
        activeWorldLevel,
        nextRunCount
      );
      return {
        ...prev,
        bestLevelStars:
          typeof preservedBest === 'number' && preservedBest > 0
            ? { ...(prev.bestLevelStars || {}), [activeWorldLevel]: preservedBest }
            : prev.bestLevelStars,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [key]: fresh,
        },
      };
    });
  };

  const handleMaterialReadingProgress = (payload: {
    currentSlideNumber: number;
    visitedSlides: number[];
    completedAll: boolean;
  }) => {
    commitProfileUpdate((prev) => {
      const prevStudied = prev.studiedMaterialIds || [];
      const prevAlreadyCompleted = prevStudied.length >= 1;
      const allSlideNumbers = Array.from({ length: TOTAL_MATERIAL_SLIDES }, (_, i) => i + 1);
      const prevVisited = Array.isArray(prev.materialVisitedSlides)
        ? prev.materialVisitedSlides
        : prevAlreadyCompleted
          ? allSlideNumbers
          : [];
      const mergedVisited = Array.from(
        new Set(
          [...prevVisited, ...payload.visitedSlides].filter(
            (n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_MATERIAL_SLIDES
          )
        )
      ).sort((a, b) => a - b);

      const alreadyAwarded = prevAlreadyCompleted
        ? MATERIAL_COMPLETE_XP
        : Math.min(MATERIAL_COMPLETE_XP, Math.max(0, prev.materialXpAwarded ?? 0));

      const isFullReached =
        prevAlreadyCompleted ||
        payload.completedAll ||
        allSlideNumbers.every((n) => mergedVisited.includes(n));

      const isHalfReached = isFullReached || mergedVisited.length >= Math.ceil(TOTAL_MATERIAL_SLIDES / 2);
      const targetAwarded = isFullReached ? MATERIAL_COMPLETE_XP : isHalfReached ? 50 : 0;
      const xpDelta = Math.max(0, targetAwarded - alreadyAwarded);
      const nextAwarded = alreadyAwarded + xpDelta;
      const nextLastSlide = Math.min(
        TOTAL_MATERIAL_SLIDES,
        Math.max(1, Math.round(payload.currentSlideNumber || 1))
      );

      const visitedChanged =
        mergedVisited.length !== prevVisited.length ||
        mergedVisited.some((v, idx) => prevVisited[idx] !== v);
      const lastSlideChanged = (prev.materialLastSlideNumber ?? 1) !== nextLastSlide;
      const needsStudiedMark = isFullReached && !prevAlreadyCompleted;

      if (xpDelta === 0 && !visitedChanged && !lastSlideChanged && !needsStudiedMark) {
        return prev;
      }

      const nowIso = new Date().toISOString();
      const prevLevel = prev.level;
      const nextXp = prev.xp + xpDelta;
      const nextLifetimeXp = Math.max(prev.lifetimeXp ?? 0, prev.xp) + xpDelta;
      const nextLevel = Math.max(prevLevel, computeLevelFromXp(nextLifetimeXp));

      const nextActivityHistory =
        xpDelta > 0
          ? [
              {
                id: `log_${Date.now()}_mat_${nextAwarded}`,
                timestamp: nowIso,
                title: isFullReached
                  ? 'Menyelesaikan Materi Dunia Animasi 3D'
                  : 'Progres Membaca Materi 50%',
                detail: isFullReached
                  ? `Membaca tuntas seluruh ${TOTAL_MATERIAL_SLIDES} slide materi (+${xpDelta} XP · Total ${nextAwarded}/100 XP)`
                  : `Membaca separuh materi pembelajaran (+${xpDelta} XP otomatis)`,
                xpEarned: xpDelta,
                pointsEarned: xpDelta,
                kind: 'material' as const,
              },
              ...prev.activityHistory,
            ].slice(0, 40)
          : prev.activityHistory;

      const draft: PlayerProfile = {
        ...prev,
        xp: nextXp,
        lifetimeXp: nextLifetimeXp,
        level: nextLevel,
        points: prev.points + xpDelta,
        studiedMaterialIds: needsStudiedMark
          ? [...prevStudied, 'cybersecurity_module']
          : prevStudied,
        materialVisitedSlides: mergedVisited,
        materialXpAwarded: nextAwarded,
        materialLastSlideNumber: nextLastSlide,
        dailyProgress: {
          ...prev.dailyProgress,
          materialsStudiedToday: needsStudiedMark
            ? (prev.dailyProgress.materialsStudiedToday ?? 0) + 1
            : prev.dailyProgress.materialsStudiedToday ?? 0,
        },
        activityHistory: nextActivityHistory,
      };

      if (xpDelta > 0) {
        if (nextLevel > prevLevel) {
          pushToast(`Naik Level ${nextLevel}!`, 'Kemampuan penjelajahmu meningkat.', 'level');
        }
        const newBadges = evaluateUnlockedBadges(draft);
        newBadges.forEach((bId) => {
          const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
          if (def) pushToast(`Pencapaian Terbuka: ${def.name}`, def.description, 'badge');
        });
        pushToast(
          isFullReached
            ? `+${xpDelta} XP · Materi Selesai (100/100 XP)!`
            : `+${xpDelta} XP · Progres Materi 50%!`,
          isFullReached
            ? `Seluruh ${TOTAL_MATERIAL_SLIDES} slide Materi Mengenal Dunia Animasi Tiga Dimensi (3D) telah selesai dibaca.`
            : 'Selamat! Kamu mencapai 50% progres membaca materi.',
          'xp'
        );
        return {
          ...draft,
          unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newBadges],
          badgeUnlockedDates: mergeBadgeUnlockDates(draft.badgeUnlockedDates, newBadges, nowIso),
        };
      }

      return draft;
    });
  };

  const handleVideoPlaybackStarted = (videoId: string, videoTitle: string) => {
    commitProfileUpdate((prev) => {
      if ((prev.watchedVideoIds || []).includes(videoId)) {
        return prev;
      }
      const nowIso = new Date().toISOString();
      const prevLevel = prev.level;
      const nextXp = prev.xp + VIDEO_COMPLETE_XP;
      const nextLifetimeXp = Math.max(prev.lifetimeXp ?? 0, prev.xp) + VIDEO_COMPLETE_XP;
      const nextLevel = Math.max(prevLevel, computeLevelFromXp(nextLifetimeXp));

      const draft: PlayerProfile = {
        ...prev,
        xp: nextXp,
        lifetimeXp: nextLifetimeXp,
        level: nextLevel,
        points: prev.points + VIDEO_COMPLETE_XP,
        watchedVideoIds: [...(prev.watchedVideoIds || []), videoId],
        activityHistory: [
          {
            id: `log_${Date.now()}_vid`,
            timestamp: nowIso,
            title: 'Menyelesaikan Video Pembelajaran',
            detail: `${videoTitle} (+${VIDEO_COMPLETE_XP} XP)`,
            xpEarned: VIDEO_COMPLETE_XP,
            pointsEarned: VIDEO_COMPLETE_XP,
            kind: 'video' as const,
          },
          ...prev.activityHistory,
        ].slice(0, 40),
      };
      if (nextLevel > prevLevel) {
        pushToast(`Naik Level ${nextLevel}!`, 'Kemampuan penjelajahmu meningkat.', 'level');
      }
      const newBadges = evaluateUnlockedBadges(draft);
      newBadges.forEach((bId) => {
        const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
        if (def) pushToast(`Pencapaian Terbuka: ${def.name}`, def.description, 'badge');
      });
      pushToast(
        `+${VIDEO_COMPLETE_XP} XP · Video Selesai!`,
        `${videoTitle} berhasil ditonton hingga tuntas.`,
        'xp'
      );
      return {
        ...draft,
        unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newBadges],
        badgeUnlockedDates: mergeBadgeUnlockDates(draft.badgeUnlockedDates, newBadges, nowIso),
      };
    });
  };

  const handleUpdateProfileIdentity = (updates: {
    nickname: string;
    avatarId: string;
  }) => {
    commitProfileUpdate((prev) => ({
      ...prev,
      nickname: updates.nickname,
      avatarId: updates.avatarId,
      activityHistory: [
        {
          id: `log_${Date.now()}_prof`,
          timestamp: new Date().toISOString(),
          title: 'Pembaruan Profil',
          detail: `Nama panggilan: ${updates.nickname}`,
          xpEarned: 0,
          pointsEarned: 0,
          kind: 'world2d' as const,
        },
        ...prev.activityHistory,
      ].slice(0, 40),
    }));
  };

  const handleCollectCoin = (coinId: string) => {
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      if (currentAssign.collectedCoinIds.includes(coinId)) {
        return prev;
      }

      const updatedAssign: LevelQuestionAssignment = {
        ...currentAssign,
        collectedCoinIds: [...currentAssign.collectedCoinIds, coinId],
      };

      const draft: PlayerProfile = {
        ...prev,
        coins: 0,
        gold: (prev.gold ?? 0) + 10,
        points: prev.points + 10,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: updatedAssign,
        },
      };
      const newBadges = evaluateUnlockedBadges(draft);
      if (newBadges.length > 0) {
        newBadges.forEach((bId) => {
          const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
          if (def) pushToast(`Badge Baru: ${def.name}`, def.description, 'badge');
        });
      }
      return {
        ...draft,
        unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newBadges],
        badgeUnlockedDates: mergeBadgeUnlockDates(draft.badgeUnlockedDates, newBadges),
      };
    });
  };

  // Penalti konsisten saat masuk Pipa Jebakan: kurangi hingga 2 koleksi run ini tanpa menghapus Gold permanen
  const handleTrapCoinPenalty = (removedCoinIds: string[]) => {
    if (removedCoinIds.length === 0) return;
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      const removedSet = new Set(removedCoinIds);
      const nextCollected = currentAssign.collectedCoinIds.filter((id) => !removedSet.has(id));
      const actualRemoved = Math.max(0, currentAssign.collectedCoinIds.length - nextCollected.length);
      if (actualRemoved === 0) return prev;

      return {
        ...prev,
        coins: 0,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: {
            ...currentAssign,
            collectedCoinIds: nextCollected,
          },
        },
      };
    });
  };

  const handlePersistLevelSnapshot = (patch: {
    livesRemaining: number;
    livesLost: number;
    elapsedSeconds: number;
    collectedCoinIds: string[];
    lastSafePos?: { x: number; y: number };
    gateOpened?: boolean;
    flagRaised?: boolean;
  }) => {
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      const normalizedCoins = Array.from(new Set(patch.collectedCoinIds));
      const updatedAssign: LevelQuestionAssignment = {
        ...currentAssign,
        livesRemaining: patch.livesRemaining,
        livesLost: Math.max(currentAssign.livesLost, patch.livesLost),
        elapsedSeconds: Math.max(currentAssign.elapsedSeconds, patch.elapsedSeconds),
        collectedCoinIds: normalizedCoins,
        lastSafePos: patch.lastSafePos ?? currentAssign.lastSafePos,
        gateOpened: patch.gateOpened ?? currentAssign.gateOpened,
        flagRaised: patch.flagRaised ?? currentAssign.flagRaised,
      };
      return {
        ...prev,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: updatedAssign,
        },
      };
    });
  };

  const handleCompleteMysteryQuest = (payload: {
    blockId: string;
    questionId: string;
    isCorrect: boolean;
    userSummary: string;
    xpEarned: number;
    pointsEarned: number;
    isSimulation: boolean;
    grantedBuff?: MysteryBuffType | null;
  }) => {
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      if (currentAssign.completedBoxes.includes(payload.blockId)) {
        return prev;
      }

      const prevLevel = prev.level;
      const nextXp = prev.xp + payload.xpEarned;
      const nextLifetimeXp = Math.max(prev.lifetimeXp ?? 0, prev.xp) + payload.xpEarned;
      const nextLevel = Math.max(prevLevel, computeLevelFromXp(nextLifetimeXp));
      const goldBonus = payload.isCorrect ? 25 : 0;

      const gainedTokenClue = activeWorldLevel === 7 && payload.isCorrect;
      const nextTokenClues = (currentAssign.tokenClues ?? 0) + (gainedTokenClue ? 1 : 0);

      const updatedAssign: LevelQuestionAssignment = {
        ...currentAssign,
        tokenClues: nextTokenClues,
        completedBoxes: [...currentAssign.completedBoxes, payload.blockId],
        answers: {
          ...currentAssign.answers,
          [payload.questionId]: {
            questionId: payload.questionId,
            isCorrect: payload.isCorrect,
            userSummary: payload.userSummary,
            answeredAt: new Date().toISOString(),
          },
        },
      };

      const draft: PlayerProfile = {
        ...prev,
        xp: nextXp,
        lifetimeXp: nextLifetimeXp,
        level: nextLevel,
        points: prev.points + payload.pointsEarned,
        gold: (prev.gold ?? 0) + goldBonus,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: updatedAssign,
        },
        totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
        totalCorrectAnswers: prev.totalCorrectAnswers + (payload.isCorrect ? 1 : 0),
        dailyProgress: {
          ...prev.dailyProgress,
          correctAnswersToday: prev.dailyProgress.correctAnswersToday + (payload.isCorrect ? 1 : 0),
          simulationsCompletedToday:
            prev.dailyProgress.simulationsCompletedToday + (payload.isSimulation ? 1 : 0),
        },
        activityHistory: [
          {
            id: `log_${Date.now()}_mb`,
            timestamp: new Date().toISOString(),
            title: 'Menyelesaikan Kotak Kuis',
            detail: `Level ${activeWorldLevel}`,
            xpEarned: payload.xpEarned,
            pointsEarned: payload.pointsEarned,
            kind: 'world2d' as const,
          },
          ...prev.activityHistory,
        ].slice(0, 40),
      };
      if (nextLevel > prevLevel) {
        pushToast(`Naik Level ${nextLevel}!`, 'Kemampuan penjelajahmu meningkat.', 'level');
      }
      const newBadges = evaluateUnlockedBadges(draft, {
        completedSimulation: payload.isCorrect && payload.isSimulation,
      });
      newBadges.forEach((bId) => {
        const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
        if (def) pushToast(`Badge Baru: ${def.name}`, def.description, 'badge');
      });
      if (payload.isCorrect) {
        const buffLabel =
          payload.grantedBuff && MYSTERY_BUFFS[payload.grantedBuff]
            ? `Buff ${MYSTERY_BUFFS[payload.grantedBuff].name} aktif 8 detik!`
            : 'Progres Kotak Kuis tersimpan!';
        pushToast(
          `+${payload.xpEarned} XP · +${goldBonus} Gold${gainedTokenClue ? ' · +1 Token Clue' : ''}`,
          gainedTokenClue
            ? `${buffLabel} Token Clue tersimpan untuk ujian NPC Level 7.`
            : buffLabel,
          'xp'
        );
      }
      return {
        ...draft,
        unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newBadges],
        badgeUnlockedDates: mergeBadgeUnlockDates(draft.badgeUnlockedDates, newBadges),
      };
    });
  };

  const handleConsumeTokenClue = (): boolean => {
    const active = profileRef.current;
    if (!active) return false;
    const assignKey = getLevelAssignmentKey(activeWorldLevel, active.grade, active.category);
    const currentAssign = getOrCreateLevelAssignment(active, activeWorldLevel).assignment;
    const available = currentAssign.tokenClues ?? 0;
    if (available <= 0) return false;

    commitProfileUpdate((prev) => {
      const k = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const assign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      const curTokens = assign.tokenClues ?? 0;
      if (curTokens <= 0) return prev;
      return {
        ...prev,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [k]: {
            ...assign,
            tokenClues: curTokens - 1,
          },
        },
      };
    });
    return true;
  };

  const handleAnswerNpcQuestion = (record: NpcAttemptQuestionRecord, nextIndex: number) => {
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      const attempt = currentAssign.npcAttempt;

      const updatedAssign: LevelQuestionAssignment = {
        ...currentAssign,
        npcAttempt: {
          ...attempt,
          currentIndex: nextIndex,
          answers: {
            ...attempt.answers,
            [record.questionId]: record,
          },
        },
        answers: {
          ...currentAssign.answers,
          [record.questionId]: {
            questionId: record.questionId,
            isCorrect: record.isCorrect,
            userSummary: record.userSummary,
            answeredAt: new Date().toISOString(),
          },
        },
      };

      return {
        ...prev,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: updatedAssign,
        },
      };
    });
  };

  const handleRetryFailedNpcExam = (failedSummary: { correctCount: number; totalCount: number }) => {
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      const existingAttempt = currentAssign.npcAttempt;
      const bank = getQuestionBankForLevel(activeWorldLevel, prev.grade, prev.category);
      const nextAttemptNumber = existingAttempt.attemptNumber + 1;

      const historyEntry = {
        attemptNumber: existingAttempt.attemptNumber,
        passed: failedSummary.correctCount >= NPC_PASS_SCORE_REQUIRED,
        correctCount: failedSummary.correctCount,
        totalCount: failedSummary.totalCount,
        timestamp: new Date().toISOString(),
      };

      // Bangun attempt baru: percobaan >= 2 mengacak urutan soal & opsi secara deterministik
      const nextAttempt = buildNpcAttemptState(
        prev.id,
        prev.grade,
        prev.category,
        activeWorldLevel,
        currentAssign.runCount,
        nextAttemptNumber,
        currentAssign.npcQuestionIds,
        bank.questions,
        existingAttempt
      );

      const updatedAssign: LevelQuestionAssignment = {
        ...currentAssign,
        npcPassed: false,
        npcAttempt: nextAttempt,
        npcAttemptHistory: [...(currentAssign.npcAttemptHistory || []), historyEntry],
      };

      return {
        ...prev,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: updatedAssign,
        },
      };
    });
  };

  const handleCompleteNpcExam = (payload: {
    correctCount: number;
    totalCount: number;
    xpEarned: number;
    pointsEarned: number;
    records: NpcAttemptQuestionRecord[];
  }) => {
    commitProfileUpdate((prev) => {
      const assignKey = getLevelAssignmentKey(activeWorldLevel, prev.grade, prev.category);
      const currentAssign = getOrCreateLevelAssignment(prev, activeWorldLevel).assignment;
      if (currentAssign.npcPassed) {
        return prev;
      }

      const prevLevel = prev.level;
      const nextXp = prev.xp + payload.xpEarned;
      const nextLifetimeXp = Math.max(prev.lifetimeXp ?? 0, prev.xp) + payload.xpEarned;
      const nextLevel = Math.max(prevLevel, computeLevelFromXp(nextLifetimeXp));
      const goldBonus = payload.correctCount * 30;
      const nowIso = new Date().toISOString();

      const nextAnswers = { ...currentAssign.answers };
      const attemptAnswerMap: Record<string, NpcAttemptQuestionRecord> = {};
      payload.records.forEach((rec) => {
        attemptAnswerMap[rec.questionId] = rec;
        nextAnswers[rec.questionId] = {
          questionId: rec.questionId,
          isCorrect: rec.isCorrect,
          userSummary: rec.userSummary,
          answeredAt: nowIso,
        };
      });

      const currentAttempt = currentAssign.npcAttempt;

      const updatedAssign: LevelQuestionAssignment = {
        ...currentAssign,
        npcPassed: payload.correctCount >= NPC_PASS_SCORE_REQUIRED,
        gateOpened: payload.correctCount >= NPC_PASS_SCORE_REQUIRED,
        npcAttempt: {
          ...currentAttempt,
          answers: attemptAnswerMap,
        },
        npcAttemptHistory: [
          ...(currentAssign.npcAttemptHistory || []),
          {
            attemptNumber: currentAttempt.attemptNumber,
            passed: payload.correctCount >= NPC_PASS_SCORE_REQUIRED,
            correctCount: payload.correctCount,
            totalCount: payload.totalCount,
            timestamp: nowIso,
          },
        ],
        answers: nextAnswers,
      };

      const draft: PlayerProfile = {
        ...prev,
        xp: nextXp,
        lifetimeXp: nextLifetimeXp,
        level: nextLevel,
        points: prev.points + payload.pointsEarned,
        gold: (prev.gold ?? 0) + goldBonus,
        levelQuestionStates: {
          ...prev.levelQuestionStates,
          [assignKey]: updatedAssign,
        },
        totalQuestionsAnswered: prev.totalQuestionsAnswered + payload.totalCount,
        totalCorrectAnswers: prev.totalCorrectAnswers + payload.correctCount,
        dailyProgress: {
          ...prev.dailyProgress,
          correctAnswersToday: prev.dailyProgress.correctAnswersToday + payload.correctCount,
        },
        activityHistory: [
          {
            id: `log_${Date.now()}_npc`,
            timestamp: nowIso,
            title: `Lulus Ujian Penjaga Gerbang (${payload.correctCount}/${payload.totalCount})`,
            detail: `Skor ${payload.correctCount}/${payload.totalCount} · Gerbang Level ${activeWorldLevel} Terbuka`,
            xpEarned: payload.xpEarned,
            pointsEarned: payload.pointsEarned,
            kind: 'world2d' as const,
          },
          ...prev.activityHistory,
        ].slice(0, 40),
      };
      if (nextLevel > prevLevel) {
        pushToast(`Naik Level ${nextLevel}!`, 'Kemampuan penjelajahmu meningkat.', 'level');
      }
      const newBadges = evaluateUnlockedBadges(draft);
      newBadges.forEach((bId) => {
        const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
        if (def) pushToast(`Badge Baru: ${def.name}`, def.description, 'badge');
      });
      pushToast(
        `+${payload.xpEarned} XP · +${goldBonus} Gold`,
        `Ujian NPC Lulus (${payload.correctCount}/${payload.totalCount})! Gerbang Terbuka.`,
        'xp'
      );
      return {
        ...draft,
        unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newBadges],
        badgeUnlockedDates: mergeBadgeUnlockDates(draft.badgeUnlockedDates, newBadges, nowIso),
      };
    });
  };

  const handleFinishWorld2D = (payload: {
    levelNumber: number;
    coinsInRun: number;
    bonusXp: number;
    bonusGold: number;
    livesRemaining: number;
    elapsedSeconds: number;
  }): {
    newlyUnlockedBadges: string[];
    unlockedNextLevel: boolean;
    completionSummary: LevelCompletionRecord;
  } => {
    const levelCfg = getLevelWorldConfig(payload.levelNumber);
    const fallbackSummary: LevelCompletionRecord = {
      goldEarned: payload.bonusGold,
      xpEarned: payload.bonusXp,
      bonusGold: payload.bonusGold,
      bonusXp: payload.bonusXp,
      coinsCollected: payload.coinsInRun,
      totalCoinsInLevel: levelCfg.coins.length,
      mysteryBoxesCompleted: levelCfg.mysteryBlocks.length,
      mysteryCorrectCount: 0,
      npcCorrectCount: 0,
      totalQuestionsCorrect: 0,
      npcAttemptCount: 1,
      livesRemaining: payload.livesRemaining,
      elapsedSeconds: payload.elapsedSeconds,
      unlockedBadgeIds: [],
      unlockedNextLevel: false,
      completedAt: new Date().toISOString(),
    };
    const activeProfile = profileRef.current ?? loadPlayerProfile();
    if (!activeProfile) {
      return {
        newlyUnlockedBadges: [],
        unlockedNextLevel: false,
        completionSummary: fallbackSummary,
      };
    }

    const refreshed = refreshDailyAndStreak(activeProfile);
    const assignKey = getLevelAssignmentKey(payload.levelNumber, refreshed.grade, refreshed.category);
    const currentAssign = getOrCreateLevelAssignment(refreshed, payload.levelNumber).assignment;

    // Anti-double-reward protection
    if (currentAssign.rewardGranted && currentAssign.completionSummary) {
      return {
        newlyUnlockedBadges: [],
        unlockedNextLevel: (refreshed.unlockedWorldLevel || 1) > payload.levelNumber,
        completionSummary: currentAssign.completionSummary,
      };
    }

    const mysteryQuestionIds = Object.values(currentAssign.boxAssignments);
    const mysteryCorrectCount = mysteryQuestionIds.filter(
      (qId) => currentAssign.answers[qId]?.isCorrect
    ).length;

    const npcAnswerRecords = Object.values(currentAssign.npcAttempt?.answers || {});
    const npcCorrectCount =
      npcAnswerRecords.length > 0
        ? npcAnswerRecords.filter((r) => r.isCorrect).length
        : currentAssign.npcQuestionIds.filter((qId) => currentAssign.answers[qId]?.isCorrect).length;
    const npcQuestionsXp =
      npcAnswerRecords.length > 0
        ? npcAnswerRecords.reduce((acc, r) => acc + (r.isCorrect ? r.xpEarned : 0), 0)
        : npcCorrectCount * 50;

    const totalQuestionsCorrect = mysteryCorrectCount + npcCorrectCount;
    const bankForLevel = getQuestionBankForLevel(payload.levelNumber, refreshed.grade, refreshed.category);
    const mysteryQuestionsXp = mysteryQuestionIds.reduce((acc, qId) => {
      if (!currentAssign.answers[qId]?.isCorrect) return acc;
      const q = bankForLevel.questions.find((item) => item.id === qId);
      return acc + (q ? q.xpReward + 30 : 70);
    }, 0);

    const totalMysteryBoxes = levelCfg.mysteryBlocks.length;
    const totalQuestionsInLevel = totalMysteryBoxes + NPC_QUESTIONS_PER_LEVEL;

    const starsEarned = calculateCompletionStars(
      totalQuestionsCorrect,
      payload.livesRemaining,
      currentAssign.completedBoxes.length,
      totalMysteryBoxes,
      totalQuestionsInLevel
    );
    const starGoldBonus = calculateStarGoldReward(starsEarned);

    const npcPassBonusXp = currentAssign.npcPassed ? 90 : 0;
    const totalRunXpEarned =
      payload.bonusXp + mysteryQuestionsXp + npcQuestionsXp + npcPassBonusXp;
    const totalFinishGoldAward = payload.bonusGold + starGoldBonus;
    const totalRunGoldEarned =
      totalFinishGoldAward +
      payload.coinsInRun * 10 +
      mysteryCorrectCount * 25 +
      npcCorrectCount * 30;

    const prevLevel = refreshed.level;
    const nextXp = refreshed.xp + payload.bonusXp;
    const nextLifetimeXp = Math.max(refreshed.lifetimeXp ?? 0, refreshed.xp) + payload.bonusXp;
    const nextLevel = Math.max(prevLevel, computeLevelFromXp(nextLifetimeXp));

    const prevUnlockedWorld = refreshed.unlockedWorldLevel || 1;
    const nextUnlockedWorld = Math.max(prevUnlockedWorld, Math.min(10, payload.levelNumber + 1));
    const unlockedNextLevel = nextUnlockedWorld > prevUnlockedWorld;

    const prevCompletedWorld = refreshed.completedWorldLevels || [];
    const nextCompletedWorld = prevCompletedWorld.includes(payload.levelNumber)
      ? prevCompletedWorld
      : [...prevCompletedWorld, payload.levelNumber];

    const draftBeforeBadges: PlayerProfile = {
      ...refreshed,
      xp: nextXp,
      lifetimeXp: nextLifetimeXp,
      level: nextLevel,
      points: refreshed.points + totalFinishGoldAward,
      gold: (refreshed.gold ?? 0) + totalFinishGoldAward,
      coins: 0,
      worldCompletions: refreshed.worldCompletions + 1,
      worldBestCoins: Math.max(refreshed.worldBestCoins, payload.coinsInRun),
      unlockedWorldLevel: nextUnlockedWorld,
      completedWorldLevels: nextCompletedWorld,
      winsCount: refreshed.winsCount + 1,
      dailyProgress: {
        ...refreshed.dailyProgress,
        missionsCompletedToday: refreshed.dailyProgress.missionsCompletedToday + 1,
      },
      activityHistory: [
        {
          id: `log_${Date.now()}_fin2d`,
          timestamp: new Date().toISOString(),
          title: `Menuntaskan Level ${payload.levelNumber} Peta Dunia`,
          detail: `${totalQuestionsCorrect}/${totalQuestionsInLevel} Soal Benar · ${starsEarned} Bintang (+${starGoldBonus} Gold) · Sisa ${payload.livesRemaining} Nyawa`,
          xpEarned: payload.bonusXp,
          pointsEarned: totalFinishGoldAward,
          kind: 'world2d' as const,
        },
        ...refreshed.activityHistory,
      ].slice(0, 40),
      updatedAt: new Date().toISOString(),
    };

    const newBadges = evaluateUnlockedBadges(draftBeforeBadges, {
      levelCompleted: {
        perfectKnowledge: totalQuestionsCorrect >= TOTAL_QUESTIONS_PER_LEVEL,
        allCoinsCollected: payload.coinsInRun >= levelCfg.coins.length,
        noLivesLost: payload.livesRemaining === 3 && currentAssign.livesLost === 0,
      },
    });

    const summary: LevelCompletionRecord = {
      goldEarned: totalRunGoldEarned,
      xpEarned: totalRunXpEarned,
      bonusGold: payload.bonusGold,
      bonusXp: payload.bonusXp,
      coinsCollected: payload.coinsInRun,
      totalCoinsInLevel: levelCfg.coins.length,
      mysteryBoxesCompleted: currentAssign.completedBoxes.length,
      totalMysteryBoxes,
      mysteryCorrectCount,
      npcCorrectCount,
      totalQuestionsCorrect,
      totalQuestionsInLevel,
      npcAttemptCount: currentAssign.npcAttempt?.attemptNumber ?? 1,
      livesRemaining: payload.livesRemaining,
      elapsedSeconds: payload.elapsedSeconds,
      unlockedBadgeIds: newBadges,
      unlockedNextLevel,
      starsEarned,
      starGoldEarned: starGoldBonus,
      completedAt: new Date().toISOString(),
    };

    const prevBestStars = refreshed.bestLevelStars?.[payload.levelNumber] ?? 0;
    const nextBestStars = Math.max(prevBestStars, starsEarned);

    const finalProfile: PlayerProfile = {
      ...draftBeforeBadges,
      bestLevelStars: {
        ...(refreshed.bestLevelStars || {}),
        [payload.levelNumber]: nextBestStars,
      },
      levelQuestionStates: {
        ...refreshed.levelQuestionStates,
        [assignKey]: {
          ...currentAssign,
          livesRemaining: payload.livesRemaining,
          elapsedSeconds: payload.elapsedSeconds,
          gateOpened: true,
          flagRaised: true,
          completed: true,
          rewardGranted: true,
          completionSummary: summary,
        },
      },
      unlockedBadgeIds: [...draftBeforeBadges.unlockedBadgeIds, ...newBadges],
      badgeUnlockedDates: mergeBadgeUnlockDates(draftBeforeBadges.badgeUnlockedDates, newBadges),
    };

    savePlayerProfile(finalProfile);
    profileRef.current = finalProfile;
    setProfile(finalProfile);

    if (nextLevel > prevLevel) {
      pushToast(`Naik Level ${nextLevel}!`, 'Kemampuan penjelajahmu meningkat.', 'level');
    }
    newBadges.forEach((bId) => {
      const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
      if (def) pushToast(`Badge Baru: ${def.name}`, def.description, 'badge');
    });
    pushToast(
      `LEVEL SELESAI! +${payload.bonusXp} XP · +${totalFinishGoldAward} Gold (${starsEarned}★)`,
      unlockedNextLevel
        ? `Level ${nextUnlockedWorld} telah terbuka! Termasuk bonus bintang +${starGoldBonus} Gold.`
        : `Bendera Finis dikibarkan! Bonus ${starsEarned} Bintang (+${starGoldBonus} Gold).`,
      'xp'
    );

    return {
      newlyUnlockedBadges: newBadges,
      unlockedNextLevel,
      completionSummary: summary,
    };
  };

  const handleBuyCharacter = (characterId: PlayableCharacterId) => {
    const active = profileRef.current;
    if (!active) return { ok: false, error: 'Profil belum dimuat.' };
    const result = purchaseShopCharacter(active, characterId);
    if (!result.ok) {
      return { ok: false, error: result.error };
    }
    const updated = {
      ...result.profile,
      updatedAt: new Date().toISOString(),
    };
    savePlayerProfile(updated);
    profileRef.current = updated;
    setProfile(updated);
    pushToast('Karakter Terbuka!', 'Karakter baru siap dipakai di seluruh level.', 'badge');
    return { ok: true };
  };

  const handleBuySkin = (skinId: string) => {
    const active = profileRef.current;
    if (!active) return { ok: false, error: 'Profil belum dimuat.' };
    const result = purchaseShopSkin(active, skinId);
    if (!result.ok) {
      return { ok: false, error: result.error };
    }
    const updated = {
      ...result.profile,
      updatedAt: new Date().toISOString(),
    };
    savePlayerProfile(updated);
    profileRef.current = updated;
    setProfile(updated);
    pushToast('Skin Terbuka!', 'Skin baru ditambahkan ke koleksi permanenmu.', 'xp');
    return { ok: true };
  };

  const handleEquipCharacter = (characterId: PlayableCharacterId) => {
    const active = profileRef.current;
    if (!active) return { ok: false, error: 'Profil belum dimuat.' };
    const result = equipShopCharacter(active, characterId);
    if (!result.ok) {
      return { ok: false, error: result.error };
    }
    const updated = {
      ...result.profile,
      updatedAt: new Date().toISOString(),
    };
    savePlayerProfile(updated);
    profileRef.current = updated;
    setProfile(updated);
    return { ok: true };
  };

  const handleEquipSkin = (skinId: string) => {
    const active = profileRef.current;
    if (!active) return { ok: false, error: 'Profil belum dimuat.' };
    const result = equipShopSkin(active, skinId);
    if (!result.ok) {
      return { ok: false, error: result.error };
    }
    const updated = {
      ...result.profile,
      updatedAt: new Date().toISOString(),
    };
    savePlayerProfile(updated);
    profileRef.current = updated;
    setProfile(updated);
    return { ok: true };
  };

  const handleResetAllProgress = () => {
    clearPlayerProfile();
    profileRef.current = null;
    setProfile(null);
    setRoute('home');
    pushToast('Progres Direset', 'Data aktif dibersihkan. Silakan mulai dari Beranda kapan saja.', 'xp');
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200 bg-[#F0F8FF] text-[#29445A]">
      {/* Navbar utama website HANYA tampil di luar Welcome Screen dan gameplay 2D */}
      {route !== 'play_level' && route !== 'welcome' && (
        <TopNavbar
          currentRoute={route}
          profile={profile}
          theme="mint"
          onNavigate={handleNavigate}
        />
      )}

      <main className="flex-1">
        {route === 'welcome' && (
          <WelcomeView onStart={() => handleNavigate('home')} />
        )}

        {route === 'home' && (
          <HomeView
            existingProfile={profile}
            onStartAdventure={() => handleNavigate('onboarding')}
            onContinueToDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {route === 'moderator' && (
          <ModeratorView
            activeProfile={profile}
            onBack={() => handleNavigate(profile ? 'dashboard' : 'onboarding')}
          />
        )}

        {route === 'onboarding' && !profile && (
          <OnboardingFlow onComplete={handleCompleteOnboarding} />
        )}

        {route === 'onboarding' && profile && (
          <HomeView
            existingProfile={profile}
            onStartAdventure={() => handleNavigate('onboarding')}
            onContinueToDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {profile && route === 'dashboard' && (
          <DashboardHome profile={profile} onNavigate={handleNavigate} />
        )}

        {profile && route === 'materials' && (
          <MaterialsView
            visitedSlides={profile.materialVisitedSlides || []}
            materialXpAwarded={
              (profile.studiedMaterialIds || []).length >= 1
                ? 100
                : profile.materialXpAwarded ?? 0
            }
            initialSlideNumber={profile.materialLastSlideNumber ?? 1}
            onReportReadingProgress={handleMaterialReadingProgress}
            onBackToDashboard={() => handleNavigate('dashboard')}
            onGoToVideos={() => handleNavigate('videos')}
          />
        )}

        {profile && route === 'videos' && (
          <VideosView
            watchedVideoIds={profile.watchedVideoIds || []}
            onVideoPlaybackStarted={handleVideoPlaybackStarted}
            onBackToDashboard={() => handleNavigate('dashboard')}
            onGoToWorldMap={() => handleNavigate('map')}
          />
        )}

        {profile && route === 'shop' && (
          <ShopView
            profile={profile}
            onBuyCharacter={handleBuyCharacter}
            onBuySkin={handleBuySkin}
            onEquipCharacter={handleEquipCharacter}
            onEquipSkin={handleEquipSkin}
            onBackToDashboard={() => handleNavigate('dashboard')}
            onGoToWorldMap={() => handleNavigate('map')}
          />
        )}

        {profile && route === 'map' && (
          <WorldMapView
            key={`map-${mapVisitId}`}
            profile={profile}
            initialSelectedLevel={mapFocusLevel}
            visitKey={mapVisitId}
            isTabActive={route === 'map'}
            animationsEnabled={settings.animationsEnabled}
            onStartWorldLevel={handleStartWorldLevel}
            onBackToDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {profile && route === 'play_level' && (
          <Platformer2DGame
            key={`${profile.id}_${activeWorldLevel}_${profile.grade}_${profile.category}`}
            profile={profile}
            assignment={getOrCreateLevelAssignment(profile, activeWorldLevel).assignment}
            levelNumber={activeWorldLevel}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onExitToWorldMap={() => {
              setMapFocusLevel(activeWorldLevel);
              setMapVisitId((v) => v + 1);
              setRoute('map');
            }}
            onContinueToNextLevel={(nextLevel) => {
              handleStartWorldLevel(nextLevel);
            }}
            onCollectCoin={handleCollectCoin}
            onTrapCoinPenalty={handleTrapCoinPenalty}
            onPersistLevelSnapshot={handlePersistLevelSnapshot}
            onCompleteMysteryQuest={handleCompleteMysteryQuest}
            onAnswerNpcQuestion={handleAnswerNpcQuestion}
            onRetryFailedNpcExam={handleRetryFailedNpcExam}
            onCompleteNpcExam={handleCompleteNpcExam}
            onFinishWorld2D={handleFinishWorld2D}
            onConsumeTokenClue={handleConsumeTokenClue}
            onReplayLevel={handleReplayWorldLevel}
            onBuffHudChange={setGameplayBuffActive}
          />
        )}

        {profile && route === 'achievements' && (
          <AchievementsView
            profile={profile}
            onBackToDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {profile && route === 'profile' && (
          <PlayerProfileView
            profile={profile}
            onUpdateProfile={(updates) => {
              handleUpdateProfileIdentity(updates);
              pushToast(
                'Profil Disimpan',
                `Nama panggilan aktif: ${updates.nickname}`,
                'xp'
              );
            }}
            onEquipCharacter={handleEquipCharacter}
            onEquipSkin={handleEquipSkin}
            onOpenShop={() => handleNavigate('shop')}
            onOpenSettings={() => handleNavigate('settings')}
            onBackToDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {route === 'settings' && (
          <SettingsView
            settings={settings}
            hasProfile={Boolean(profile)}
            onUpdateSettings={handleUpdateSettings}
            onOpenProfile={() => handleNavigate('profile')}
            onStartOnboarding={() => handleNavigate('onboarding')}
            onResetAllProgress={handleResetAllProgress}
            onBackToDashboard={() => handleNavigate(profile ? 'dashboard' : 'home')}
          />
        )}
      </main>

      <RewardToast
        items={toasts}
        theme="mint"
        topOffsetClass={
          route === 'play_level'
            ? gameplayBuffActive
              ? 'top-[9.25rem] sm:top-[9.5rem]'
              : 'top-[5.35rem] sm:top-[5.5rem]'
            : 'top-20'
        }
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
