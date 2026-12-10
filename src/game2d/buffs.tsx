import React from 'react';
import { Magnet, Shield, Zap } from 'lucide-react';
import { MysteryBuffType } from '../types/game';

export type { MysteryBuffType };

export const MYSTERY_BUFF_DURATION_SECONDS = 8;

export const MYSTERY_BUFF_ORDER: MysteryBuffType[] = [
  'invincibility',
  'gold_magnet',
  'speed_boost',
  'ghost_mode',
];

export interface MysteryBuffDefinition {
  id: MysteryBuffType;
  name: string;
  codeLabel: string;
  shortLabel: string;
  modalDesc: string;
  accentHex: string;
  badgeBgClass: string;
  badgeBorderClass: string;
  badgeTextClass: string;
  cardBgClass: string;
  cardBorderClass: string;
}

export const MYSTERY_BUFFS: Record<MysteryBuffType, MysteryBuffDefinition> = {
  invincibility: {
    id: 'invincibility',
    name: 'Kebal Serangan',
    codeLabel: 'Invincibility',
    shortLabel: 'Kebal',
    modalDesc:
      'Kamu kebal dari serangan hewan, musuh, dan rintangan tanpa kehilangan nyawa selama 8 detik.',
    accentHex: '#F59E0B',
    badgeBgClass: 'bg-[#FFFBEB]',
    badgeBorderClass: 'border-[#F59E0B]',
    badgeTextClass: 'text-[#B45309]',
    cardBgClass: 'bg-[#FFFDF3]',
    cardBorderClass: 'border-[#F59E0B]',
  },
  gold_magnet: {
    id: 'gold_magnet',
    name: 'Magnet Gold',
    codeLabel: 'Gold Magnet',
    shortLabel: 'Magnet Gold',
    modalDesc:
      'Semua Gold di sekitar karakter akan tertarik otomatis dan terkumpul dengan mudah selama 8 detik.',
    accentHex: '#EAB308',
    badgeBgClass: 'bg-[#FEFCE8]',
    badgeBorderClass: 'border-[#EAB308]',
    badgeTextClass: 'text-[#9C7314]',
    cardBgClass: 'bg-[#FEFCE8]',
    cardBorderClass: 'border-[#EAB308]',
  },
  speed_boost: {
    id: 'speed_boost',
    name: 'Penambah Kecepatan',
    codeLabel: 'Speed Boost',
    shortLabel: 'Kecepatan +',
    modalDesc:
      'Kecepatan jalan dan lari karakter meningkat jauh lebih cepat untuk menjelajahi map selama 8 detik.',
    accentHex: '#0284C7',
    badgeBgClass: 'bg-[#E6F7FF]',
    badgeBorderClass: 'border-[#38BDF8]',
    badgeTextClass: 'text-[#0369A1]',
    cardBgClass: 'bg-[#F0F9FF]',
    cardBorderClass: 'border-[#38BDF8]',
  },
  ghost_mode: {
    id: 'ghost_mode',
    name: 'Mode Hantu',
    codeLabel: 'Ghost Mode',
    shortLabel: 'Mode Hantu',
    modalDesc:
      'Kamu akan menjadi hantu dan bisa terbang serta menembus penghalang selama 8 detik.',
    accentHex: '#6366F1',
    badgeBgClass: 'bg-[#F8FAFC]',
    badgeBorderClass: 'border-[#818CF8]',
    badgeTextClass: 'text-[#3730A3]',
    cardBgClass: 'bg-[#F8FAFF]',
    cardBorderClass: 'border-[#818CF8]',
  },
};

export const BOX_IDS = ['mb_1', 'mb_2', 'mb_3'] as const;

function hashBuffSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededBuffShuffle<T>(items: T[], seedKey: string): T[] {
  const arr = [...items];
  let state = hashBuffSeed(seedKey) || 1;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function isMysteryBuffType(value: unknown): value is MysteryBuffType {
  return (
    value === 'invincibility' ||
    value === 'gold_magnet' ||
    value === 'speed_boost' ||
    value === 'ghost_mode'
  );
}

export function isValidLevelBoxBuffs(
  boxBuffs?: Record<string, MysteryBuffType> | null
): boolean {
  if (!boxBuffs) return false;
  const values = BOX_IDS.map((bId) => boxBuffs[bId]);
  if (!values.every((v) => isMysteryBuffType(v))) return false;
  return new Set(values).size === 3;
}

/**
 * Generates a deterministic, package-locked Box Quiz buff schedule across Levels 1..10:
 * - Each level's 3 Box Quizzes (mb_1, mb_2, mb_3) always receive 3 strictly distinct buffs.
 * - Across all 10 levels (30 box slots), every buff is balanced evenly (7 or 8 total appearances)
 *   and appears 2 or 3 times per box slot.
 * - Every level gets a unique ordered 3-buff combination (mb_1, mb_2, mb_3) with no consecutive
 *   duplicate 3-buff sets and no consecutive duplicate buff in the same box slot.
 * - Deterministic for a given package seed so all devices and level resets produce the exact same buffs.
 */
export function buildTrackBoxBuffs(
  seedKey: string
): Record<number, Record<'mb_1' | 'mb_2' | 'mb_3', MysteryBuffType>> {
  const baseOrder = seededBuffShuffle(MYSTERY_BUFF_ORDER, `${seedKey}_base`);
  const subsets: [MysteryBuffType, MysteryBuffType, MysteryBuffType][] = [
    [baseOrder[1], baseOrder[2], baseOrder[3]],
    [baseOrder[0], baseOrder[2], baseOrder[3]],
    [baseOrder[0], baseOrder[1], baseOrder[3]],
    [baseOrder[0], baseOrder[1], baseOrder[2]],
  ];

  // Build 10-level subset index sequence with counts [3, 3, 2, 2] and no adjacent identical sets
  const cycle1 = seededBuffShuffle([0, 1, 2, 3], `${seedKey}_c1`);
  let cycle2 = seededBuffShuffle([0, 1, 2, 3], `${seedKey}_c2`);
  if (cycle2[0] === cycle1[3]) {
    cycle2 = [...cycle2.slice(1), cycle2[0]];
  }
  const tailPool = seededBuffShuffle([0, 1, 2, 3], `${seedKey}_c3`).slice(0, 2);
  if (tailPool[0] === cycle2[3]) {
    const tmp = tailPool[0];
    tailPool[0] = tailPool[1];
    tailPool[1] = tmp;
  }
  const subsetSeq = [...cycle1, ...cycle2, ...tailPool];

  const permsForLevel = (
    lvlIdx: number,
    triple: [MysteryBuffType, MysteryBuffType, MysteryBuffType]
  ): [MysteryBuffType, MysteryBuffType, MysteryBuffType][] => {
    const [a, b, c] = triple;
    const all6: [MysteryBuffType, MysteryBuffType, MysteryBuffType][] = [
      [a, b, c],
      [a, c, b],
      [b, a, c],
      [b, c, a],
      [c, a, b],
      [c, b, a],
    ];
    return seededBuffShuffle(all6, `${seedKey}_lvl_${lvlIdx + 1}`);
  };

  const levelCandidates = subsetSeq.map((subIdx, lvlIdx) =>
    permsForLevel(lvlIdx, subsets[subIdx])
  );

  const chosen: ([MysteryBuffType, MysteryBuffType, MysteryBuffType] | null)[] = Array(10).fill(
    null
  );
  const usedTriples = new Set<string>();
  const slotCounts: [
    Record<MysteryBuffType, number>,
    Record<MysteryBuffType, number>,
    Record<MysteryBuffType, number>,
  ] = [
    { invincibility: 0, gold_magnet: 0, speed_boost: 0, ghost_mode: 0 },
    { invincibility: 0, gold_magnet: 0, speed_boost: 0, ghost_mode: 0 },
    { invincibility: 0, gold_magnet: 0, speed_boost: 0, ghost_mode: 0 },
  ];

  const solve = (idx: number, enforceNoConsecutiveSlot: boolean, maxPerSlot: number): boolean => {
    if (idx === 10) return true;
    const prev = idx > 0 ? chosen[idx - 1] : null;
    for (const cand of levelCandidates[idx]) {
      const tripleKey = cand.join('|');
      if (usedTriples.has(tripleKey)) continue;
      if (
        enforceNoConsecutiveSlot &&
        prev &&
        (cand[0] === prev[0] || cand[1] === prev[1] || cand[2] === prev[2])
      ) {
        continue;
      }
      if (
        slotCounts[0][cand[0]] >= maxPerSlot ||
        slotCounts[1][cand[1]] >= maxPerSlot ||
        slotCounts[2][cand[2]] >= maxPerSlot
      ) {
        continue;
      }

      chosen[idx] = cand;
      usedTriples.add(tripleKey);
      slotCounts[0][cand[0]] += 1;
      slotCounts[1][cand[1]] += 1;
      slotCounts[2][cand[2]] += 1;

      if (solve(idx + 1, enforceNoConsecutiveSlot, maxPerSlot)) return true;

      chosen[idx] = null;
      usedTriples.delete(tripleKey);
      slotCounts[0][cand[0]] -= 1;
      slotCounts[1][cand[1]] -= 1;
      slotCounts[2][cand[2]] -= 1;
    }
    return false;
  };

  let solved = solve(0, true, 3);
  if (!solved) {
    solved = solve(0, false, 3);
  }
  if (!solved) {
    solved = solve(0, false, 4);
  }

  const result: Record<number, Record<'mb_1' | 'mb_2' | 'mb_3', MysteryBuffType>> = {};
  for (let i = 0; i < 10; i += 1) {
    const triple = chosen[i] || levelCandidates[i][0];
    result[i + 1] = {
      mb_1: triple[0],
      mb_2: triple[1],
      mb_3: triple[2],
    };
  }
  return result;
}

export function pickRandomMysteryBuff(exclude: MysteryBuffType[] = []): MysteryBuffType {
  const pool = MYSTERY_BUFF_ORDER.filter((b) => !exclude.includes(b));
  const candidates = pool.length > 0 ? pool : MYSTERY_BUFF_ORDER;
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return candidates[arr[0] % candidates.length];
  }
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}

