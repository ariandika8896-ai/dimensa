import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  MapPin,
} from 'lucide-react';
import { PlayerProfile } from '../types/game';
import {
  computeLevelStars,
  WORLD_LEVELS,
} from '../data/worldLevels';
import { GAME_IMAGES } from '../data/assets';
import { WorldMapLandmark } from './WorldMapLandmark';
import { soundEngine } from '../utils/audio';

interface WorldMapViewProps {
  profile: PlayerProfile;
  initialSelectedLevel?: number;
  visitKey?: number;
  isTabActive?: boolean;
  animationsEnabled?: boolean;
  onStartWorldLevel: (levelNumber: number) => void;
  onBackToDashboard: () => void;
}

const MAP_REGION_LABELS: Record<number, string> = {
  1: 'Pegunungan',
  2: 'Panen Raya',
  3: 'Hutan Beracun',
  4: 'Gunung Berapi',
  5: 'Gurun',
  6: 'Blood Moon',
  7: 'Pulau Salju',
  8: 'Hutan Senja',
  9: 'Hutan Aurora',
  10: 'Dragon Realm',
};

// Pin-tip coordinates (in 0..100% map space) aligned to the vertically extended 1376x880 mobile island artwork
// Formula: y_new = (80 + y_orig * 7.68) / 8.80
const REGION_PIN_COORDS: Record<number, { x: number; y: number }> = {
  1: { x: 23, y: 44.0 },
  2: { x: 30, y: 65.8 },
  3: { x: 49, y: 49.2 },
  4: { x: 52, y: 64.1 },
  5: { x: 64, y: 75.4 },
  6: { x: 88.3, y: 78.2 },
  7: { x: 80.5, y: 51.7 },
  8: { x: 76.7, y: 30.2 },
  9: { x: 62.1, y: 20.0 },
  10: { x: 20.1, y: 27.8 },
};

// Pin-tip coordinates mapped identically to the 2176x880 laptop/desktop panorama
const REGION_PIN_COORDS_WIDE: Record<number, { x: number; y: number }> = {
  1: { x: 32.9, y: 44.0 },
  2: { x: 37.4, y: 65.8 },
  3: { x: 49.4, y: 49.2 },
  4: { x: 51.3, y: 64.1 },
  5: { x: 58.9, y: 75.4 },
  6: { x: 74.2, y: 78.2 },
  7: { x: 69.3, y: 51.7 },
  8: { x: 66.9, y: 30.2 },
  9: { x: 57.7, y: 20.0 },
  10: { x: 31.1, y: 27.8 },
};

// Natural terrain waypoints between specific levels so the dotted trail curves organically through valleys, bridges & straits
const TRAIL_WAYPOINTS_AFTER: Record<number, { x: number; y: number }[]> = {
  2: [{ x: 40, y: 56.2 }],
  5: [{ x: 77, y: 69.3 }],
  6: [{ x: 81, y: 61.5 }],
  7: [{ x: 84.5, y: 42.5 }],
  8: [
    { x: 67.7, y: 31.2 },
    { x: 63.9, y: 25.8 },
  ],
  9: [
    { x: 54.1, y: 25.2 },
    { x: 44.6, y: 34.5 },
    { x: 33.9, y: 35.8 },
  ],
};

const TRAIL_WAYPOINTS_AFTER_WIDE: Record<number, { x: number; y: number }[]> = {
  2: [{ x: 43.7, y: 56.2 }],
  5: [{ x: 67.1, y: 69.3 }],
  6: [{ x: 69.6, y: 61.5 }],
  7: [{ x: 71.8, y: 42.5 }],
  8: [
    { x: 61.2, y: 31.2 },
    { x: 58.8, y: 25.8 },
  ],
  9: [
    { x: 52.6, y: 25.2 },
    { x: 46.6, y: 34.5 },
    { x: 39.8, y: 35.8 },
  ],
};

