import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Box,
  ChevronLeft,
  Coins,
  Compass,
  Gamepad2,
  Heart,
  Keyboard,
  KeyRound,
  Menu,
  MessageSquare,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  GameSettings,
  LevelCompletionRecord,
  LevelQuestionAssignment,
  NpcActiveAttemptState,
  NpcAttemptQuestionRecord,
  PlayerProfile,
} from '../types/game';
import { getLevelWorldConfig } from './levelConfigs';
import { FragilePlatformRenderState } from './assets2dLevel2';
import {
  CollapsingBridgeRenderState,
  SalamanderRenderState,
} from './assets2dLevel3';
import {
  AlienBatRenderState,
  MeteorScorpionRenderState,
} from './assets2dLevel4';
import {
  DesertSnakeRenderState,
  MummyRenderState,
  SandstormPhase,
  VultureRenderState,
} from './assets2dLevel5';
import {
  CursedSkullRenderState,
  GhostBrideRenderState,
} from './assets2dLevel6';
import {
  BlizzardPhase,
  CrackedIceRenderState,
  SnowFoxRenderState,
  SnowyOwlRenderState,
} from './assets2dLevel7';
import {
  AcornRainPhase,
  RubahMerahRenderState,
  ThornyRootPhase,
  TupaiRenderState,
} from './assets2dLevel8';
import {
  FogAnomalyPhase,
  GhostCrowRenderState,
  GhostWolfRenderState,
  WhiteGhostRenderState,
} from './assets2dLevel9';
import {
  CrystalColorVariant,
  CrystalRainPhase,
  DragonHeadPhase,
  FireDragonRenderState,
  GoldenPhoenixRenderState,
} from './assets2dLevel10';
import {
  getMysteryBlockQuestFromAssignment,
  getNpcExamFromAssignment,
  getQuestionBankForLevel,
  MysteryQuestPayload,
  NPC_PASS_SCORE_REQUIRED,
  NPC_QUESTIONS_PER_LEVEL,
  NpcExamPayload,
} from './questionBank';
import { selectAdaptiveMysteryBuff } from './adaptiveBuffs';
import { formatGradeCategoryLabel } from './levelMechanisms';
import { HeroBuffTrailFrame } from './assets2d';
import {
  FloatingLabel,
  NpcReactionState,
  PlayerAnimState,
  RenderParticle,
  renderPlatformerWorld,
} from './renderer2d';
import { MysteryBlockModal } from './MysteryBlockModal';
import { NpcExamModal } from './NpcExamModal';
import { WorldVictoryModal } from './WorldVictoryModal';
import { GameOverModal } from './GameOverModal';
import { TouchControls2D } from './TouchControls2D';
import { BrandLogo } from '../components/BrandLogo';
import { soundEngine } from '../utils/audio';
import { saveLiveQuizSession } from '../utils/storage';
import {
  evaluateNextSafePosition,
  resolveInitialSafePosition,
  SafePoint,
} from './safePosition';
import {
  computeBoxSafeZones,
  isPointInBoxSafeZone,
  isRectInBoxSafeZone,
  keepHazardOutsideBoxSafeZones,
} from './boxSafeZone';
import { getEquippedCharacterAndSkin } from '../data/shopCatalog';
import {
  MYSTERY_BUFF_DURATION_SECONDS,
  MYSTERY_BUFFS,
  MysteryBuffIcon,
  MysteryBuffType,
} from './buffs';

interface Platformer2DGameProps {
  profile: PlayerProfile;
  assignment: LevelQuestionAssignment;
  levelNumber: number;
  settings: GameSettings;
  onUpdateSettings: (next: GameSettings) => void;
  onExitToWorldMap: () => void;
  onContinueToNextLevel: (nextLevel: number) => void;
  onCollectCoin: (coinId: string) => void;
  onTrapCoinPenalty: (removedCoinIds: string[]) => void;
  onPersistLevelSnapshot: (patch: {
    livesRemaining: number;
    livesLost: number;
    elapsedSeconds: number;
    collectedCoinIds: string[];
    gateOpened?: boolean;
    flagRaised?: boolean;
    lastSafePos?: { x: number; y: number };
  }) => void;
  onCompleteMysteryQuest: (payload: {
    blockId: string;
    questionId: string;
    isCorrect: boolean;
    userSummary: string;
    xpEarned: number;
    pointsEarned: number;
    isSimulation: boolean;
    grantedBuff?: MysteryBuffType | null;
  }) => void;
  onAnswerNpcQuestion: (record: NpcAttemptQuestionRecord, nextIndex: number) => void;
  onRetryFailedNpcExam: (failedSummary: { correctCount: number; totalCount: number }) => void;
  onCompleteNpcExam: (payload: {
    correctCount: number;
    totalCount: number;
    xpEarned: number;
    pointsEarned: number;
    records: NpcAttemptQuestionRecord[];
  }) => void;
  onFinishWorld2D: (payload: {
    levelNumber: number;
    coinsInRun: number;
    bonusXp: number;
    bonusGold: number;
    livesRemaining: number;
    elapsedSeconds: number;
  }) => {
    newlyUnlockedBadges: string[];
    unlockedNextLevel: boolean;
    completionSummary: LevelCompletionRecord;
  };
  onConsumeTokenClue: () => boolean;
  onReplayLevel: () => void;
  onBuffHudChange?: (active: boolean) => void;
}

const MAX_LIVES = 3;
const PLAYER_W = 36;
const PLAYER_H = 64;
const GRAVITY = 1580;
const JUMP_VY = -685;
const WALK_SPEED = 275;
const RUN_SPEED = 395;

