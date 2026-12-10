import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Flame,
  MapPinned,
  PlayCircle,
  Settings,
  ShoppingCart,
  Trophy,
  User,
} from 'lucide-react';
import { AppRoute, PlayerProfile } from '../types/game';
import { getLevelProgressInfo } from '../utils/storage';
import { getEquippedCharacterAndSkin, getShopCharacterById, getShopSkinById } from '../data/shopCatalog';
import { AvatarView } from './AvatarView';
import { soundEngine } from '../utils/audio';

interface DashboardHomeProps {
  profile: PlayerProfile;
  onNavigate: (route: AppRoute) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = React.memo(({
  profile,
  onNavigate,
}) => {
  const levelInfo = getLevelProgressInfo(profile.lifetimeXp ?? profile.xp);
  const completedLevels = (profile.completedWorldLevels || []).length;
  const equipped = getEquippedCharacterAndSkin(profile);
  const activeChar = getShopCharacterById(equipped.characterId);
  const activeSkin = getShopSkinById(equipped.skinId, equipped.characterId);

  const menuItems: {
    id: string;
    title: string;
    desc: string;
    icon: typeof MapPinned;
    iconBadgeClass: string;
    cardAccentClass: string;
    action: () => void;
  }[] = [
    {
      id: 'materials',
      title: 'Materi',
      desc:
        (profile.studiedMaterialIds || []).length >= 1
          ? '1/1 selesai · 8 Slide Animasi 3D'
          : (profile.materialXpAwarded ?? 0) >= 50
            ? 'Progres 50% (50/100 XP otomatis) · Lanjutkan membaca'
            : '8 slide materi Mengenal Dunia Animasi 3D (hingga 100 XP otomatis)',
      icon: BookOpen,
      iconBadgeClass:
        'bg-gradient-to-br from-[#54BCEB] to-[#25AFA7] text-white shadow-md shadow-[#25AFA7]/25',
      cardAccentClass:
        'border-[#CBE6F5] bg-[#FFFFFF] hover:border-[#54BCEB] hover:shadow-lg hover:shadow-[#54BCEB]/15',
      action: () => onNavigate('materials'),
    },
    {
      id: 'videos',
      title: 'Video',
      desc: 'Galeri video pembelajaran',
      icon: PlayCircle,
      iconBadgeClass:
        'bg-gradient-to-br from-[#54D6B0] to-[#25AFA7] text-white shadow-md shadow-[#54D6B0]/30',
      cardAccentClass:
        'border-[#CBE6F5] bg-[#FFFFFF] hover:border-[#54D6B0] hover:shadow-lg hover:shadow-[#54D6B0]/15',
      action: () => onNavigate('videos'),
    },
    {
      id: 'map',
      title: 'Peta Dunia',
      desc: `${completedLevels}/10 level selesai · Level ${profile.unlockedWorldLevel || 1} terbuka`,
      icon: MapPinned,
      iconBadgeClass:
        'bg-gradient-to-br from-[#54BCEB] to-[#319FD8] text-white shadow-md shadow-[#319FD8]/25',
      cardAccentClass:
        'border-[#54BCEB]/70 bg-gradient-to-br from-[#FFFFFF] via-[#FFFFFF] to-[#E6F7FF] hover:border-[#319FD8] hover:shadow-lg hover:shadow-[#54BCEB]/20',
      action: () => onNavigate('map'),
    },
    {
      id: 'shop',
      title: 'Shop',
      desc: `Aktif: ${activeChar.name} (${activeSkin.name}) · Skin pakai XP`,
      icon: ShoppingCart,
      iconBadgeClass:
        'bg-gradient-to-br from-[#F5DE96] to-[#EACB73] text-[#29445A] shadow-md shadow-[#EACB73]/35',
      cardAccentClass:
        'border-[#EACB73]/80 bg-gradient-to-br from-[#FFFFFF] to-[#FFFDF3] hover:border-[#D3AE42] hover:shadow-lg hover:shadow-[#EACB73]/25',
      action: () => onNavigate('shop'),
    },
    {
      id: 'profile',
      title: 'Profil Pemain',
      desc: 'Ubah nama, avatar, statistik & progres',
      icon: User,
      iconBadgeClass:
        'rounded-full bg-gradient-to-br from-[#54BCEB] to-[#54D6B0] text-white shadow-md shadow-[#54BCEB]/25',
      cardAccentClass:
        'border-[#CBE6F5] bg-[#FFFFFF] hover:border-[#54BCEB] hover:shadow-lg hover:shadow-[#54BCEB]/15',
      action: () => onNavigate('profile'),
    },
    {
      id: 'achievements',
      title: 'Pencapaian',
      desc: `${profile.unlockedBadgeIds.length} badge terbuka`,
      icon: Trophy,
      iconBadgeClass:
        'rounded-full bg-gradient-to-br from-[#25AFA7] to-[#1C8F88] text-[#FFF4CC] ring-2 ring-[#EACB73]/70 shadow-md shadow-[#25AFA7]/25',
      cardAccentClass:
        'border-[#CBE6F5] bg-[#FFFFFF] hover:border-[#25AFA7] hover:shadow-lg hover:shadow-[#25AFA7]/15',
      action: () => onNavigate('achievements'),
    },
    {
      id: 'settings',
      title: 'Pengaturan',
      desc: 'Atur suara, musik latar, efek suara & tampilan',
      icon: Settings,
      iconBadgeClass:
        'bg-gradient-to-br from-[#319FD8] to-[#7C3AED] text-white shadow-md shadow-[#6366F1]/25',
      cardAccentClass:
        'border-[#CBE6F5] bg-[#FFFFFF] hover:border-[#7C3AED]/60 hover:shadow-lg hover:shadow-[#6366F1]/15',
      action: () => onNavigate('settings'),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Player Hero Strip */}
      <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.2)]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('profile');
              }}
              aria-label="Buka Profil Pemain"
              title="Klik untuk membuka Profil Pemain"
              className="shrink-0 rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8] cursor-pointer"
            >
              <AvatarView avatarId={profile.avatarId} size="lg" theme="mint" />
            </button>
            <div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('profile');
                }}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8] rounded-md cursor-pointer group"
                title="Klik untuk membuka Profil Pemain"
              >
                <p className="text-xs sm:text-sm text-[#1D82BA] font-semibold group-hover:underline">
                  Penjelajah DIMENSA
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] mt-0.5 [text-wrap:balance]">
                  Selamat datang, {profile.nickname}
                </h1>
              </button>
              <p className="text-sm text-[#4B6B84] mt-1">
                {completedLevels === 0
                  ? 'Buka Peta Dunia untuk memulai petualangan Level 1, menaklukkan Kotak Misteri, dan menghadapi Penjaga Gerbang!'
                  : `Sudah ${completedLevels}/10 level ditaklukkan! Jelajahi Peta Dunia untuk melanjutkan petualangan.`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
            <div className="px-4 py-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
              <p className="text-xs font-medium text-[#4B6B84]">Level</p>
              <p className="font-mono tabular-nums text-xl font-bold text-[#29445A] mt-0.5">
                {levelInfo.level}
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
              <p className="text-xs font-medium text-[#4B6B84]">Saldo XP</p>
              <p className="font-mono tabular-nums text-xl font-bold text-[#1D82BA] mt-0.5">
                {profile.xp} XP
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-[#FFFDF4] border border-[#EACB73]/65">
              <p className="text-xs font-medium text-[#7A5E18]">Total Gold</p>
              <p className="font-mono tabular-nums text-xl font-bold text-[#9C7314] mt-0.5">
                {profile.gold}
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/60">
              <p className="text-xs font-medium text-[#187B74] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#D6921D]" />
                <span>Streak</span>
              </p>
              <p className="font-mono tabular-nums text-xl font-bold text-[#16847D] mt-0.5">
                {profile.streakDays} hari
              </p>
            </div>
          </div>
        </div>

        {/* XP Level Progress Bar */}
        <div className="mt-6 pt-5 border-t border-[#E2F2FA]">
          <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
            <span className="text-[#4B6B84] font-medium">
              Progres Menuju Level {levelInfo.level + 1}
            </span>
            <span className="font-mono tabular-nums font-semibold text-[#1D82BA]">
              {levelInfo.currentLevelXp} / {levelInfo.nextLevelRequiredXp} XP ({levelInfo.percent}%)
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-[#E3F3FC] overflow-hidden border border-[#C5E7F7]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#54BCEB] via-[#319FD8] to-[#54D6B0] transition-all duration-300"
              style={{ width: `${levelInfo.percent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Menu Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#29445A]">
            Menu Utama Petualangan
          </h2>
          <span className="text-xs sm:text-sm font-medium text-[#4B6B84]">
            Pilih tujuan belajarmu
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  item.action();
                }}
                className={`text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 group hover:-translate-y-0.5 shadow-[0_6px_20px_-10px_rgba(49,159,216,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8] ${item.cardAccentClass}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${item.iconBadgeClass}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#7EA4BE] group-hover:text-[#319FD8] group-hover:translate-x-0.5 transition-all duration-200" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#29445A]">{item.title}</h3>
                  <p className="text-sm text-[#4B6B84] mt-1">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
});