const OPENING_DUST_PARTICLES = [
  { id: 'od1', side: 'left' as const, top: '24%', size: 6, color: '#FDE68A', delay: '0.28s' },
  { id: 'od2', side: 'left' as const, top: '36%', size: 4, color: '#67E8F9', delay: '0.45s' },
  { id: 'od3', side: 'left' as const, top: '48%', size: 7, color: '#FEF08A', delay: '0.35s' },
  { id: 'od4', side: 'left' as const, top: '60%', size: 5, color: '#7DD3FC', delay: '0.55s' },
  { id: 'od5', side: 'left' as const, top: '72%', size: 4, color: '#FDE68A', delay: '0.42s' },
  { id: 'od6', side: 'left' as const, top: '82%', size: 5, color: '#BAE6FD', delay: '0.62s' },
  { id: 'od7', side: 'right' as const, top: '22%', size: 5, color: '#67E8F9', delay: '0.32s' },
  { id: 'od8', side: 'right' as const, top: '34%', size: 6, color: '#FDE68A', delay: '0.48s' },
  { id: 'od9', side: 'right' as const, top: '46%', size: 4, color: '#BAE6FD', delay: '0.38s' },
  { id: 'od10', side: 'right' as const, top: '58%', size: 7, color: '#FEF08A', delay: '0.52s' },
  { id: 'od11', side: 'right' as const, top: '69%', size: 4, color: '#7DD3FC', delay: '0.44s' },
  { id: 'od12', side: 'right' as const, top: '80%', size: 5, color: '#FDE68A', delay: '0.60s' },
];


function buildNaturalTrailPoints(
  maxLevel: number,
  pinCoords: Record<number, { x: number; y: number }>,
  waypointsAfter: Record<number, { x: number; y: number }[]>
): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  for (let lvl = 1; lvl <= maxLevel; lvl += 1) {
    const coord = pinCoords[lvl];
    if (coord) pts.push(coord);
    if (lvl < maxLevel && waypointsAfter[lvl]) {
      pts.push(...waypointsAfter[lvl]);
    }
  }
  return pts;
}

/**
 * Generates a smooth winding cubic-bezier SVG path through level coordinates (in 0..100 space).
 */
function buildSmoothWindingPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export const WorldMapView: React.FC<WorldMapViewProps> = React.memo(({
  profile,
  visitKey = 0,
  isTabActive = true,
  animationsEnabled = true,
  onStartWorldLevel,
  onBackToDashboard,
}) => {
  const unlockedLevel = Math.max(1, profile.unlockedWorldLevel || 1);
  const completedLevels = profile.completedWorldLevels || [];
  const [mapBgFailed, setMapBgFailed] = useState(false);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [isWideMap, setIsWideMap] = useState<boolean>(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 640px)').matches
  );

  // Play the scroll unfurl opening only on the first visit (or explicit level-return visitKey bump),
  // never blocking subsequent instant tab switches back from Materi / Video / Shop.
  const [openingCycle, setOpeningCycle] = useState<number>(() =>
    isTabActive && animationsEnabled ? 1 : 0
  );
  const [showScrollCurtains, setShowScrollCurtains] = useState<boolean>(
    () => isTabActive && animationsEnabled
  );
  const [isPageVisible, setIsPageVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  const openingTimerRef = useRef<number | null>(null);
  const hasPlayedInitialOpeningRef = useRef<boolean>(isTabActive && animationsEnabled);
  const lastVisitKeyRef = useRef<number>(visitKey);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(min-width: 640px)');
    const syncViewportMode = () => setIsWideMap(mq.matches);
    syncViewportMode();
    mq.addEventListener('change', syncViewportMode);
    return () => mq.removeEventListener('change', syncViewportMode);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const handleVisibility = () => {
      setIsPageVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (!lockedNotice) return undefined;
    const timer = window.setTimeout(() => setLockedNotice(null), 3600);
    return () => window.clearTimeout(timer);
  }, [lockedNotice]);

  useEffect(() => {
    const clearOpeningTimer = () => {
      if (openingTimerRef.current !== null) {
        window.clearTimeout(openingTimerRef.current);
        openingTimerRef.current = null;
      }
    };

    if (!isTabActive || !animationsEnabled) {
      clearOpeningTimer();
      setShowScrollCurtains(false);
      lastVisitKeyRef.current = visitKey;
      return undefined;
    }

    const explicitVisitTrigger = lastVisitKeyRef.current !== visitKey;
    lastVisitKeyRef.current = visitKey;

    if (!hasPlayedInitialOpeningRef.current || explicitVisitTrigger) {
      hasPlayedInitialOpeningRef.current = true;
      setOpeningCycle((c) => c + 1);
      setShowScrollCurtains(true);
      clearOpeningTimer();
      openingTimerRef.current = window.setTimeout(() => {
        setShowScrollCurtains(false);
        openingTimerRef.current = null;
      }, 3600);
    }

    return clearOpeningTimer;
  }, [isTabActive, visitKey, animationsEnabled]);

  const ambientPaused = !isTabActive || !isPageVisible || !animationsEnabled;
  const playOpening = animationsEnabled && openingCycle > 0 && showScrollCurtains;

  const completedCount = completedLevels.length;
  const journeyPercent = Math.round((completedCount / WORLD_LEVELS.length) * 100);

  // Only ONE active & uncompleted level floats up and down based on persisted player progress
  const activeFloatingLevel = useMemo(() => {
    if (!completedLevels.includes(unlockedLevel)) {
      return unlockedLevel;
    }
    const nextUncompleted = WORLD_LEVELS.find(
      (l) => l.levelNumber <= unlockedLevel && !completedLevels.includes(l.levelNumber)
    );
    return nextUncompleted ? nextUncompleted.levelNumber : null;
  }, [unlockedLevel, completedLevels]);

  const levelStarsMap = useMemo(() => {
    const map: Record<number, number> = {};
    WORLD_LEVELS.forEach((lvl) => {
      map[lvl.levelNumber] = computeLevelStars(profile, lvl.levelNumber);
    });
    return map;
  }, [profile]);

  const totalStarsEarned = useMemo(
    () => Object.values(levelStarsMap).reduce((sum, s) => sum + s, 0),
    [levelStarsMap]
  );

  const activePinCoords = isWideMap ? REGION_PIN_COORDS_WIDE : REGION_PIN_COORDS;
  const activeWaypointsAfter = isWideMap ? TRAIL_WAYPOINTS_AFTER_WIDE : TRAIL_WAYPOINTS_AFTER;
  const activeMapImage = isWideMap
    ? GAME_IMAGES.fantasyWorldMapTenRealmsWide
    : GAME_IMAGES.fantasyWorldMapTenRealms;

  const fullPathD = useMemo(
    () =>
      buildSmoothWindingPath(
        buildNaturalTrailPoints(WORLD_LEVELS.length, activePinCoords, activeWaypointsAfter)
      ),
    [activePinCoords, activeWaypointsAfter]
  );

  const unlockedPathD = useMemo(() => {
    const pts = buildNaturalTrailPoints(unlockedLevel, activePinCoords, activeWaypointsAfter);
    return pts.length >= 2 ? buildSmoothWindingPath(pts) : '';
  }, [unlockedLevel, activePinCoords, activeWaypointsAfter]);

  return (
    <div className="max-w-7xl mx-auto px-2.5 sm:px-5 py-1.5 sm:py-2 space-y-1.5 sm:space-y-2">
      {/* Header & Summary Telemetry */}
      <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] px-3.5 py-2 sm:px-5 sm:py-2.5 space-y-1.5 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold text-[#1D82BA] flex items-center gap-1.5 leading-tight">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>PETA DUNIA · JALUR UTAMA LEVEL 1–10</span>
          </p>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBackToDashboard();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-xs font-semibold shadow-sm whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#1D82BA] shrink-0" />
            <span>Kembali ke Dashboard</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 sm:gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-2xl font-bold text-[#29445A] leading-tight [text-wrap:balance]">
              EKSPEDISI PULAU MISTERI
            </h1>
            <p className="text-[11px] sm:text-xs text-[#4B6B84] leading-snug">
              Jelajahi sepuluh pulau penuh misteri, temukan berbagai tantangan, dan taklukkan setiap wilayah dalam petualanganmu.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 shrink-0">
            <div className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
              <p className="text-[10px] font-medium text-[#4B6B84]">Level Terbuka</p>
              <p className="font-mono tabular-nums text-sm sm:text-base font-bold text-[#1D82BA] leading-tight">
                Level {unlockedLevel}
              </p>
            </div>
            <div className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/60">
              <p className="text-[10px] font-medium text-[#187B74]">Level Selesai</p>
              <p className="font-mono tabular-nums text-sm sm:text-base font-bold text-[#16847D] leading-tight">
                {completedCount}/{WORLD_LEVELS.length}
              </p>
            </div>
            <div className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-[#FFFDF3] border border-[#EACB73]/75">
              <p className="text-[10px] font-medium text-[#7A5E18]">Total Bintang</p>
              <p className="font-mono tabular-nums text-sm sm:text-base font-bold text-[#9C7314] leading-tight">
                {totalStarsEarned}/30
              </p>
            </div>
            <div className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-[#FFFDF3] border border-[#EACB73]/65">
              <p className="text-[10px] font-medium text-[#7A5E18]">Total Gold</p>
              <p className="font-mono tabular-nums text-sm sm:text-base font-bold text-[#9C7314] leading-tight">
                {profile.gold} Gold
              </p>
            </div>
          </div>
        </div>

        {/* Journey Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="text-[#29445A] font-semibold">Progress Peta Dunia</span>
            <span className="font-mono tabular-nums text-[#16847D] font-bold">
              {journeyPercent}% ({completedCount} dari 10 Level tuntas)
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#E3F3FC] border border-[#C5E7F7] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#54BCEB] via-[#54D6B0] to-[#EACB73] transition-all duration-300"
              style={{ width: `${Math.max(4, journeyPercent)}%` }}
            />
          </div>
          <p className="text-[11px] text-[#4B6B84] leading-snug">
            Pantau perkembangan perjalananmu dalam menjelajahi sepuluh pulau.
          </p>
        </div>
      </section>

      {/* Full-Width Interactive Expedition World Map (Zero Side Gaps on Mobile & Laptop/Desktop) */}
      <section
        aria-label="Peta Ekspedisi Pulau Misteri"
        className="w-full rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] overflow-hidden shadow-[0_14px_34px_-16px_rgba(49,159,216,0.2)] flex flex-col"
      >
        <div className="px-3.5 sm:px-4 py-2 border-b border-[#D8EEFA] flex items-start gap-2 bg-[#F4FAFF]">
          <MapPin className="w-4 h-4 text-[#319FD8] shrink-0 mt-0.5" />
          <div className="min-w-0 leading-snug">
            <h2 className="text-xs sm:text-sm font-bold text-[#29445A] leading-tight">
              Peta Ekspedisi Pulau Misteri
            </h2>
            <p className="text-[11px] sm:text-xs text-[#4B6B84] mt-0.5 leading-snug">
              Selesaikan satu pulau untuk membuka pulau berikutnya.
            </p>
          </div>
        </div>

        {/* Edge-to-Edge Full-Width Map Viewport matching exact extended asset aspect ratio */}
        <div
          className={`relative w-full ${
            isWideMap ? 'aspect-[2176/880]' : 'aspect-[1376/880]'
          } overflow-hidden select-none bg-[#1B4E6B] ${
            ambientPaused ? 'kq-map-paused' : ''
          }`}
        >
          {/* Inner Animated World Map Stage */}
          <div
            key={`stage-${openingCycle}`}
            className={`absolute inset-0 ${playOpening ? 'kq-map-camera-pullback' : ''}`}
          >
            {!mapBgFailed ? (
              <img
                src={activeMapImage}
                alt="Peta dunia fantasi satu pulau besar dengan 10 wilayah: Dragon Realm, Pegunungan, Panen Raya, Hutan Beracun, Gunung Berapi, Gurun, Blood Moon, Pulau Salju, Hutan Senja, dan Hutan Aurora"
                referrerPolicy="no-referrer"
                decoding="async"
                fetchPriority="high"
                draggable={false}
                onError={() => setMapBgFailed(true)}
                className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
              />
            ) : (
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#0E294B] via-[#0B1F3A] to-[#081529] pointer-events-none"
                aria-hidden="true"
              />
            )}

            {/* Subtle natural contrast scrim for typography clarity */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#12161E]/28 via-transparent to-[#121822]/18 pointer-events-none"
              aria-hidden="true"
            />

            {/* Subtle Ocean Wave Shimmer Layers (strictly in ocean perimeter zones) */}
            <div
              className="absolute bottom-0 left-0 z-[2] w-[38%] h-[21%] pointer-events-none overflow-hidden"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 240 60"
                preserveAspectRatio="none"
                className="w-full h-full kq-wave-sway"
              >
                <path
                  d="M0 24 Q 30 16, 60 24 T 120 24 T 180 24 T 240 24"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeOpacity="0.45"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M12 42 Q 44 35, 76 42 T 140 42 T 204 42 T 250 42"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeOpacity="0.38"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div
              className="absolute bottom-0 right-0 z-[2] w-[24%] h-[16%] pointer-events-none overflow-hidden"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 180 50"
                preserveAspectRatio="none"
                className="w-full h-full kq-wave-sway"
                style={{ animationDelay: '-4.2s' }}
              >
                <path
                  d="M0 22 Q 25 15, 50 22 T 100 22 T 150 22 T 200 22"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeOpacity="0.38"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Natural Cream & Gold Dotted Adventure Trail (No Neon Glow) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className={`absolute inset-0 z-[4] w-full h-full pointer-events-none ${
                playOpening ? 'kq-path-reveal' : ''
              }`}
              aria-hidden="true"
            >
              {/* Unexplored / full trail: subtle dark border + muted cream dots */}
              <path
                d={fullPathD}
                fill="none"
                stroke="#2B1F14"
                strokeOpacity="0.45"
                strokeWidth="1.05"
                strokeDasharray="0.06 1.78"
                strokeLinecap="round"
              />
              <path
                d={fullPathD}
                fill="none"
                stroke="#C9BA9C"
                strokeOpacity="0.68"
                strokeWidth="0.68"
                strokeDasharray="0.06 1.78"
                strokeLinecap="round"
              />

              {/* Unlocked / active trail: crisp warm cream-gold stepping dots */}
              {unlockedPathD && (
                <>
                  <path
                    d={unlockedPathD}
                    fill="none"
                    stroke="#2B1D0F"
                    strokeOpacity="0.58"
                    strokeWidth="1.22"
                    strokeDasharray="0.06 1.65"
                    strokeLinecap="round"
                  />
                  <path
                    d={unlockedPathD}
                    fill="none"
                    stroke="#EAD196"
                    strokeOpacity="0.95"
                    strokeWidth="0.82"
                    strokeDasharray="0.06 1.65"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>

            {/* Unified Region Name + Map Pin Markers (Name ABOVE Pin, Single Interactive Target) */}
            {WORLD_LEVELS.map((lvl) => {
              const isCompleted = completedLevels.includes(lvl.levelNumber);
              const isUnlocked = lvl.levelNumber <= unlockedLevel;
              const isActiveCurrent = lvl.levelNumber === activeFloatingLevel;
              const starsEarned = levelStarsMap[lvl.levelNumber] ?? 0;
              const regionLabel = MAP_REGION_LABELS[lvl.levelNumber] ?? lvl.title;
              const prevRegionLabel =
                MAP_REGION_LABELS[lvl.levelNumber - 1] ?? 'wilayah sebelumnya';
              const coord = activePinCoords[lvl.levelNumber] ?? lvl.mapCoord;

              return (
                <div
                  key={lvl.levelNumber}
                  style={{
                    left: `${coord.x}%`,
                    top: `${coord.y}%`,
                    animationDelay: playOpening ? `${2350 + (lvl.levelNumber - 1) * 145}ms` : undefined,
                  }}
                  className={`absolute z-10 pointer-events-none ${
                    playOpening ? 'kq-pin-node-reveal' : '-translate-x-1/2 -translate-y-[88%]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      if (isUnlocked && lvl.playable) {
                        setLockedNotice(null);
                        onStartWorldLevel(lvl.levelNumber);
                      } else {
                        setLockedNotice(
                          `Wilayah ${regionLabel} belum terbuka. Selesaikan ${prevRegionLabel} terlebih dahulu.`
                        );
                      }
                    }}
                    aria-label={`Wilayah ${regionLabel}${
                      isCompleted
                        ? `, sudah selesai, ${starsEarned} dari 3 bintang`
                        : isActiveCurrent
                          ? ', aktif dan belum selesai'
                          : isUnlocked
                            ? ', terbuka'
                            : ', masih terkunci'
                    }`}
                    className={`pointer-events-auto cursor-pointer group flex flex-col items-center justify-end px-1 py-0.5 sm:px-2 sm:py-1 min-w-[30px] min-h-[30px] sm:min-w-[44px] sm:min-h-[44px] bg-transparent border-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A] ${
                      isActiveCurrent ? 'kq-pin-float' : ''
                    }`}
                  >
                    <span className="relative flex flex-col items-center transition-transform duration-150 group-hover:scale-105">
                      {/* Bintang pencapaian (1–3) tepat DI ATAS nama wilayah untuk level yang sudah selesai */}
                      {isCompleted && starsEarned > 0 && (
                        <span
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-0.5 sm:mb-1 inline-flex items-center justify-center gap-0.5 sm:gap-1 pointer-events-none select-none"
                          aria-hidden="true"
                        >
                          {Array.from({ length: Math.min(3, Math.max(1, starsEarned)) }).map(
                            (_, idx) => (
                              <svg
                                key={idx}
                                viewBox="0 0 20 20"
                                className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 drop-shadow-[0_1.5px_3px_rgba(6,10,18,0.96)]"
                              >
                                <path
                                  d="M10 1.6l2.54 5.15 5.68.83-4.11 4.01.97 5.66L10 14.58l-5.08 2.67.97-5.66-4.11-4.01 5.68-.83L10 1.6z"
                                  fill="#FACC15"
                                  stroke="#78350F"
                                  strokeWidth="1.2"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )
                          )}
                        </span>
                      )}

                      {/* Nama Wilayah tepat DI ATAS ikon pin */}
                      <span
                        className={`mb-0.5 font-display font-bold tracking-wide text-[8.5px] sm:text-[11px] md:text-xs lg:text-[13px] leading-tight whitespace-nowrap select-none [text-shadow:0_1.5px_2px_rgba(6,10,18,0.98),0_-1px_2px_rgba(6,10,18,0.92),1px_0_2px_rgba(6,10,18,0.92),-1px_0_2px_rgba(6,10,18,0.92),0_2px_6px_rgba(0,0,0,0.95)] ${
                          isActiveCurrent
                            ? 'text-[#FEF3C7] group-hover:text-[#FFFBEB]'
                            : isCompleted
                              ? 'text-[#F8FAFC] group-hover:text-[#FEF3C7]'
                              : isUnlocked
                                ? 'text-[#FFFDF5] group-hover:text-[#FEF3C7]'
                                : 'text-[#E2E8F0]/78 group-hover:text-[#F8FAFC]'
                        }`}
                      >
                        {regionLabel}
                      </span>

                      {/* Ikon Pin tepat DI BAWAH nama wilayah */}
                      <WorldMapLandmark
                        levelNumber={lvl.levelNumber}
                        locked={!isUnlocked}
                        completed={isCompleted}
                        activeCurrent={isActiveCurrent}
                        selected={isActiveCurrent}
                      />
                    </span>
                  </button>
                </div>
              );
            })}

            {/* Inline Feedback when Clicking a Locked Region */}
            {lockedNotice && (
              <div
                role="status"
                aria-live="polite"
                className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 max-w-[92%] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg bg-[#1A2433]/92 border border-[#64748B]/60 text-[#F1F5F9] text-[10px] sm:text-xs font-medium text-center whitespace-normal sm:whitespace-nowrap shadow-lg pointer-events-none"
              >
                {lockedNotice}
              </div>
            )}
          </div>

          {/* Center-Outward RPG Scroll Unfurl Overlay */}
          {showScrollCurtains && (
            <div key={`curtains-${openingCycle}`} className="absolute inset-0 z-20 pointer-events-none">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/2 kq-scroll-left-unfurl bg-gradient-to-r from-[#1A4B69] via-[#23658A] to-[#2F8BB8] border-r-2 border-[#EACB73] shadow-[22px_0_48px_rgba(27,78,107,0.72),6px_0_16px_rgba(41,68,90,0.45)]"
              >
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F0F8FF_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#123850]/45 via-[#123850]/15 to-transparent" />
                <div className="absolute -right-3 inset-y-1.5 w-6 rounded-full bg-gradient-to-r from-[#A87D1D] via-[#F7E5A8] to-[#D4A63B] shadow-[0_0_26px_rgba(234,203,115,0.65),8px_0_24px_rgba(27,78,107,0.6)] border border-[#FFFDF3]/85 flex flex-col justify-between items-center py-0.5">
                  <span className="w-7 h-3.5 rounded-full bg-gradient-to-b from-[#FFFDF3] via-[#EACB73] to-[#A87D1D] border border-[#FFFDF3]/80 shadow" />
                  <span className="w-7 h-3.5 rounded-full bg-gradient-to-t from-[#FFFDF3] via-[#EACB73] to-[#A87D1D] border border-[#FFFDF3]/80 shadow" />
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-1/2 kq-scroll-right-unfurl bg-gradient-to-l from-[#1A4B69] via-[#23658A] to-[#2F8BB8] border-l-2 border-[#EACB73] shadow-[-22px_0_48px_rgba(27,78,107,0.72),-6px_0_16px_rgba(41,68,90,0.45)]"
              >
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F0F8FF_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#123850]/45 via-[#123850]/15 to-transparent" />
                <div className="absolute -left-3 inset-y-1.5 w-6 rounded-full bg-gradient-to-l from-[#A87D1D] via-[#F7E5A8] to-[#D4A63B] shadow-[0_0_26px_rgba(234,203,115,0.65),-8px_0_24px_rgba(27,78,107,0.6)] border border-[#FFFDF3]/85 flex flex-col justify-between items-center py-0.5">
                  <span className="w-7 h-3.5 rounded-full bg-gradient-to-b from-[#FFFDF3] via-[#EACB73] to-[#A87D1D] border border-[#FFFDF3]/80 shadow" />
                  <span className="w-7 h-3.5 rounded-full bg-gradient-to-t from-[#FFFDF3] via-[#EACB73] to-[#A87D1D] border border-[#FFFDF3]/80 shadow" />
                </div>
              </div>

              {OPENING_DUST_PARTICLES.map((p) => (
                <span
                  key={p.id}
                  aria-hidden="true"
                  style={{
                    left: '50%',
                    top: p.top,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    boxShadow: `0 0 10px ${p.color}`,
                    animationDelay: p.delay,
                  }}
                  className={`absolute rounded-full z-[25] ${
                    p.side === 'left' ? 'kq-dust-spread-left' : 'kq-dust-spread-right'
                  }`}
                />
              ))}

              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 z-30 kq-center-seal-break w-16 h-16 rounded-full bg-[#1B4E6B] border-2 border-[#EACB73] shadow-[0_0_34px_rgba(84,188,235,0.75)] flex items-center justify-center"
              >
                <Compass className="w-8 h-8 text-[#9EE9FF]" />
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
});