export const Platformer2DGame: React.FC<Platformer2DGameProps> = ({
  profile,
  assignment,
  levelNumber,
  settings,
  onUpdateSettings,
  onExitToWorldMap,
  onContinueToNextLevel,
  onCollectCoin,
  onTrapCoinPenalty,
  onPersistLevelSnapshot,
  onCompleteMysteryQuest,
  onAnswerNpcQuestion,
  onRetryFailedNpcExam,
  onCompleteNpcExam,
  onFinishWorld2D,
  onConsumeTokenClue,
  onReplayLevel,
  onBuffHudChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const levelConfig = getLevelWorldConfig(levelNumber);

  const initialLives = Math.max(0, Math.min(MAX_LIVES, assignment.livesRemaining ?? MAX_LIVES));
  const initialCoins = assignment.collectedCoinIds || [];

  const [lives, setLives] = useState(initialLives);
  const [runCoins, setRunCoins] = useState(initialCoins.length);
  const [runXp, setRunXp] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [usedBlocks, setUsedBlocks] = useState<string[]>(() => assignment.completedBoxes || []);
  const [nearNpc, setNearNpc] = useState(false);
  const [gateUnlocked, setGateUnlocked] = useState<boolean>(
    () => Boolean(assignment.npcPassed || assignment.gateOpened)
  );
  const [isPausedMenu, setIsPausedMenu] = useState(false);
  const [pausePanel, setPausePanel] = useState<'main' | 'confirm_restart' | 'settings'>('main');
  const [gameOverOpen, setGameOverOpen] = useState(() => initialLives <= 0 && !assignment.completed);
  const [activeMysteryModal, setActiveMysteryModal] = useState<MysteryQuestPayload | null>(null);
  const [npcExamOpen, setNpcExamOpen] = useState(false);
  const [npcExamData, setNpcExamData] = useState<NpcExamPayload | null>(null);
  const [levelDoneBannerOpen, setLevelDoneBannerOpen] = useState(false);
  const [victoryOpen, setVictoryOpen] = useState(false);
  const [victorySummary, setVictorySummary] = useState<LevelCompletionRecord | null>(
    () => assignment.completionSummary || null
  );
  const [victoryBadges, setVictoryBadges] = useState<string[]>([]);
  const [unlockedNextLevel, setUnlockedNextLevel] = useState(false);
  const [isTouchDevice] = useState(() =>
    typeof window !== 'undefined' &&
    ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  );
  const [statusBanner, setStatusBanner] = useState(
    `Level ${levelNumber} (${levelConfig.levelName}) · Aktifkan ${levelConfig.mysteryBlocks.length} Kotak (?) & lulus minimal ${NPC_PASS_SCORE_REQUIRED}/${NPC_QUESTIONS_PER_LEVEL} soal ${levelConfig.npcName}!`
  );
  const [runKey, setRunKey] = useState(0);
  const [activeBuffHud, setActiveBuffHud] = useState<{
    type: MysteryBuffType;
    remaining: number;
  } | null>(null);

  const hasActiveBuffHud = Boolean(activeBuffHud);
  useEffect(() => {
    onBuffHudChange?.(hasActiveBuffHud);
    return () => onBuffHudChange?.(false);
  }, [hasActiveBuffHud, onBuffHudChange]);

  // Mutable simulation refs
  const keysRef = useRef<Record<string, boolean>>({});
  const touchDirRef = useRef<-1 | 0 | 1>(0);
  const touchDescendRef = useRef(false);
  const jumpBufferRef = useRef(0);
  const jumpHeldRef = useRef(false);
  const modalPausedRef = useRef(false);
  const activeBuffRef = useRef<MysteryBuffType | null>(null);
  const buffTimerRef = useRef(0);
  const grantedBuffsInRunRef = useRef<MysteryBuffType[]>([]);

  const usedBlocksRef = useRef<Set<string>>(new Set(assignment.completedBoxes || []));
  const collectedCoinsRef = useRef<Set<string>>(new Set(initialCoins));
  const gateUnlockedRef = useRef(Boolean(assignment.npcPassed || assignment.gateOpened));
  const npcAutoTriggeredZoneRef = useRef(false);
  const npcExamPassedTriggerRef = useRef(false);
  const nearNpcRef = useRef(false);
  const npcReactionRef = useRef<NpcReactionState>(
    assignment.npcPassed || assignment.gateOpened ? 'pass' : 'idle'
  );
  const npcFailReactionTimerRef = useRef(0);
  const playerInteractTimerRef = useRef(0);

  const livesRef = useRef(initialLives);
  const livesLostRef = useRef(assignment.livesLost ?? 0);
  const elapsedSecondsRef = useRef(assignment.elapsedSeconds ?? 0);
  const deathLockRef = useRef(false);
  const lastSafePosRef = useRef<SafePoint>(
    resolveInitialSafePosition(
      assignment.lastSafePos,
      Boolean(assignment.npcPassed || assignment.gateOpened),
      levelConfig
    )
  );

  const victoryTriggeredRef = useRef(false);
  const victoryOpenRef = useRef(false);
  const gameOverOpenRef = useRef(initialLives <= 0 && !assignment.completed);
  const isPausedMenuRef = useRef(false);
  const npcExamOpenRef = useRef(false);
  const assignmentRef = useRef(assignment);
  const equippedLookRef = useRef(getEquippedCharacterAndSkin(profile));

  useEffect(() => {
    equippedLookRef.current = getEquippedCharacterAndSkin(profile);
  }, [profile]);

  // Ensure Web Audio unlocks cleanly upon first interaction during active level gameplay
  useEffect(() => {
    if (!settings.musicEnabled || settings.muted || settings.volume <= 0) return;
    const handleUnlock = () => {
      soundEngine.unlock();
      soundEngine.ensureGameplayMusicActive();
    };
    window.addEventListener('pointerdown', handleUnlock, { passive: true });
    window.addEventListener('keydown', handleUnlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, [settings.musicEnabled, settings.muted, settings.volume, levelNumber]);

  const isModalActive = Boolean(
    activeMysteryModal || npcExamOpen || victoryOpen || isPausedMenu || gameOverOpen
  );

  const activeBankId = getQuestionBankForLevel(
    levelNumber,
    profile.grade,
    profile.category
  ).bankId;

  useEffect(() => {
    modalPausedRef.current = isModalActive;
    victoryOpenRef.current = victoryOpen;
    gameOverOpenRef.current = gameOverOpen;
    isPausedMenuRef.current = isPausedMenu;
    npcExamOpenRef.current = npcExamOpen;
  }, [isModalActive, victoryOpen, gameOverOpen, isPausedMenu, npcExamOpen]);

  useEffect(() => {
    if (!activeMysteryModal && !npcExamOpen) {
      saveLiveQuizSession({
        accountId: profile.id,
        nickname: profile.nickname,
        grade: profile.grade,
        category: profile.category,
        levelNumber,
        bankId: activeBankId,
        mode: 'exploring',
        updatedAt: new Date().toISOString(),
      });
    }
  }, [
    profile.id,
    profile.nickname,
    profile.grade,
    profile.category,
    levelNumber,
    activeBankId,
    activeMysteryModal,
    npcExamOpen,
  ]);

  useEffect(() => {
    return () => {
      saveLiveQuizSession({
        accountId: profile.id,
        nickname: profile.nickname,
        grade: profile.grade,
        category: profile.category,
        levelNumber,
        bankId: activeBankId,
        mode: 'idle',
        updatedAt: new Date().toISOString(),
      });
    };
  }, [profile.id, profile.nickname, profile.grade, profile.category, levelNumber, activeBankId]);

  useEffect(() => {
    assignmentRef.current = assignment;
  }, [assignment]);

  const persistSnapshotFnRef = useRef<(() => void) | null>(null);

  const callbacksRef = useRef({
    onCollectCoin,
    onTrapCoinPenalty,
    onPersistLevelSnapshot,
    onFinishWorld2D,
    grade: profile.grade,
    category: profile.category,
    levelNumber,
  });

  useEffect(() => {
    callbacksRef.current = {
      onCollectCoin,
      onTrapCoinPenalty,
      onPersistLevelSnapshot,
      onFinishWorld2D,
      grade: profile.grade,
      category: profile.category,
      levelNumber,
    };
  }, [
    onCollectCoin,
    onTrapCoinPenalty,
    onPersistLevelSnapshot,
    onFinishWorld2D,
    profile.grade,
    profile.category,
    levelNumber,
  ]);

  const openNpcInteraction = useCallback((force = false) => {
    if (!force && (modalPausedRef.current || !nearNpcRef.current)) return;
    if (force && (victoryOpenRef.current || gameOverOpenRef.current || npcExamOpenRef.current)) return;
    soundEngine.playNpcTalk();
    keysRef.current = {};
    touchDirRef.current = 0;
    touchDescendRef.current = false;
    jumpHeldRef.current = false;
    playerInteractTimerRef.current = 0.6;
    npcReactionRef.current = 'talk';

    const exam = getNpcExamFromAssignment(
      callbacksRef.current.grade,
      callbacksRef.current.category,
      assignmentRef.current
    );
    setNpcExamData(exam);
    modalPausedRef.current = true;
    setNpcExamOpen(true);
  }, [levelConfig.npcName]);

  const handleRestartLevel = useCallback(() => {
    onReplayLevel();
    keysRef.current = {};
    touchDirRef.current = 0;
    touchDescendRef.current = false;
    jumpBufferRef.current = 0;
    jumpHeldRef.current = false;
    activeBuffRef.current = null;
    buffTimerRef.current = 0;
    grantedBuffsInRunRef.current = [];
    setActiveBuffHud(null);

    usedBlocksRef.current = new Set();
    collectedCoinsRef.current = new Set();
    gateUnlockedRef.current = false;
    npcAutoTriggeredZoneRef.current = false;
    npcExamPassedTriggerRef.current = false;
    nearNpcRef.current = false;
    npcReactionRef.current = 'idle';
    npcFailReactionTimerRef.current = 0;
    playerInteractTimerRef.current = 0;
    livesRef.current = MAX_LIVES;
    livesLostRef.current = 0;
    elapsedSecondsRef.current = 0;
    deathLockRef.current = false;
    lastSafePosRef.current = { x: levelConfig.playerStart.x, y: levelConfig.playerStart.y };
    victoryTriggeredRef.current = false;

    setLives(MAX_LIVES);
    setRunCoins(0);
    setRunXp(0);
    setProgressPct(0);
    setUsedBlocks([]);
    setNearNpc(false);
    setGateUnlocked(false);
    setIsPausedMenu(false);
    setPausePanel('main');
    setGameOverOpen(false);
    setActiveMysteryModal(null);
    setNpcExamOpen(false);
    setLevelDoneBannerOpen(false);
    setVictoryOpen(false);
    setVictorySummary(null);
    setVictoryBadges([]);
    setUnlockedNextLevel(false);
    setStatusBanner(
      'Level dimulai ulang! Seluruh Gold, nyawa, dan tantangan kembali siap.'
    );
    setRunKey((k) => k + 1);
  }, [onReplayLevel, levelConfig.playerStart.x, levelConfig.playerStart.y]);

  // Keyboard Listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      soundEngine.unlock();
      const code = e.code;
      if (code === 'Escape' || code === 'KeyP') {
        if (!activeMysteryModal && !npcExamOpen && !victoryOpen && !gameOverOpen) {
          e.preventDefault();
          setPausePanel('main');
          setIsPausedMenu((p) => !p);
        }
        return;
      }

      keysRef.current[code] = true;

      if ((code === 'Space' || code === 'KeyW' || code === 'ArrowUp') && !modalPausedRef.current) {
        e.preventDefault();
        if (!e.repeat) {
          jumpBufferRef.current = 0.12;
        }
        jumpHeldRef.current = true;
      }

      if (code === 'KeyE' && nearNpcRef.current && !modalPausedRef.current) {
        e.preventDefault();
        openNpcInteraction();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
      if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') {
        jumpHeldRef.current = false;
      }
    };

    const onBlur = () => {
      keysRef.current = {};
      touchDirRef.current = 0;
      touchDescendRef.current = false;
      jumpHeldRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [activeMysteryModal, npcExamOpen, victoryOpen, gameOverOpen, openNpcInteraction]);

  // Main 2D Canvas Simulation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const activeConfig = getLevelWorldConfig(callbacksRef.current.levelNumber);
    const {
      worldWidth: WORLD_WIDTH,
      logicalHeight: LOGICAL_HEIGHT,
      groundY: GROUND_Y,
      pitDeathY: PIT_DEATH_Y,
      npcPosition: NPC_POSITION,
      npcInteractTriggerX: NPC_INTERACT_TRIGGER_X,
      npcBarrierX: NPC_BARRIER_X,
      finishFlag: FINISH_FLAG,
      playerStart: PLAYER_START,
      staticPlatforms: STATIC_PLATFORMS,
    } = activeConfig;
    const boxSafeZones = computeBoxSafeZones(activeConfig);
    const isPlayerInBoxSafeZone = () =>
      Boolean(
        isRectInBoxSafeZone(
          player.x + 4,
          player.y + 4,
          player.w - 8,
          player.h - 6,
          boxSafeZones,
          0
        )
      );

    const coins = activeConfig.coins.map((c) => ({
      ...c,
      baseX: c.x,
      baseY: c.y,
      prevX: c.x,
      prevY: c.y,
      magnetPulled: false,
      collected: collectedCoinsRef.current.has(c.id),
    }));
    const mysteryBlocks = activeConfig.mysteryBlocks.map((mb) => ({
      ...mb,
      bounceY: 0,
      bounceVy: 0,
      used: usedBlocksRef.current.has(mb.id),
    }));
    const sortedMysteryBlocks = [...mysteryBlocks].sort((a, b) => a.x - b.x);
    const movingPlatforms = activeConfig.movingPlatforms.map((mp) => ({
      def: mp,
      x: mp.x,
      y: mp.y,
      w: mp.w,
      h: mp.h,
      dx: 0,
      dy: 0,
    }));
    const hazards = activeConfig.hazards.map((hz) => ({
      ...hz,
      baseX: hz.x,
      baseY: hz.y,
      dir: 1 as 1 | -1,
      boarMode: 'patrol' as 'idle' | 'patrol' | 'windup' | 'charge',
      salamanderMode: 'crawl' as SalamanderRenderState['mode'],
      scorpionMode: 'patrol' as MeteorScorpionRenderState['mode'],
      batMode: 'hover' as AlienBatRenderState['mode'],
      snakeMode: (hz.canBurrow ? 'burrowed' : 'patrol') as DesertSnakeRenderState['mode'],
      emergeProgress: hz.canBurrow ? 0 : 1,
      vultureMode: 'hover' as VultureRenderState['mode'],
      mummyMode: 'walk' as MummyRenderState['mode'],
      ghostMode: 'patrol' as GhostBrideRenderState['mode'],
      skullMode: 'patrol' as CursedSkullRenderState['mode'],
      foxMode: 'patrol' as SnowFoxRenderState['mode'],
      owlMode: 'hover' as SnowyOwlRenderState['mode'],
      tupaiMode: 'patrol' as TupaiRenderState['mode'],
      rubahMode: 'patrol' as RubahMerahRenderState['mode'],
      crowMode: 'hover' as GhostCrowRenderState['mode'],
      wolfMode: 'patrol' as GhostWolfRenderState['mode'],
      whiteGhostMode: 'hover' as WhiteGhostRenderState['mode'],
      whiteGhostChargeRatio: 0,
      phoenixMode: 'hover' as GoldenPhoenixRenderState['mode'],
      dragonMode: 'patrol' as FireDragonRenderState['mode'],
      dragonBreathProgress: 0,
      swoopTargetX: hz.x,
      swoopTargetY: hz.y,
      stateTimer: 0,
      chargeCooldown: 0,
      jumpOffsetY: 0,
      jumpVy: 0,
      jumpCooldown: 1.5,
      emergedRatio: hz.kind === 'acid_spike' || hz.kind === 'lava_geyser' ? (hz.timed ? 0 : 1) : 1,
      warningActive: false,
    }));

    const fragilePlatformsMap: Record<
      string,
      FragilePlatformRenderState & { timer: number; respawnTimer: number }
    > = {};
    const collapsingBridgesMap: Record<
      string,
      CollapsingBridgeRenderState & {
        crackTimer: number;
        snapTimer: number;
        standTimer: number;
        splashed: boolean;
      }
    > = {};
    STATIC_PLATFORMS.forEach((plat) => {
      if (plat.kind === 'fragile') {
        fragilePlatformsMap[plat.id] = {
          id: plat.id,
          x: plat.x,
          y: plat.y,
          w: plat.w,
          h: plat.h,
          status: 'intact',
          crackRatio: 0,
          fallOffsetY: 0,
          timer: 0.85,
          respawnTimer: 0,
        };
      } else if (plat.kind === 'collapsing_bridge') {
        collapsingBridgesMap[plat.id] = {
          id: plat.id,
          x: plat.x,
          y: plat.y,
          w: plat.w,
          h: plat.h,
          status: 'normal',
          crackRatio: 0,
          fallOffsetY: 0,
          fallVelY: 0,
          splitTilt: 0,
          crackTimer: 0.48,
          snapTimer: 0.16,
          standTimer: 0,
          splashed: false,
        };
      }
    });

    const arrowTrapsState = (activeConfig.arrowTraps || []).map((t) => ({
      ...t,
      phase: t.phase ?? 0,
      arrowSpeed: t.arrowSpeed ?? 360,
      maxRange: t.maxRange ?? 420,
      prevCyclePos: (t.phase ?? 0) % t.interval,
      warningProgress: 0,
    }));

    const volcanoesState = (activeConfig.volcanoes || []).map((v) => ({
      ...v,
      phase: v.phase ?? 0,
      rockCount: v.rockCount ?? 3,
      state: 'calm' as 'calm' | 'warning' | 'erupting',
      warningProgress: 0,
      eruptedThisCycle: false,
      prevCyclePos: (v.phase ?? 0) % v.cyclePeriod,
    }));

    const sandstormDef = activeConfig.sandstorm;
    const sandstormState = sandstormDef
      ? {
          def: sandstormDef,
          phase: 'idle' as SandstormPhase,
          timer: 0,
          wallX: sandstormDef.zoneMaxX + 140,
          wallWidth: 320,
          damageApplied: false,
          intensity: 0,
        }
      : null;

    const swingingAxesState = (activeConfig.swingingAxes || []).map((axe) => ({
      ...axe,
      phase: axe.phase ?? 0,
      angleRad: Math.sin(axe.phase ?? 0) * axe.maxAngleRad,
    }));

    // Level 7: Es Retak (Cracked Ice), Badai Salju (Blizzard)
    const CRACKED_ICE_DURATION = 1.45;
    const CRACKED_ICE_RESPAWN = 3.0;
    const crackedIceMap: Record<
      string,
      CrackedIceRenderState & {
        id: string;
        x: number;
        y: number;
        w: number;
        h: number;
        timer: number;
        respawnTimer: number;
        wasStanding: boolean;
      }
    > = {};
    STATIC_PLATFORMS.forEach((plat) => {
      if (plat.kind === 'cracked_ice') {
        crackedIceMap[plat.id] = {
          id: plat.id,
          x: plat.x,
          y: plat.y,
          w: plat.w,
          h: plat.h,
          state: 'intact',
          crackProgress: 0,
          respawnProgress: 0,
          timer: CRACKED_ICE_DURATION,
          respawnTimer: 0,
          wasStanding: false,
        };
      }
    });
    let standingCrackedIceId: string | null = null;

    const snowballSpawners = (activeConfig.rollingSnowballs || []).map((sp) => ({
      def: sp,
      timer: (sp.phase ?? 0) % sp.interval,
    }));
    const activeSnowballs: {
      x: number;
      y: number;
      despawnX: number;
      dir: -1 | 1;
      radius: number;
      speed: number;
      rotationRad: number;
    }[] = [];

    const blizzardDef = activeConfig.blizzard;
    const blizzardState = blizzardDef
      ? {
          def: blizzardDef,
          phase: 'calm' as BlizzardPhase,
          timer: blizzardDef.calmDuration * 0.55,
          inZone: false,
          inShelter: false,
        }
      : null;

    // Level 8: Akar Berduri (Thorny Roots) & Hujan Biji Ek (Acorn Rain)
    const thornyRootsState = (activeConfig.thornyRoots || []).map((rt) => ({
      def: rt,
      phase: 'calm' as ThornyRootPhase,
      timer: Math.max(0.4, rt.calmDuration - ((rt.phase ?? 0) % Math.max(0.5, rt.calmDuration))),
      emergedRatio: 0,
      warningProgress: 0,
      sweepOffsetX: 0,
      sweepTime: 0,
    }));

    const acornRainState = (activeConfig.acornRainZones || []).map((rz) => ({
      def: rz,
      phase: 'calm' as AcornRainPhase,
      timer: Math.max(0.6, rz.calmDuration - ((rz.phase ?? 0) % Math.max(0.6, rz.calmDuration))),
      warningProgress: 0,
      spawnedCount: 0,
      spawnSlotOrder: [] as number[],
    }));
    const fallingAcorns: {
      x: number;
      y: number;
      vy: number;
      rotationRad: number;
      spinSpeed: number;
    }[] = [];

    // Level 9: Zona Anomali Kabut (Fog Surge Zones)
    const fogAnomalyState = (activeConfig.fogAnomalyZones || []).map((fz) => ({
      def: fz,
      phase: 'calm' as FogAnomalyPhase,
      timer: Math.max(0.4, fz.calmDuration - ((fz.phase ?? 0) % Math.max(0.5, fz.calmDuration))),
      warningProgress: 0,
    }));

    // Level 10: Hujan Kristal (Crystal Rain) & Kepala Naga Penembak Bola Energi (Dragon Energy Heads)
    const crystalRainState = (activeConfig.crystalRainZones || []).map((rz) => ({
      def: rz,
      phase: 'calm' as CrystalRainPhase,
      timer: Math.max(0.25, rz.calmDuration - ((rz.phase ?? 0) % Math.max(0.3, rz.calmDuration))),
      warningProgress: 0,
      spawnedCount: 0,
      upcomingSlots: [] as number[],
      waveCount: 0,
    }));
    const fallingCrystals: {
      x: number;
      y: number;
      vy: number;
      targetGroundY: number;
      size: number;
      colorVariant: CrystalColorVariant;
      rotationRad: number;
    }[] = [];

    const dragonEnergyHeadsState = (activeConfig.dragonEnergyHeads || []).map((dh) => ({
      def: dh,
      phase: 'hidden' as DragonHeadPhase,
      timer: Math.max(0.3, dh.hiddenDuration - ((dh.phase ?? 0) % Math.max(0.3, dh.hiddenDuration))),
      dir: -1 as 1 | -1,
      emergeRatio: 0,
      chargeRatio: 0,
      firedThisCycle: false,
    }));

    const projectiles: {
      kind:
        | 'arrow'
        | 'acid_spit'
        | 'volcano_rock'
        | 'acorn'
        | 'phoenix_wind'
        | 'dragon_orb'
        | 'spectral_energy';
      x: number;
      y: number;
      vx: number;
      vy: number;
      dir: 1 | -1;
      dist: number;
      maxRange: number;
      gravity?: number;
      angleRad?: number;
    }[] = [];

    const particles: RenderParticle[] = [];
    const floatingLabels: FloatingLabel[] = [];

    const spawnParticles = (
      x: number,
      y: number,
      count: number,
      color: string,
      speed = 160,
      size = 4
    ) => {
      for (let i = 0; i < count; i += 1) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        const spd = speed * (0.45 + Math.random() * 0.7);
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 60,
          life: 0.45 + Math.random() * 0.25,
          maxLife: 0.7,
          size: size * (0.7 + Math.random() * 0.5),
          color,
        });
      }
    };

    const spawnLabel = (x: number, y: number, text: string, color: string) => {
      floatingLabels.push({
        x,
        y,
        vy: -48,
        life: 0.95,
        maxLife: 0.95,
        text,
        color,
      });
    };

    const player = {
      x: lastSafePosRef.current.x,
      y: lastSafePosRef.current.y - 2,
      vx: 0,
      vy: 0,
      w: PLAYER_W,
      h: PLAYER_H,
      facing: 1 as 1 | -1,
      grounded: false,
      coyoteTimer: 0,
      landTimer: 0,
      invulnTimer: 0,
      hurtTimer: 0,
      collectFlashTimer: 0,
      anim: 'idle' as PlayerAnimState,
      animPhase: 0,
      ridingPlatformId: null as string | null,
      pipeTrapClipY: undefined as number | undefined,
    };

    type FinishStage =
      | 'none'
      | 'npc_pass_react'
      | 'walk_past_flag'
      | 'flag_rising_walk_off'
      | 'level_done_banner';

    let cameraX = 0;
    let lockedCameraX: number | null = null;
    let simTime = 0;
    let flagSlideProgress = assignmentRef.current.flagRaised ? 1 : 0;
    let finishStage: FinishStage = 'none';
    let finishStageTimer = 0;
    let npcExclaimTimer = 0;
    const NPC_EXCLAIM_DURATION = 0.68;
    let npcFacing: -1 | 1 = -1;
    let npcExclaimProgress = 0;
    let pipeTrap: { pipeX: number; pipeY: number; pipeW: number; timer: number } | null = null;
    let standingCollapsingId: string | null = null;
    let respawnTimer = 0;
    const GHOST_EXPIRE_BLINK_DURATION = 0.88;
    let ghostExpireTimer = 0;
    let lastProgressReport = 0;
    let snapshotSaveCooldown = 0;
    let invulnImpactTimer = 0;
    let invulnImpactCooldown = 0;
    const speedTrail: HeroBuffTrailFrame[] = [];
    let speedTrailSampleTimer = 0;

    const persistSnapshotNow = (extra?: { gateOpened?: boolean; flagRaised?: boolean }) => {
      callbacksRef.current.onPersistLevelSnapshot({
        livesRemaining: livesRef.current,
        livesLost: livesLostRef.current,
        elapsedSeconds: Math.round(elapsedSecondsRef.current),
        collectedCoinIds: Array.from(collectedCoinsRef.current),
        lastSafePos: { ...lastSafePosRef.current },
        ...extra,
      });
    };
    persistSnapshotFnRef.current = () => persistSnapshotNow();

    const triggerLifeLoss = (reason: 'fall' | 'hazard' | 'trap_pipe') => {
      if (
        reason !== 'fall' &&
        (activeBuffRef.current === 'invincibility' ||
          activeBuffRef.current === 'ghost_mode' ||
          ghostExpireTimer > 0)
      ) {
        return;
      }
      if (
        deathLockRef.current ||
        respawnTimer > 0 ||
        player.invulnTimer > 0 ||
        player.hurtTimer > 0 ||
        victoryTriggeredRef.current ||
        gameOverOpenRef.current
      ) {
        return;
      }

      deathLockRef.current = true;
      ghostExpireTimer = 0;
      player.pipeTrapClipY = undefined;
      soundEngine.playHurt();

      // Penalti koin konsisten saat terkena Pipa Jebakan (kurangi hingga 2 koin run, NEVER wipe permanent Gold)
      let droppedCoinCount = 0;
      if (reason === 'trap_pipe' && collectedCoinsRef.current.size > 0) {
        const removedIds = Array.from(collectedCoinsRef.current).slice(-2);
        removedIds.forEach((cid) => {
          collectedCoinsRef.current.delete(cid);
          const coinObj = coins.find((c) => c.id === cid);
          if (coinObj) coinObj.collected = false;
        });
        droppedCoinCount = removedIds.length;
        setRunCoins(collectedCoinsRef.current.size);
        callbacksRef.current.onTrapCoinPenalty(removedIds);
      }

      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 16, '#F43F5E', 220, 5);
      spawnLabel(
        player.x + player.w / 2,
        player.y - 16,
        droppedCoinCount > 0 ? '-1 Nyawa · Harta terjatuh!' : '-1 Nyawa!',
        '#FCA5A5'
      );

      const nextLives = Math.max(0, livesRef.current - 1);
      livesRef.current = nextLives;
      livesLostRef.current += 1;
      setLives(nextLives);
      persistSnapshotNow();

      keysRef.current = {};
      touchDirRef.current = 0;
      jumpHeldRef.current = false;
      player.vx = 0;
      player.vy = 0;

      if (nextLives <= 0) {
        gameOverOpenRef.current = true;
        modalPausedRef.current = true;
        setStatusBanner('Nyawa habis! Silakan Ulangi Level atau kembali ke Peta Dunia.');
        setGameOverOpen(true);
      } else {
        // Animasi singkat sebelum kembali ke posisi aman terakhir (tanpa bendera checkpoint)
        respawnTimer = 0.45;
        player.hurtTimer = 0.45;
        player.grounded = false;
        player.ridingPlatformId = null;
        player.anim = 'hurt';
        const reasonLabel =
          reason === 'trap_pipe'
            ? 'Terjebak di Pipa Jebakan!'
            : reason === 'fall'
              ? activeConfig.theme === 'winter_snow'
                ? 'Terjatuh ke air es dingin!'
                : activeConfig.theme === 'meteor_storm'
                  ? 'Terjatuh ke kolam lava pijar!'
                  : activeConfig.theme === 'toxic_bridge'
                    ? 'Terjatuh ke lautan asam beracun!'
                    : activeConfig.theme === 'egypt_desert'
                      ? 'Terjatuh ke perairan oasis!'
                      : activeConfig.theme === 'blue_moon'
                        ? 'Terjatuh ke jurang kabut kutukan!'
                        : activeConfig.theme === 'autumn_forest'
                          ? 'Terjatuh ke sungai kabut musim gugur!'
                          : activeConfig.theme === 'fog_mystery'
                            ? 'Terjatuh ke sungai kabut malam!'
                            : 'Terjatuh ke jurang!'
              : 'Terkena rintangan!';
        setStatusBanner(
          `${reasonLabel} Kembali ke posisi aman terakhir (Sisa ${nextLives} nyawa)...`
        );
      }
    };

    const triggerShieldImpactBurst = (impactX: number, impactY: number) => {
      if (activeBuffRef.current !== 'invincibility' || invulnImpactCooldown > 0) return;
      invulnImpactTimer = 0.36;
      invulnImpactCooldown = 0.38;
      soundEngine.playBlockHit();
      spawnParticles(impactX, impactY, 12, '#FEF08A', 210, 4.5);
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 8, '#FACC15', 180, 4);
    };

    const rectsOverlap = (
      ax: number,
      ay: number,
      aw: number,
      ah: number,
      bx: number,
      by: number,
      bw: number,
      bh: number
    ) => ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;

    let lastTs = performance.now();
    let rafId = 0;
    let disposed = false;
    let lastBuffHudTenths = -1;

    const resizeCanvas = () => {
      const cw = container.clientWidth || window.innerWidth;
      const ch = container.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const step = (now: number) => {
      if (disposed) return;
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(rawDt, 0.04);

      const scale = canvas.height / LOGICAL_HEIGHT;
      const logicalViewWidth = canvas.width / scale;

      const activeGateBox =
        finishStage === 'none'
          ? sortedMysteryBlocks.find(
              (mb) =>
                !usedBlocksRef.current.has(mb.id) &&
                Math.max(
                  0,
                  Math.min(
                    WORLD_WIDTH - logicalViewWidth,
                    mb.x + mb.size / 2 - logicalViewWidth / 2
                  )
                ) +
                  logicalViewWidth -
                  player.w -
                  2 >=
                  player.x
            ) ?? null
          : null;
      const maxAllowedCamX =
        activeGateBox !== null
          ? Math.max(
              0,
              Math.min(
                WORLD_WIDTH - logicalViewWidth,
                activeGateBox.x + activeGateBox.size / 2 - logicalViewWidth / 2
              )
            )
          : Math.max(0, WORLD_WIDTH - logicalViewWidth);

      // Keep sky/clouds & animated world clock drifting continuously even during NPC dialogue & finish banner
      if (!isPausedMenuRef.current && !gameOverOpenRef.current) {
        simTime += dt;
      }

      if (!modalPausedRef.current) {
        if (
          !victoryTriggeredRef.current &&
          !gameOverOpenRef.current &&
          finishStage === 'none'
        ) {
          elapsedSecondsRef.current += dt;
          snapshotSaveCooldown += dt;
          if (snapshotSaveCooldown >= 5) {
            snapshotSaveCooldown = 0;
            persistSnapshotNow();
          }
        }

        // 1. Update Moving Platforms & track deltas
        movingPlatforms.forEach((mp) => {
          const prevX = mp.x;
          const prevY = mp.y;
          const t = (Math.sin(simTime * mp.def.speed + (mp.def.phase ?? 0)) + 1) * 0.5;
          if (mp.def.axis === 'x') {
            mp.x = mp.def.x + mp.def.range * t;
          } else {
            mp.y = mp.def.y + mp.def.range * t;
          }
          mp.dx = mp.x - prevX;
          mp.dy = mp.y - prevY;
        });

        // 1b. Update Dynamic / Attached / Magnetized Coins & track previous positions for swept collision
        const isMagnetActive =
          activeBuffRef.current === 'gold_magnet' &&
          finishStage === 'none' &&
          !deathLockRef.current &&
          respawnTimer <= 0;
        const magnetTargetX = player.x + player.w / 2;
        const magnetTargetY = player.y + player.h / 2;

        coins.forEach((c) => {
          c.prevX = c.x;
          c.prevY = c.y;
          if (c.collected || collectedCoinsRef.current.has(c.id)) return;

          if (isMagnetActive) {
            const dx = magnetTargetX - c.x;
            const dy = magnetTargetY - c.y;
            const dist = Math.hypot(dx, dy);
            if (dist <= 275 || c.magnetPulled) {
              if (!c.magnetPulled) {
                spawnParticles(c.x, c.y, 4, '#FACC15', 90, 3);
              }
              c.magnetPulled = true;
              const pullSpeed = 620;
              if (dist > 1) {
                const stepDist = Math.min(dist, pullSpeed * dt);
                c.x += (dx / dist) * stepDist;
                c.y += (dy / dist) * stepDist;
                if (Math.random() < 0.28) {
                  spawnParticles(c.x, c.y, 1, '#FEF08A', 45, 2.5);
                }
              }
              return;
            }
          }

          if (c.attachedPlatformId) {
            const mp = movingPlatforms.find((m) => m.def.id === c.attachedPlatformId);
            if (mp) {
              c.x = mp.x + (c.offsetX ?? mp.w / 2);
              c.y = mp.y + (c.offsetY ?? -42);
            }
          } else if (c.patrolMotion) {
            const osc =
              (Math.sin(simTime * c.patrolMotion.speed + (c.patrolMotion.phase ?? 0)) + 1) * 0.5;
            if (c.patrolMotion.axis === 'x') {
              c.x = c.baseX + c.patrolMotion.range * osc;
            } else {
              c.y = c.baseY + c.patrolMotion.range * osc;
            }
          }
        });

        const isDamageImmune =
          activeBuffRef.current === 'invincibility' ||
          activeBuffRef.current === 'ghost_mode' ||
          ghostExpireTimer > 0;
        const playerSafeNearBox = isPlayerInBoxSafeZone() || isDamageImmune;

        // 2. Update Hazards (Patrol Bots, Wild Boars, Toxic Salamanders, Acid Spikes, Hanging Spikes)
        hazards.forEach((hz) => {
          if (hz.kind === 'patrol_bot' && hz.patrolMinX !== undefined && hz.patrolMaxX !== undefined) {
            const spd = hz.speed ?? 95;
            hz.x += hz.dir * spd * dt;
            if (hz.x <= hz.patrolMinX) {
              hz.x = hz.patrolMinX;
              hz.dir = 1;
            } else if (hz.x + hz.w >= hz.patrolMaxX) {
              hz.x = hz.patrolMaxX - hz.w;
              hz.dir = -1;
            }
            keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false);
          } else if (
            hz.kind === 'wild_boar' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const boarCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 75;
            const distToPlayer = Math.abs(playerCenterX - boarCenterX);
            const playerInTerritory =
              player.x + player.w >= hz.patrolMinX - 35 && player.x <= hz.patrolMaxX + 35;

            if (hz.boarMode === 'windup') {
              if (playerSafeNearBox) {
                hz.boarMode = 'patrol';
              } else {
                hz.stateTimer -= dt;
                if (Math.random() < 0.35) {
                  spawnParticles(boarCenterX - hz.dir * 14, hz.y + hz.h - 2, 1, '#D97706', 45, 3);
                }
                if (hz.stateTimer <= 0) {
                  hz.boarMode = 'charge';
                  hz.stateTimer = 0.95;
                }
              }
            } else if (hz.boarMode === 'charge') {
              const cSpd = hz.chargeSpeed ?? 220;
              hz.x += hz.dir * cSpd * dt;
              hz.stateTimer -= dt;
              if (Math.random() < 0.4) {
                spawnParticles(boarCenterX - hz.dir * 18, hz.y + hz.h - 2, 1, '#B45309', 55, 3.5);
              }
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.boarMode = 'idle';
                hz.stateTimer = 0.55;
                hz.chargeCooldown = 1.6;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.boarMode = 'idle';
                hz.stateTimer = 0.55;
                hz.chargeCooldown = 1.6;
                hz.dir = -1;
              } else if (hz.stateTimer <= 0) {
                hz.boarMode = 'idle';
                hz.stateTimer = 0.45;
                hz.chargeCooldown = 1.5;
              }
            } else if (hz.boarMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.boarMode = 'patrol';
              }
            } else {
              // Patrol mode: check if player triggers charge windup
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                sameBand &&
                playerInTerritory &&
                distToPlayer <= 230 &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= boarCenterX ? 1 : -1;
                hz.boarMode = 'windup';
                hz.stateTimer = 0.45;
              } else {
                const spd = hz.speed ?? 92;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                  hz.boarMode = 'idle';
                  hz.stateTimer = 0.35;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                  hz.boarMode = 'idle';
                  hz.stateTimer = 0.35;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.boarMode = 'idle';
              hz.stateTimer = 0.35;
            }
          } else if (
            hz.kind === 'toxic_salamander' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            if (hz.jumpCooldown > 0) hz.jumpCooldown = Math.max(0, hz.jumpCooldown - dt);

            // Vertical jump arc if jumping
            if (hz.jumpOffsetY < 0 || hz.jumpVy !== 0) {
              hz.jumpVy += 1100 * dt;
              hz.jumpOffsetY += hz.jumpVy * dt;
              if (hz.jumpOffsetY >= 0) {
                hz.jumpOffsetY = 0;
                hz.jumpVy = 0;
                if (hz.salamanderMode === 'jump') {
                  hz.salamanderMode = 'crawl';
                }
              }
              hz.y = hz.baseY + hz.jumpOffsetY;
            }

            const salCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.baseY + hz.h)) < 85;
            const distToPlayer = Math.abs(playerCenterX - salCenterX);
            const playerInZone =
              player.x + player.w >= hz.patrolMinX - 95 && player.x <= hz.patrolMaxX + 95;

            if (hz.salamanderMode === 'windup') {
              if (playerSafeNearBox) {
                hz.salamanderMode = 'crawl';
              } else {
                hz.stateTimer -= dt;
                if (Math.random() < 0.3) {
                  spawnParticles(salCenterX + hz.dir * 20, hz.y + 18, 1, '#4ADE80', 45, 3);
                }
                if (hz.stateTimer <= 0) {
                  if (hz.canSpit && distToPlayer > 120 && distToPlayer <= 335) {
                    hz.salamanderMode = 'spit';
                    hz.stateTimer = 0.28;
                    projectiles.push({
                      kind: 'acid_spit',
                      x: salCenterX + hz.dir * 26,
                      y: hz.y + 18,
                      vx: hz.dir * 255,
                      vy: 0,
                      dir: hz.dir,
                      dist: 0,
                      maxRange: 360,
                    });
                    if (hz.x > cameraX - 120 && hz.x < cameraX + logicalViewWidth + 120) {
                      soundEngine.playAcidSplash();
                    }
                  } else {
                    hz.salamanderMode = 'lunge';
                    hz.stateTimer = 0.85;
                  }
                }
              }
            } else if (hz.salamanderMode === 'spit') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.salamanderMode = 'idle';
                hz.stateTimer = 0.55;
                hz.chargeCooldown = 2.0;
              }
            } else if (hz.salamanderMode === 'lunge') {
              const lSpd = hz.chargeSpeed ?? 215;
              hz.x += hz.dir * lSpd * dt;
              hz.stateTimer -= dt;
              if (Math.random() < 0.38) {
                spawnParticles(salCenterX - hz.dir * 20, hz.y + hz.h - 2, 1, '#22C55E', 55, 3.2);
              }
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.salamanderMode = 'idle';
                hz.stateTimer = 0.55;
                hz.chargeCooldown = 1.8;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.salamanderMode = 'idle';
                hz.stateTimer = 0.55;
                hz.chargeCooldown = 1.8;
                hz.dir = -1;
              } else if (hz.stateTimer <= 0) {
                hz.salamanderMode = 'idle';
                hz.stateTimer = 0.5;
                hz.chargeCooldown = 1.75;
              }
            } else if (hz.salamanderMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.salamanderMode = 'crawl';
              }
            } else {
              // Crawl or Jump patrol mode
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                hz.jumpOffsetY === 0 &&
                sameBand &&
                playerInZone &&
                distToPlayer <= 285 &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= salCenterX ? 1 : -1;
                hz.salamanderMode = 'windup';
                hz.stateTimer = 0.52;
              } else {
                const spd = hz.speed ?? 95;
                hz.x += hz.dir * spd * dt;
                if (hz.canJump && hz.jumpOffsetY === 0 && hz.jumpCooldown <= 0) {
                  hz.jumpVy = -335;
                  hz.salamanderMode = 'jump';
                  hz.jumpCooldown = 2.5 + (hz.id.length % 3) * 0.45;
                }
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                  if (hz.jumpOffsetY === 0) {
                    hz.salamanderMode = 'idle';
                    hz.stateTimer = 0.38;
                  }
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                  if (hz.jumpOffsetY === 0) {
                    hz.salamanderMode = 'idle';
                    hz.stateTimer = 0.38;
                  }
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false) && hz.jumpOffsetY === 0) {
              hz.salamanderMode = 'idle';
              hz.stateTimer = 0.38;
            }
          } else if (hz.kind === 'acid_spike') {
            if (!hz.timed) {
              hz.emergedRatio = 1;
              hz.warningActive = false;
            } else {
              const period = hz.period ?? 2.8;
              const tNorm = ((simTime + (hz.phase ?? 0)) % period) / period;
              if (tNorm < 0.38) {
                hz.emergedRatio = 0;
                hz.warningActive = tNorm >= 0.2;
              } else if (tNorm < 0.52) {
                hz.emergedRatio = (tNorm - 0.38) / 0.14;
                hz.warningActive = true;
              } else if (tNorm < 0.82) {
                hz.emergedRatio = 1;
                hz.warningActive = false;
              } else if (tNorm < 0.95) {
                hz.emergedRatio = Math.max(0, 1 - (tNorm - 0.82) / 0.13);
                hz.warningActive = false;
              } else {
                hz.emergedRatio = 0;
                hz.warningActive = false;
              }
            }
          } else if (hz.kind === 'hanging_spike') {
            if (hz.moveRangeY && hz.moveSpeed) {
              const osc = (Math.sin(simTime * hz.moveSpeed + (hz.phase ?? 0)) + 1) * 0.5;
              hz.y = hz.baseY + hz.moveRangeY * osc;
            }
          } else if (
            hz.kind === 'meteor_scorpion' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const scorpCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 85;
            const distToPlayer = Math.abs(playerCenterX - scorpCenterX);
            const attackRange = hz.attackRange ?? 200;
            const playerInTerritory =
              player.x + player.w >= hz.patrolMinX - 55 && player.x <= hz.patrolMaxX + 55;

            if (hz.scorpionMode === 'windup') {
              if (playerSafeNearBox) {
                hz.scorpionMode = 'patrol';
              } else {
                hz.stateTimer -= dt;
                if (Math.random() < 0.35) {
                  spawnParticles(scorpCenterX + hz.dir * 20, hz.y + 18, 1, '#F97316', 50, 3.2);
                }
                if (hz.stateTimer <= 0) {
                  hz.scorpionMode = 'attack';
                  hz.stateTimer = 0.78;
                }
              }
            } else if (hz.scorpionMode === 'attack') {
              const cSpd = hz.chargeSpeed ?? 215;
              hz.x += hz.dir * cSpd * dt;
              hz.stateTimer -= dt;
              if (Math.random() < 0.42) {
                spawnParticles(scorpCenterX - hz.dir * 16, hz.y + hz.h - 2, 1, '#EA580C', 55, 3.5);
              }
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.scorpionMode = 'idle';
                hz.stateTimer = 0.5;
                hz.chargeCooldown = 1.65;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.scorpionMode = 'idle';
                hz.stateTimer = 0.5;
                hz.chargeCooldown = 1.65;
                hz.dir = -1;
              } else if (hz.stateTimer <= 0) {
                hz.scorpionMode = 'idle';
                hz.stateTimer = 0.48;
                hz.chargeCooldown = 1.65;
              }
            } else if (hz.scorpionMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.scorpionMode = 'patrol';
              }
            } else {
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInTerritory &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= scorpCenterX ? 1 : -1;
                hz.scorpionMode = 'windup';
                hz.stateTimer = 0.46;
              } else {
                const spd = hz.speed ?? 98;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                  hz.scorpionMode = 'idle';
                  hz.stateTimer = 0.34;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                  hz.scorpionMode = 'idle';
                  hz.stateTimer = 0.34;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.scorpionMode = 'idle';
              hz.stateTimer = 0.34;
            }
          } else if (
            hz.kind === 'alien_bat' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const batCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const distX = Math.abs(playerCenterX - batCenterX);
            const flyAmp = hz.flyAmpY ?? 22;
            const flySpd = hz.flySpeed ?? 2.6;

            if (hz.batMode === 'windup') {
              if (playerSafeNearBox) {
                hz.batMode = 'return';
              } else {
                hz.stateTimer -= dt;
                hz.y = hz.baseY + Math.sin(simTime * 14) * 5;
                if (hz.stateTimer <= 0) {
                  const clampedX = Math.max(
                    hz.patrolMinX + 20,
                    Math.min(hz.patrolMaxX - hz.w - 20, playerCenterX - hz.w / 2)
                  );
                  const swoopBottom = Math.min(GROUND_Y - 50, Math.max(hz.baseY + 86, player.y + 12));
                  if (isPointInBoxSafeZone(clampedX + hz.w / 2, swoopBottom + hz.h / 2, boxSafeZones, 12)) {
                    hz.batMode = 'return';
                  } else {
                    hz.swoopTargetX = clampedX;
                    hz.swoopTargetY = swoopBottom;
                    hz.dir = clampedX >= hz.x ? 1 : -1;
                    hz.batMode = 'swoop';
                    hz.stateTimer = 0.72;
                  }
                }
              }
            } else if (hz.batMode === 'swoop') {
              if (playerSafeNearBox) {
                hz.batMode = 'return';
              } else {
                const dx = hz.swoopTargetX - hz.x;
                const dy = hz.swoopTargetY - hz.y;
                const d = Math.hypot(dx, dy) || 1;
                const spd = hz.swoopSpeed ?? 245;
                hz.x += (dx / d) * Math.min(d, spd * dt);
                hz.y += (dy / d) * Math.min(d, spd * dt);
                hz.stateTimer -= dt;
                if (d < 8 || hz.stateTimer <= 0) {
                  hz.batMode = 'return';
                }
              }
            } else if (hz.batMode === 'return') {
              const targetY = hz.baseY + Math.sin(simTime * flySpd) * flyAmp;
              const dy = targetY - hz.y;
              const climb = 165 * dt;
              if (Math.abs(dy) <= climb + 2) {
                hz.y = targetY;
                hz.batMode = 'hover';
                hz.chargeCooldown = 1.95;
              } else {
                hz.y += Math.sign(dy) * climb;
              }
            } else {
              const spd = hz.speed ?? 108;
              hz.x += hz.dir * spd * dt;
              hz.y = hz.baseY + Math.sin(simTime * flySpd + (hz.x * 0.02)) * flyAmp;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
              }
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                distX <= 190 &&
                player.x + player.w >= hz.patrolMinX - 40 &&
                player.x <= hz.patrolMaxX + 40 &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= batCenterX ? 1 : -1;
                hz.batMode = 'windup';
                hz.stateTimer = 0.44;
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true) && hz.batMode === 'swoop') {
              hz.batMode = 'return';
            }
          } else if (hz.kind === 'lava_geyser') {
            const period = hz.period ?? 3.6;
            const tNorm = ((simTime + (hz.phase ?? 0)) % period) / period;
            if (tNorm < 0.36) {
              hz.emergedRatio = 0;
              hz.warningActive = tNorm >= 0.16;
            } else if (tNorm < 0.5) {
              hz.emergedRatio = (tNorm - 0.36) / 0.14;
              hz.warningActive = true;
            } else if (tNorm < 0.78) {
              hz.emergedRatio = 1;
              hz.warningActive = false;
            } else if (tNorm < 0.9) {
              hz.emergedRatio = Math.max(0, 1 - (tNorm - 0.78) / 0.12);
              hz.warningActive = false;
            } else {
              hz.emergedRatio = 0;
              hz.warningActive = false;
            }
          } else if (
            hz.kind === 'desert_snake' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const snakeCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 85;
            const distToPlayer = Math.abs(playerCenterX - snakeCenterX);
            const attackRange = hz.attackRange ?? 180;
            const playerInZone =
              player.x + player.w >= hz.patrolMinX - 55 && player.x <= hz.patrolMaxX + 55;

            if (hz.snakeMode === 'burrowed') {
              hz.emergeProgress = 0;
              if (
                !playerSafeNearBox &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInZone &&
                distToPlayer <= 215
              ) {
                hz.dir = playerCenterX >= snakeCenterX ? 1 : -1;
                hz.snakeMode = 'emerging';
                hz.stateTimer = 0.42;
                spawnParticles(snakeCenterX, hz.y + hz.h - 4, 8, '#D97706', 110, 3.5);
              }
            } else if (hz.snakeMode === 'emerging') {
              hz.stateTimer -= dt;
              hz.emergeProgress = Math.min(1, Math.max(0, 1 - hz.stateTimer / 0.42));
              if (hz.stateTimer <= 0) {
                hz.emergeProgress = 1;
                hz.snakeMode = 'patrol';
                hz.chargeCooldown = 0.45;
              }
            } else if (hz.snakeMode === 'windup') {
              if (playerSafeNearBox) {
                hz.snakeMode = 'patrol';
              } else {
                hz.emergeProgress = 1;
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.snakeMode = 'bite';
                  hz.stateTimer = 0.46;
                }
              }
            } else if (hz.snakeMode === 'bite') {
              hz.emergeProgress = 1;
              const bSpd = hz.chargeSpeed ?? 210;
              hz.x += hz.dir * bSpd * dt;
              hz.stateTimer -= dt;
              if (Math.random() < 0.36) {
                spawnParticles(snakeCenterX - hz.dir * 16, hz.y + hz.h - 2, 1, '#CA8A04', 50, 3);
              }
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
                hz.snakeMode = 'patrol';
                hz.chargeCooldown = 1.65;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
                hz.snakeMode = 'patrol';
                hz.chargeCooldown = 1.65;
              } else if (hz.stateTimer <= 0) {
                hz.snakeMode = 'patrol';
                hz.chargeCooldown = 1.65;
              }
            } else {
              hz.emergeProgress = 1;
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInZone &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= snakeCenterX ? 1 : -1;
                hz.snakeMode = 'windup';
                hz.stateTimer = 0.42;
              } else if (hz.canBurrow && distToPlayer > 330 && hz.chargeCooldown <= 0) {
                hz.snakeMode = 'burrowed';
                hz.emergeProgress = 0;
              } else {
                const spd = hz.speed ?? 95;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.snakeMode = 'patrol';
            }
          } else if (
            hz.kind === 'vulture' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const vultureCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const distX = Math.abs(playerCenterX - vultureCenterX);
            const flyAmp = hz.flyAmpY ?? 22;
            const flySpd = hz.flySpeed ?? 2.6;

            if (hz.vultureMode === 'windup') {
              if (playerSafeNearBox) {
                hz.vultureMode = 'return';
              } else {
                hz.stateTimer -= dt;
                hz.y = hz.baseY + Math.sin(simTime * 15) * 5;
                if (hz.stateTimer <= 0) {
                  const clampedX = Math.max(
                    hz.patrolMinX + 20,
                    Math.min(hz.patrolMaxX - hz.w - 20, playerCenterX - hz.w / 2)
                  );
                  const swoopBottom = Math.min(GROUND_Y - 52, Math.max(hz.baseY + 86, player.y + 10));
                  if (isPointInBoxSafeZone(clampedX + hz.w / 2, swoopBottom + hz.h / 2, boxSafeZones, 12)) {
                    hz.vultureMode = 'return';
                  } else {
                    hz.swoopTargetX = clampedX;
                    hz.swoopTargetY = swoopBottom;
                    hz.dir = clampedX >= hz.x ? 1 : -1;
                    hz.vultureMode = 'swoop';
                    hz.stateTimer = 0.74;
                  }
                }
              }
            } else if (hz.vultureMode === 'swoop') {
              if (playerSafeNearBox) {
                hz.vultureMode = 'return';
              } else {
                const dx = hz.swoopTargetX - hz.x;
                const dy = hz.swoopTargetY - hz.y;
                const d = Math.hypot(dx, dy) || 1;
                const spd = hz.swoopSpeed ?? 238;
                hz.x += (dx / d) * Math.min(d, spd * dt);
                hz.y += (dy / d) * Math.min(d, spd * dt);
                hz.stateTimer -= dt;
                if (d < 8 || hz.stateTimer <= 0) {
                  hz.vultureMode = 'return';
                }
              }
            } else if (hz.vultureMode === 'return') {
              const targetY = hz.baseY + Math.sin(simTime * flySpd) * flyAmp;
              const dy = targetY - hz.y;
              const climb = 165 * dt;
              if (Math.abs(dy) <= climb + 2) {
                hz.y = targetY;
                hz.vultureMode = 'hover';
                hz.chargeCooldown = 2.0;
              } else {
                hz.y += Math.sign(dy) * climb;
              }
            } else {
              const spd = hz.speed ?? 108;
              hz.x += hz.dir * spd * dt;
              hz.y = hz.baseY + Math.sin(simTime * flySpd + hz.x * 0.02) * flyAmp;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
              }
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                distX <= 195 &&
                player.x + player.w >= hz.patrolMinX - 40 &&
                player.x <= hz.patrolMaxX + 40 &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= vultureCenterX ? 1 : -1;
                hz.vultureMode = 'windup';
                hz.stateTimer = 0.46;
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true) && hz.vultureMode === 'swoop') {
              hz.vultureMode = 'return';
            }
          } else if (
            hz.kind === 'mummy' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const mummyCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 85;
            const distToPlayer = Math.abs(playerCenterX - mummyCenterX);
            const attackRange = hz.attackRange ?? 145;
            const playerInZone =
              player.x + player.w >= hz.patrolMinX - 45 && player.x <= hz.patrolMaxX + 45;

            if (hz.mummyMode === 'windup') {
              if (playerSafeNearBox) {
                hz.mummyMode = 'walk';
              } else {
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.mummyMode = 'attack';
                  hz.stateTimer = 0.72;
                }
              }
            } else if (hz.mummyMode === 'attack') {
              const aSpd = hz.chargeSpeed ?? 82;
              hz.x += hz.dir * aSpd * dt;
              hz.stateTimer -= dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
                hz.mummyMode = 'idle';
                hz.stateTimer = 0.6;
                hz.chargeCooldown = 1.85;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
                hz.mummyMode = 'idle';
                hz.stateTimer = 0.6;
                hz.chargeCooldown = 1.85;
              } else if (hz.stateTimer <= 0) {
                hz.mummyMode = 'idle';
                hz.stateTimer = 0.55;
                hz.chargeCooldown = 1.85;
              }
            } else if (hz.mummyMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.mummyMode = 'walk';
              }
            } else {
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInZone &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= mummyCenterX ? 1 : -1;
                hz.mummyMode = 'windup';
                hz.stateTimer = 0.58;
              } else {
                const spd = hz.speed ?? 44;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                  hz.mummyMode = 'idle';
                  hz.stateTimer = 0.45;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                  hz.mummyMode = 'idle';
                  hz.stateTimer = 0.45;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.mummyMode = 'idle';
              hz.stateTimer = 0.45;
            }
          } else if (
            hz.kind === 'ghost_bride' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const brideCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 95;
            const distToPlayer = Math.abs(playerCenterX - brideCenterX);
            const attackRange = hz.attackRange ?? 180;
            const playerInZone =
              player.x + player.w >= hz.patrolMinX - 45 && player.x <= hz.patrolMaxX + 45;

            if (hz.ghostMode === 'windup') {
              if (playerSafeNearBox) {
                hz.ghostMode = 'patrol';
              } else {
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.ghostMode = 'lunge';
                  hz.stateTimer = 0.54;
                }
              }
            } else if (hz.ghostMode === 'lunge') {
              const lSpd = hz.chargeSpeed ?? 195;
              hz.x += hz.dir * lSpd * dt;
              hz.stateTimer -= dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
                hz.ghostMode = 'idle';
                hz.stateTimer = 0.45;
                hz.chargeCooldown = 1.6;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
                hz.ghostMode = 'idle';
                hz.stateTimer = 0.45;
                hz.chargeCooldown = 1.6;
              } else if (hz.stateTimer <= 0) {
                hz.ghostMode = 'idle';
                hz.stateTimer = 0.42;
                hz.chargeCooldown = 1.6;
              }
            } else if (hz.ghostMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.ghostMode = 'patrol';
              }
            } else {
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInZone &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= brideCenterX ? 1 : -1;
                hz.ghostMode = 'windup';
                hz.stateTimer = 0.44;
              } else {
                const spd = hz.speed ?? 88;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.ghostMode = 'idle';
              hz.stateTimer = 0.42;
            }
          } else if (
            hz.kind === 'cursed_skull' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const skullCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 95;
            const distToPlayer = Math.abs(playerCenterX - skullCenterX);
            const attackRange = hz.attackRange ?? 185;
            const playerInZone =
              player.x + player.w >= hz.patrolMinX - 45 && player.x <= hz.patrolMaxX + 45;

            if (hz.skullMode === 'windup') {
              if (playerSafeNearBox) {
                hz.skullMode = 'patrol';
              } else {
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.skullMode = 'charge';
                  hz.stateTimer = 0.5;
                }
              }
            } else if (hz.skullMode === 'charge') {
              const cSpd = hz.chargeSpeed ?? 215;
              hz.x += hz.dir * cSpd * dt;
              hz.stateTimer -= dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
                hz.skullMode = 'idle';
                hz.stateTimer = 0.4;
                hz.chargeCooldown = 1.5;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
                hz.skullMode = 'idle';
                hz.stateTimer = 0.4;
                hz.chargeCooldown = 1.5;
              } else if (hz.stateTimer <= 0) {
                hz.skullMode = 'idle';
                hz.stateTimer = 0.38;
                hz.chargeCooldown = 1.5;
              }
            } else if (hz.skullMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.skullMode = 'patrol';
              }
            } else {
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInZone &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= skullCenterX ? 1 : -1;
                hz.skullMode = 'windup';
                hz.stateTimer = 0.38;
              } else {
                const spd = hz.speed ?? 96;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.skullMode = 'idle';
              hz.stateTimer = 0.38;
            }
          } else if (
            hz.kind === 'snow_fox' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const foxCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 85;
            const distToPlayer = Math.abs(playerCenterX - foxCenterX);
            const attackRange = hz.attackRange ?? 240;
            const playerInZone =
              player.x + player.w >= hz.patrolMinX - 40 && player.x <= hz.patrolMaxX + 40;

            if (hz.foxMode === 'windup') {
              if (playerSafeNearBox) {
                hz.foxMode = 'patrol';
              } else {
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.foxMode = 'lunge';
                  hz.stateTimer = 0.65;
                }
              }
            } else if (hz.foxMode === 'lunge') {
              const cSpd = hz.chargeSpeed ?? 235;
              hz.x += hz.dir * cSpd * dt;
              hz.stateTimer -= dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
                hz.foxMode = 'patrol';
                hz.chargeCooldown = 1.35;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
                hz.foxMode = 'patrol';
                hz.chargeCooldown = 1.35;
              } else if (hz.stateTimer <= 0) {
                hz.foxMode = 'patrol';
                hz.chargeCooldown = 1.35;
              }
            } else {
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                sameBand &&
                playerInZone &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= foxCenterX ? 1 : -1;
                hz.foxMode = 'windup';
                hz.stateTimer = 0.3;
              } else {
                const spd = hz.speed ?? 102;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false)) {
              hz.foxMode = 'patrol';
            }
          } else if (
            hz.kind === 'snowy_owl' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const owlCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const distToPlayer = Math.abs(playerCenterX - owlCenterX);
            const attackRange = hz.attackRange ?? 185;
            const flyAmp = hz.flyAmpY ?? 22;
            const flySpd = hz.flySpeed ?? 2.3;

            if (hz.owlMode === 'windup') {
              if (playerSafeNearBox) {
                hz.owlMode = 'recover';
              } else {
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.owlMode = 'swoop';
                  hz.stateTimer = 0.68;
                }
              }
            } else if (hz.owlMode === 'swoop') {
              if (playerSafeNearBox) {
                hz.owlMode = 'recover';
              } else {
                const sSpd = hz.swoopSpeed ?? 235;
                const targetX = hz.swoopTargetX - hz.w / 2;
                const targetY = hz.swoopTargetY;
                const dx = targetX - hz.x;
                const dy = targetY - hz.y;
                const dist = Math.hypot(dx, dy) || 1;
                hz.x += (dx / dist) * sSpd * dt;
                hz.y += (dy / dist) * sSpd * dt;
                hz.dir = dx >= 0 ? 1 : -1;
                hz.stateTimer -= dt;
                if (dist < 14 || hz.stateTimer <= 0) {
                  hz.owlMode = 'recover';
                }
              }
            } else if (hz.owlMode === 'recover') {
              const targetY = hz.baseY;
              const dy = targetY - hz.y;
              hz.y += Math.sign(dy) * Math.min(Math.abs(dy), 165 * dt);
              if (Math.abs(dy) < 4) {
                hz.y = targetY;
                hz.owlMode = 'hover';
                hz.chargeCooldown = 1.65;
              }
            } else {
              hz.y = hz.baseY + Math.sin(simTime * flySpd + (hz.phase ?? 0)) * flyAmp;
              const spd = hz.speed ?? 105;
              hz.x += hz.dir * spd * dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
              }

              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                distToPlayer <= attackRange &&
                player.y + player.h > hz.baseY + 20 &&
                player.y < GROUND_Y &&
                hz.chargeCooldown <= 0
              ) {
                const swoopX = playerCenterX;
                const swoopY = Math.min(GROUND_Y - hz.h - 14, player.y + 8);
                if (!isPointInBoxSafeZone(swoopX, swoopY + hz.h / 2, boxSafeZones, 12)) {
                  hz.swoopTargetX = swoopX;
                  hz.swoopTargetY = swoopY;
                  hz.dir = playerCenterX >= owlCenterX ? 1 : -1;
                  hz.owlMode = 'windup';
                  hz.stateTimer = 0.34;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true) && hz.owlMode === 'swoop') {
              hz.owlMode = 'recover';
            }
          } else if (
            hz.kind === 'tupai' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const tupaiCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const distToPlayer = Math.abs(playerCenterX - tupaiCenterX);
            const attackRange = hz.attackRange ?? 340;
            const verticalNear = Math.abs(player.y + player.h - (hz.y + hz.h)) < 175;

            if (hz.tupaiMode === 'windup') {
              if (playerSafeNearBox) {
                hz.tupaiMode = 'idle';
                hz.stateTimer = 0.25;
              } else {
                hz.stateTimer -= dt;
                hz.dir = playerCenterX >= tupaiCenterX ? 1 : -1;
                if (hz.stateTimer <= 0) {
                  hz.tupaiMode = 'throw';
                  hz.stateTimer = 0.28;
                  const startX = tupaiCenterX + hz.dir * 14;
                  const startY = hz.y + 10;
                  const targetX = playerCenterX;
                  const targetY = player.y + player.h * 0.45;
                  const dx = targetX - startX;
                  const dy = targetY - startY;
                  const flightT = Math.max(0.42, Math.min(0.95, Math.hypot(dx, dy) / 290));
                  const gAcorn = 220;
                  const vx = dx / flightT;
                  const vy = (dy - 0.5 * gAcorn * flightT * flightT) / flightT;
                  projectiles.push({
                    kind: 'acorn',
                    x: startX,
                    y: startY,
                    vx,
                    vy,
                    dir: hz.dir,
                    dist: 0,
                    maxRange: 480,
                    gravity: gAcorn,
                  });
                  if (hz.x > cameraX - 140 && hz.x < cameraX + logicalViewWidth + 140) {
                    soundEngine.playArrowShoot();
                  }
                }
              }
            } else if (hz.tupaiMode === 'throw') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.tupaiMode = 'idle';
                hz.stateTimer = 0.4;
                hz.chargeCooldown = 2.35;
              }
            } else if (hz.tupaiMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.tupaiMode = 'patrol';
              }
            } else {
              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                verticalNear &&
                distToPlayer <= attackRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= tupaiCenterX ? 1 : -1;
                hz.tupaiMode = 'windup';
                hz.stateTimer = 0.42;
              } else {
                const spd = hz.speed ?? 52;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                }
              }
            }
            keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false);
          } else if (
            hz.kind === 'rubah_merah' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.rubahMode === 'idle') {
              hz.stateTimer -= dt;
              if (hz.stateTimer <= 0) {
                hz.rubahMode = 'patrol';
              }
            } else {
              const spd = hz.speed ?? 100;
              hz.x += hz.dir * spd * dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
                hz.rubahMode = 'idle';
                hz.stateTimer = 0.35;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
                hz.rubahMode = 'idle';
                hz.stateTimer = 0.35;
              }
            }
            keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false);
          } else if (
            hz.kind === 'ghost_crow' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const crowCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const distToPlayer = Math.abs(playerCenterX - crowCenterX);
            const attackRange = hz.attackRange ?? 185;
            const flyAmp = hz.flyAmpY ?? 20;
            const flySpd = hz.flySpeed ?? 2.4;

            if (hz.crowMode === 'windup') {
              if (playerSafeNearBox) {
                hz.crowMode = 'return';
              } else {
                hz.stateTimer -= dt;
                if (hz.stateTimer <= 0) {
                  hz.crowMode = 'swoop';
                  hz.stateTimer = 0.65;
                }
              }
            } else if (hz.crowMode === 'swoop') {
              if (playerSafeNearBox) {
                hz.crowMode = 'return';
              } else {
                const sSpd = hz.swoopSpeed ?? 230;
                const targetX = hz.swoopTargetX - hz.w / 2;
                const targetY = hz.swoopTargetY;
                const dx = targetX - hz.x;
                const dy = targetY - hz.y;
                const dist = Math.hypot(dx, dy) || 1;
                hz.x += (dx / dist) * sSpd * dt;
                hz.y += (dy / dist) * sSpd * dt;
                hz.dir = dx >= 0 ? 1 : -1;
                hz.stateTimer -= dt;
                if (dist < 14 || hz.stateTimer <= 0) {
                  hz.crowMode = 'return';
                }
              }
            } else if (hz.crowMode === 'return') {
              const targetY = hz.baseY;
              const dy = targetY - hz.y;
              hz.y += Math.sign(dy) * Math.min(Math.abs(dy), 160 * dt);
              if (Math.abs(dy) < 4) {
                hz.y = targetY;
                hz.crowMode = 'hover';
                hz.chargeCooldown = 1.75;
              }
            } else {
              hz.y = hz.baseY + Math.sin(simTime * flySpd + (hz.phase ?? 0)) * flyAmp;
              const spd = hz.speed ?? 108;
              hz.x += hz.dir * spd * dt;
              if (hz.x <= hz.patrolMinX) {
                hz.x = hz.patrolMinX;
                hz.dir = 1;
              } else if (hz.x + hz.w >= hz.patrolMaxX) {
                hz.x = hz.patrolMaxX - hz.w;
                hz.dir = -1;
              }

              if (
                !playerSafeNearBox &&
                player.hurtTimer <= 0 &&
                player.invulnTimer <= 0 &&
                !deathLockRef.current &&
                respawnTimer <= 0 &&
                finishStage === 'none' &&
                distToPlayer <= attackRange &&
                player.y + player.h > hz.baseY + 20 &&
                player.y < GROUND_Y &&
                hz.chargeCooldown <= 0
              ) {
                const swoopX = playerCenterX;
                const swoopY = Math.min(GROUND_Y - hz.h - 14, player.y + 8);
                if (!isPointInBoxSafeZone(swoopX, swoopY + hz.h / 2, boxSafeZones, 12)) {
                  hz.swoopTargetX = swoopX;
                  hz.swoopTargetY = swoopY;
                  hz.dir = playerCenterX >= crowCenterX ? 1 : -1;
                  hz.crowMode = 'windup';
                  hz.stateTimer = 0.36;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true) && hz.crowMode === 'swoop') {
              hz.crowMode = 'return';
            }
          } else if (
            hz.kind === 'ghost_wolf' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            if (hz.chargeCooldown > 0) hz.chargeCooldown = Math.max(0, hz.chargeCooldown - dt);
            const wolfCenterX = hz.x + hz.w / 2;
            const playerCenterX = player.x + player.w / 2;
            const chaseMinX = hz.chaseMinX ?? hz.patrolMinX;
            const chaseMaxX = hz.chaseMaxX ?? hz.patrolMaxX;
            const detectRange = hz.attackRange ?? 250;
            const sameBand = Math.abs(player.y + player.h - (hz.y + hz.h)) < 110;
            const distToPlayer = Math.abs(playerCenterX - wolfCenterX);
            const playerInChaseZone =
              player.x + player.w >= chaseMinX - 35 && player.x <= chaseMaxX + 35;
            const playerActive =
              !playerSafeNearBox &&
              player.hurtTimer <= 0 &&
              player.invulnTimer <= 0 &&
              !deathLockRef.current &&
              respawnTimer <= 0 &&
              finishStage === 'none';

            if (hz.wolfMode === 'windup') {
              if (playerSafeNearBox) {
                hz.wolfMode = 'patrol';
              } else {
                hz.dir = playerCenterX >= wolfCenterX ? 1 : -1;
                hz.stateTimer -= dt;
                if (Math.random() < 0.35) {
                  spawnParticles(wolfCenterX - hz.dir * 12, hz.y + hz.h - 2, 1, '#38BDF8', 50, 3);
                }
                if (hz.stateTimer <= 0) {
                  hz.wolfMode = 'chase';
                  hz.stateTimer = 2.4;
                }
              }
            } else if (hz.wolfMode === 'chase') {
              hz.stateTimer -= dt;
              const diffX = playerCenterX - wolfCenterX;
              if (Math.abs(diffX) > 6) {
                hz.dir = diffX >= 0 ? 1 : -1;
              }
              const chaseSpd = hz.chargeSpeed ?? 210;
              hz.x += hz.dir * chaseSpd * dt;
              if (hz.x <= chaseMinX) {
                hz.x = chaseMinX;
              } else if (hz.x + hz.w >= chaseMaxX) {
                hz.x = chaseMaxX - hz.w;
              }
              if (Math.random() < 0.3) {
                spawnParticles(wolfCenterX - hz.dir * 16, hz.y + hz.h - 2, 1, '#7DD3FC', 45, 2.8);
              }

              const outOfRange =
                !playerActive ||
                !sameBand ||
                !playerInChaseZone ||
                distToPlayer > detectRange + 85 ||
                hz.stateTimer <= 0;
              if (outOfRange) {
                if (hz.x < hz.patrolMinX || hz.x + hz.w > hz.patrolMaxX) {
                  hz.wolfMode = 'return';
                } else {
                  hz.wolfMode = 'idle';
                  hz.stateTimer = 0.35;
                  hz.chargeCooldown = 0.85;
                }
              }
            } else if (hz.wolfMode === 'return') {
              const spd = hz.speed ?? 102;
              if (hz.x < hz.patrolMinX) {
                hz.dir = 1;
                hz.x = Math.min(hz.patrolMinX, hz.x + spd * dt);
              } else if (hz.x + hz.w > hz.patrolMaxX) {
                hz.dir = -1;
                hz.x = Math.max(hz.patrolMaxX - hz.w, hz.x - spd * dt);
              }
              if (hz.x >= hz.patrolMinX && hz.x + hz.w <= hz.patrolMaxX) {
                hz.wolfMode = 'patrol';
                hz.chargeCooldown = 0.75;
              } else if (
                playerActive &&
                sameBand &&
                playerInChaseZone &&
                distToPlayer <= detectRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= wolfCenterX ? 1 : -1;
                hz.wolfMode = 'windup';
                hz.stateTimer = 0.22;
              }
            } else if (hz.wolfMode === 'idle') {
              hz.stateTimer -= dt;
              if (
                playerActive &&
                sameBand &&
                playerInChaseZone &&
                distToPlayer <= detectRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= wolfCenterX ? 1 : -1;
                hz.wolfMode = 'windup';
                hz.stateTimer = 0.22;
              } else if (hz.stateTimer <= 0) {
                hz.wolfMode = 'patrol';
              }
            } else {
              if (
                playerActive &&
                sameBand &&
                playerInChaseZone &&
                distToPlayer <= detectRange &&
                hz.chargeCooldown <= 0
              ) {
                hz.dir = playerCenterX >= wolfCenterX ? 1 : -1;
                hz.wolfMode = 'windup';
                hz.stateTimer = 0.22;
              } else {
                const spd = hz.speed ?? 102;
                hz.x += hz.dir * spd * dt;
                if (hz.x <= hz.patrolMinX) {
                  hz.x = hz.patrolMinX;
                  hz.dir = 1;
                  hz.wolfMode = 'idle';
                  hz.stateTimer = 0.28;
                } else if (hz.x + hz.w >= hz.patrolMaxX) {
                  hz.x = hz.patrolMaxX - hz.w;
                  hz.dir = -1;
                  hz.wolfMode = 'idle';
                  hz.stateTimer = 0.28;
                }
              }
            }
            if (keepHazardOutsideBoxSafeZones(hz, boxSafeZones, false) && hz.wolfMode === 'chase') {
              hz.wolfMode = 'return';
            }
          } else if (hz.kind === 'white_ghost') {
            // Hantu hanya bergerak ke kiri dan kanan secara berulang tanpa gerak naik-turun, cahaya pengisian, maupun serangan
            const minX = hz.patrolMinX ?? hz.baseX - 80;
            const maxX = hz.patrolMaxX ?? hz.baseX + 80;
            const spd = hz.speed ?? 76;
            hz.whiteGhostMode = 'hover';
            hz.whiteGhostChargeRatio = 0;
            hz.stateTimer = 0;
            hz.chargeCooldown = 0;
            hz.y = hz.baseY;
            hz.x += hz.dir * spd * dt;
            if (hz.x <= minX) {
              hz.x = minX;
              hz.dir = 1;
            } else if (hz.x + hz.w >= maxX) {
              hz.x = maxX - hz.w;
              hz.dir = -1;
            }
            keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true);
          } else if (
            hz.kind === 'golden_phoenix' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            // Phoenix hanya bergerak ke kiri dan kanan secara berulang tanpa kemampuan menyerang
            const spd = hz.speed ?? 80;
            hz.phoenixMode = 'hover';
            hz.stateTimer = 0;
            hz.chargeCooldown = 0;
            hz.y = hz.baseY;
            hz.x += hz.dir * spd * dt;
            if (hz.x <= hz.patrolMinX) {
              hz.x = hz.patrolMinX;
              hz.dir = 1;
            } else if (hz.x + hz.w >= hz.patrolMaxX) {
              hz.x = hz.patrolMaxX - hz.w;
              hz.dir = -1;
            }
            keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true);
          } else if (
            hz.kind === 'fire_dragon' &&
            hz.patrolMinX !== undefined &&
            hz.patrolMaxX !== undefined
          ) {
            // Naga hanya bergerak ke kiri dan kanan secara berulang tanpa kemampuan menyerang
            const spd = hz.speed ?? 76;
            hz.dragonMode = 'patrol';
            hz.dragonBreathProgress = 0;
            hz.stateTimer = 0;
            hz.chargeCooldown = 0;
            hz.y = hz.baseY;
            hz.x += hz.dir * spd * dt;
            if (hz.x <= hz.patrolMinX) {
              hz.x = hz.patrolMinX;
              hz.dir = 1;
            } else if (hz.x + hz.w >= hz.patrolMaxX) {
              hz.x = hz.patrolMaxX - hz.w;
              hz.dir = -1;
            }
            keepHazardOutsideBoxSafeZones(hz, boxSafeZones, true);
          }
        });

        // 2a2. Update Level 6 Swinging Iron Axes (Kampak Ayun)
        swingingAxesState.forEach((axe) => {
          axe.angleRad = Math.sin(simTime * axe.speed + axe.phase) * axe.maxAngleRad;
        });

        // 2a3. Update Level 7 Cracked Ice Platforms (Es Retak)
        Object.values(crackedIceMap).forEach((ice) => {
          if (ice.state === 'broken') {
            ice.respawnTimer = Math.max(0, ice.respawnTimer - dt);
            ice.respawnProgress = 1 - ice.respawnTimer / CRACKED_ICE_RESPAWN;
            if (ice.respawnTimer <= 0) {
              ice.state = 'intact';
              ice.crackProgress = 0;
              ice.respawnProgress = 0;
              ice.timer = CRACKED_ICE_DURATION;
              ice.wasStanding = false;
              spawnParticles(ice.x + ice.w / 2, ice.y + ice.h / 2, 8, '#BAE6FD', 90, 3);
            }
            return;
          }

          const isStandingHere = standingCrackedIceId === ice.id;
          if (isStandingHere) {
            if (!ice.wasStanding && ice.state === 'intact') {
              ice.state = 'cracking';
              soundEngine.playIceCrack();
              setStatusBanner('Es mulai retak! Segera melompat sebelum pecah!');
            }
            ice.wasStanding = true;
            ice.timer = Math.max(0, ice.timer - dt);
            ice.crackProgress = Math.min(1, Math.max(0, 1 - ice.timer / CRACKED_ICE_DURATION));

            if (ice.crackProgress >= 0.52 && ice.state !== 'critical') {
              ice.state = 'critical';
              soundEngine.playIceCrack();
              spawnParticles(ice.x + ice.w / 2, ice.y + ice.h, 6, '#E0F2FE', 110, 3.5);
            } else if (Math.random() < 0.25) {
              spawnParticles(ice.x + Math.random() * ice.w, ice.y + ice.h, 1, '#BAE6FD', 40, 2.5);
            }

            if (ice.timer <= 0) {
              ice.state = 'broken';
              ice.respawnTimer = CRACKED_ICE_RESPAWN;
              ice.respawnProgress = 0;
              ice.wasStanding = false;
              soundEngine.playIceShatter();
              spawnParticles(ice.x + ice.w / 2, ice.y + ice.h / 2, 16, '#E0F2FE', 180, 4.5);
              setStatusBanner('Es pecah! Awas jatuh ke air dingin!');
            }
          } else {
            ice.wasStanding = false;
          }
        });

        // 2a4. Update Level 7 Rolling Snowballs (Bola Salju Menggelinding)
        snowballSpawners.forEach((sp) => {
          sp.timer += dt;
          if (sp.timer >= sp.def.interval) {
            sp.timer -= sp.def.interval;
            activeSnowballs.push({
              x: sp.def.spawnX,
              y: sp.def.spawnY,
              despawnX: sp.def.despawnX,
              dir: sp.def.dir,
              radius: sp.def.radius,
              speed: sp.def.speed,
              rotationRad: 0,
            });
          }
        });
        for (let i = activeSnowballs.length - 1; i >= 0; i -= 1) {
          const sb = activeSnowballs[i];
          sb.x += sb.dir * sb.speed * dt;
          sb.rotationRad += (sb.dir * sb.speed * dt) / Math.max(8, sb.radius);
          if ((sb.dir < 0 && sb.x < sb.despawnX) || (sb.dir > 0 && sb.x > sb.despawnX)) {
            activeSnowballs.splice(i, 1);
          }
        }

        // 2a5. Update Level 7 Periodic Blizzard (Badai Salju)
        if (blizzardState) {
          const bDef = blizzardState.def;
          const pCx = player.x + player.w / 2;
          const pCy = player.y + player.h / 2;
          blizzardState.inZone = pCx >= bDef.zoneMinX && pCx <= bDef.zoneMaxX;
          blizzardState.inShelter = bDef.shelters.some(
            (sh) => pCx >= sh.x + 6 && pCx <= sh.x + sh.w - 6 && pCy >= sh.y && player.y + player.h <= sh.y + sh.h + 8
          );

          blizzardState.timer = Math.max(0, blizzardState.timer - dt);
          if (blizzardState.phase === 'calm' && blizzardState.timer <= 0) {
            blizzardState.phase = 'warning';
            blizzardState.timer = bDef.warningDuration;
            if (blizzardState.inZone) {
              soundEngine.playSandstormWarning();
              setStatusBanner('Peringatan! Badai Salju segera menerjang — cari Shelter Salju!');
            }
          } else if (blizzardState.phase === 'warning' && blizzardState.timer <= 0) {
            blizzardState.phase = 'active';
            blizzardState.timer = bDef.activeDuration;
            if (blizzardState.inZone) {
              soundEngine.playSandstormGust();
              setStatusBanner('Badai Salju menerjang! Tahan arah maju atau masuk ke Shelter Salju!');
            }
          } else if (blizzardState.phase === 'active') {
            if (blizzardState.inZone && !blizzardState.inShelter && Math.random() < 0.35) {
              spawnParticles(
                player.x + player.w + 45,
                player.y + Math.random() * player.h,
                1,
                '#E0F2FE',
                220,
                3
              );
            }
            if (blizzardState.timer <= 0) {
              blizzardState.phase = 'fade';
              blizzardState.timer = bDef.fadeDuration;
            }
          } else if (blizzardState.phase === 'fade' && blizzardState.timer <= 0) {
            blizzardState.phase = 'calm';
            blizzardState.timer = bDef.calmDuration;
            if (blizzardState.inZone) {
              setStatusBanner('Badai salju mereda sementara. Lanjutkan perjalanan!');
            }
          }
        }

        // 2a6. Update Level 8 Obstacle A: Akar Berduri (Thorny Roots)
        thornyRootsState.forEach((rt) => {
          rt.timer = Math.max(0, rt.timer - dt);
          if (rt.phase === 'calm') {
            rt.emergedRatio = 0;
            rt.warningProgress = 0;
            rt.sweepOffsetX = 0;
            if (rt.timer <= 0) {
              rt.phase = 'warning';
              rt.timer = rt.def.warningDuration;
            }
          } else if (rt.phase === 'warning') {
            rt.emergedRatio = 0;
            rt.warningProgress = Math.min(
              1,
              1 - rt.timer / Math.max(0.1, rt.def.warningDuration)
            );
            if (Math.random() < 0.22) {
              spawnParticles(
                rt.def.x + Math.random() * (rt.def.w + rt.def.sweepRangeX),
                rt.def.y - 3,
                1,
                '#78350F',
                50,
                3
              );
            }
            if (rt.timer <= 0) {
              rt.phase = 'emerging';
              rt.timer = rt.def.emergeDuration;
              rt.warningProgress = 0;
              rt.sweepOffsetX = 0;
              rt.sweepTime = 0;
              spawnParticles(rt.def.x + rt.def.w / 2, rt.def.y - 4, 8, '#78350F', 120, 4);
            }
          } else if (rt.phase === 'emerging') {
            rt.emergedRatio = Math.min(
              1,
              1 - rt.timer / Math.max(0.08, rt.def.emergeDuration)
            );
            if (rt.timer <= 0) {
              rt.phase = 'active';
              rt.emergedRatio = 1;
              rt.timer = rt.def.activeDuration;
              rt.sweepTime = 0;
            }
          } else if (rt.phase === 'active') {
            rt.emergedRatio = 1;
            rt.sweepTime += dt;
            const osc =
              0.5 - 0.5 * Math.cos((rt.sweepTime / Math.max(0.6, rt.def.activeDuration)) * Math.PI * 2);
            rt.sweepOffsetX = osc * rt.def.sweepRangeX;
            if (Math.random() < 0.3) {
              spawnParticles(
                rt.def.x + rt.sweepOffsetX + rt.def.w / 2,
                rt.def.y - 2,
                1,
                '#92400E',
                65,
                3
              );
            }
            if (rt.timer <= 0) {
              rt.phase = 'retracting';
              rt.timer = rt.def.retractDuration;
            }
          } else if (rt.phase === 'retracting') {
            rt.emergedRatio = Math.max(
              0,
              rt.timer / Math.max(0.08, rt.def.retractDuration)
            );
            if (rt.timer <= 0) {
              rt.phase = 'calm';
              rt.emergedRatio = 0;
              rt.sweepOffsetX = 0;
              rt.timer = rt.def.calmDuration;
            }
          }
        });

        // 2a7. Update Level 8 Obstacle B: Hujan Biji Ek (Periodic Acorn Rain Waves)
        acornRainState.forEach((rz) => {
          rz.timer = Math.max(0, rz.timer - dt);
          if (rz.phase === 'calm') {
            rz.warningProgress = 0;
            if (rz.timer <= 0) {
              rz.phase = 'warning';
              rz.timer = rz.def.warningDuration;
            }
          } else if (rz.phase === 'warning') {
            rz.warningProgress = Math.min(
              1,
              1 - rz.timer / Math.max(0.1, rz.def.warningDuration)
            );
            if (rz.timer <= 0) {
              rz.phase = 'active';
              rz.timer = rz.def.activeDuration;
              rz.spawnedCount = 0;
              // Build varied horizontal drop slots across the zone
              const slots: number[] = [];
              const count = Math.max(2, rz.def.acornCount);
              for (let i = 0; i < count; i += 1) {
                const frac = (i + 0.5) / count;
                slots.push(
                  rz.def.zoneMinX +
                    20 +
                    frac * Math.max(20, rz.def.zoneMaxX - rz.def.zoneMinX - 40) +
                    ((i % 2 === 0 ? 1 : -1) * 14)
                );
              }
              // Interleave slots cleanly so adjacent acorns don't drop identically
              rz.spawnSlotOrder = slots.filter((_, idx) => idx % 2 === 0).concat(
                slots.filter((_, idx) => idx % 2 === 1)
              );
            }
          } else if (rz.phase === 'active') {
            const elapsed = rz.def.activeDuration - rz.timer;
            const total = rz.spawnSlotOrder.length;
            const targetCount = Math.min(
              total,
              Math.floor((elapsed / Math.max(0.2, rz.def.activeDuration * 0.85)) * total) + 1
            );
            while (rz.spawnedCount < targetCount) {
              const dropX = rz.spawnSlotOrder[rz.spawnedCount];
              rz.spawnedCount += 1;
              fallingAcorns.push({
                x: dropX,
                y: -16,
                vy: rz.def.fallSpeed + (rz.spawnedCount % 3) * 24,
                rotationRad: Math.random() * Math.PI,
                spinSpeed: (rz.spawnedCount % 2 === 0 ? 1 : -1) * 6.5,
              });
            }
            if (rz.timer <= 0) {
              rz.phase = 'calm';
              rz.timer = rz.def.calmDuration;
            }
          }
        });

        for (let i = fallingAcorns.length - 1; i >= 0; i -= 1) {
          const ac = fallingAcorns[i];
          ac.y += ac.vy * dt;
          ac.rotationRad += ac.spinSpeed * dt;
          if (ac.y >= GROUND_Y - 6) {
            spawnParticles(ac.x, GROUND_Y - 6, 5, '#B45309', 110, 3);
            fallingAcorns.splice(i, 1);
            continue;
          }
          if (isPointInBoxSafeZone(ac.x, ac.y, boxSafeZones, 8)) {
            spawnParticles(ac.x, ac.y, 4, '#F59E0B', 80, 2.5);
            fallingAcorns.splice(i, 1);
            continue;
          }
          if (
            !playerSafeNearBox &&
            finishStage === 'none' &&
            npcExclaimTimer <= 0 &&
            !deathLockRef.current &&
            respawnTimer <= 0 &&
            player.invulnTimer <= 0 &&
            player.hurtTimer <= 0
          ) {
            if (
              rectsOverlap(
                player.x + 6,
                player.y + 6,
                player.w - 12,
                player.h - 10,
                ac.x - 7,
                ac.y - 8,
                14,
                16
              )
            ) {
              spawnParticles(ac.x, ac.y, 10, '#F59E0B', 150, 4);
              fallingAcorns.splice(i, 1);
              triggerLifeLoss('hazard');
            }
          }
        }

        // 2a7b. Update Level 9 Special Obstacle: Zona Anomali Kabut (Fog Surge Zones)
        fogAnomalyState.forEach((fz) => {
          fz.timer = Math.max(0, fz.timer - dt);
          const insideZoneX =
            player.x + player.w > fz.def.zoneMinX + 6 && player.x < fz.def.zoneMaxX - 6;
          if (fz.phase === 'calm') {
            fz.warningProgress = 0;
            if (fz.timer <= 0) {
              fz.phase = 'warning';
              fz.timer = fz.def.warningDuration;
              if (insideZoneX) {
                setStatusBanner(
                  'Peringatan Zona Anomali Kabut! Naik ke platform batu atau keluar sebelum gelombang aktif.'
                );
              }
            }
          } else if (fz.phase === 'warning') {
            fz.warningProgress = Math.min(
              1,
              1 - fz.timer / Math.max(0.1, fz.def.warningDuration)
            );
            if (
              Math.random() < 0.25 &&
              fz.def.zoneMaxX > cameraX - 80 &&
              fz.def.zoneMinX < cameraX + logicalViewWidth + 80
            ) {
              const rx =
                fz.def.zoneMinX +
                16 +
                Math.random() * Math.max(20, fz.def.zoneMaxX - fz.def.zoneMinX - 32);
              spawnParticles(rx, fz.def.groundY - 4, 1, '#2DD4BF', 55, 3);
            }
            if (fz.timer <= 0) {
              fz.phase = 'active';
              fz.timer = fz.def.activeDuration;
              fz.warningProgress = 1;
            }
          } else if (fz.phase === 'active') {
            if (
              Math.random() < 0.45 &&
              fz.def.zoneMaxX > cameraX - 80 &&
              fz.def.zoneMinX < cameraX + logicalViewWidth + 80
            ) {
              const rx =
                fz.def.zoneMinX +
                14 +
                Math.random() * Math.max(20, fz.def.zoneMaxX - fz.def.zoneMinX - 28);
              spawnParticles(
                rx,
                fz.def.safeCeilingY +
                  12 +
                  Math.random() * Math.max(10, fz.def.groundY - fz.def.safeCeilingY - 18),
                1,
                Math.random() < 0.5 ? '#5EEAD4' : '#C084FC',
                75,
                3
              );
            }
            if (
              !playerSafeNearBox &&
              finishStage === 'none' &&
              npcExclaimTimer <= 0 &&
              !deathLockRef.current &&
              respawnTimer <= 0 &&
              player.invulnTimer <= 0 &&
              player.hurtTimer <= 0 &&
              insideZoneX &&
              player.y + player.h > fz.def.safeCeilingY + 8
            ) {
              spawnParticles(
                player.x + player.w / 2,
                player.y + player.h / 2,
                12,
                '#A855F7',
                165,
                4
              );
              triggerLifeLoss('hazard');
            }
            if (fz.timer <= 0) {
              fz.phase = 'calm';
              fz.timer = fz.def.calmDuration;
              fz.warningProgress = 0;
            }
          }
        });

        // 2a8. Update Level 10 Obstacle 1: Hujan Kristal (Crystal Rain)
        crystalRainState.forEach((rz) => {
          rz.timer = Math.max(0, rz.timer - dt);
          if (rz.phase === 'calm') {
            rz.warningProgress = 0;
            if (rz.timer <= 0) {
              rz.phase = 'warning';
              rz.timer = rz.def.warningDuration;
              const count = Math.max(3, rz.def.crystalCount);
              const span = Math.max(40, rz.def.zoneMaxX - rz.def.zoneMinX - 44);
              const shift = ((rz.waveCount % 3) - 1) * 14;
              const slots: number[] = [];
              for (let i = 0; i < count; i += 1) {
                const frac = (i + 0.5) / count;
                const rawX = rz.def.zoneMinX + 22 + frac * span + shift * (i % 2 === 0 ? 1 : -1);
                slots.push(
                  Math.max(rz.def.zoneMinX + 18, Math.min(rz.def.zoneMaxX - 18, rawX))
                );
              }
              // Staggered order so crystals fall one-by-one across varied spots
              rz.upcomingSlots = slots
                .filter((_, idx) => idx % 2 === 0)
                .concat(slots.filter((_, idx) => idx % 2 === 1));
            }
          } else if (rz.phase === 'warning') {
            rz.warningProgress = Math.min(
              1,
              1 - rz.timer / Math.max(0.1, rz.def.warningDuration)
            );
            if (
              rz.upcomingSlots.length > 0 &&
              rz.def.zoneMaxX > cameraX - 80 &&
              rz.def.zoneMinX < cameraX + logicalViewWidth + 80 &&
              Math.random() < 0.28
            ) {
              const sx = rz.upcomingSlots[Math.floor(Math.random() * rz.upcomingSlots.length)];
              spawnParticles(sx, 20, 1, Math.random() < 0.5 ? '#22D3EE' : '#C084FC', 65, 3);
            }
            if (rz.timer <= 0) {
              rz.phase = 'active';
              rz.timer = rz.def.activeDuration;
              rz.spawnedCount = 0;
            }
          } else if (rz.phase === 'active') {
            const elapsed = rz.def.activeDuration - rz.timer;
            const total = rz.upcomingSlots.length;
            const targetCount = Math.min(
              total,
              Math.floor((elapsed / Math.max(0.25, rz.def.activeDuration * 0.8)) * total) + 1
            );
            const variants: CrystalColorVariant[] = ['blue', 'cyan', 'purple'];
            while (rz.spawnedCount < targetCount) {
              const dropX = rz.upcomingSlots[rz.spawnedCount];
              const variant = variants[(rz.spawnedCount + rz.waveCount) % variants.length];
              rz.spawnedCount += 1;
              fallingCrystals.push({
                x: dropX,
                y: -18,
                vy: rz.def.fallSpeed + (rz.spawnedCount % 3) * 18,
                targetGroundY: rz.def.groundY,
                size: 0.96 + (rz.spawnedCount % 2) * 0.14,
                colorVariant: variant,
                rotationRad: ((rz.spawnedCount % 3) - 1) * 0.08,
              });
              if (dropX > cameraX - 120 && dropX < cameraX + logicalViewWidth + 120) {
                soundEngine.playCrystalFall();
              }
            }
            if (rz.timer <= 0) {
              rz.phase = 'calm';
              rz.timer = rz.def.calmDuration;
              rz.warningProgress = 0;
              rz.upcomingSlots = [];
              rz.waveCount += 1;
            }
          }
        });

        for (let i = fallingCrystals.length - 1; i >= 0; i -= 1) {
          const cr = fallingCrystals[i];
          cr.y += cr.vy * dt;
          if (Math.random() < 0.25) {
            const trailColor =
              cr.colorVariant === 'blue'
                ? '#60A5FA'
                : cr.colorVariant === 'cyan'
                  ? '#22D3EE'
                  : '#C084FC';
            spawnParticles(cr.x, cr.y - 10, 1, trailColor, 45, 2.5);
          }
          if (cr.y >= cr.targetGroundY - 6) {
            const burstColor =
              cr.colorVariant === 'blue'
                ? '#60A5FA'
                : cr.colorVariant === 'cyan'
                  ? '#22D3EE'
                  : '#C084FC';
            spawnParticles(cr.x, cr.targetGroundY - 6, 8, burstColor, 145, 3.5);
            fallingCrystals.splice(i, 1);
            continue;
          }
          if (isPointInBoxSafeZone(cr.x, cr.y, boxSafeZones, 8)) {
            spawnParticles(cr.x, cr.y, 6, '#38BDF8', 110, 3);
            fallingCrystals.splice(i, 1);
            continue;
          }
          if (
            !playerSafeNearBox &&
            finishStage === 'none' &&
            npcExclaimTimer <= 0 &&
            !deathLockRef.current &&
            respawnTimer <= 0 &&
            player.invulnTimer <= 0 &&
            player.hurtTimer <= 0
          ) {
            if (
              rectsOverlap(
                player.x + 6,
                player.y + 6,
                player.w - 12,
                player.h - 10,
                cr.x - 9,
                cr.y - 14,
                18,
                28
              )
            ) {
              spawnParticles(cr.x, cr.y, 12, '#38BDF8', 180, 4);
              fallingCrystals.splice(i, 1);
              triggerLifeLoss('hazard');
            }
          }
        }

        // 2a9. Update Level 10 Obstacle 2: Kepala Naga Penembak Bola Energi (Dragon Energy Heads)
        dragonEnergyHeadsState.forEach((dh) => {
          dh.timer = Math.max(0, dh.timer - dt);
          const pCx = player.x + player.w / 2;
          const pCy = player.y + player.h / 2;
          const nearHead = Math.abs(pCx - dh.def.x) <= 560;
          if (dh.phase === 'hidden') {
            dh.emergeRatio = 0;
            dh.chargeRatio = 0;
            dh.firedThisCycle = false;
            if (dh.timer <= 0 && nearHead && !playerSafeNearBox) {
              dh.phase = 'emerging';
              dh.timer = dh.def.emergeDuration;
              dh.dir = pCx >= dh.def.x ? 1 : -1;
            }
          } else if (dh.phase === 'emerging') {
            dh.emergeRatio = Math.min(
              1,
              1 - dh.timer / Math.max(0.1, dh.def.emergeDuration)
            );
            dh.dir = pCx >= dh.def.x ? 1 : -1;
            if (dh.timer <= 0) {
              dh.phase = 'charging';
              dh.timer = dh.def.chargeDuration;
              dh.emergeRatio = 1;
              dh.chargeRatio = 0;
            }
          } else if (dh.phase === 'charging') {
            if (playerSafeNearBox) {
              dh.phase = 'submerging';
              dh.timer = dh.def.submergeDuration;
              dh.chargeRatio = 0;
            } else {
              dh.emergeRatio = 1;
              dh.chargeRatio = Math.min(
                1,
                1 - dh.timer / Math.max(0.1, dh.def.chargeDuration)
              );
              dh.dir = pCx >= dh.def.x ? 1 : -1;
              if (
                dh.def.x > cameraX - 180 &&
                dh.def.x < cameraX + logicalViewWidth + 180 &&
                Math.random() < 0.35
              ) {
                spawnParticles(
                  dh.def.x + dh.dir * 32,
                  dh.def.emergeY - 13,
                  1,
                  Math.random() < 0.5 ? '#22D3EE' : '#A855F7',
                  70,
                  3
                );
              }
              if (dh.timer <= 0) {
                const orbX = dh.def.x + dh.dir * 34;
                const orbY = dh.def.emergeY - 13;
                const rawAng = Math.atan2(pCy - orbY, pCx - orbX);
                let vx = Math.cos(rawAng) * dh.def.orbSpeed;
                let vy = Math.sin(rawAng) * dh.def.orbSpeed;
                // Prevent aiming steeply into the bottom pit if player is below head level
                if (vy > dh.def.orbSpeed * 0.25) {
                  vy = dh.def.orbSpeed * 0.15;
                  const horizSign = pCx >= orbX ? 1 : -1;
                  vx = horizSign * Math.sqrt(Math.max(1, dh.def.orbSpeed * dh.def.orbSpeed - vy * vy));
                }
                projectiles.push({
                  kind: 'dragon_orb',
                  x: orbX,
                  y: orbY,
                  vx,
                  vy,
                  dir: vx >= 0 ? 1 : -1,
                  dist: 0,
                  maxRange: dh.def.maxRange ?? 460,
                });
                spawnParticles(orbX, orbY, 12, '#38BDF8', 180, 4);
                if (dh.def.x > cameraX - 220 && dh.def.x < cameraX + logicalViewWidth + 220) {
                  soundEngine.playDragonOrb();
                }
                dh.phase = 'firing';
                dh.timer = 0.28;
                dh.chargeRatio = 1;
                dh.firedThisCycle = true;
              }
            }
          } else if (dh.phase === 'firing') {
            dh.emergeRatio = 1;
            dh.chargeRatio = 1;
            if (dh.timer <= 0) {
              dh.phase = 'submerging';
              dh.timer = dh.def.submergeDuration;
              dh.chargeRatio = 0;
            }
          } else if (dh.phase === 'submerging') {
            dh.emergeRatio = Math.max(
              0,
              dh.timer / Math.max(0.1, dh.def.submergeDuration)
            );
            if (dh.timer <= 0) {
              dh.phase = 'hidden';
              dh.timer = dh.def.hiddenDuration;
              dh.emergeRatio = 0;
              dh.chargeRatio = 0;
            }
          }
        });

        // 2b. Update Fragile Wood Platforms (Level 2)
        Object.values(fragilePlatformsMap).forEach((fp) => {
          if (fp.status === 'cracking') {
            fp.timer -= dt;
            fp.crackRatio = Math.min(1, Math.max(0, 1 - fp.timer / 0.85));
            if (Math.random() < 0.25) {
              spawnParticles(fp.x + Math.random() * fp.w, fp.y + fp.h, 1, '#B45309', 45, 3);
            }
            if (fp.timer <= 0) {
              fp.status = 'collapsed';
              fp.respawnTimer = 2.8;
              fp.fallOffsetY = 2;
              soundEngine.playBlockHit();
              spawnParticles(fp.x + fp.w / 2, fp.y + fp.h / 2, 10, '#92400E', 140, 4);
            }
          } else if (fp.status === 'collapsed') {
            fp.fallOffsetY += 260 * dt;
            fp.respawnTimer -= dt;
            if (fp.respawnTimer <= 0) {
              fp.status = 'intact';
              fp.timer = 0.85;
              fp.crackRatio = 0;
              fp.fallOffsetY = 0;
              spawnParticles(fp.x + fp.w / 2, fp.y + fp.h / 2, 8, '#FDE047', 90, 3);
            }
          }
        });

        // 2c. Update Sequential Collapsing Bridge Segments (Level 3)
        Object.values(collapsingBridgesMap).forEach((seg) => {
          if (seg.status === 'normal') {
            if (standingCollapsingId === seg.id) {
              seg.standTimer += dt;
            } else {
              seg.standTimer = 0;
            }

            // Collapse sequentially AFTER player crosses midpoint of this plank (or lingers on it), NEVER ahead of player
            const passedPlank =
              finishStage === 'none' &&
              respawnTimer <= 0 &&
              !deathLockRef.current &&
              player.x > seg.x + seg.w * 0.54 &&
              player.x < seg.x + seg.w + 150 &&
              Math.abs(player.y + player.h - seg.y) < 120;

            if (passedPlank || seg.standTimer >= 0.72) {
              seg.status = 'cracking';
              seg.crackTimer = 0.48;
              seg.crackRatio = 0.1;
              if (seg.x > cameraX - 100 && seg.x < cameraX + logicalViewWidth + 100) {
                soundEngine.playWoodCrack();
              }
            }
          } else if (seg.status === 'cracking') {
            seg.crackTimer -= dt;
            seg.crackRatio = Math.min(1, Math.max(0, 1 - seg.crackTimer / 0.48));
            if (Math.random() < 0.32) {
              spawnParticles(seg.x + Math.random() * seg.w, seg.y + seg.h, 1, '#92400E', 45, 3);
            }
            if (seg.crackTimer <= 0) {
              seg.status = 'collapsing';
              seg.snapTimer = 0.14;
              if (seg.x > cameraX - 100 && seg.x < cameraX + logicalViewWidth + 100) {
                soundEngine.playWoodCrack();
              }
              spawnParticles(seg.x + seg.w / 2, seg.y + 8, 8, '#78350F', 135, 3.5);
            }
          } else if (seg.status === 'collapsing') {
            seg.snapTimer -= dt;
            seg.splitTilt = Math.min(0.42, seg.splitTilt + dt * 2.8);
            seg.fallOffsetY += 95 * dt;
            if (seg.snapTimer <= 0) {
              seg.status = 'fallen';
              seg.fallVelY = 140;
            }
          } else if (seg.status === 'fallen') {
            seg.fallVelY = Math.min(540, seg.fallVelY + 950 * dt);
            seg.fallOffsetY += seg.fallVelY * dt;
            seg.splitTilt = Math.min(0.75, seg.splitTilt + dt * 1.6);
            if (!seg.splashed && seg.y + seg.fallOffsetY >= GROUND_Y + 26) {
              seg.splashed = true;
              spawnParticles(seg.x + seg.w / 2, GROUND_Y + 28, 7, '#4ADE80', 110, 3.5);
            }
          }
        });

        // 2d. Update Arrow Traps & Active Projectiles (Level 3)
        arrowTrapsState.forEach((trap) => {
          const cyclePos = (simTime + trap.phase) % trap.interval;
          const warnWindow = 0.68;
          trap.warningProgress =
            cyclePos >= trap.interval - warnWindow
              ? Math.min(1, (cyclePos - (trap.interval - warnWindow)) / warnWindow)
              : 0;
          if (cyclePos < trap.prevCyclePos) {
            projectiles.push({
              kind: 'arrow',
              x: trap.x + trap.dir * 18,
              y: trap.y,
              vx: trap.dir * trap.arrowSpeed,
              vy: 0,
              dir: trap.dir,
              dist: 0,
              maxRange: trap.maxRange,
            });
            if (trap.x > cameraX - 160 && trap.x < cameraX + logicalViewWidth + 160) {
              soundEngine.playArrowShoot();
            }
          }
          trap.prevCyclePos = cyclePos;
        });

        // 2d2. Update Erupting Volcanoes (Level 4)
        volcanoesState.forEach((v) => {
          const cyclePos = (simTime + v.phase) % v.cyclePeriod;
          if (cyclePos < v.prevCyclePos) {
            v.eruptedThisCycle = false;
          }
          v.prevCyclePos = cyclePos;
          const tNorm = cyclePos / v.cyclePeriod;

          if (tNorm < 0.44) {
            v.state = 'calm';
            v.warningProgress = 0;
          } else if (tNorm < 0.7) {
            v.state = 'warning';
            v.warningProgress = Math.min(1, (tNorm - 0.44) / 0.26);
          } else if (tNorm < 0.9) {
            v.state = 'erupting';
            v.warningProgress = 0;
            if (!v.eruptedThisCycle) {
              v.eruptedThisCycle = true;
              const craterX = v.x + v.w / 2;
              const craterY = v.y - v.h + 4;
              const gRock = 960;
              for (let r = 0; r < v.rockCount; r += 1) {
                const frac = (r + 0.5) / v.rockCount;
                const targetX =
                  v.targetZoneMinX + frac * (v.targetZoneMaxX - v.targetZoneMinX);
                const flightT = 1.05 + r * 0.14;
                const vx = (targetX - craterX) / flightT;
                const vy = (GROUND_Y - 12 - craterY - 0.5 * gRock * flightT * flightT) / flightT;
                projectiles.push({
                  kind: 'volcano_rock',
                  x: craterX,
                  y: craterY,
                  vx,
                  vy,
                  dir: vx >= 0 ? 1 : -1,
                  dist: 0,
                  maxRange: 1400,
                  gravity: gRock,
                });
              }
              spawnParticles(craterX, craterY - 6, 16, '#F97316', 200, 4.5);
              spawnParticles(craterX, craterY - 10, 10, '#FEF08A', 175, 3.5);
              if (craterX > cameraX - 240 && craterX < cameraX + logicalViewWidth + 240) {
                soundEngine.playVolcanoErupt();
              }
            }
          } else {
            v.state = 'calm';
            v.warningProgress = 0;
          }
        });

        for (let i = projectiles.length - 1; i >= 0; i -= 1) {
          const p = projectiles[i];
          if (p.gravity) {
            p.vy += p.gravity * dt;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.dist +=
            p.kind === 'phoenix_wind' || p.kind === 'spectral_energy' || p.kind === 'dragon_orb'
              ? Math.hypot(p.vx, p.vy) * dt
              : Math.abs(p.vx) * dt;
          if (p.kind === 'dragon_orb' && Math.random() < 0.45) {
            spawnParticles(
              p.x,
              p.y,
              1,
              Math.random() < 0.5 ? '#22D3EE' : '#A855F7',
              60,
              2.8
            );
          } else if (p.kind === 'phoenix_wind' && Math.random() < 0.35) {
            spawnParticles(
              p.x,
              p.y,
              1,
              Math.random() < 0.5 ? '#FACC15' : '#FB923C',
              55,
              2.6
            );
          } else if (p.kind === 'spectral_energy' && Math.random() < 0.5) {
            spawnParticles(
              p.x,
              p.y,
              1,
              Math.random() < 0.5 ? '#A855F7' : '#818CF8',
              48,
              2.6
            );
          }
          if ((p.kind === 'volcano_rock' || p.kind === 'acorn') && p.y >= GROUND_Y - 8) {
            spawnParticles(
              p.x,
              GROUND_Y - 6,
              p.kind === 'acorn' ? 6 : 10,
              p.kind === 'acorn' ? '#B45309' : '#F97316',
              150,
              4
            );
            projectiles.splice(i, 1);
            continue;
          }
          if (isPointInBoxSafeZone(p.x, p.y, boxSafeZones, 8)) {
            spawnParticles(
              p.x,
              p.y,
              4,
              p.kind === 'volcano_rock'
                ? '#F97316'
                : p.kind === 'phoenix_wind' || p.kind === 'acorn'
                  ? '#FACC15'
                  : p.kind === 'dragon_orb'
                    ? '#22D3EE'
                    : p.kind === 'spectral_energy'
                      ? '#A855F7'
                      : '#4ADE80',
              80,
              2.5
            );
            projectiles.splice(i, 1);
            continue;
          }
          if (p.dist >= p.maxRange) {
            projectiles.splice(i, 1);
            continue;
          }
          const canShieldDeflectProjectile = activeBuffRef.current === 'invincibility';
          if (
            (!playerSafeNearBox || canShieldDeflectProjectile) &&
            finishStage === 'none' &&
            npcExclaimTimer <= 0 &&
            !deathLockRef.current &&
            respawnTimer <= 0 &&
            (canShieldDeflectProjectile || (player.invulnTimer <= 0 && player.hurtTimer <= 0))
          ) {
            const pw =
              p.kind === 'arrow'
                ? 20
                : p.kind === 'volcano_rock'
                  ? 20
                  : p.kind === 'phoenix_wind'
                    ? 26
                    : p.kind === 'dragon_orb'
                      ? 22
                      : p.kind === 'spectral_energy'
                        ? 18
                        : p.kind === 'acorn'
                          ? 14
                          : 14;
            const ph =
              p.kind === 'arrow'
                ? 8
                : p.kind === 'volcano_rock'
                  ? 20
                  : p.kind === 'phoenix_wind'
                    ? 26
                    : p.kind === 'dragon_orb'
                      ? 22
                      : p.kind === 'spectral_energy'
                        ? 18
                        : p.kind === 'acorn'
                          ? 14
                          : 12;
            if (
              rectsOverlap(
                player.x + 6,
                player.y + 6,
                player.w - 12,
                player.h - 10,
                p.x - pw / 2,
                p.y - ph / 2,
                pw,
                ph
              )
            ) {
              if (canShieldDeflectProjectile) {
                triggerShieldImpactBurst(p.x, p.y);
                projectiles.splice(i, 1);
              } else {
                spawnParticles(
                  p.x,
                  p.y,
                  10,
                  p.kind === 'volcano_rock'
                    ? '#F97316'
                    : p.kind === 'phoenix_wind' || p.kind === 'acorn'
                      ? '#FACC15'
                      : p.kind === 'dragon_orb'
                        ? '#22D3EE'
                        : p.kind === 'spectral_energy'
                          ? '#A855F7'
                          : '#4ADE80',
                  170,
                  4
                );
                projectiles.splice(i, 1);
                triggerLifeLoss('hazard');
              }
            }
          }
        }

        // 2e. Update One-Time Level 5 Sandstorm Obstacle (Badai Pasir Menerjang)
        if (sandstormState && sandstormState.phase !== 'done') {
          const st = sandstormState.def;
          if (sandstormState.phase === 'idle') {
            if (
              finishStage === 'none' &&
              !deathLockRef.current &&
              respawnTimer <= 0 &&
              player.x + player.w >= st.triggerX &&
              player.x < st.zoneMaxX - 40
            ) {
              sandstormState.phase = 'warning';
              sandstormState.timer = st.warningDuration;
              sandstormState.wallX = st.zoneMaxX + 140;
              sandstormState.intensity = 0.25;
              soundEngine.playSandstormWarning();
              spawnLabel(player.x + player.w / 2, player.y - 26, 'BADAI PASIR DATANG!', '#FDE047');
              setStatusBanner(
                'PERINGATAN BADAI PASIR! Segera naik ke platform paling tinggi untuk berlindung!'
              );
            }
          } else if (sandstormState.phase === 'warning') {
            sandstormState.timer = Math.max(0, sandstormState.timer - dt);
            const warnProgress = 1 - sandstormState.timer / st.warningDuration;
            sandstormState.intensity = 0.25 + 0.55 * warnProgress;
            if (Math.random() < 0.35) {
              spawnParticles(
                cameraX + logicalViewWidth - 20,
                GROUND_Y - 30 - Math.random() * 140,
                1,
                '#FDE047',
                240,
                3.5
              );
            }
            if (sandstormState.timer <= 0) {
              sandstormState.phase = 'active';
              sandstormState.timer = st.activeDuration;
              sandstormState.wallX = st.zoneMaxX + 120;
              sandstormState.intensity = 1;
              soundEngine.playSandstormGust();
              setStatusBanner(
                'BADAI PASIR MENERJANG! Berlindung di platform tertinggi sampai badai berlalu!'
              );
            }
          } else if (sandstormState.phase === 'active') {
            sandstormState.timer = Math.max(0, sandstormState.timer - dt);
            const activeProgress = Math.min(1, Math.max(0, 1 - sandstormState.timer / st.activeDuration));
            const startX = st.zoneMaxX + 120;
            const endX = st.zoneMinX - sandstormState.wallWidth - 80;
            sandstormState.wallX = startX + (endX - startX) * activeProgress;
            sandstormState.intensity = 1;

            if (Math.random() < 0.65) {
              spawnParticles(
                sandstormState.wallX + Math.random() * 80,
                st.safeCeilingY + 24 + Math.random() * (GROUND_Y - st.safeCeilingY - 30),
                1,
                '#F59E0B',
                260,
                4
              );
            }

            const inTopShelter =
              player.y + player.h <= st.safeCeilingY &&
              player.x + player.w > st.shelterMinX &&
              player.x < st.shelterMaxX;
            const insideStormBand =
              player.x + player.w > sandstormState.wallX + 14 &&
              player.x < sandstormState.wallX + sandstormState.wallWidth - 14 &&
              player.x + player.w > st.zoneMinX &&
              player.x < st.zoneMaxX;

            if (
              !playerSafeNearBox &&
              !sandstormState.damageApplied &&
              insideStormBand &&
              !inTopShelter &&
              finishStage === 'none' &&
              !deathLockRef.current &&
              respawnTimer <= 0 &&
              player.invulnTimer <= 0 &&
              player.hurtTimer <= 0
            ) {
              sandstormState.damageApplied = true;
              spawnLabel(player.x + player.w / 2, player.y - 34, 'TERHANTAM BADAI PASIR!', '#FDE047');
              triggerLifeLoss('hazard');
            }

            if (sandstormState.timer <= 0) {
              sandstormState.phase = 'fading';
              sandstormState.timer = st.fadeDuration;
            }
          } else if (sandstormState.phase === 'fading') {
            sandstormState.timer = Math.max(0, sandstormState.timer - dt);
            sandstormState.intensity = Math.max(0, sandstormState.timer / st.fadeDuration);
            if (sandstormState.timer <= 0) {
              sandstormState.phase = 'done';
              sandstormState.intensity = 0;
              setStatusBanner(
                'Badai pasir telah berlalu! Turun dan lanjutkan perjalanan menuju Makam Firaun.'
              );
            }
          }
        }

        // 3. Update Mystery Block bounce & used flag
        mysteryBlocks.forEach((mb) => {
          if (usedBlocksRef.current.has(mb.id) && !mb.used) {
            mb.used = true;
          }
          if (mb.bounceY < 0 || mb.bounceVy !== 0) {
            mb.bounceVy += 920 * dt;
            mb.bounceY += mb.bounceVy * dt;
            if (mb.bounceY >= 0) {
              mb.bounceY = 0;
              mb.bounceVy = 0;
            }
          }
        });

        // 4. Kick off Stage 1 right after NPC exam passes
        if (npcExamPassedTriggerRef.current) {
          npcExamPassedTriggerRef.current = false;
          finishStage = 'npc_pass_react';
          finishStageTimer = 1.05;
          npcReactionRef.current = 'pass';
          npcFacing = player.x + player.w / 2 <= NPC_POSITION.x ? -1 : 1;
          player.facing = 1;
          player.vx = 0;
          keysRef.current = {};
          touchDirRef.current = 0;
          jumpHeldRef.current = false;
          spawnParticles(NPC_POSITION.x, GROUND_Y - 56, 20, '#38BDF8', 220, 4.5);
          spawnParticles(NPC_POSITION.x, GROUND_Y - 40, 16, '#FACC15', 200, 4);
          spawnLabel(NPC_POSITION.x, GROUND_Y - 125, 'SELAMAT! UJIAN LULUS!', '#6EE7B7');
          setStatusBanner(`Selamat! Ujian ${activeConfig.npcName} lulus! Karakter melangkah menuju Bendera Finis...`);
        }

        // 5. Timers & Active Mystery Box Buff Countdown (strictly 8s gameplay time)
        if (finishStage !== 'none') {
          ghostExpireTimer = 0;
          if (activeBuffRef.current) {
            activeBuffRef.current = null;
            buffTimerRef.current = 0;
            lastBuffHudTenths = -1;
            setActiveBuffHud(null);
          }
        } else {
          if (activeBuffRef.current !== null && ghostExpireTimer > 0) {
            ghostExpireTimer = 0;
          }
          if (
            ghostExpireTimer > 0 &&
            npcExclaimTimer <= 0 &&
            !deathLockRef.current &&
            respawnTimer <= 0 &&
            pipeTrap === null
          ) {
            ghostExpireTimer = Math.max(0, ghostExpireTimer - dt);
          }

          if (
            activeBuffRef.current &&
            npcExclaimTimer <= 0 &&
            !deathLockRef.current &&
            respawnTimer <= 0 &&
            pipeTrap === null
          ) {
            buffTimerRef.current = Math.max(0, buffTimerRef.current - dt);
            if (buffTimerRef.current <= 0) {
              const expiredBuff = activeBuffRef.current;
              activeBuffRef.current = null;
              lastBuffHudTenths = -1;
              setActiveBuffHud(null);

              if (expiredBuff === 'ghost_mode') {
                // Ensure player never remains trapped inside solid blocks/ground without abruptly teleporting in open air
                player.vy = 0;
                const ghostSolids = [
                  ...STATIC_PLATFORMS.filter((s) => {
                    if (s.kind === 'fragile' && fragilePlatformsMap[s.id]?.status === 'collapsed') return false;
                    if (
                      s.kind === 'collapsing_bridge' &&
                      (collapsingBridgesMap[s.id]?.status === 'collapsing' ||
                        collapsingBridgesMap[s.id]?.status === 'fallen')
                    ) {
                      return false;
                    }
                    if (s.kind === 'cracked_ice' && crackedIceMap[s.id]?.state === 'broken') return false;
                    return true;
                  }).map((s) => ({ x: s.x, y: s.y, w: s.w, h: s.h })),
                  ...movingPlatforms.map((m) => ({ x: m.x, y: m.y, w: m.w, h: m.h })),
                  ...mysteryBlocks.map((mb) => ({ x: mb.x, y: mb.y, w: mb.size, h: mb.size })),
                ];
                for (const s of ghostSolids) {
                  if (rectsOverlap(player.x, player.y, player.w, player.h, s.x, s.y, s.w, s.h)) {
                    player.vx = 0;
                    if (s.y - player.h >= 16) {
                      player.y = s.y - player.h;
                    } else if (player.x + player.w / 2 < s.x + s.w / 2) {
                      player.x = Math.max(6, s.x - player.w - 2);
                    } else {
                      player.x = Math.min(WORLD_WIDTH - player.w - 6, s.x + s.w + 2);
                    }
                  }
                }
                player.y = Math.max(16, Math.min(GROUND_Y - player.h, player.y));
                ghostExpireTimer = GHOST_EXPIRE_BLINK_DURATION;
              }
              setStatusBanner(`Efek ${MYSTERY_BUFFS[expiredBuff].name} telah berakhir.`);
            } else {
              const tenths = Math.ceil(buffTimerRef.current * 10);
              if (tenths !== lastBuffHudTenths) {
                lastBuffHudTenths = tenths;
                setActiveBuffHud({
                  type: activeBuffRef.current,
                  remaining: buffTimerRef.current,
                });
              }
              if (activeBuffRef.current === 'invincibility') {
                if (Math.random() < 0.32) {
                  spawnParticles(
                    player.x + player.w / 2 + (Math.random() - 0.5) * 30,
                    player.y + player.h / 2 + (Math.random() - 0.5) * 34,
                    1,
                    Math.random() < 0.5 ? '#FACC15' : '#FEF08A',
                    48,
                    3
                  );
                }
              } else if (activeBuffRef.current === 'gold_magnet') {
                if (Math.random() < 0.32) {
                  spawnParticles(
                    player.x + player.w / 2 + (Math.random() - 0.5) * 32,
                    player.y + player.h / 2 + (Math.random() - 0.5) * 30,
                    1,
                    '#FACC15',
                    45,
                    2.8
                  );
                }
              }
            }
          }
        }

        if (invulnImpactTimer > 0) invulnImpactTimer = Math.max(0, invulnImpactTimer - dt);
        if (invulnImpactCooldown > 0) invulnImpactCooldown = Math.max(0, invulnImpactCooldown - dt);

        if (
          activeBuffRef.current === 'speed_boost' &&
          finishStage === 'none' &&
          !deathLockRef.current &&
          respawnTimer <= 0 &&
          (Math.abs(player.vx) > 130 || !player.grounded)
        ) {
          speedTrailSampleTimer += dt;
          if (speedTrailSampleTimer >= 0.032) {
            speedTrailSampleTimer = 0;
            speedTrail.push({
              x: player.x,
              y: player.y,
              facing: player.facing,
              anim: player.anim,
              animPhase: player.animPhase,
            });
            if (speedTrail.length > 4) {
              speedTrail.shift();
            }
          }
        } else if (speedTrail.length > 0) {
          speedTrail.length = 0;
        }

        if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
        if (player.hurtTimer > 0) player.hurtTimer = Math.max(0, player.hurtTimer - dt);
        if (player.landTimer > 0) player.landTimer = Math.max(0, player.landTimer - dt);
        if (player.collectFlashTimer > 0)
          player.collectFlashTimer = Math.max(0, player.collectFlashTimer - dt);
        if (jumpBufferRef.current > 0)
          jumpBufferRef.current = Math.max(0, jumpBufferRef.current - dt);
        if (npcFailReactionTimerRef.current > 0) {
          npcFailReactionTimerRef.current = Math.max(0, npcFailReactionTimerRef.current - dt);
        }
        if (playerInteractTimerRef.current > 0) {
          playerInteractTimerRef.current = Math.max(0, playerInteractTimerRef.current - dt);
        }

        // 6. Auto NPC Exclamation Freeze, 5-Stage Post-Exam Finish Sequence, Pipe Trap, or Respawn
        if (npcExclaimTimer > 0) {
          // Freeze movement, gravity, and controls completely while NPC shows animated '!'
          player.vx = 0;
          player.vy = 0;
          keysRef.current = {};
          touchDirRef.current = 0;
          jumpHeldRef.current = false;
          player.anim = player.grounded ? 'idle' : player.anim;
          npcReactionRef.current = 'greet';
          npcFacing = player.x + player.w / 2 <= NPC_POSITION.x ? -1 : 1;
          npcExclaimTimer = Math.max(0, npcExclaimTimer - dt);
          npcExclaimProgress = Math.min(
            1,
            Math.max(0.05, 1 - npcExclaimTimer / NPC_EXCLAIM_DURATION)
          );
          if (npcExclaimTimer <= 0) {
            npcExclaimProgress = 0;
            openNpcInteraction(true);
          }
        } else if (finishStage !== 'none') {
          keysRef.current = {};
          touchDirRef.current = 0;
          jumpHeldRef.current = false;
          npcReactionRef.current = 'pass';

          if (finishStage === 'npc_pass_react') {
            npcFacing = player.x + player.w / 2 <= NPC_POSITION.x ? -1 : 1;
            player.facing = 1;
            player.vx = 0;
            if (player.y + player.h < GROUND_Y) {
              player.vy = Math.min(1020, player.vy + GRAVITY * dt);
              player.y = Math.min(GROUND_Y - player.h, player.y + player.vy * dt);
              if (player.y + player.h >= GROUND_Y) {
                player.vy = 0;
                player.grounded = true;
              }
            } else {
              player.y = GROUND_Y - player.h;
              player.vy = 0;
              player.grounded = true;
            }
            player.anim = player.grounded ? 'idle' : 'fall';
            finishStageTimer -= dt;
            if (finishStageTimer <= 0) {
              finishStage = 'walk_past_flag';
              npcFacing = 1;
            }
          } else if (finishStage === 'walk_past_flag') {
            npcFacing = player.x + player.w / 2 >= NPC_POSITION.x ? 1 : -1;
            player.facing = 1;
            player.vx = WALK_SPEED * 0.86;
            player.x += player.vx * dt;
            player.y = GROUND_Y - player.h;
            player.vy = 0;
            player.grounded = true;
            player.anim = 'walk';
            player.animPhase += dt * 10;

            const pct = Math.min(
              100,
              Math.max(
                0,
                Math.round(((player.x - PLAYER_START.x) / (FINISH_FLAG.x - PLAYER_START.x)) * 100)
              )
            );
            if (Math.abs(pct - lastProgressReport) >= 1) {
              lastProgressReport = pct;
              setProgressPct(pct);
            }

            if (player.x > FINISH_FLAG.x + 28) {
              finishStage = 'flag_rising_walk_off';
              lockedCameraX = Math.max(
                0,
                Math.min(WORLD_WIDTH - logicalViewWidth, FINISH_FLAG.x - logicalViewWidth * 0.42)
              );
              soundEngine.playFlagVictory();
              spawnParticles(FINISH_FLAG.x, FINISH_FLAG.y - 125, 26, '#FACC15', 240, 5);
              spawnParticles(FINISH_FLAG.x, FINISH_FLAG.y - 95, 22, '#34D399', 220, 4.5);
              spawnLabel(
                FINISH_FLAG.x,
                FINISH_FLAG.y - FINISH_FLAG.poleHeight - 24,
                'BENDERA BERKIBAR!',
                '#FEF08A'
              );
              setStatusBanner('Bendera Finis berkibar! Karakter melangkah keluar layar...');
            }
          } else if (finishStage === 'flag_rising_walk_off') {
            npcFacing = 1;
            flagSlideProgress = Math.min(1, flagSlideProgress + dt * 0.82);
            player.facing = 1;
            player.vx = WALK_SPEED * 0.86;
            player.x += player.vx * dt;
            player.y = GROUND_Y - player.h;
            player.vy = 0;
            player.grounded = true;
            player.anim = 'walk';
            player.animPhase += dt * 10;

            const camTarget = lockedCameraX ?? cameraX;
            if (player.x > camTarget + logicalViewWidth + 60 && flagSlideProgress >= 1) {
              finishStage = 'level_done_banner';
              finishStageTimer = 1.85;
              player.vx = 0;

              if (!victoryTriggeredRef.current) {
                victoryTriggeredRef.current = true;
                const bonusXp = activeConfig.bonusXp;
                const bonusGold = activeConfig.bonusGold;
                setRunXp((x) => x + bonusXp);
                const finishSummary = callbacksRef.current.onFinishWorld2D({
                  levelNumber: callbacksRef.current.levelNumber,
                  coinsInRun: collectedCoinsRef.current.size,
                  bonusXp,
                  bonusGold,
                  livesRemaining: livesRef.current,
                  elapsedSeconds: Math.round(elapsedSecondsRef.current),
                });
                setVictorySummary(finishSummary.completionSummary);
                setVictoryBadges(finishSummary.newlyUnlockedBadges);
                setUnlockedNextLevel(finishSummary.unlockedNextLevel);
              }
              setLevelDoneBannerOpen(true);
              setStatusBanner(
                `LEVEL ${callbacksRef.current.levelNumber} SELESAI! Bendera Finis berhasil dikibarkan!`
              );
            }
          } else if (finishStage === 'level_done_banner') {
            npcFacing = 1;
            flagSlideProgress = 1;
            finishStageTimer -= dt;
            if (finishStageTimer <= 0 && !victoryOpenRef.current) {
              setLevelDoneBannerOpen(false);
              victoryOpenRef.current = true;
              modalPausedRef.current = true;
              setVictoryOpen(true);
            }
          }
        } else if (pipeTrap !== null) {
          pipeTrap.timer -= dt;
          const targetCenterX = pipeTrap.pipeX + pipeTrap.pipeW / 2 - player.w / 2;
          player.x += (targetCenterX - player.x) * Math.min(1, dt * 16);
          player.y += 140 * dt;
          player.vx = 0;
          player.vy = 0;
          player.anim = 'pipe_fall';
          player.pipeTrapClipY = pipeTrap.pipeY + 6;
          if (pipeTrap.timer <= 0) {
            pipeTrap = null;
            triggerLifeLoss('trap_pipe');
          }
        } else if (respawnTimer > 0) {
          respawnTimer = Math.max(0, respawnTimer - dt);
          player.hurtTimer = Math.max(0.05, respawnTimer);
          player.anim = 'hurt';
          player.pipeTrapClipY = undefined;
          if (respawnTimer <= 0) {
            Object.values(fragilePlatformsMap).forEach((fp) => {
              fp.status = 'intact';
              fp.timer = 0.85;
              fp.crackRatio = 0;
              fp.fallOffsetY = 0;
              fp.respawnTimer = 0;
            });
            Object.values(collapsingBridgesMap).forEach((seg) => {
              seg.status = 'normal';
              seg.crackRatio = 0;
              seg.fallOffsetY = 0;
              seg.fallVelY = 0;
              seg.splitTilt = 0;
              seg.crackTimer = 0.38;
              seg.snapTimer = 0.16;
              seg.standTimer = 0;
              seg.splashed = false;
            });
            projectiles.length = 0;
            fallingAcorns.length = 0;
            fallingCrystals.length = 0;
            hazards.forEach((hz) => {
              if (hz.kind === 'toxic_salamander') {
                hz.salamanderMode = 'crawl';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.0;
              } else if (hz.kind === 'meteor_scorpion') {
                hz.scorpionMode = 'patrol';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.1;
              } else if (hz.kind === 'alien_bat') {
                hz.batMode = 'hover';
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.2;
              } else if (hz.kind === 'desert_snake') {
                hz.snakeMode = hz.canBurrow ? 'burrowed' : 'patrol';
                hz.emergeProgress = hz.canBurrow ? 0 : 1;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.1;
              } else if (hz.kind === 'vulture') {
                hz.vultureMode = 'hover';
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.25;
              } else if (hz.kind === 'mummy') {
                hz.mummyMode = 'walk';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.1;
              } else if (hz.kind === 'ghost_bride') {
                hz.ghostMode = 'patrol';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.1;
              } else if (hz.kind === 'cursed_skull') {
                hz.skullMode = 'patrol';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.1;
              } else if (hz.kind === 'snow_fox') {
                hz.foxMode = 'patrol';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.1;
              } else if (hz.kind === 'snowy_owl') {
                hz.owlMode = 'hover';
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.25;
              } else if (hz.kind === 'tupai') {
                hz.tupaiMode = 'patrol';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.4;
              } else if (hz.kind === 'rubah_merah') {
                hz.rubahMode = 'patrol';
                hz.stateTimer = 0;
              } else if (hz.kind === 'ghost_crow') {
                hz.crowMode = 'hover';
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.25;
              } else if (hz.kind === 'ghost_wolf') {
                hz.wolfMode = 'patrol';
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.0;
                if (hz.patrolMinX !== undefined && hz.patrolMaxX !== undefined) {
                  hz.x = Math.max(hz.patrolMinX, Math.min(hz.patrolMaxX - hz.w, hz.x));
                }
              } else if (hz.kind === 'white_ghost') {
                hz.whiteGhostMode = 'hover';
                hz.whiteGhostChargeRatio = 0;
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 0;
              } else if (hz.kind === 'golden_phoenix') {
                hz.phoenixMode = 'hover';
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.2;
              } else if (hz.kind === 'fire_dragon') {
                hz.dragonMode = 'patrol';
                hz.dragonBreathProgress = 0;
                hz.y = hz.baseY;
                hz.stateTimer = 0;
                hz.chargeCooldown = 1.2;
              }
            });
            fogAnomalyState.forEach((fz) => {
              fz.phase = 'calm';
              fz.timer = Math.max(0.6, fz.def.calmDuration * 0.8);
              fz.warningProgress = 0;
            });
            crystalRainState.forEach((rz) => {
              rz.phase = 'calm';
              rz.timer = Math.max(0.5, rz.def.calmDuration * 0.8);
              rz.warningProgress = 0;
              rz.spawnedCount = 0;
              rz.upcomingSlots = [];
            });
            dragonEnergyHeadsState.forEach((dh) => {
              dh.phase = 'hidden';
              dh.timer = Math.max(0.4, dh.def.hiddenDuration * 0.7);
              dh.emergeRatio = 0;
              dh.chargeRatio = 0;
              dh.firedThisCycle = false;
            });
            Object.values(crackedIceMap).forEach((ice) => {
              ice.state = 'intact';
              ice.crackProgress = 0;
              ice.respawnProgress = 0;
              ice.timer = CRACKED_ICE_DURATION;
              ice.respawnTimer = 0;
              ice.wasStanding = false;
            });
            standingCrackedIceId = null;
            standingCollapsingId = null;
            const safeTarget = lastSafePosRef.current;
            player.x = safeTarget.x;
            player.y = safeTarget.y - 2;
            player.vx = 0;
            player.vy = 0;
            player.grounded = false;
            player.ridingPlatformId = null;
            player.hurtTimer = 0;
            player.invulnTimer = 2.0;
            deathLockRef.current = false;
            spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 16, '#38BDF8', 175, 4.5);
            spawnLabel(
              player.x + player.w / 2,
              player.y - 20,
              `Kembali ke Posisi Aman! (Sisa ${livesRef.current})`,
              '#FDE047'
            );
            setStatusBanner(
              `Kembali ke titik aman terakhir! Sisa ${livesRef.current} nyawa.`
            );
          }
        } else {
          // 7. Player Movement Input
          const k = keysRef.current;
          let inputDir: -1 | 0 | 1 = touchDirRef.current;
          if (k['KeyA'] || k['ArrowLeft']) inputDir = -1;
          if (k['KeyD'] || k['ArrowRight']) inputDir = 1;
          if ((k['KeyA'] || k['ArrowLeft']) && (k['KeyD'] || k['ArrowRight'])) inputDir = 0;

          const isGhostMode = activeBuffRef.current === 'ghost_mode';
          const isSpeedBoost = activeBuffRef.current === 'speed_boost';
          const speedMult = isSpeedBoost ? 1.5 : 1;
          const sprinting = Boolean(k['ShiftLeft'] || k['ShiftRight']);
          const targetSpeed = inputDir * (sprinting ? RUN_SPEED : WALK_SPEED) * speedMult;
          const accel = (player.grounded || isGhostMode ? 2600 : 1750) * (isSpeedBoost ? 1.35 : 1);

          if (inputDir !== 0) {
            player.facing = inputDir > 0 ? 1 : -1;
            if (player.vx < targetSpeed) player.vx = Math.min(targetSpeed, player.vx + accel * dt);
            else if (player.vx > targetSpeed) player.vx = Math.max(targetSpeed, player.vx - accel * dt);
          } else {
            const friction = player.grounded || isGhostMode ? 2400 : 800;
            if (player.vx > 0) player.vx = Math.max(0, player.vx - friction * dt);
            else if (player.vx < 0) player.vx = Math.min(0, player.vx + friction * dt);
          }

          // Record full-body position before movement for swept coin & block detection
          const prevPlayerX = player.x;
          const prevPlayerY = player.y;

          if (!isGhostMode && player.grounded && player.ridingPlatformId) {
            const mp = movingPlatforms.find((m) => m.def.id === player.ridingPlatformId);
            if (mp) {
              player.x += mp.dx;
              player.y += mp.dy;
            }
          }

          if (isGhostMode) {
            const flyUp = Boolean(k['Space'] || k['KeyW'] || k['ArrowUp'] || jumpHeldRef.current);
            const flyDown = Boolean(k['KeyS'] || k['ArrowDown'] || touchDescendRef.current);
            let targetVy = 0;
            if (flyUp && !flyDown) targetVy = -290;
            else if (flyDown && !flyUp) targetVy = 290;
            player.vy += (targetVy - player.vy) * Math.min(1, dt * 12);
            player.grounded = false;
            player.coyoteTimer = 0;
            player.ridingPlatformId = null;
          } else if (ghostExpireTimer > 0) {
            // Brief 4-blink transformation right after 8s Ghost Mode ends: hold elevation smoothly, then drop naturally once blink #4 completes
            player.vy = 0;
            player.coyoteTimer = 0;
          } else {
            if (player.grounded) {
              player.coyoteTimer = 0.085;
            } else if (player.coyoteTimer > 0) {
              player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
            }

            if (jumpBufferRef.current > 0 && player.coyoteTimer > 0) {
              player.vy = JUMP_VY;
              player.grounded = false;
              player.coyoteTimer = 0;
              jumpBufferRef.current = 0;
              player.ridingPlatformId = null;
              soundEngine.playJump();
              spawnParticles(player.x + player.w / 2, player.y + player.h, 5, '#E2E8F0', 90, 3);
            }

            if (!jumpHeldRef.current && player.vy < -230) {
              player.vy += 1800 * dt;
            }

            player.vy = Math.min(1020, player.vy + GRAVITY * dt);
          }

          const allSolids = [
            ...STATIC_PLATFORMS.filter((s) => {
              if (s.kind === 'fragile') {
                return fragilePlatformsMap[s.id]?.status !== 'collapsed';
              }
              if (s.kind === 'collapsing_bridge') {
                const st = collapsingBridgesMap[s.id]?.status;
                return st !== 'collapsing' && st !== 'fallen';
              }
              if (s.kind === 'cracked_ice') {
                return crackedIceMap[s.id]?.state !== 'broken';
              }
              return true;
            }).map((s) => ({
              id: s.id,
              x: s.x,
              y: s.y,
              w: s.w,
              h: s.h,
              isMoving: false,
              isMystery: false,
              isTrap: Boolean(s.isTrap),
              isFragile: s.kind === 'fragile',
              isCollapsing: s.kind === 'collapsing_bridge',
              isCrackedIce: s.kind === 'cracked_ice',
            })),
            ...movingPlatforms.map((m) => ({
              id: m.def.id,
              x: m.x,
              y: m.y,
              w: m.w,
              h: m.h,
              isMoving: true,
              isMystery: false,
              isTrap: false,
              isFragile: false,
              isCollapsing: false,
              isCrackedIce: false,
            })),
            ...mysteryBlocks.map((mb) => ({
              id: mb.id,
              x: mb.x,
              y: mb.y,
              w: mb.size,
              h: mb.size,
              isMoving: false,
              isMystery: true,
              isTrap: false,
              isFragile: false,
              isCollapsing: false,
              isCrackedIce: false,
            })),
          ];

          const activateMysteryBlock = (
            mb: (typeof mysteryBlocks)[number],
            source: 'top' | 'bottom'
          ) => {
            if (modalPausedRef.current) return;
            const alreadyUsed = usedBlocksRef.current.has(mb.id);
            if (alreadyUsed) {
              if (source === 'bottom') {
                mb.bounceVy = -260;
                mb.bounceY = -2;
                soundEngine.playBlockHit();
                spawnParticles(mb.x + mb.size / 2, mb.y + mb.size, 8, '#94A3B8', 140, 3.5);
                setStatusBanner(`Kotak Misteri #${mb.order} sudah diselesaikan.`);
              }
              return;
            }

            mb.bounceVy = source === 'top' ? -210 : -260;
            mb.bounceY = -2;
            soundEngine.playBlockHit();
            spawnParticles(
              mb.x + mb.size / 2,
              source === 'top' ? mb.y : mb.y + mb.size,
              12,
              '#FBBF24',
              185,
              4
            );

            keysRef.current = {};
            touchDirRef.current = 0;
            touchDescendRef.current = false;
            jumpHeldRef.current = false;
            player.vx = 0;
            if (source === 'top' && !isGhostMode) {
              player.y = mb.y - player.h;
              player.vy = 0;
              player.grounded = true;
            }

            const quest = getMysteryBlockQuestFromAssignment(
              callbacksRef.current.grade,
              callbacksRef.current.category,
              assignmentRef.current,
              mb.id,
              mb.order,
              mb.x,
              mb.y
            );
            const adaptiveChoice = selectAdaptiveMysteryBuff(
              activeConfig,
              Math.max(player.x, mb.x),
              collectedCoinsRef.current,
              grantedBuffsInRunRef.current
            );
            modalPausedRef.current = true;
            setActiveMysteryModal({
              ...quest,
              assignedBuff: adaptiveChoice.selectedBuff,
            });
          };

          // Horizontal Move & X-Collision (Sisi samping pipa tetap padat dan memblokir; Ghost Mode tembus penghalang)
          // Level 7 Blizzard directional wind push (only when in zone, active, outside shelter, and not Ghost)
          const blizzardWindVx =
            !isGhostMode &&
            blizzardState &&
            blizzardState.phase === 'active' &&
            blizzardState.inZone &&
            !blizzardState.inShelter
              ? blizzardState.def.pushForce
              : 0;
          const effectiveVx = player.vx + blizzardWindVx;
          player.x += effectiveVx * dt;

          const worldRightPlayerMax = WORLD_WIDTH - player.w - 6;
          const lockedScreenRightPlayerMax =
            activeGateBox !== null
              ? maxAllowedCamX + logicalViewWidth - player.w - 6
              : worldRightPlayerMax;
          const maxPlayerX = Math.min(worldRightPlayerMax, lockedScreenRightPlayerMax);

          let tryingForwardAtBoxGate = false;
          if (activeGateBox !== null && player.x >= maxPlayerX - 0.5) {
            if (player.x > maxPlayerX) {
              player.x = maxPlayerX;
              player.vx = Math.min(0, player.vx);
            }
            if (inputDir > 0) {
              tryingForwardAtBoxGate = true;
            }
          }
          player.x = Math.max(6, Math.min(maxPlayerX, player.x));

          // Physics collision barrier at NPC_BARRIER_X across ALL Y heights until NPC exam passes
          if (!gateUnlockedRef.current && player.x + player.w > NPC_BARRIER_X) {
            player.x = NPC_BARRIER_X - player.w;
            player.vx = 0;
          }

          if (isGhostMode) {
            // Free 2D flight: phase through platforms & obstacles, stay above floor/pit
            player.y += player.vy * dt;
            player.y = Math.max(16, Math.min(GROUND_Y - player.h, player.y));
            player.grounded = false;
            player.ridingPlatformId = null;
            standingCollapsingId = null;
            standingCrackedIceId = null;

            // Allow touching unused mystery blocks directly even while phasing in Ghost Mode
            if (!modalPausedRef.current) {
              for (const mb of mysteryBlocks) {
                if (usedBlocksRef.current.has(mb.id)) continue;
                if (rectsOverlap(player.x, player.y, player.w, player.h, mb.x, mb.y, mb.size, mb.size)) {
                  activateMysteryBlock(mb, 'bottom');
                  break;
                }
              }
            }
          } else {
            for (const box of allSolids) {
              if (rectsOverlap(player.x, player.y, player.w, player.h, box.x, box.y, box.w, box.h)) {
                if (effectiveVx > 0) {
                  player.x = box.x - player.w;
                  player.vx = 0;
                } else if (effectiveVx < 0) {
                  player.x = box.x + box.w;
                  player.vx = 0;
                }
                if (box.isMystery && !modalPausedRef.current && !usedBlocksRef.current.has(box.id)) {
                  const mb = mysteryBlocks.find((m) => m.id === box.id);
                  if (mb) {
                    activateMysteryBlock(mb, 'bottom');
                  }
                }
              }
            }

            // Vertical Move & Y-Collision
            const wasGrounded = player.grounded;
            const prevY = player.y;
            player.y += player.vy * dt;
            player.grounded = false;
            player.ridingPlatformId = null;
            standingCollapsingId = null;
            standingCrackedIceId = null;

            for (const box of allSolids) {
              if (rectsOverlap(player.x, player.y, player.w, player.h, box.x, box.y, box.w, box.h)) {
                if (player.vy >= 0) {
                  // Mekanik Pipa Jebakan: HANYA jika mendarat di atas pipa bertanda isTrap === true
                  const footCenterX = player.x + player.w / 2;
                  if (
                    box.isTrap &&
                    prevY + player.h <= box.y + 12 &&
                    footCenterX >= box.x + 4 &&
                    footCenterX <= box.x + box.w - 4
                  ) {
                    if (activeBuffRef.current === 'invincibility') {
                      triggerShieldImpactBurst(footCenterX, box.y);
                    } else if (!isDamageImmune && player.invulnTimer <= 0) {
                      pipeTrap = { pipeX: box.x, pipeY: box.y, pipeW: box.w, timer: 0.56 };
                      player.y = box.y - player.h;
                      player.vx = 0;
                      player.vy = 0;
                      player.grounded = false;
                      player.anim = 'pipe_fall';
                      player.pipeTrapClipY = box.y + 6;
                      keysRef.current = {};
                      touchDirRef.current = 0;
                      jumpHeldRef.current = false;
                      soundEngine.playHurt();
                      spawnParticles(footCenterX, box.y, 12, '#F59E0B', 150, 4);
                      spawnLabel(footCenterX, box.y - 16, 'PIPA JEBAKAN!', '#FCA5A5');
                      setStatusBanner('Ups! Pipa jebakan menyedot karakter ke bawah!');
                      break;
                    }
                  }

                  player.y = box.y - player.h;
                  if (!wasGrounded && player.vy > 220) {
                    player.landTimer = 0.13;
                    spawnParticles(player.x + player.w / 2, player.y + player.h, 5, '#CBD5E1', 75, 3);
                  }
                  player.vy = 0;
                  player.grounded = true;
                  if (box.isMoving) {
                    player.ridingPlatformId = box.id;
                  }
                  if (box.isMystery && prevY + player.h <= box.y + 12) {
                    const mb = mysteryBlocks.find((m) => m.id === box.id);
                    if (mb) {
                      activateMysteryBlock(mb, 'top');
                    }
                  }
                  if (box.isFragile) {
                    const fp = fragilePlatformsMap[box.id];
                    if (fp && fp.status === 'intact') {
                      fp.status = 'cracking';
                      fp.timer = 0.85;
                      setStatusBanner('Pijakan kayu rapuh retak! Segera melompat ke depan!');
                    }
                  }
                  if (box.isCollapsing) {
                    standingCollapsingId = box.id;
                  }
                  if (box.isCrackedIce) {
                    standingCrackedIceId = box.id;
                  }
                } else if (player.vy < 0 && prevY >= box.y + box.h - 14) {
                  // Strictly bumped underside from below
                  player.y = box.y + box.h;
                  player.vy = 95;

                  if (box.isMystery) {
                    const mb = mysteryBlocks.find((m) => m.id === box.id);
                    if (mb) {
                      activateMysteryBlock(mb, 'bottom');
                    }
                  }
                }
              }
            }

            // Catch lateral step-onto-top of an unused Mystery Block even if flush with an adjacent platform
            if (player.grounded && !modalPausedRef.current) {
              for (const mb of mysteryBlocks) {
                if (usedBlocksRef.current.has(mb.id)) continue;
                if (
                  Math.abs(player.y + player.h - mb.y) <= 3 &&
                  player.x + player.w > mb.x + 2 &&
                  player.x < mb.x + mb.size - 2
                ) {
                  activateMysteryBlock(mb, 'top');
                  break;
                }
              }
            }
          }

          // Re-enforce Box Quiz gate and screen boundary after all platform/solid pushes
          player.x = Math.max(6, Math.min(maxPlayerX, player.x));
          if (!gateUnlockedRef.current && player.x + player.w > NPC_BARRIER_X) {
            player.x = NPC_BARRIER_X - player.w;
            player.vx = 0;
          }

          // Update Last Safe Position automatically when standing firmly on a safe static platform
          const nextSafe = evaluateNextSafePosition({
            playerX: player.x,
            playerY: player.y,
            playerW: player.w,
            playerH: player.h,
            grounded: player.grounded,
            ridingPlatformId: player.ridingPlatformId,
            hurtTimer: player.hurtTimer,
            deathLock: deathLockRef.current,
            gateUnlocked: gateUnlockedRef.current,
            inPipeTrap: Boolean(pipeTrap),
            levelConfig: activeConfig,
          });
          if (nextSafe) {
            lastSafePosRef.current = nextSafe;
          }

          if (
            activeBuffRef.current !== 'speed_boost' &&
            player.grounded &&
            sprinting &&
            Math.abs(player.vx) > 310 &&
            Math.random() < 0.25
          ) {
            spawnParticles(player.x + player.w / 2, player.y + player.h - 2, 1, '#F8FAFC', 45, 3);
          }

          const animSpeed =
            tryingForwardAtBoxGate && inputDir > 0
              ? Math.max(Math.abs(player.vx), Math.abs(targetSpeed))
              : Math.abs(player.vx);

          // Animation State
          const isSpeedAnim = activeBuffRef.current === 'speed_boost';
          const isGhostAnim = activeBuffRef.current === 'ghost_mode' || ghostExpireTimer > 0;
          const runThreshold = isSpeedAnim ? 210 : 290;
          if (player.hurtTimer > 0) {
            player.anim = 'hurt';
          } else if (playerInteractTimerRef.current > 0) {
            player.anim = 'interact';
          } else if (isGhostAnim) {
            player.anim = 'jump';
          } else if (!player.grounded) {
            player.anim = player.vy < 0 ? 'jump' : 'fall';
          } else if (player.landTimer > 0) {
            player.anim = 'land';
          } else if (animSpeed > runThreshold) {
            player.anim = 'run';
            player.animPhase += dt * (isSpeedAnim ? 24 : 16);
          } else if (animSpeed > 22) {
            player.anim = 'walk';
            player.animPhase += dt * (isSpeedAnim ? 16 : 10);
          } else if (player.collectFlashTimer > 0) {
            player.anim = 'collect';
          } else {
            player.anim = 'idle';
          }

          // Coin Collection — Full-body swept AABB overlap (works for head/torso/feet AND stationary player + moving coin)
          const pxCenter = player.x + player.w / 2;
          const pMinX = Math.min(prevPlayerX, player.x);
          const pMaxX = Math.max(prevPlayerX, player.x) + player.w;
          const pMinY = Math.min(prevPlayerY, player.y);
          const pMaxY = Math.max(prevPlayerY, player.y) + player.h;
          const coinHalfW = 14;
          const coinHalfH = 16;

          coins.forEach((c) => {
            if (c.collected || collectedCoinsRef.current.has(c.id)) return;
            const cMinX = Math.min(c.prevX, c.x) - coinHalfW;
            const cMaxX = Math.max(c.prevX, c.x) + coinHalfW;
            const cMinY = Math.min(c.prevY, c.y) - coinHalfH;
            const cMaxY = Math.max(c.prevY, c.y) + coinHalfH;

            if (pMinX < cMaxX && pMaxX > cMinX && pMinY < cMaxY && pMaxY > cMinY) {
              c.collected = true;
              collectedCoinsRef.current.add(c.id);
              player.collectFlashTimer = 0.25;
              setRunCoins(collectedCoinsRef.current.size);
              soundEngine.playCoin();
              spawnParticles(c.x, c.y, 8, '#FACC15', 150, 4);
              spawnLabel(c.x, c.y - 14, '+10 Gold', '#FEF08A');
              callbacksRef.current.onCollectCoin(c.id);
            }
          });

          // Hazard Collision
          const canShieldImpact = activeBuffRef.current === 'invincibility' && !deathLockRef.current && respawnTimer <= 0;
          if (canShieldImpact || (!playerSafeNearBox && player.invulnTimer <= 0 && player.hurtTimer <= 0)) {
            for (const hz of hazards) {
              if (
                hz.kind === 'desert_snake' &&
                (hz.snakeMode === 'burrowed' ||
                  (hz.snakeMode === 'emerging' && (hz.emergeProgress ?? 0) < 0.55))
              ) {
                continue;
              }
              if (
                (hz.kind === 'acid_spike' || hz.kind === 'lava_geyser') &&
                (hz.emergedRatio ?? 1) < 0.28
              ) {
                continue;
              }
              const padX =
                hz.kind === 'toxic_thorn_plant'
                  ? 9
                  : hz.kind === 'lava_geyser'
                    ? 8
                    : hz.kind === 'hanging_spike' || hz.kind === 'white_ghost'
                      ? 6
                      : 4;
              const padY = hz.kind === 'toxic_thorn_plant' ? 8 : hz.kind === 'white_ghost' ? 6 : 4;
              const padH =
                hz.kind === 'hanging_spike' || hz.kind === 'toxic_thorn_plant' || hz.kind === 'white_ghost'
                  ? 10
                  : 6;
              const hzTop =
                hz.kind === 'acid_spike' || hz.kind === 'lava_geyser'
                  ? hz.y + hz.h * (1 - (hz.emergedRatio ?? 1))
                  : hz.y;
              const hzHeight =
                hz.kind === 'acid_spike' || hz.kind === 'lava_geyser'
                  ? hz.h * (hz.emergedRatio ?? 1)
                  : hz.h;
              if (
                rectsOverlap(
                  player.x + 5,
                  player.y + 6,
                  player.w - 10,
                  player.h - 8,
                  hz.x + padX,
                  hzTop + padY,
                  hz.w - padX * 2,
                  Math.max(4, hzHeight - padH)
                )
              ) {
                if (canShieldImpact) {
                  triggerShieldImpactBurst(hz.x + hz.w / 2, hzTop + hzHeight / 2);
                } else {
                  triggerLifeLoss('hazard');
                }
                break;
              }
            }
          }

          // Level 6 Swinging Iron Axe Blade Collision
          if (canShieldImpact || (!playerSafeNearBox && player.invulnTimer <= 0 && player.hurtTimer <= 0 && !deathLockRef.current)) {
            for (const axe of swingingAxesState) {
              const hx = axe.pivotX - Math.sin(axe.angleRad) * axe.chainLength;
              const hy = axe.pivotY + Math.cos(axe.angleRad) * axe.chainLength;
              const boxW = axe.axeHeadW * 0.78;
              const boxH = axe.axeHeadH * 0.74;
              if (
                rectsOverlap(
                  player.x + 6,
                  player.y + 6,
                  player.w - 12,
                  player.h - 8,
                  hx - boxW / 2,
                  hy - boxH / 2,
                  boxW,
                  boxH
                )
              ) {
                if (canShieldImpact) {
                  triggerShieldImpactBurst(hx, hy);
                } else {
                  spawnParticles(hx, hy, 10, '#EF4444', 180, 4);
                  triggerLifeLoss('hazard');
                }
                break;
              }
            }
          }

          // Level 7 Rolling Snowball Collision (Circle vs AABB)
          if (canShieldImpact || (!playerSafeNearBox && player.invulnTimer <= 0 && player.hurtTimer <= 0 && !deathLockRef.current)) {
            for (const sb of activeSnowballs) {
              const closestX = Math.max(player.x + 5, Math.min(sb.x, player.x + player.w - 5));
              const closestY = Math.max(player.y + 6, Math.min(sb.y, player.y + player.h - 4));
              const dx = sb.x - closestX;
              const dy = sb.y - closestY;
              const hitR = sb.radius * 0.84;
              if (dx * dx + dy * dy <= hitR * hitR) {
                if (canShieldImpact) {
                  triggerShieldImpactBurst(sb.x, sb.y);
                } else {
                  spawnParticles(sb.x, sb.y, 14, '#E0F2FE', 210, 4.5);
                  triggerLifeLoss('hazard');
                }
                break;
              }
            }
          }

          // Level 8 Obstacle A: Akar Berduri (Thorny Roots) Collision
          if (canShieldImpact || (!playerSafeNearBox && player.invulnTimer <= 0 && player.hurtTimer <= 0 && !deathLockRef.current)) {
            for (const rt of thornyRootsState) {
              if (rt.emergedRatio < 0.35) continue;
              const rootH = rt.def.h * rt.emergedRatio;
              const rootX = rt.def.x + rt.sweepOffsetX;
              const rootTop = rt.def.y - rootH;
              if (
                rectsOverlap(
                  player.x + 6,
                  player.y + 6,
                  player.w - 12,
                  player.h - 8,
                  rootX + 6,
                  rootTop + 6,
                  Math.max(8, rt.def.w - 12),
                  Math.max(6, rootH - 8)
                )
              ) {
                if (canShieldImpact) {
                  triggerShieldImpactBurst(rootX + rt.def.w / 2, rootTop + 14);
                } else {
                  spawnParticles(rootX + rt.def.w / 2, rootTop + 14, 12, '#DC2626', 180, 4);
                  triggerLifeLoss('hazard');
                }
                break;
              }
            }
          }

          // True Open Chasm / Irrigation / Acid Ocean / Boiling Lava / Oasis / Mist / Cold Water Fall Detection
          if (player.y + player.h > PIT_DEATH_Y) {
            if (activeConfig.theme === 'autumn_forest') {
              soundEngine.playAcidSplash();
              spawnParticles(player.x + player.w / 2, GROUND_Y + 30, 14, '#F59E0B', 190, 4.5);
            } else if (activeConfig.theme === 'winter_snow') {
              soundEngine.playAcidSplash();
              spawnParticles(player.x + player.w / 2, GROUND_Y + 30, 16, '#BAE6FD', 200, 4.5);
            } else if (activeConfig.theme === 'meteor_storm') {
              soundEngine.playVolcanoErupt();
              spawnParticles(player.x + player.w / 2, GROUND_Y + 28, 18, '#F97316', 220, 5);
            } else if (activeConfig.theme === 'toxic_bridge') {
              soundEngine.playAcidSplash();
              spawnParticles(player.x + player.w / 2, GROUND_Y + 30, 16, '#4ADE80', 210, 4.5);
            } else if (activeConfig.theme === 'harvest_orchard') {
              spawnParticles(player.x + player.w / 2, GROUND_Y + 34, 14, '#7DD3FC', 190, 4.5);
            } else if (activeConfig.theme === 'egypt_desert') {
              spawnParticles(player.x + player.w / 2, GROUND_Y + 32, 14, '#38BDF8', 190, 4.5);
            } else if (activeConfig.theme === 'blue_moon') {
              spawnParticles(player.x + player.w / 2, GROUND_Y + 30, 14, '#DC2626', 185, 4.5);
            } else if (activeConfig.theme === 'fog_mystery') {
              soundEngine.playAcidSplash();
              spawnParticles(player.x + player.w / 2, GROUND_Y + 30, 16, '#5EEAD4', 195, 4.5);
            } else if (activeConfig.theme === 'dragon_realm') {
              soundEngine.playAcidSplash();
              spawnParticles(player.x + player.w / 2, GROUND_Y + 30, 16, '#A855F7', 195, 4.5);
            }
            triggerLifeLoss('fall');
          }

          // NPC Proximity, Facing, Automatic Dialogue Trigger & Animated Reaction State
          npcFacing = pxCenter <= NPC_POSITION.x ? -1 : 1;
          const near =
            Math.abs(pxCenter - NPC_POSITION.x) < 145 && player.y + player.h >= GROUND_Y - 140;
          if (near !== nearNpcRef.current) {
            nearNpcRef.current = near;
            setNearNpc(near);
            if (near && !gateUnlockedRef.current) {
              setStatusBanner(
                `${activeConfig.npcName}: "Jawab minimal ${NPC_PASS_SCORE_REQUIRED}/${NPC_QUESTIONS_PER_LEVEL} soal untuk melanjutkan ke Bendera Finis!"`
              );
            }
          }

          if (!gateUnlockedRef.current && player.x + player.w < NPC_INTERACT_TRIGGER_X - 45) {
            npcAutoTriggeredZoneRef.current = false;
          }

          // Automatic NPC Interaction upon entering trigger distance
          if (
            !gateUnlockedRef.current &&
            !npcAutoTriggeredZoneRef.current &&
            !deathLockRef.current &&
            respawnTimer <= 0 &&
            pipeTrap === null &&
            player.x + player.w >= NPC_INTERACT_TRIGGER_X &&
            player.y + player.h >= GROUND_Y - 140
          ) {
            npcAutoTriggeredZoneRef.current = true;
            npcExclaimTimer = NPC_EXCLAIM_DURATION;
            npcExclaimProgress = 0.05;
            npcFacing = pxCenter <= NPC_POSITION.x ? -1 : 1;
            player.facing = pxCenter <= NPC_POSITION.x ? 1 : -1;
            player.vx = 0;
            player.vy = 0;
            keysRef.current = {};
            touchDirRef.current = 0;
            jumpHeldRef.current = false;
            soundEngine.playNpcTalk();
            setStatusBanner(`${activeConfig.npcName} menyapamu! Bersiap memulai dialog ujian...`);
          }

          if (gateUnlockedRef.current) {
            npcReactionRef.current = 'pass';
          } else if (npcFailReactionTimerRef.current > 0) {
            npcReactionRef.current = 'fail';
          } else if (near) {
            npcReactionRef.current = 'greet';
          } else {
            npcReactionRef.current = 'idle';
          }

          // Fallback if resuming from saved state where NPC exam already passed
          if (
            gateUnlockedRef.current &&
            !victoryTriggeredRef.current &&
            player.x > FINISH_FLAG.x + 28
          ) {
            finishStage = 'flag_rising_walk_off';
            lockedCameraX = Math.max(
              0,
              Math.min(WORLD_WIDTH - logicalViewWidth, FINISH_FLAG.x - logicalViewWidth * 0.42)
            );
            keysRef.current = {};
            touchDirRef.current = 0;
            jumpHeldRef.current = false;
            soundEngine.playFlagVictory();
            spawnParticles(FINISH_FLAG.x, FINISH_FLAG.y - 125, 26, '#FACC15', 240, 5);
            spawnParticles(FINISH_FLAG.x, FINISH_FLAG.y - 95, 22, '#34D399', 220, 4.5);
            spawnLabel(
              FINISH_FLAG.x,
              FINISH_FLAG.y - FINISH_FLAG.poleHeight - 24,
              'BENDERA BERKIBAR!',
              '#FEF08A'
            );
            setStatusBanner('Bendera Finis berkibar! Karakter melangkah keluar layar...');
          }

          // Level Progress Percentage toward Finish Flag
          const pct = Math.min(
            100,
            Math.max(
              0,
              Math.round(
                ((player.x - PLAYER_START.x) / (FINISH_FLAG.x - PLAYER_START.x)) * 100
              )
            )
          );
          if (Math.abs(pct - lastProgressReport) >= 1) {
            lastProgressReport = pct;
            setProgressPct(pct);
          }
        }

        // 8. Particles & Floating Labels
        for (let i = particles.length - 1; i >= 0; i -= 1) {
          const pt = particles[i];
          pt.life -= dt;
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vy += 420 * dt;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        for (let i = floatingLabels.length - 1; i >= 0; i -= 1) {
          const lbl = floatingLabels[i];
          lbl.life -= dt;
          lbl.y += lbl.vy * dt;
          if (lbl.life <= 0) floatingLabels.splice(i, 1);
        }

        // 9. Smooth Camera Follow (locked onto Box Quiz area until answered, or Finish Flag during victory)
        if (lockedCameraX !== null) {
          cameraX += (lockedCameraX - cameraX) * Math.min(1, dt * 6);
        } else {
          const lookAhead = player.facing * 70;
          const desiredCamX = Math.max(
            0,
            Math.min(
              maxAllowedCamX,
              player.x + player.w / 2 + lookAhead - logicalViewWidth * 0.42
            )
          );
          cameraX += (desiredCamX - cameraX) * Math.min(1, dt * 8.5);
          if (finishStage === 'none') {
            if (player.x + player.w + 24 > cameraX + logicalViewWidth) {
              cameraX = Math.min(
                maxAllowedCamX,
                Math.max(cameraX, player.x + player.w + 24 - logicalViewWidth)
              );
            }
            if (player.x < cameraX + 6) {
              cameraX = Math.max(0, Math.min(cameraX, player.x - 6));
            }
            cameraX = Math.max(0, Math.min(maxAllowedCamX, cameraX));
          }
        }
      }

      // Render 2D World
      ctx.save();
      ctx.scale(scale, scale);
      renderPlatformerWorld(ctx, {
        time: simTime,
        cameraX,
        viewWidth: logicalViewWidth,
        theme: activeConfig.theme,
        scenicProps: activeConfig.scenicProps,
        npcPosition: NPC_POSITION,
        finishFlag: FINISH_FLAG,
        staticPlatforms: STATIC_PLATFORMS,
        fragileStates: fragilePlatformsMap,
        collapsingStates: collapsingBridgesMap,
        crackedIceStates: crackedIceMap,
        movingPlatforms: movingPlatforms.map((m) => ({
          id: m.def.id,
          x: m.x,
          y: m.y,
          w: m.w,
          h: m.h,
          kind: m.def.kind,
        })),
        hazards: hazards.map((hz) => ({
          id: hz.id,
          kind: hz.kind,
          x: hz.x,
          y: hz.y,
          w: hz.w,
          h: hz.h,
          dir: hz.dir,
          boarMode: hz.boarMode,
          salamanderMode: hz.salamanderMode,
          scorpionMode: hz.scorpionMode,
          batMode: hz.batMode,
          snakeMode: hz.snakeMode,
          emergeProgress: hz.emergeProgress,
          vultureMode: hz.vultureMode,
          mummyMode: hz.mummyMode,
          ghostMode: hz.ghostMode,
          skullMode: hz.skullMode,
          foxMode: hz.foxMode,
          owlMode: hz.owlMode,
          tupaiMode: hz.tupaiMode,
          rubahMode: hz.rubahMode,
          crowMode: hz.crowMode,
          wolfMode: hz.wolfMode,
          whiteGhostMode: hz.whiteGhostMode,
          whiteGhostChargeRatio: hz.whiteGhostChargeRatio,
          phoenixMode: hz.phoenixMode,
          dragonMode: hz.dragonMode,
          dragonBreathProgress: hz.dragonBreathProgress,
          emergedRatio: hz.emergedRatio,
          warningActive: hz.warningActive,
          anchorTopY: hz.anchorTopY,
        })),
        swingingAxes: swingingAxesState.map((axe) => ({
          id: axe.id,
          pivotX: axe.pivotX,
          pivotY: axe.pivotY,
          chainLength: axe.chainLength,
          angleRad: axe.angleRad,
          axeHeadW: axe.axeHeadW,
          axeHeadH: axe.axeHeadH,
        })),
        volcanoes: volcanoesState.map((v) => ({
          id: v.id,
          x: v.x,
          y: v.y,
          w: v.w,
          h: v.h,
          state: v.state,
          warningProgress: v.warningProgress,
        })),
        sandstorm: sandstormState
          ? {
              phase: sandstormState.phase,
              wallX: sandstormState.wallX,
              wallWidth: sandstormState.wallWidth,
              safeCeilingY: sandstormState.def.safeCeilingY,
              zoneMinX: sandstormState.def.zoneMinX,
              zoneMaxX: sandstormState.def.zoneMaxX,
              shelterMinX: sandstormState.def.shelterMinX,
              shelterMaxX: sandstormState.def.shelterMaxX,
              intensity: sandstormState.intensity,
            }
          : undefined,
        rollingSnowballs: activeSnowballs.map((sb) => ({
          x: sb.x,
          y: sb.y,
          radius: sb.radius,
          rotationRad: sb.rotationRad,
          dir: sb.dir,
        })),
        blizzard: blizzardState
          ? {
              phase: blizzardState.phase,
              zoneMinX: blizzardState.def.zoneMinX,
              zoneMaxX: blizzardState.def.zoneMaxX,
              inZone: blizzardState.inZone,
              inShelter: blizzardState.inShelter,
              shelters: blizzardState.def.shelters,
            }
          : undefined,
        thornyRoots: thornyRootsState.map((rt) => ({
          id: rt.def.id,
          x: rt.def.x,
          y: rt.def.y,
          w: rt.def.w,
          h: rt.def.h,
          sweepRangeX: rt.def.sweepRangeX,
          sweepOffsetX: rt.sweepOffsetX,
          emergedRatio: rt.emergedRatio,
          phase: rt.phase,
          warningProgress: rt.warningProgress,
        })),
        acornRainZones: acornRainState.map((rz) => ({
          id: rz.def.id,
          zoneMinX: rz.def.zoneMinX,
          zoneMaxX: rz.def.zoneMaxX,
          phase: rz.phase,
          warningProgress: rz.warningProgress,
        })),
        fallingAcorns: fallingAcorns.map((ac) => ({
          x: ac.x,
          y: ac.y,
          rotationRad: ac.rotationRad,
        })),
        fogAnomalyZones: fogAnomalyState.map((fz) => ({
          id: fz.def.id,
          zoneMinX: fz.def.zoneMinX,
          zoneMaxX: fz.def.zoneMaxX,
          groundY: fz.def.groundY,
          safeCeilingY: fz.def.safeCeilingY,
          phase: fz.phase,
          warningProgress: fz.warningProgress,
        })),
        crystalRainZones: crystalRainState.map((rz) => ({
          id: rz.def.id,
          zoneMinX: rz.def.zoneMinX,
          zoneMaxX: rz.def.zoneMaxX,
          groundY: rz.def.groundY,
          phase: rz.phase,
          warningProgress: rz.warningProgress,
          upcomingSlots: rz.upcomingSlots,
        })),
        fallingCrystals: fallingCrystals.map((cr) => ({
          x: cr.x,
          y: cr.y,
          targetGroundY: cr.targetGroundY,
          size: cr.size,
          colorVariant: cr.colorVariant,
          rotationRad: cr.rotationRad,
        })),
        dragonEnergyHeads: dragonEnergyHeadsState.map((dh) => ({
          id: dh.def.id,
          x: dh.def.x,
          baseY: dh.def.baseY,
          emergeY: dh.def.emergeY,
          dir: dh.dir,
          phase: dh.phase,
          emergeRatio: dh.emergeRatio,
          chargeRatio: dh.chargeRatio,
        })),
        arrowTraps: arrowTrapsState.map((t) => ({
          x: t.x,
          y: t.y,
          dir: t.dir,
          warningProgress: t.warningProgress,
        })),
        projectiles: projectiles.map((p) => ({
          kind: p.kind,
          x: p.x,
          y: p.y,
          dir: p.dir,
          angleRad: p.angleRad,
        })),
        coins,
        mysteryBlocks,
        nearNpc: nearNpcRef.current,
        npcReaction: npcExamOpenRef.current ? 'talk' : npcReactionRef.current,
        npcFacing,
        npcExclaimProgress,
        examPassed: gateUnlockedRef.current,
        flagSlideProgress,
        player: {
          ...player,
          characterId: equippedLookRef.current.characterId,
          skinId: equippedLookRef.current.skinId,
          activeBuff: finishStage === 'none' ? activeBuffRef.current : null,
          buffTimer: buffTimerRef.current,
          ghostExpireShowSkeleton:
            finishStage === 'none' &&
            ghostExpireTimer > 0 &&
            Math.min(
              7,
              Math.floor((GHOST_EXPIRE_BLINK_DURATION - ghostExpireTimer) / 0.11)
            ) %
              2 ===
              1,
          invulnImpactTimer,
          speedTrail: activeBuffRef.current === 'speed_boost' ? speedTrail : undefined,
        },
        particles,
        floatingLabels,
      });
      ctx.restore();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [runKey]);

  const currentAttemptState: NpcActiveAttemptState = assignment.npcAttempt || {
    attemptNumber: 1,
    questionOrder: assignment.npcQuestionIds,
    optionOrders: {},
    currentIndex: 0,
    answers: {},
  };

  const touchControlsMode = settings.showTouchControls ?? 'auto';
  const renderTouchControls =
    touchControlsMode === 'always'
      ? true
      : touchControlsMode === 'off'
        ? false
        : isTouchDevice;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden select-none bg-[#F0F8FF]"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Top HUD Bar */}
      <div className="pointer-events-none absolute top-2.5 inset-x-2.5 sm:top-3 sm:inset-x-4 z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 px-3 py-1.5 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[#54BCEB]/70 text-[#29445A] shadow-lg shadow-[#319FD8]/15">
          <div className="flex items-center gap-1" aria-label={`Nyawa tersisa ${lives} dari ${MAX_LIVES}`}>
            {[0, 1, 2].map((idx) => (
              <Heart
                key={idx}
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  idx < lives ? 'text-[#C83E53] fill-[#C83E53]' : 'text-[#CFEAF8]'
                }`}
              />
            ))}
            <span className="ml-1 font-mono tabular-nums text-xs sm:text-sm font-bold text-[#C83E53]">
              {lives}/{MAX_LIVES}
            </span>
          </div>

          <span className="hidden sm:inline text-[#B6DFF4]">|</span>
          <span className="hidden sm:inline text-xs font-bold text-[#1D82BA]">
            {formatGradeCategoryLabel(profile.grade, profile.category)}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[#54BCEB]/70 text-xs text-[#29445A] shadow-lg shadow-[#319FD8]/15 min-w-[230px]">
          <Compass className="w-4 h-4 text-[#16847D] shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between text-[11px] text-[#4B6B84] mb-0.5">
              <span>Perjalanan</span>
              <span className="font-mono tabular-nums font-bold text-[#16847D]">{progressPct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#E3F3FC] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#54BCEB] via-[#54D6B0] to-[#EACB73] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 px-3 py-1.5 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[#54BCEB]/70 text-xs sm:text-sm text-[#29445A] shadow-lg shadow-[#319FD8]/15">
          <span
            className="inline-flex items-center gap-1 font-mono tabular-nums font-bold text-[#9C7314]"
            title={`Harta emas level: ${runCoins}/${levelConfig.coins.length}`}
          >
            <Coins className="w-4 h-4 text-[#B8861B]" />
            <span>+{runCoins * 10} Gold</span>
          </span>

          <span className="inline-flex items-center gap-1 font-mono tabular-nums font-bold text-[#1D82BA]">
            <Sparkles className="w-3.5 h-3.5 text-[#319FD8]" />
            <span>+{runXp} XP</span>
          </span>

          <span className="hidden sm:inline-flex items-center gap-1 font-mono tabular-nums font-bold text-[#16847D]">
            <Box className="w-3.5 h-3.5 text-[#25AFA7]" />
            <span>
              {usedBlocks.length}/{levelConfig.mysteryBlocks.length}
            </span>
          </span>

          {levelNumber === 7 && (
            <span
              className="hidden sm:inline-flex items-center gap-1 font-mono tabular-nums font-bold text-[#9C7314]"
              title="Token Clue untuk ujian NPC Level 7"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#C2911C]" />
              <span>{assignment.tokenClues ?? 0} Clue</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              const nextMusic = !settings.musicEnabled;
              onUpdateSettings({ ...settings, musicEnabled: nextMusic, musicUserSet: true });
              soundEngine.playClick();
            }}
            className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
              settings.musicEnabled
                ? 'bg-[#E6F7FF] border-[#54BCEB] text-[#1D82BA] hover:bg-[#D5EFFC]'
                : 'bg-[#F4FAFF] border-[#CFEAF8] text-[#4B6B84] hover:bg-[#E3F3FC]'
            }`}
            aria-label={settings.musicEnabled ? 'Matikan musik latar' : 'Nyalakan musik latar'}
            title={settings.musicEnabled ? 'Musik Latar: Aktif' : 'Musik Latar: Mati'}
          >
            <Music className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{settings.musicEnabled ? 'Musik On' : 'Musik Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPausePanel('main');
              setIsPausedMenu(true);
            }}
            className="ml-1 px-2.5 py-1 rounded-lg bg-[#F0F8FF] hover:bg-[#E3F3FC] border border-[#B6DFF4] text-[#29445A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            aria-label="Menu jeda permainan"
          >
            <Pause className="w-3.5 h-3.5 text-[#1D82BA]" />
            <Menu className="w-3.5 h-3.5 sm:hidden" />
            <span className="hidden sm:inline">Menu / Pause</span>
          </button>
        </div>
      </div>

      {/* Compact Objective Banner */}
      <div className="pointer-events-none absolute top-14 inset-x-3 z-20 flex flex-col items-center">
        <p className="px-3.5 py-1 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[#54BCEB]/70 text-[11px] sm:text-xs font-semibold text-[#29445A] text-center max-w-2xl truncate shadow-md">
          {statusBanner}
        </p>
      </div>

      {/* Top-Left Active Buff Notification HUD */}
      {activeBuffHud && (
        <div className="pointer-events-none absolute top-[5.35rem] sm:top-[5.5rem] left-2.5 sm:left-4 z-20 flex flex-col items-start">
          <div
            className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border-2 shadow-lg backdrop-blur-md ${MYSTERY_BUFFS[activeBuffHud.type].badgeBgClass} ${MYSTERY_BUFFS[activeBuffHud.type].badgeBorderClass} ${MYSTERY_BUFFS[activeBuffHud.type].badgeTextClass}`}
          >
            <MysteryBuffIcon type={activeBuffHud.type} className="w-5 h-5 shrink-0" />
            <div className="flex flex-col min-w-[132px]">
              <div className="flex items-center justify-between gap-3 text-xs font-bold">
                <span>{MYSTERY_BUFFS[activeBuffHud.type].name}</span>
                <span className="font-mono tabular-nums">
                  {activeBuffHud.remaining.toFixed(1)}s
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-black/10 overflow-hidden mt-0.5">
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{
                    width: `${Math.max(0, Math.min(100, (activeBuffHud.remaining / MYSTERY_BUFF_DURATION_SECONDS) * 100))}%`,
                    backgroundColor: MYSTERY_BUFFS[activeBuffHud.type].accentHex,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Controls Hint */}
      {!isModalActive && !levelDoneBannerOpen && (
        <div className="pointer-events-none hidden md:flex fixed bottom-3 inset-x-0 z-20 justify-center items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[#54BCEB]/70 text-xs font-medium text-[#29445A] shadow-lg">
            A/D atau Panah: Gerak · Shift: Lari · Spasi: Lompat · E: Interaksi NPC · P: Pause
          </span>
          {nearNpc && (
            <button
              type="button"
              onClick={() => openNpcInteraction(false)}
              className="pointer-events-auto px-4 py-1.5 rounded-xl bg-[#EACB73] hover:bg-[#DFBC5B] text-[#29445A] font-display font-bold text-xs shadow-xl inline-flex items-center gap-1.5 border-2 border-white transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{gateUnlocked ? 'Bicara NPC (E)' : 'Interaksi NPC Penjaga (E)'}</span>
            </button>
          )}
        </div>
      )}

      {/* Mobile, Tablet, or Always-Enabled Touch Controls */}
      {!isModalActive && !levelDoneBannerOpen && touchControlsMode !== 'off' && (
        <div className={renderTouchControls ? 'block' : 'lg:hidden'}>
          <TouchControls2D
            onDirectionChange={(dir) => {
              touchDirRef.current = dir;
            }}
            onJumpPress={() => {
              jumpBufferRef.current = 0.12;
              jumpHeldRef.current = true;
            }}
            onJumpRelease={() => {
              jumpHeldRef.current = false;
            }}
            onDescendPress={() => {
              touchDescendRef.current = true;
            }}
            onDescendRelease={() => {
              touchDescendRef.current = false;
            }}
            ghostMode={activeBuffHud?.type === 'ghost_mode'}
            nearNpc={nearNpc}
            gateUnlocked={gateUnlocked}
            onInteractNpc={() => openNpcInteraction(false)}
            onPause={() => {
              soundEngine.playClick();
              setPausePanel('main');
              setIsPausedMenu(true);
            }}
          />
        </div>
      )}

      {/* Full Pause Menu (Lanjut Bermain / Kembali ke Peta Dunia / Ulangi Level / Pengaturan) */}
      {isPausedMenu && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A4B]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border-2 border-[#54BCEB] bg-[#FFFFFF] p-6 space-y-5 shadow-[0_24px_60px_-15px_rgba(27,58,75,0.28)] text-[#29445A]">
            {pausePanel === 'main' && (
              <>
                <div className="text-center space-y-1.5">
                  <div className="flex justify-center pb-1">
                    <BrandLogo size="sm" theme="mint" />
                  </div>
                  <h2 id="pause-modal-title" className="font-display text-2xl font-bold text-[#29445A]">
                    Permainan Dijeda
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#1D82BA]">
                    Level {levelNumber} · {formatGradeCategoryLabel(profile.grade, profile.category)}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setIsPausedMenu(false);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#54D6B0] to-[#319FD8] hover:from-[#42C69F] hover:to-[#248EC6] text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-[#319FD8]/20 transition-all"
                  >
                    <Play className="w-4 h-4" />
                    <span>Lanjut Bermain</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      persistSnapshotFnRef.current?.();
                      onExitToWorldMap();
                    }}
                    className="w-full py-2.5 rounded-xl border border-[#54BCEB] bg-[#F0F8FF] hover:bg-[#E3F3FC] text-[#1D82BA] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Kembali ke Peta Dunia</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPausePanel('confirm_restart');
                    }}
                    className="w-full py-2.5 rounded-xl border border-[#EACB73] bg-[#FFFDF3] hover:bg-[#FBF3D5] text-[#9C7314] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Ulangi Level</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPausePanel('settings');
                    }}
                    className="w-full py-2.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Sliders className="w-4 h-4 text-[#1D82BA]" />
                    <span>Pengaturan</span>
                  </button>
                </div>
              </>
            )}

            {pausePanel === 'confirm_restart' && (
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FFFDF3] border border-[#EACB73] flex items-center justify-center mx-auto text-[#9C7314]">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h2 id="pause-modal-title" className="font-display text-xl font-bold text-[#29445A]">
                    Ulangi Level {levelNumber}?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4B6B84] leading-relaxed">
                    Nyawa dan posisi level akan diulang dari awal. XP, Gold, dan Badge permanen di akunmu tidak akan terhapus.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPausePanel('main');
                    }}
                    className="py-2.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] font-semibold text-sm transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPausePanel('main');
                      handleRestartLevel();
                    }}
                    className="py-2.5 rounded-xl bg-gradient-to-r from-[#F5DE96] to-[#EACB73] hover:from-[#F2D57E] hover:to-[#DFBC5B] text-[#29445A] font-display font-bold text-sm shadow-sm transition-all"
                  >
                    Ya, Ulangi Level
                  </button>
                </div>
              </div>
            )}

            {pausePanel === 'settings' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E3F3FC] pb-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPausePanel('main');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D82BA] hover:text-[#319FD8]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Kembali</span>
                  </button>
                  <h2 id="pause-modal-title" className="font-display text-lg font-bold text-[#29445A]">
                    Pengaturan Game
                  </h2>
                  <span className="w-14" />
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      const next = {
                        ...settings,
                        musicEnabled: !settings.musicEnabled,
                        musicUserSet: true,
                      };
                      soundEngine.updateSettings(next);
                      onUpdateSettings(next);
                      soundEngine.playClick();
                    }}
                    className={`py-2.5 px-3 rounded-xl border font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      settings.musicEnabled
                        ? 'border-[#319FD8] bg-[#E6F7FF] text-[#1D82BA]'
                        : 'border-[#CFEAF8] bg-[#F7FBFF] text-[#4B6B84]'
                    }`}
                  >
                    <Music className="w-4 h-4" />
                    <span>Musik: {settings.musicEnabled ? 'Aktif' : 'Mati'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      const nextSfx = !settings.sfxEnabled;
                      const next = { ...settings, sfxEnabled: nextSfx };
                      soundEngine.updateSettings(next);
                      onUpdateSettings(next);
                      if (nextSfx) soundEngine.playClick();
                    }}
                    className={`py-2.5 px-3 rounded-xl border font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      settings.sfxEnabled
                        ? 'border-[#25AFA7] bg-[#EFFCF8] text-[#16847D]'
                        : 'border-[#CFEAF8] bg-[#F7FBFF] text-[#4B6B84]'
                    }`}
                  >
                    {settings.sfxEnabled ? (
                      <Volume2 className="w-4 h-4" />
                    ) : (
                      <VolumeX className="w-4 h-4" />
                    )}
                    <span>SFX: {settings.sfxEnabled ? 'Aktif' : 'Mati'}</span>
                  </button>
                </div>

                {/* Master Mute Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    const nextMuted = !settings.muted;
                    const next = { ...settings, muted: nextMuted };
                    soundEngine.updateSettings(next);
                    onUpdateSettings(next);
                    if (!nextMuted) soundEngine.playClick();
                  }}
                  className={`w-full py-2 px-3 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    settings.muted
                      ? 'border-[#F4A3B0] bg-[#FFF1F3] text-[#C83E53]'
                      : 'border-[#54D6B0]/70 bg-[#EFFCF8] text-[#16847D]'
                  }`}
                >
                  {settings.muted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>
                    {settings.muted ? 'Semua Suara Dibisukan (Klik untuk Aktifkan)' : 'Semua Suara Aktif (Klik untuk Bisukan)'}
                  </span>
                </button>

                {/* Volume Slider */}
                <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#29445A] font-semibold">Volume Audio</span>
                    <span className="font-mono text-[#1D82BA] font-bold">
                      {settings.volume}%{settings.muted ? ' (Mute)' : ''}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={settings.volume}
                    onChange={(e) => {
                      soundEngine.unlock();
                      const nextVolume = Number(e.target.value);
                      const next = {
                        ...settings,
                        volume: nextVolume,
                        muted: nextVolume > 0 && settings.muted ? false : settings.muted,
                      };
                      soundEngine.updateSettings(next);
                      onUpdateSettings(next);
                    }}
                    className="w-full accent-[#319FD8] cursor-pointer"
                    aria-label="Volume audio"
                  />
                </div>

                {/* Touch Controls Display Mode */}
                <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-2">
                  <p className="text-xs text-[#29445A] font-semibold flex items-center gap-1.5">
                    <Gamepad2 className="w-4 h-4 text-[#16847D]" />
                    <span>Kontrol Sentuh di Layar</span>
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                    {(
                      [
                        { id: 'auto', label: 'Otomatis' },
                        { id: 'always', label: 'Tampilkan' },
                        { id: 'off', label: 'Sembunyikan' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onUpdateSettings({ ...settings, showTouchControls: opt.id });
                        }}
                        className={`py-1.5 px-2 rounded-lg border font-semibold transition-colors ${
                          touchControlsMode === opt.id
                            ? 'border-[#25AFA7] bg-[#EFFCF8] text-[#16847D]'
                            : 'border-[#CFEAF8] bg-[#FFFFFF] text-[#4B6B84] hover:text-[#29445A]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Keyboard Controls Hint */}
                <div className="p-3 rounded-xl bg-[#F7FBFF] border border-[#CFEAF8] space-y-1.5 text-[11px] text-[#4B6B84]">
                  <p className="font-semibold text-[#29445A] flex items-center gap-1.5">
                    <Keyboard className="w-3.5 h-3.5 text-[#9C7314]" />
                    <span>Kontrol Keyboard</span>
                  </p>
                  <p>A / D atau Panah: Jalan · Shift: Lari · Spasi / W: Lompat</p>
                  <p>E: Bicara {levelConfig.npcName} · P / Esc: Menu Jeda</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mystery Block Mission Modal */}
      {activeMysteryModal && (
        <MysteryBlockModal
          payload={activeMysteryModal}
          accountId={profile.id}
          nickname={profile.nickname}
          levelNumber={levelNumber}
          bankId={activeBankId}
          grade={profile.grade}
          category={profile.category}
          runCount={assignment.runCount}
          onComplete={(res) => {
            if (!usedBlocksRef.current.has(res.blockId)) {
              usedBlocksRef.current.add(res.blockId);
              setUsedBlocks(Array.from(usedBlocksRef.current));
              setRunXp((x) => x + res.xpEarned);
              onCompleteMysteryQuest(res);
            }
            if (res.isCorrect && res.grantedBuff) {
              grantedBuffsInRunRef.current = [...grantedBuffsInRunRef.current, res.grantedBuff];
              activeBuffRef.current = res.grantedBuff;
              buffTimerRef.current = MYSTERY_BUFF_DURATION_SECONDS;
              setActiveBuffHud({
                type: res.grantedBuff,
                remaining: MYSTERY_BUFF_DURATION_SECONDS,
              });
              setStatusBanner(
                `Kotak #${activeMysteryModal.blockOrder}: Buff ${MYSTERY_BUFFS[res.grantedBuff].name} aktif selama 8 detik!`
              );
            } else {
              setStatusBanner(
                `Kotak #${activeMysteryModal.blockOrder}: Jawaban salah (tanpa buff). Lanjutkan petualangan!`
              );
            }
            setActiveMysteryModal(null);
          }}
        />
      )}

      {/* NPC Final Exam Modal (Dialogue -> NEXT -> 4 Questions -> >= 3/4 -> Open Gate) */}
      {npcExamOpen && npcExamData && (
        <NpcExamModal
          exam={npcExamData}
          attemptState={currentAttemptState}
          accountId={profile.id}
          nickname={profile.nickname}
          levelNumber={levelNumber}
          bankId={activeBankId}
          grade={profile.grade}
          category={profile.category}
          runCount={assignment.runCount}
          gateAlreadyUnlocked={gateUnlocked}
          availableTokenClues={assignment.tokenClues ?? 0}
          onConsumeTokenClue={onConsumeTokenClue}
          onAnswerQuestion={(rec, nextIdx) => {
            onAnswerNpcQuestion(rec, nextIdx);
          }}
          onRetryFailedExam={(failedSummary) => {
            npcFailReactionTimerRef.current = 4;
            onRetryFailedNpcExam(failedSummary);
          }}
          onClose={() => {
            const answerList = Object.values(currentAttemptState.answers || {});
            const hasWrongAnswer = answerList.some((r) => !r.isCorrect);
            const failedCompletedExam =
              answerList.length >= NPC_QUESTIONS_PER_LEVEL &&
              answerList.filter((r) => r.isCorrect).length < NPC_PASS_SCORE_REQUIRED;
            if (!gateUnlockedRef.current && (hasWrongAnswer || failedCompletedExam)) {
              npcFailReactionTimerRef.current = 4;
            }
            setNpcExamOpen(false);
          }}
          onExamSuccess={(summary) => {
            gateUnlockedRef.current = true;
            npcExamPassedTriggerRef.current = true;
            npcReactionRef.current = 'pass';
            setGateUnlocked(true);
            setRunXp((x) => x + summary.xpEarned);
            setStatusBanner(
              `Ujian ${levelConfig.npcName} lulus! Karakter bersiap berjalan melewati Bendera Finis...`
            );
            onCompleteNpcExam(summary);
            setNpcExamOpen(false);
          }}
        />
      )}

      {/* Stage 5 Finish Banner over Live World (clouds & flag remain visible behind!) */}
      {levelDoneBannerOpen && !victoryOpen && (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center p-4">
          <div className="rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border-4 border-[#EACB73] px-8 py-6 sm:px-12 sm:py-8 shadow-[0_24px_60px_-15px_rgba(27,58,75,0.32)] text-center space-y-2 animate-bounce text-[#29445A]">
            <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#16847D]">
              ★ BENDERA FINIS BERKIBAR ★
            </p>
            <h2 className="font-mono text-3xl sm:text-5xl font-black tracking-tight text-[#9C7314]">
              LEVEL {levelNumber} SELESAI!
            </h2>
            <p className="font-mono text-xs sm:text-sm font-semibold text-[#1D82BA]">
              Menyiapkan rincian skor & hadiah...
            </p>
          </div>
        </div>
      )}

      {/* Game Over Modal (Triggered strictly at 0/3 Lives) */}
      {gameOverOpen && (
        <GameOverModal
          levelNumber={levelNumber}
          coinsCollectedInRun={collectedCoinsRef.current.size}
          mysteryCompleted={usedBlocks.length}
          totalMysteryBlocks={levelConfig.mysteryBlocks.length}
          onRetryLevel={handleRestartLevel}
          onExitToWorldMap={onExitToWorldMap}
        />
      )}

      {/* LEVEL COMPLETED! Screen */}
      {victoryOpen && victorySummary && (
        <WorldVictoryModal
          levelNumber={levelNumber}
          summary={victorySummary}
          totalProfileGold={profile.gold}
          totalProfileXp={profile.xp}
          maxLives={MAX_LIVES}
          unlockedNextLevel={unlockedNextLevel}
          newlyUnlockedBadgeIds={victoryBadges}
          onOpenWorldMap={onExitToWorldMap}
          onReplayLevel={handleRestartLevel}
          onContinueNextLevel={() => onContinueToNextLevel(Math.min(10, levelNumber + 1))}
        />
      )}
    </div>
  );
};
