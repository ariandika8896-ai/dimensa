import React from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Cpu,
  Flame,
  Lock,
  PlayCircle,
  Shield,
  Star,
  Target,
  Zap,
} from 'lucide-react';
import { BadgeDefinition, PlayerProfile } from '../types/game';
import { BADGE_DEFINITIONS } from '../data/badges';
import { soundEngine } from '../utils/audio';

interface AchievementsViewProps {
  profile: PlayerProfile;
  onBackToDashboard: () => void;
}

const ICON_MAP: Record<BadgeDefinition['iconKey'], typeof Award> = {
  compass: Compass,
  shield: Shield,
  cpu: Cpu,
  award: Award,
  flame: Flame,
  book: BookOpen,
  target: Target,
  star: Star,
  play: PlayCircle,
};

function formatUnlockDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(parsed);
  } catch {
    return parsed.toISOString().slice(0, 10);
  }
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  profile,
  onBackToDashboard,
}) => {
  const unlockedCount = profile.unlockedBadgeIds.length;
  const studiedCount = (profile.studiedMaterialIds || []).length;
  const watchedCount = (profile.watchedVideoIds || []).length;

  const learningBadges = BADGE_DEFINITIONS.filter((b) => b.category === 'Belajar');
  const adventureBadges = BADGE_DEFINITIONS.filter((b) => b.category !== 'Belajar');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-7 text-[#29445A]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm text-[#1D82BA] font-semibold">Rekap Pencapaian</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] mt-1">
            Pencapaian & Badge Petualang
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#C5E7F7] shadow-sm text-xs sm:text-sm text-[#29445A] font-mono font-semibold tabular-nums">
            {unlockedCount} / {BADGE_DEFINITIONS.length} Diperoleh
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBackToDashboard();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1D82BA] shrink-0" />
            <span>Kembali ke Dashboard</span>
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#C5E7F7] shadow-sm">
          <p className="text-xs text-[#4B6B84]">Level Dunia Selesai</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#29445A] mt-1">
            {(profile.completedWorldLevels || []).length}/10
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#EFFCF8] border border-[#54D6B0]/60 shadow-sm">
          <p className="text-xs text-[#16847D] font-medium">Materi Selesai</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#16847D] mt-1">
            {Math.min(1, studiedCount)}/1
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#F0F8FF] border border-[#54BCEB]/65 shadow-sm">
          <p className="text-xs text-[#1D82BA] font-medium">Video Selesai</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#1D82BA] mt-1">
            {Math.min(1, watchedCount)}/1
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#F0F8FF] border border-[#54BCEB]/65 shadow-sm">
          <p className="text-xs text-[#1D82BA] font-medium flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" />
            <span>Saldo XP</span>
          </p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#1D82BA] mt-1">
            {profile.xp} XP
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#FFFDF3] border border-[#EACB73]/75 shadow-sm">
          <p className="text-xs text-[#9C7314] font-medium">Total Gold</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-[#9C7314] mt-1">
            {profile.gold} Gold
          </p>
        </div>
      </div>

      {/* Section 1: Learning Achievements (Materi & Video) */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#29445A]">
              Pencapaian Pembelajaran (Materi & Video)
            </h2>
            <p className="text-sm text-[#4B6B84]">
              Menyelesaikan seluruh 8 slide materi Mengenal Dunia Animasi Tiga Dimensi (3D) atau menonton video hingga tuntas otomatis memberikan XP dan membuka lencana belajar.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {learningBadges.map((badge) => {
            const isMaterialBadge = badge.id === 'cyber_knowledge';
            const unlocked = profile.unlockedBadgeIds.includes(badge.id);
            const Icon = ICON_MAP[badge.iconKey];
            const unlockDateLabel = unlocked
              ? formatUnlockDate(profile.badgeUnlockedDates?.[badge.id])
              : null;
            const xpBonusLabel = isMaterialBadge ? '+100 XP' : '+80 XP';
            const doneCount = isMaterialBadge ? Math.min(1, studiedCount) : Math.min(1, watchedCount);

            return (
              <div
                key={badge.id}
                className={`rounded-2xl border-2 p-5 flex flex-col justify-between gap-4 transition-colors ${
                  unlocked
                    ? 'border-[#54D6B0] bg-[#FFFFFF] shadow-[0_12px_28px_-14px_rgba(37,175,167,0.22)]'
                    : 'border-[#CFEAF8] bg-[#F4FAFF] opacity-90'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${
                        unlocked
                          ? 'bg-gradient-to-br from-[#EFFCF8] to-[#E6F7FF] border-[#54D6B0] text-[#16847D]'
                          : 'bg-[#E8F3FB] border-[#CFEAF8] text-[#6B8BA4]'
                      }`}
                    >
                      {unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-[#29445A]">
                          {badge.name}
                        </h3>
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-[#E6F7FF] text-[#1D82BA] border border-[#B6DFF4]">
                          {xpBonusLabel}
                        </span>
                      </div>
                      <p className="text-sm text-[#4B6B84] mt-1 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 inline-flex items-center gap-1 ${
                      unlocked
                        ? 'bg-[#EFFCF8] text-[#16847D] border border-[#54D6B0]'
                        : 'bg-[#E8F3FB] text-[#52728A] border border-[#CFEAF8]'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Diperoleh</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Belum Diperoleh</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E3F3FC] space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B6B84]">Syarat: {badge.criteriaText}</span>
                    <span className="font-mono font-bold text-[#29445A]">{doneCount}/1 Selesai</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E3F3FC] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        unlocked ? 'bg-gradient-to-r from-[#25AFA7] to-[#54D6B0]' : 'bg-[#B6DFF4]'
                      }`}
                      style={{ width: `${doneCount * 100}%` }}
                    />
                  </div>
                  {unlockDateLabel && (
                    <p className="text-[11px] text-[#16847D] font-medium flex items-center gap-1 pt-0.5">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Diperoleh pada: {unlockDateLabel}</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Adventure & Challenge Badges */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#29445A]">
            Lencana Petualangan & Tantangan
          </h2>
          <p className="text-sm text-[#4B6B84]">
            Lencana khusus yang diraih dari eksplorasi Peta Dunia, ketepatan kuis, dan konsistensi bermain.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {adventureBadges.map((badge) => {
            const unlocked = profile.unlockedBadgeIds.includes(badge.id);
            const Icon = ICON_MAP[badge.iconKey];
            const unlockDateLabel = unlocked
              ? formatUnlockDate(profile.badgeUnlockedDates?.[badge.id])
              : null;

            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  unlocked
                    ? 'border-[#54BCEB] bg-[#FFFFFF] shadow-[0_12px_28px_-14px_rgba(49,159,216,0.18)]'
                    : 'border-[#CFEAF8] bg-[#F4FAFF] opacity-80'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                        unlocked
                          ? 'bg-gradient-to-br from-[#E6F7FF] to-[#EFFCF8] border-[#54BCEB] text-[#1D82BA]'
                          : 'bg-[#E8F3FB] border-[#CFEAF8] text-[#6B8BA4]'
                      }`}
                    >
                      {unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                        unlocked
                          ? 'bg-[#FFFDF3] border border-[#EACB73]/60 text-[#9C7314]'
                          : 'text-[#52728A]'
                      }`}
                    >
                      Tingkat {badge.tier}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#29445A]">{badge.name}</h3>
                    <p className="text-sm text-[#4B6B84] mt-1 leading-relaxed">{badge.description}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E3F3FC] space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4B6B84]">Syarat: {badge.criteriaText}</span>
                    <span
                      className={
                        unlocked ? 'text-[#16847D] font-bold shrink-0' : 'text-[#6B8BA4] shrink-0'
                      }
                    >
                      {unlocked ? 'Diperoleh' : 'Belum Diperoleh'}
                    </span>
                  </div>
                  {unlockDateLabel && (
                    <p className="text-[11px] text-[#1D82BA] font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Diperoleh: {unlockDateLabel}</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
