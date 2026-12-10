import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  HelpCircle,
  Layers,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { PlayerProfile } from '../types/game';
import { BrandLogo, BrandWordmark } from './BrandLogo';
import { Dunia3DTitle } from './Dunia3DTitle';
import { WireframeMotionBackground } from './WireframeMotionBackground';
import { GAME_IMAGES } from '../data/assets';
import { soundEngine } from '../utils/audio';

interface HomeViewProps {
  existingProfile: PlayerProfile | null;
  onStartAdventure: () => void;
  onContinueToDashboard: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  existingProfile,
  onStartAdventure,
  onContinueToDashboard,
}) => {
  const [guideOpen, setGuideOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-[#F0F8FF] text-[#29445A]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-10 pb-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: DIMENSA Dunia 3D Hero with 3D Wireframe Motion Background */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[360px] overflow-hidden rounded-2xl border border-[#CBE6F5] bg-gradient-to-br from-[#FFFFFF] via-[#F0F8FF] to-[#EEF2FF] p-6 sm:p-8 lg:p-9 shadow-[0_20px_46px_-18px_rgba(49,159,216,0.26)] flex flex-col justify-center">
              {/* Layer 2: 3D Wireframe Motion Background (only on DIMENSA hero card) */}
              <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-2xl">
                <WireframeMotionBackground className="w-full h-full opacity-90" />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#F4FAFF]/82 via-[#F4FAFF]/35 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Layer 3: Foreground DIMENSA, DUNIA 3D & Buttons */}
              <div className="relative z-10 flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <BrandLogo size="lg" theme="mint" />

                  {/* Unified DUNIA 3D Emblem (horizontal inline matching Home layout) */}
                  <Dunia3DTitle layout="inline" />
                </div>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      if (existingProfile) {
                        onContinueToDashboard();
                      } else {
                        onStartAdventure();
                      }
                    }}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-display font-semibold text-base shadow-lg shadow-[#319FD8]/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
                  >
                    <span>Masuk ke Dashboard</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setGuideOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#E6F7FF] text-[#29445A] font-medium text-base transition-colors shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
                  >
                    <HelpCircle className="w-4 h-4 text-[#1D82BA]" />
                    <span>Petunjuk</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Static 3D Modeling & Animation Studio Showcase */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-2xl overflow-hidden border-2 border-[#BCE3F6] bg-gradient-to-b from-[#0C1F3D] via-[#122B52] to-[#0A162B] shadow-[0_20px_46px_-18px_rgba(49,159,216,0.28)]">
              {/* Subtle Studio Rim Glow Backdrop inside Right Card */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 44%, rgba(34, 211, 238, 0.22) 0%, rgba(59, 130, 246, 0.14) 38%, rgba(124, 58, 237, 0.08) 65%, transparent 100%)',
                }}
                aria-hidden="true"
              />

              <div className="absolute inset-0 overflow-hidden">
                {!heroImgError ? (
                  <img
                    src={GAME_IMAGES.homeAnimasi3d}
                    alt="Ilustrasi 3D studio pemodelan katak di atas pedestal batu dengan sumbu transformasi XYZ, pencahayaan key light dan rim light di latar biru tua DIMENSA"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#0C1F3D] via-[#122B52] to-[#0A162B] text-[#E6F7FF]/80 p-6 text-center"
                    aria-label="Ilustrasi Dunia Animasi 3D DIMENSA"
                  >
                    <Layers className="w-10 h-10 text-[#38BDF8]" />
                    <span className="font-display font-semibold text-base">
                      Pemodelan & Animasi 3D
                    </span>
                  </div>
                )}
              </div>

              {/* Subtle Bottom Scrim */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#081326]/85 via-[#081326]/30 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-white pointer-events-none">
                <span className="font-medium flex items-center gap-2">
                  <BrandWordmark theme="dark" className="text-sm sm:text-base" />
                  <span aria-hidden="true">·</span>
                  <span>Mengenal Animasi 3D</span>
                </span>
                <span className="text-[#E6F7FF] font-mono tabular-nums font-semibold">
                  Pemodelan & Animasi 3D
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Strip (Purely Informational, Non-Clickable) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: BookOpen,
              title: 'Materi Pembelajaran',
              desc: 'Mengenal dunia animasi 3D, objek & karakter 3D, pemodelan Blender, material, rigging, keyframe, kamera & rendering.',
              badgeClass: 'bg-gradient-to-br from-[#54BCEB] to-[#319FD8] text-white shadow-sm shadow-[#319FD8]/25',
              cardClass: 'border-[#CBE6F5]',
            },
            {
              icon: PlayCircle,
              title: 'Video Pembelajaran',
              desc: 'Menonton video edukasi untuk memahami konsep dunia animasi tiga dimensi, pemodelan karakter, dan gerakan 3D secara visual.',
              badgeClass: 'bg-gradient-to-br from-[#54D6B0] to-[#25AFA7] text-white shadow-sm shadow-[#25AFA7]/25',
              cardClass: 'border-[#CBE6F5]',
            },
            {
              icon: Compass,
              title: 'Peta Dunia',
              desc: 'Menjelajahi berbagai wilayah dalam peta dunia dan mengerjakan soal tantangan seputar Dunia Animasi Tiga Dimensi (3D).',
              badgeClass: 'bg-gradient-to-br from-[#319FD8] to-[#25AFA7] text-white shadow-sm shadow-[#25AFA7]/25',
              cardClass: 'border-[#CBE6F5]',
            },
            {
              icon: Layers,
              title: 'Progress & Shop',
              desc: 'Mengumpulkan XP dan Gold, melihat pencapaian, serta membuka karakter, skin, dan berbagai badge.',
              badgeClass: 'bg-gradient-to-br from-[#F5DE96] to-[#EACB73] text-[#29445A] shadow-sm shadow-[#EACB73]/35',
              cardClass: 'border-[#EACB73]/75',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`rounded-xl border bg-[#FFFFFF] p-5 flex flex-col gap-2.5 shadow-[0_8px_24px_-12px_rgba(49,159,216,0.18)] ${pillar.cardClass}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${pillar.badgeClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#29445A]">{pillar.title}</h2>
                <p className="text-sm text-[#4B6B84] leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#CBE6F5] bg-[#FFFFFF] py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4B6B84]">
          <span className="font-semibold text-[#29445A]">
            <BrandWordmark theme="mint" className="text-sm mr-1" /> — DUNIA ANIMASI 3D
          </span>
          <span>Pembelajaran Dunia Animasi Tiga Dimensi (3D) · Penyimpanan Lokal Browser</span>
        </div>
      </footer>

      {/* Modal: Petunjuk Permainan DIMENSA */}
      {guideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15283B]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-dialog-title"
        >
          <div className="w-full max-w-2xl rounded-2xl border-2 border-[#54BCEB] bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E3F3FC]">
              <div className="space-y-2">
                <BrandLogo size="md" theme="mint" />
                <h2 id="guide-dialog-title" className="font-display text-xl sm:text-2xl font-bold text-[#29445A]">
                  Petunjuk <BrandWordmark theme="mint" className="text-2xl sm:text-[1.65rem]" />
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setGuideOpen(false);
                }}
                className="p-2 rounded-lg border border-[#CBE6F5] bg-[#F0F8FF] text-[#29445A] hover:bg-[#E1F2FE]"
                aria-label="Tutup jendela petunjuk"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#4B6B84] leading-relaxed">
              <p>
                <BrandWordmark theme="mint" className="text-base sm:text-lg mr-1" /> adalah platform edukasi petualangan 2D interaktif bertema{' '}
                <strong className="text-[#1D82BA]">DUNIA ANIMASI 3D</strong> yang berfokus pada pengenalan animasi tiga dimensi, pemodelan karakter 3D, rigging, dan produksi animasi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
                  <h3 className="font-display font-bold text-[#29445A] mb-1">1. Materi</h3>
                  <p className="text-xs sm:text-sm text-[#4B6B84]">
                    Mempelajari 8 slide materi Mengenal Dunia Animasi Tiga Dimensi (3D): karakter 3D, pemodelan Blender, material, rigging, keyframe, kamera & rendering.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/60">
                  <h3 className="font-display font-bold text-[#29445A] mb-1">2. Video</h3>
                  <p className="text-xs sm:text-sm text-[#4B6B84]">
                    Menonton video pembelajaran yang membantu memahami konsep animasi tiga dimensi melalui penjelasan visual.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
                  <h3 className="font-display font-bold text-[#29445A] mb-1">3. Peta Dunia</h3>
                  <p className="text-xs sm:text-sm text-[#4B6B84]">
                    Menjelajahi peta dunia yang terdiri dari berbagai wilayah dengan tema dan tantangan seputar Dunia Animasi 3D yang berbeda.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FFFDF4] border border-[#EACB73]/75">
                  <h3 className="font-display font-bold text-[#29445A] mb-1">4. Shop</h3>
                  <p className="text-xs sm:text-sm text-[#4B6B84]">
                    Mengunjungi toko yang menyediakan berbagai item, karakter, dan skin menggunakan koin Gold yang tersedia di dalam platform.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F0F8FF] border border-[#B6DFF4] flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#16847D] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#4B6B84]">
                  <p className="font-bold text-[#29445A]">Penyimpanan Progres Belajar</p>
                  <p className="mt-1">
                    Seluruh data profil, nama panggilan, avatar, XP, Gold, dan progres permainan tersimpan secara lokal di browser perangkatmu.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setGuideOpen(false);
                }}
                className="px-4 py-2.5 rounded-lg border border-[#CBE6F5] bg-[#FFFFFF] text-[#29445A] hover:bg-[#F0F8FF] text-sm font-semibold"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setGuideOpen(false);
                  if (existingProfile) {
                    onContinueToDashboard();
                  } else {
                    onStartAdventure();
                  }
                }}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-semibold text-sm shadow-md shadow-[#319FD8]/20"
              >
                Masuk ke Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
