import React, { useState } from 'react';
import { BrandLogo, BrandWordmark } from './BrandLogo';
import { Dunia3DTitle } from './Dunia3DTitle';
import { CyberProfileAvatar } from './CyberProfileAvatar';
import { CyberWelcomeIllustration } from './CyberWelcomeIllustration';
import { soundEngine } from '../utils/audio';

interface WelcomeViewProps {
  onStart: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({ onStart }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#F4FAFF] via-[#F0F8FF] to-[#EEF2FF] text-[#29445A] flex items-center">
      {/* Soft Bright Cyber Ambient Glows (Blue, Cyan/Turquoise, Purple) */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(49, 159, 216, 0.08) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 w-[480px] h-[480px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.18) 0%, rgba(37, 175, 167, 0.14) 55%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Circuit Corner Traces Echoing Reference Composition */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-72 sm:w-96 h-32 opacity-35"
        viewBox="0 0 380 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M0 24 H130 L165 58 H270"
          stroke="#319FD8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M0 44 H96 L124 72 H205"
          stroke="#25AFA7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="270" cy="58" r="4" fill="#FFFFFF" stroke="#319FD8" strokeWidth="2" />
        <circle cx="205" cy="72" r="3.5" fill="#FFFFFF" stroke="#25AFA7" strokeWidth="2" />
      </svg>

      <svg
        className="pointer-events-none absolute bottom-0 right-0 w-80 sm:w-[440px] h-36 opacity-35"
        viewBox="0 0 440 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M440 108 H270 L230 68 H115"
          stroke="#7C3AED"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M440 84 H305 L276 54 H185"
          stroke="#319FD8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="115" cy="68" r="4" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
        <circle cx="185" cy="54" r="3.5" fill="#FFFFFF" stroke="#319FD8" strokeWidth="2" />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: University Identity, Title, Name Field, MULAI CTA */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6 sm:space-y-7">
            {/* Top-Left Official UNUHA Identity Header */}
            <div className="flex items-center gap-3.5 sm:gap-4">
              {!logoError ? (
                <img
                  src="/assets/aistudio/LOGO-UNIV-UNUHA_852da9b9.png"
                  alt="Logo Resmi Universitas Nurul Huda"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-contain shrink-0 shadow-sm border border-[#CBE6F5]/80 bg-white"
                />
              ) : (
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-[#CBE6F5] bg-white flex items-center justify-center font-display font-bold text-xs text-[#16293A] shrink-0">
                  UNUHA
                </div>
              )}

              <div className="leading-tight">
                <p className="font-display font-bold text-sm sm:text-base tracking-wide text-[#16293A] uppercase">
                  UNIVERSITAS NURUL HUDA
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#4B6B84] mt-0.5">
                  Pendidikan Teknologi Informasi
                </p>
              </div>
            </div>

            {/* Website Brand Identity + Materi Pembelajaran Eyebrow */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <BrandLogo size="sm" theme="mint" />
              <span className="text-[#94B8D0]" aria-hidden="true">
                ·
              </span>
              <span className="font-display font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase text-[#1D7FB4]">
                Materi Pembelajaran
              </span>
            </div>

            {/* Hero Headline: Unified DUNIA ANIMASI 3D Emblem */}
            <div className="space-y-3.5 max-w-xl">
              <Dunia3DTitle layout="stacked" />

              <p className="text-sm sm:text-base text-[#4B6B84] leading-relaxed max-w-md">
                Kenali dunia animasi tiga dimensi (3D), pemodelan karakter di Blender, rigging,
                serta teknik animasi 3D secara interaktif bersama{' '}
                <BrandWordmark theme="mint" className="text-sm sm:text-base" />.
              </p>
            </div>

            {/* User Name Display Card & Primary MULAI Button */}
            <div className="w-full max-w-sm flex flex-col gap-4 pt-1">
              <div
                className="w-full rounded-2xl bg-white/95 border border-[#CBE6F5] px-4 py-3 shadow-[0_12px_28px_-14px_rgba(37,99,235,0.22)] flex items-center gap-3.5"
                aria-label="Nama pengguna: Rahmadandy Ofyanto"
              >
                <CyberProfileAvatar className="w-11 h-11 shrink-0" />
                <span className="font-display font-bold text-[#16293A] text-base sm:text-lg whitespace-nowrap truncate">
                  Rahmadandy Ofyanto
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onStart();
                }}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 min-h-[54px] rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#319FD8] to-[#7C3AED] hover:from-[#1D4ED8] hover:via-[#268EC4] hover:to-[#6D28D9] text-white font-display font-bold text-lg tracking-wider uppercase shadow-[0_14px_30px_-8px_rgba(37,99,235,0.42)] hover:shadow-[0_18px_36px_-8px_rgba(124,58,237,0.45)] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0F8FF]"
              >
                <span>MULAI</span>
              </button>
            </div>
          </div>

          {/* Right Column: Dunia Tiga Dimensi (3D) Illustration */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <CyberWelcomeIllustration />
          </div>
        </div>
      </div>
    </div>
  );
};
