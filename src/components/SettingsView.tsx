import React, { useState } from 'react';
import {
  ArrowLeft,
  Gamepad2,
  Info,
  Music,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GameSettings } from '../types/game';
import { BrandWordmark } from './BrandLogo';
import { soundEngine } from '../utils/audio';

interface SettingsViewProps {
  settings: GameSettings;
  hasProfile?: boolean;
  onUpdateSettings: (next: GameSettings) => void;
  onOpenProfile: () => void;
  onStartOnboarding?: () => void;
  onResetAllProgress: () => void;
  onBackToDashboard: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  hasProfile = true,
  onUpdateSettings,
  onOpenProfile,
  onStartOnboarding,
  onResetAllProgress,
  onBackToDashboard,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const isMuted = Boolean(settings.muted);

  const playTestClick = (next: GameSettings) => {
    soundEngine.updateSettings(next);
    if (!next.muted && next.sfxEnabled && next.volume > 0) {
      soundEngine.playClick();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 text-[#29445A]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm text-[#1D82BA] font-semibold">Konfigurasi Game</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] mt-1">
            Pengaturan Audio & Tampilan
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBackToDashboard();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-xs sm:text-sm font-semibold shadow-sm self-start sm:self-auto whitespace-nowrap shrink-0 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1D82BA] shrink-0" />
          <span>{hasProfile ? 'Kembali ke Dashboard' : 'Kembali ke Beranda'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Audio & Visual Controls */}
        <section className="lg:col-span-7 rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 space-y-4 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
          <h2 className="font-display text-xl font-bold text-[#29445A] flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#1D82BA]" />
            <span>Audio & Antarmuka</span>
          </h2>

          {/* Mute / Unmute Master Switch */}
          <div
            className={`flex items-center justify-between gap-4 p-3.5 rounded-xl border transition-colors ${
              isMuted
                ? 'bg-[#FFF5F6] border-[#F4A3B0]'
                : 'bg-[#EFFCF8] border-[#54D6B0]/70'
            }`}
          >
            <div className="flex items-center gap-3">
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-[#C83E53] shrink-0" />
              ) : (
                <Volume2 className="w-5 h-5 text-[#16847D] shrink-0" />
              )}
              <div>
                <p className="text-sm font-semibold text-[#29445A]">Status Suara (Mute)</p>
                <p className="text-xs text-[#4B6B84]">
                  {isMuted
                    ? 'Seluruh audio website dan permainan sedang dibisukan'
                    : 'Audio website dan permainan dalam keadaan aktif'}
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={!isMuted}
              onClick={() => {
                soundEngine.unlock();
                const next = { ...settings, muted: !isMuted };
                onUpdateSettings(next);
                playTestClick(next);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isMuted
                  ? 'bg-[#C83E53] text-white shadow-sm hover:bg-[#B23246]'
                  : 'bg-[#25AFA7] text-white shadow-sm hover:bg-[#1E968F]'
              }`}
            >
              {isMuted ? 'Suara Mati (Mute)' : 'Suara Aktif'}
            </button>
          </div>

          {/* Volume Suara Utama */}
          <div className="p-3.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="volume-slider" className="font-semibold text-[#29445A]">
                Volume Suara Utama
              </label>
              <span className="font-mono tabular-nums text-[#1D82BA] font-bold">
                {settings.volume}%{isMuted ? ' (Dibisukan)' : ''}
              </span>
            </div>
            <input
              id="volume-slider"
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
                  muted: nextVolume > 0 && isMuted ? false : settings.muted,
                };
                soundEngine.updateSettings(next);
                onUpdateSettings(next);
              }}
              onPointerUp={() => {
                if (!settings.muted && settings.sfxEnabled && settings.volume > 0) {
                  soundEngine.playClick();
                }
              }}
              onKeyUp={() => {
                if (!settings.muted && settings.sfxEnabled && settings.volume > 0) {
                  soundEngine.playClick();
                }
              }}
              className="w-full accent-[#319FD8] cursor-pointer"
            />
          </div>

          {/* Musik Latar */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
            <div className="flex items-center gap-3">
              <Music className="w-5 h-5 text-[#1D82BA] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#29445A]">Musik Latar Level</p>
                <p className="text-xs text-[#4B6B84]">Otomatis aktif saat memasuki level permainan</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.musicEnabled}
              onClick={() => {
                soundEngine.unlock();
                const next = {
                  ...settings,
                  musicEnabled: !settings.musicEnabled,
                  musicUserSet: true,
                };
                onUpdateSettings(next);
                playTestClick(next);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                settings.musicEnabled
                  ? 'bg-[#319FD8] text-white shadow-sm'
                  : 'bg-[#E3F3FC] text-[#4B6B84] border border-[#B6DFF4]'
              }`}
            >
              {settings.musicEnabled ? 'Aktif' : 'Nonaktif'}
            </button>
          </div>

          {/* Efek Suara */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-[#16847D] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#29445A]">Efek Suara Permainan</p>
                <p className="text-xs text-[#4B6B84]">Klik tombol, koin, jawaban benar & level naik</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.sfxEnabled}
              onClick={() => {
                soundEngine.unlock();
                const next = { ...settings, sfxEnabled: !settings.sfxEnabled };
                onUpdateSettings(next);
                playTestClick(next);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                settings.sfxEnabled
                  ? 'bg-[#319FD8] text-white shadow-sm'
                  : 'bg-[#E3F3FC] text-[#4B6B84] border border-[#B6DFF4]'
              }`}
            >
              {settings.sfxEnabled ? 'Aktif' : 'Nonaktif'}
            </button>
          </div>

          {/* Animasi */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#16847D] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#29445A]">Animasi Antarmuka</p>
                <p className="text-xs text-[#4B6B84]">Transisi kartu, efek XP & gerakan halus</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.animationsEnabled}
              onClick={() => {
                soundEngine.playClick();
                onUpdateSettings({
                  ...settings,
                  animationsEnabled: !settings.animationsEnabled,
                });
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                settings.animationsEnabled
                  ? 'bg-[#25AFA7] text-white shadow-sm'
                  : 'bg-[#E3F3FC] text-[#4B6B84] border border-[#B6DFF4]'
              }`}
            >
              {settings.animationsEnabled ? 'Aktif' : 'Minimal'}
            </button>
          </div>

          {/* Kontrol Sentuh di Layar */}
          <div className="p-3.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-2.5">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-[#16847D] shrink-0" />
              <p className="text-sm font-semibold text-[#29445A]">Kontrol Sentuh di Layar</p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(
                [
                  { id: 'auto', label: 'Otomatis' },
                  { id: 'always', label: 'Tampilkan' },
                  { id: 'off', label: 'Sembunyikan' },
                ] as const
              ).map((opt) => {
                const selected = (settings.showTouchControls ?? 'auto') === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateSettings({
                        ...settings,
                        showTouchControls: opt.id,
                      });
                    }}
                    className={`py-2 px-3 rounded-lg font-semibold border transition-colors ${
                      selected
                        ? 'bg-[#319FD8] text-white border-[#319FD8] shadow-sm'
                        : 'bg-[#FFFFFF] text-[#4B6B84] border-[#CFEAF8] hover:border-[#54BCEB]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Storage & Profile Shortcut / Reset */}
        <section className="lg:col-span-5 rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 space-y-5 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
          <div className="p-4 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/60 space-y-2">
            <p className="text-sm font-semibold text-[#16847D] flex items-center gap-2">
              <Info className="w-4 h-4 text-[#16847D]" />
              <span>Informasi Penyimpanan</span>
            </p>
            <p className="text-xs text-[#4B6B84] leading-relaxed">
              <BrandWordmark className="text-sm mr-1" /> menyimpan nama panggilan, avatar, progres 10 level Peta Dunia, XP, Gold, dan badge secara lokal di browser.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-3">
            <p className="text-sm font-semibold text-[#29445A]">Identitas Penjelajah</p>
            <p className="text-xs text-[#4B6B84]">
              {hasProfile
                ? 'Ingin mengganti nama panggilan atau avatar? Kamu dapat langsung mengubahnya di halaman Profil Pemain.'
                : 'Belum memiliki profil penjelajah? Buat profil sekarang untuk mulai menjelajah.'}
            </p>
            {hasProfile ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenProfile();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#54BCEB] bg-[#FFFFFF] hover:bg-[#E6F7FF] text-[#1D82BA] text-sm font-semibold transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Buka Profil Pemain</span>
              </button>
            ) : (
              onStartOnboarding && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onStartOnboarding();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#54BCEB] bg-[#319FD8] hover:bg-[#268EC4] text-white text-sm font-semibold transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Buat Profil Penjelajah</span>
                </button>
              )
            )}
          </div>

          {hasProfile && (
            <div className="pt-4 border-t border-[#E3F3FC] space-y-3">
              <p className="text-sm font-semibold text-[#29445A]">Reset Data Permainan</p>
              <p className="text-xs text-[#4B6B84]">
                Menghapus data progres lokal untuk memulai profil penjelajah baru dari awal.
              </p>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setConfirmReset(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#F4A3B0] bg-[#FFF1F3] text-[#C83E53] hover:bg-[#FFE3E8] text-sm font-medium transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Progres</span>
                </button>
              ) : (
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-2 rounded-lg border border-[#B6DFF4] bg-[#FFFFFF] text-xs font-semibold text-[#4B6B84] hover:bg-[#F0F8FF]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playWrong();
                      onResetAllProgress();
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#C83E53] hover:bg-[#B23246] text-white text-xs font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Ya, Hapus Data Lokal</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
