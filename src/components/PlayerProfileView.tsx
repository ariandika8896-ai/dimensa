import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  PlayCircle,
  Settings,
  ShieldCheck,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { PlayableCharacterId, PlayerProfile } from '../types/game';
import { getLevelProgressInfo } from '../utils/storage';
import { BADGE_DEFINITIONS } from '../data/badges';
import { AVATAR_OPTIONS } from '../data/avatars';
import { AvatarView } from './AvatarView';
import { soundEngine } from '../utils/audio';
import { TOTAL_MATERIAL_SLIDES } from '../data/cyberSecurityMaterials';

interface PlayerProfileViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updates: { nickname: string; avatarId: string }) => void;
  onEquipCharacter?: (characterId: PlayableCharacterId) => { ok: boolean; error?: string };
  onEquipSkin?: (skinId: string) => { ok: boolean; error?: string };
  onOpenShop?: () => void;
  onOpenSettings: () => void;
  onBackToDashboard: () => void;
}

export const PlayerProfileView: React.FC<PlayerProfileViewProps> = ({
  profile,
  onUpdateProfile,
  onOpenSettings,
  onBackToDashboard,
}) => {
  const [nickname, setNickname] = useState(profile.nickname);
  const [avatarId, setAvatarId] = useState(profile.avatarId);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    setNickname(profile.nickname);
    setAvatarId(profile.avatarId);
  }, [profile.nickname, profile.avatarId]);

  const levelInfo = getLevelProgressInfo(profile.lifetimeXp ?? profile.xp);
  const completedWorldCount = (profile.completedWorldLevels || []).length;
  const studiedMaterialsCount = Math.min(1, (profile.studiedMaterialIds || []).length);
  const watchedVideosCount = (profile.watchedVideoIds || []).length;

  const TOTAL_WORLD_LEVELS = 10;
  const TOTAL_MATERIALS = 1;
  const TOTAL_VIDEOS = 1;

  const accuracy =
    profile.totalQuestionsAnswered > 0
      ? Math.round((profile.totalCorrectAnswers / profile.totalQuestionsAnswered) * 100)
      : 0;

  const worldPercent = Math.min(100, Math.round((completedWorldCount / TOTAL_WORLD_LEVELS) * 100));
  const materialXpProgress = studiedMaterialsCount >= 1 ? 100 : Math.min(100, Math.max(0, profile.materialXpAwarded ?? 0));
  const materialPercent =
    studiedMaterialsCount >= 1
      ? 100
      : materialXpProgress >= 50
        ? 50
        : Math.min(45, Math.round(((profile.materialVisitedSlides || []).length / TOTAL_MATERIAL_SLIDES) * 100));
  const videoPercent = Math.min(100, Math.round((watchedVideosCount / TOTAL_VIDEOS) * 100));

  const unlockedBadges = BADGE_DEFINITIONS.filter((b) =>
    profile.unlockedBadgeIds.includes(b.id)
  );
  const badgesPercent = Math.min(
    100,
    Math.round((unlockedBadges.length / BADGE_DEFINITIONS.length) * 100)
  );
  const hasAnyActivity =
    completedWorldCount > 0 ||
    studiedMaterialsCount > 0 ||
    watchedVideosCount > 0 ||
    unlockedBadges.length > 0;

  const handleSaveIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (trimmed.length < 2) {
      soundEngine.playWrong();
      setErrorMsg('Nama panggilan minimal 2 karakter.');
      return;
    }
    setErrorMsg('');
    soundEngine.playCorrect();
    onUpdateProfile({ nickname: trimmed, avatarId });
    setSavedNotice('Nama panggilan dan avatar berhasil diperbarui.');
    window.setTimeout(() => setSavedNotice(''), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 text-[#29445A]">
      {/* Header Profile Card */}
      <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <AvatarView avatarId={profile.avatarId} size="xl" />
            <div>
              <p className="text-xs sm:text-sm text-[#1D82BA] font-semibold">
                Profil Penjelajah
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#29445A] mt-1">
                {profile.nickname}
              </h1>
              <p className="text-sm text-[#4B6B84] mt-1">
                Level {levelInfo.level} · Akurasi Jawaban {accuracy}% · Streak {profile.streakDays} Hari
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenSettings();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#F0F8FF] hover:bg-[#E3F3FC] text-xs sm:text-sm text-[#29445A] font-semibold whitespace-nowrap transition-colors"
            >
              <Settings className="w-4 h-4 text-[#1D82BA]" />
              <span>Pengaturan Audio & Reset</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBackToDashboard();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1D82BA] shrink-0" />
              <span>Kembali ke Dashboard</span>
            </button>
          </div>
        </div>

        {/* 5 Core Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-6 pt-6 border-t border-[#E3F3FC]">
          {[
            { label: 'Level Pemain', value: `Lv. ${levelInfo.level}`, surface: 'bg-[#F0F8FF] border-[#CFEAF8]', accent: 'text-[#1D82BA]' },
            { label: 'Saldo XP', value: `${profile.xp} XP`, surface: 'bg-[#F0F8FF] border-[#CFEAF8]', accent: 'text-[#29445A]' },
            { label: 'Total Gold', value: `${profile.gold} Gold`, surface: 'bg-[#FFFDF3] border-[#EACB73]/75', accent: 'text-[#9C7314]' },
            { label: 'Level Dunia', value: `${completedWorldCount}/10`, surface: 'bg-[#EFFCF8] border-[#54D6B0]/65', accent: 'text-[#16847D]' },
            { label: 'Badge Dimiliki', value: `${unlockedBadges.length}/${BADGE_DEFINITIONS.length}`, surface: 'bg-[#EFFCF8] border-[#54D6B0]/65', accent: 'text-[#16847D]' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`p-3.5 rounded-xl border ${stat.surface}`}
            >
              <p className="text-xs text-[#4B6B84]">{stat.label}</p>
              <p className={`font-mono tabular-nums text-xl font-bold mt-1 ${stat.accent}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Edit Nickname & Avatar Section (Merged from Ganti Profil) */}
      <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 sm:p-7 space-y-5 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#29445A] flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#1D82BA]" />
              <span>Ubah Nama Panggilan & Avatar</span>
            </h2>
            <p className="text-sm text-[#4B6B84] mt-1">
              Sesuaikan nama panggilan dan avatar penjelajahmu tanpa kehilangan progres permainan.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/65 text-xs font-semibold text-[#16847D] shrink-0 self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>XP, Gold & Progres Tetap Aman</span>
          </div>
        </div>

        <form onSubmit={handleSaveIdentity} className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
                <AvatarView avatarId={avatarId} size="lg" />
                <div className="min-w-0">
                  <p className="text-xs text-[#4B6B84]">Pratinjau Profil</p>
                  <p className="font-display text-lg font-bold text-[#29445A] truncate">
                    {nickname.trim() || 'Penjelajah'}
                  </p>
                  <p className="text-xs font-semibold text-[#1D82BA] mt-0.5">
                    Level {levelInfo.level} · {profile.points} Poin
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-nickname"
                  className="block text-sm font-semibold text-[#29445A] mb-1.5"
                >
                  Nama Panggilan (Nickname)
                </label>
                <input
                  id="profile-nickname"
                  type="text"
                  maxLength={24}
                  required
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Masukkan nama panggilan..."
                  className="w-full px-4 py-3 rounded-xl border border-[#B6DFF4] bg-[#F0F8FF] text-[#29445A] placeholder:text-[#6B8BA4] focus:outline-none focus:border-[#319FD8] focus:bg-[#FFFFFF] transition-colors"
                />
                {errorMsg && (
                  <p className="text-xs text-[#C83E53] mt-1.5 font-medium" role="alert">
                    {errorMsg}
                  </p>
                )}
              </div>

            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#29445A] mb-2">Pilihan Avatar Penjelajah</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {AVATAR_OPTIONS.map((av) => {
                  const selected = avatarId === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setAvatarId(av.id);
                      }}
                      className={`p-3 rounded-xl border flex items-center gap-3 text-left transition-colors ${
                        selected
                          ? 'border-[#319FD8] bg-[#E6F7FF] shadow-sm'
                          : 'border-[#CFEAF8] bg-[#F7FBFF] hover:border-[#54BCEB] hover:bg-[#F0F8FF]'
                      }`}
                    >
                      <AvatarView avatarId={av.id} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-semibold text-[#29445A] truncate">
                          {av.name}
                        </p>
                        <p className="text-[11px] text-[#4B6B84] truncate">{av.role}</p>
                      </div>
                      {selected && <Check className="w-4 h-4 text-[#1D82BA] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {savedNotice && (
            <p className="p-3 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/70 text-sm font-medium text-[#16847D] flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>{savedNotice}</span>
            </p>
          )}

          <div className="pt-3 border-t border-[#E3F3FC] flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-semibold text-sm shadow-md shadow-[#319FD8]/20 transition-all"
            >
              Simpan Perubahan Profil
            </button>
          </div>
        </form>
      </section>

      {/* Progress Chart & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 space-y-5 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#29445A]">
              Grafik Progres Pemain
            </h2>
            {!hasAnyActivity && (
              <span className="px-2.5 py-1 rounded-lg bg-[#F0F8FF] border border-[#CFEAF8] text-xs font-medium text-[#4B6B84]">
                Belum ada aktivitas
              </span>
            )}
          </div>

          {/* Visual Vertical Bar Chart (Real Data) */}
          <div
            aria-label="Diagram Batang Progres Pemain"
            className="p-4 rounded-xl bg-[#F7FBFF] border border-[#CFEAF8] space-y-3"
          >
            <div className="grid grid-cols-4 gap-3 items-end h-36 pt-4 border-b border-[#CFEAF8]">
              {[
                {
                  id: 'level',
                  label: 'Level',
                  fraction: `${completedWorldCount}/${TOTAL_WORLD_LEVELS}`,
                  percent: worldPercent,
                  barClass: 'from-[#319FD8] to-[#54BCEB]',
                },
                {
                  id: 'materi',
                  label: 'Materi',
                  fraction: `${studiedMaterialsCount}/${TOTAL_MATERIALS}`,
                  percent: materialPercent,
                  barClass: 'from-[#25AFA7] to-[#54D6B0]',
                },
                {
                  id: 'video',
                  label: 'Video',
                  fraction: `${watchedVideosCount}/${TOTAL_VIDEOS}`,
                  percent: videoPercent,
                  barClass: 'from-[#1D82BA] to-[#319FD8]',
                },
                {
                  id: 'badge',
                  label: 'Pencapaian',
                  fraction: `${unlockedBadges.length}/${BADGE_DEFINITIONS.length}`,
                  percent: badgesPercent,
                  barClass: 'from-[#D6AE45] to-[#EACB73]',
                },
              ].map((col) => (
                <div
                  key={col.id}
                  className="h-full flex flex-col items-center justify-end gap-1.5"
                >
                  <span className="font-mono tabular-nums text-[11px] font-bold text-[#29445A]">
                    {col.percent}%
                  </span>
                  <div className="w-full max-w-[44px] h-24 rounded-t-lg bg-[#E3F3FC] border border-[#CFEAF8] flex items-end overflow-hidden">
                    <div
                      className={`w-full bg-gradient-to-t ${col.barClass} transition-all duration-300`}
                      style={{ height: `${col.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-3 text-center">
              {[
                { id: 'level', label: 'Level', fraction: `${completedWorldCount}/${TOTAL_WORLD_LEVELS}` },
                { id: 'materi', label: 'Materi', fraction: `${studiedMaterialsCount}/${TOTAL_MATERIALS}` },
                { id: 'video', label: 'Video', fraction: `${watchedVideosCount}/${TOTAL_VIDEOS}` },
                { id: 'badge', label: 'Pencapaian', fraction: `${unlockedBadges.length}/${BADGE_DEFINITIONS.length}` },
              ].map((col) => (
                <div key={col.id} className="min-w-0">
                  <p className="text-xs font-semibold text-[#29445A] truncate">{col.label}</p>
                  <p className="font-mono tabular-nums text-[11px] text-[#4B6B84]">{col.fraction}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Progress Indicators */}
          <div className="space-y-3.5">
            {[
              {
                label: 'Penyelesaian Level Permainan',
                detail: `${completedWorldCount} / ${TOTAL_WORLD_LEVELS} Level`,
                percent: worldPercent,
                color: 'bg-gradient-to-r from-[#319FD8] to-[#54BCEB]',
              },
              {
                label: 'Progres Membaca Materi (8 Slide)',
                detail:
                  studiedMaterialsCount >= 1
                    ? `${studiedMaterialsCount} / ${TOTAL_MATERIALS} Materi`
                    : materialXpProgress >= 50
                      ? '50/100 XP Otomatis'
                      : `${studiedMaterialsCount} / ${TOTAL_MATERIALS} Materi`,
                percent: materialPercent,
                color: 'bg-gradient-to-r from-[#25AFA7] to-[#54D6B0]',
              },
              {
                label: 'Progres Video Pembelajaran',
                detail: `${watchedVideosCount} / ${TOTAL_VIDEOS} Video`,
                percent: videoPercent,
                color: 'bg-gradient-to-r from-[#1D82BA] to-[#54BCEB]',
              },
              {
                label: 'Pencapaian Diperoleh',
                detail: `${unlockedBadges.length} / ${BADGE_DEFINITIONS.length} Badge`,
                percent: badgesPercent,
                color: 'bg-gradient-to-r from-[#EACB73] to-[#D6AE45]',
              },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                  <span className="text-[#29445A] font-medium">{bar.label}</span>
                  <span className="font-mono tabular-nums text-[#4B6B84] font-semibold shrink-0">
                    {bar.detail} ({bar.percent}%)
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#E3F3FC] border border-[#CFEAF8] overflow-hidden">
                  <div
                    className={`h-full ${bar.color} transition-all duration-300`}
                    style={{ width: `${bar.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* 4 Summary Tiles */}
          <div className="pt-3 border-t border-[#E3F3FC] grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="p-2.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
              <Compass className="w-4 h-4 text-[#1D82BA] mx-auto mb-1" />
              <p className="text-[11px] text-[#4B6B84]">Level Selesai</p>
              <p className="font-mono tabular-nums text-sm font-bold text-[#29445A]">
                {completedWorldCount}/10
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/60">
              <BookOpen className="w-4 h-4 text-[#16847D] mx-auto mb-1" />
              <p className="text-[11px] text-[#4B6B84]">Materi Selesai</p>
              <p className="font-mono tabular-nums text-sm font-bold text-[#29445A]">
                {studiedMaterialsCount}/{TOTAL_MATERIALS}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
              <PlayCircle className="w-4 h-4 text-[#1D82BA] mx-auto mb-1" />
              <p className="text-[11px] text-[#4B6B84]">Video Selesai</p>
              <p className="font-mono tabular-nums text-sm font-bold text-[#29445A]">
                {watchedVideosCount}/{TOTAL_VIDEOS}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FFFDF3] border border-[#EACB73]/75">
              <Award className="w-4 h-4 text-[#9C7314] mx-auto mb-1" />
              <p className="text-[11px] text-[#4B6B84]">Pencapaian</p>
              <p className="font-mono tabular-nums text-sm font-bold text-[#29445A]">
                {unlockedBadges.length}/{BADGE_DEFINITIONS.length}
              </p>
            </div>
          </div>

          {/* Required Explanation Text Below Player Progress Chart */}
          <p className="pt-3 border-t border-[#E3F3FC] text-xs sm:text-sm text-[#4B6B84] leading-relaxed">
            Grafik Progres Pemain merupakan ringkasan perjalanan belajar dan aktivitasmu di DIMENSA. Grafik ini menunjukkan perkembangan penyelesaian level permainan, materi pembelajaran, video, serta pencapaian yang telah diperoleh. Gunakan grafik ini untuk melihat perkembanganmu, mengetahui aktivitas yang telah diselesaikan, dan menentukan target belajar berikutnya.
          </p>
        </section>

        <section className="lg:col-span-6 rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 space-y-5 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#29445A] mb-3">Badge Penghargaan</h2>
            {unlockedBadges.length === 0 ? (
              <p className="text-sm text-[#4B6B84]">
                Belum ada badge terbuka. Pelajari materi 8 slide Dunia Animasi 3D, putar Video Pembelajaran, atau tuntaskan Level Peta Dunia pertamamu!
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {unlockedBadges.map((b) => {
                  const dateIso = profile.badgeUnlockedDates?.[b.id];
                  const dateStr = dateIso
                    ? new Date(dateIso).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })
                    : null;
                  return (
                    <div
                      key={b.id}
                      className="p-3 rounded-xl bg-[#F0F8FF] border border-[#54BCEB]/65 flex items-center gap-3"
                    >
                      <Award className="w-5 h-5 text-[#1D82BA] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#29445A] truncate">{b.name}</p>
                        <p className="text-xs text-[#4B6B84] truncate">
                          {b.tier}
                          {dateStr ? ` · ${dateStr}` : ''}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E3F3FC]">
            <h2 className="font-display text-xl font-bold text-[#29445A] mb-3">Riwayat Aktivitas Terbaru</h2>
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {profile.activityHistory.slice(0, 10).map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-[#F7FBFF] border border-[#CFEAF8] flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {log.kind === 'badge' || log.kind === 'level_up' ? (
                      <Trophy className="w-4 h-4 text-[#9C7314] shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[#16847D] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#29445A] truncate">{log.title}</p>
                      <p className="text-xs text-[#4B6B84]">{log.detail}</p>
                    </div>
                  </div>
                  {(log.xpEarned > 0 || log.pointsEarned > 0) && (
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#1D82BA] shrink-0">
                      +{log.xpEarned} XP
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
