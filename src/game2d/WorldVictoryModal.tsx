import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Box,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  Heart,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/badges';
import { calculateCompletionStars, calculateStarGoldReward } from '../data/worldLevels';
import { LevelCompletionRecord } from '../types/game';
import { soundEngine } from '../utils/audio';

interface WorldVictoryModalProps {
  levelNumber: number;
  summary: LevelCompletionRecord;
  totalProfileGold: number;
  totalProfileXp: number;
  maxLives: number;
  unlockedNextLevel: boolean;
  newlyUnlockedBadgeIds: string[];
  onOpenWorldMap: () => void;
  onReplayLevel: () => void;
  onContinueNextLevel: () => void;
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const WorldVictoryModal: React.FC<WorldVictoryModalProps> = ({
  levelNumber,
  summary,
  totalProfileGold,
  totalProfileXp,
  maxLives,
  unlockedNextLevel,
  newlyUnlockedBadgeIds,
  onOpenWorldMap,
  onReplayLevel,
  onContinueNextLevel,
}) => {
  const newBadges = BADGE_DEFINITIONS.filter((b) => newlyUnlockedBadgeIds.includes(b.id));
  const totalBoxes = summary.totalMysteryBoxes ?? 3;
  const totalQuestions = summary.totalQuestionsInLevel ?? totalBoxes + 4;
  const starsEarned =
    typeof summary.starsEarned === 'number'
      ? summary.starsEarned
      : calculateCompletionStars(
          summary.totalQuestionsCorrect,
          summary.livesRemaining,
          summary.mysteryBoxesCompleted,
          totalBoxes,
          totalQuestions
        );
  const starGoldBonus =
    typeof summary.starGoldEarned === 'number'
      ? summary.starGoldEarned
      : calculateStarGoldReward(starsEarned);

  const [revealStep, setRevealStep] = useState(1);

  useEffect(() => {
    setRevealStep(1);
    const t2 = window.setTimeout(() => setRevealStep(2), 260);
    const t3 = window.setTimeout(() => setRevealStep(3), 560);
    const t4 = window.setTimeout(() => setRevealStep(4), 860);
    const t5 = window.setTimeout(() => setRevealStep(5), 1160);
    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [levelNumber, summary.completedAt]);

  const npcLabel =
    levelNumber === 10
      ? 'Dragon Knight'
      : levelNumber === 9
        ? 'Penjaga Hutan Aurora'
      : levelNumber === 8
        ? 'Raja Orang-orangan Sawah'
        : levelNumber === 7
          ? 'Boneka Salju'
          : levelNumber === 6
            ? 'Raja Vampir'
            : levelNumber === 5
              ? 'Firaun Ramses'
              : levelNumber === 4
                ? 'Meteor Titan'
                : levelNumber === 3
                  ? 'Dewa Kematian'
                  : levelNumber === 2
                    ? 'Penjaga Sawah'
                    : 'Penjaga Astra';

  const starHint =
    starsEarned === 3
      ? 'Sempurna! Semua kotak tantangan & seluruh kuis dituntaskan tanpa cacat.'
      : starsEarned === 2
        ? 'Hebat! Level & seluruh kotak tantangan selesai. Raih 3★ dengan menjawab semua kuis benar!'
        : 'Level selesai! Selesaikan seluruh Kotak Tantangan (?) untuk meraih 2★ atau 3★.';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A4B]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-2d-title"
    >
      <div className="w-full max-w-2xl rounded-2xl border-2 border-[#54D6B0] bg-[#FFFFFF] p-6 sm:p-8 text-center space-y-5 shadow-[0_24px_64px_-15px_rgba(27,58,75,0.28)] max-h-[92vh] overflow-y-auto text-[#29445A]">
        {/* Step 1: LEVEL SELESAI Header */}
        <div className="transition-all duration-300 opacity-100 translate-y-0">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFFDF3] via-[#EFFCF8] to-[#F0F8FF] border-2 border-[#EACB73] flex items-center justify-center mx-auto shadow-md shadow-[#EACB73]/25 mb-3">
            <Trophy className="w-10 h-10 text-[#B8861B]" />
          </div>
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#16847D] flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>LEVEL {levelNumber} DITAKLUKKAN</span>
          </p>
          <h2 id="victory-2d-title" className="font-display text-3xl sm:text-4xl font-extrabold text-[#29445A] mt-1">
            {levelNumber === 10 ? 'LEVEL 10 SELESAI!' : 'LEVEL SELESAI!'}
          </h2>
          <p className="text-sm text-[#4B6B84] mt-1.5">
            Ujian {npcLabel} berhasil diluluskan dan karakter telah menuntaskan garis finis!
          </p>
        </div>

        {/* Step 2: Bintang yang Diperoleh */}
        <div
          className={`transition-all duration-300 space-y-2 ${
            revealStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div
            className="flex items-center justify-center gap-2.5"
            aria-label={`Meraih ${starsEarned} dari 3 bintang`}
          >
            {[1, 2, 3].map((idx) => (
              <Star
                key={idx}
                className={`w-8 h-8 transition-transform duration-300 ${
                  idx <= starsEarned
                    ? 'text-[#EACB73] fill-[#EACB73] scale-110 drop-shadow-[0_2px_6px_rgba(234,203,115,0.65)]'
                    : 'text-[#CFEAF8] fill-[#F0F8FF]'
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-bold text-[#9C7314]">
            Meraih {starsEarned} dari 3 Bintang (+{starGoldBonus} Gold) ·{' '}
            <span className="text-[#4B6B84] font-normal">{starHint}</span>
          </p>
        </div>

        {unlockedNextLevel && revealStep >= 2 && (
          <div className="p-3 rounded-xl bg-[#E6F7FF] border border-[#54BCEB] text-xs sm:text-sm text-[#1D82BA] font-semibold">
            Level {levelNumber + 1} kini resmi terbuka di Peta Dunia!
          </div>
        )}

        {/* Step 3: Total XP & Total Gold */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-left transition-all duration-300 ${
            revealStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#F0F8FF] to-[#E6F7FF] border border-[#54BCEB]/70">
            <p className="text-xs font-semibold text-[#1D82BA] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#319FD8]" />
              <span>Total XP Didapatkan</span>
            </p>
            <p className="font-mono tabular-nums text-2xl font-extrabold text-[#1D82BA] mt-1">
              +{summary.xpEarned} XP
            </p>
            <p className="text-[11px] text-[#4B6B84] mt-1">
              Bonus finis +{summary.bonusXp} XP · Total Akun: {totalProfileXp} XP
            </p>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-br from-[#FFFDF3] to-[#FBF3D5] border border-[#EACB73]/80">
            <p className="text-xs font-semibold text-[#9C7314] flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-[#B8861B]" />
              <span>Total Gold Didapatkan</span>
            </p>
            <p className="font-mono tabular-nums text-2xl font-extrabold text-[#9C7314] mt-1">
              +{summary.goldEarned} Gold
            </p>
            <p className="text-[11px] text-[#7A5E18] mt-1">
              Bonus finis +{summary.bonusGold} Gold · Bonus {starsEarned}★ +{starGoldBonus} Gold · Total Akun: {totalProfileGold} Gold
            </p>
          </div>
        </div>

        {/* Step 4: Ringkasan Pencapaian Pemain */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left transition-all duration-300 ${
            revealStep >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div className="p-3 rounded-xl bg-[#F5FAFF] border border-[#CFEAF8]">
            <p className="text-[11px] text-[#4B6B84] flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 text-[#9C7314]" />
              <span>Harta Gold</span>
            </p>
            <p className="font-mono tabular-nums text-lg font-bold text-[#9C7314] mt-0.5">
              +{summary.coinsCollected * 10} Gold
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#F5FAFF] border border-[#CFEAF8]">
            <p className="text-[11px] text-[#4B6B84] flex items-center gap-1">
              <Box className="w-3.5 h-3.5 text-[#1D82BA]" />
              <span>Kotak Tantangan</span>
            </p>
            <p className="font-mono tabular-nums text-lg font-bold text-[#29445A] mt-0.5">
              {summary.mysteryBoxesCompleted} / {totalBoxes} ({summary.mysteryCorrectCount} benar)
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/60">
            <p className="text-[11px] text-[#16847D] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16847D]" />
              <span>Ujian NPC</span>
            </p>
            <p className="font-mono tabular-nums text-lg font-bold text-[#16847D] mt-0.5">
              {summary.npcCorrectCount} / {Math.max(4, totalQuestions - totalBoxes)} Benar
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#54BCEB]/60">
            <p className="text-[11px] text-[#1D82BA] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1D82BA]" />
              <span>Total Kuis Benar</span>
            </p>
            <p className="font-mono tabular-nums text-lg font-bold text-[#1D82BA] mt-0.5">
              {summary.totalQuestionsCorrect} / {totalQuestions}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#F5FAFF] border border-[#CFEAF8]">
            <p className="text-[11px] text-[#4B6B84]">Percobaan NPC</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#29445A] mt-0.5">
              {summary.npcAttemptCount} kali
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FFF1F3] border border-[#F4A3B0]/80">
            <p className="text-[11px] text-[#C83E53] flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-[#C83E53]" />
              <span>Sisa Nyawa</span>
            </p>
            <p className="font-mono tabular-nums text-base font-bold text-[#C83E53] mt-0.5">
              {summary.livesRemaining} / {maxLives}
            </p>
          </div>

          <div className="col-span-2 p-3 rounded-xl bg-[#F5FAFF] border border-[#CFEAF8] flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#4B6B84] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#1D82BA]" />
                <span>Waktu Penyelesaian</span>
              </p>
              <p className="font-mono tabular-nums text-base font-bold text-[#29445A] mt-0.5">
                {formatDuration(summary.elapsedSeconds)}
              </p>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-lg bg-[#EFFCF8] border border-[#54D6B0]/70 text-[#16847D] font-semibold">
              Progres Tersimpan
            </span>
          </div>
        </div>

        {/* Step 5: Badges & Action Buttons */}
        <div
          className={`space-y-4 transition-all duration-300 ${
            revealStep >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          {newBadges.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#FFFDF3] border border-[#EACB73] text-left space-y-2">
              <p className="text-xs font-bold text-[#9C7314] flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Badge Penghargaan Baru Terbuka!</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {newBadges.map((b) => (
                  <div
                    key={b.id}
                    className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#EACB73]/70 text-xs"
                  >
                    <span className="font-semibold text-[#29445A]">{b.name}</span>
                    <span className="text-[#4B6B84]"> · {b.tier}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onReplayLevel();
              }}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] font-semibold text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-[#1D82BA]" />
              <span>Mainkan Ulang Level</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenWorldMap();
              }}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#54BCEB] bg-[#F0F8FF] hover:bg-[#E3F3FC] text-[#1D82BA] font-semibold text-sm transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Kembali ke Peta Dunia</span>
            </button>

            {levelNumber < 10 && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onContinueNextLevel();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-display font-bold text-sm shadow-md shadow-[#319FD8]/20 transition-all"
              >
                <span>Lanjutkan ke Level {levelNumber + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