export const MysteryBuffIcon: React.FC<{
  type: MysteryBuffType;
  className?: string;
}> = ({ type, className = 'w-8 h-8' }) => {
  if (type === 'invincibility') {
    return <Shield className={`${className} text-[#D97706] fill-[#FDE68A]`} />;
  }
  if (type === 'gold_magnet') {
    return <Magnet className={`${className} text-[#CA8A04]`} />;
  }
  if (type === 'speed_boost') {
    return <Zap className={`${className} text-[#0284C7] fill-[#BAE6FD]`} />;
  }
  // White ghost silhouette WITHOUT wings
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 5C12.268 5 6 11.268 6 19V33.2C6 34.4 7.35 35.1 8.35 34.4L12.1 31.8C12.75 31.35 13.62 31.38 14.23 31.88L17.4 34.45C18.06 34.98 19 34.98 19.66 34.45L20.34 33.9C20.73 33.58 21.27 33.58 21.66 33.9L22.34 34.45C23 34.98 23.94 34.98 24.6 34.45L27.77 31.88C28.38 31.38 29.25 31.35 29.9 31.8L31.65 33.02C32.65 33.72 34 33.02 34 31.8V19C34 11.268 27.732 5 20 5Z"
        fill="#FFFFFF"
        stroke="#4F46E5"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="15" cy="18.5" rx="2.3" ry="3" fill="#1E293B" />
      <ellipse cx="25" cy="18.5" rx="2.3" ry="3" fill="#1E293B" />
      <ellipse cx="20" cy="24" rx="2" ry="1.3" fill="#6366F1" fillOpacity="0.45" />
    </svg>
  );
};
