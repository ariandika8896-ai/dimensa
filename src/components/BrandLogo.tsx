import React, { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'nav' | 'lg';
  theme?: 'dark' | 'mint';
  iconOnly?: boolean;
}

export const BrandWordmark: React.FC<{
  className?: string;
  theme?: 'dark' | 'mint';
}> = ({ className = '', theme = 'mint' }) => (
  <span
    className={`font-brand italic font-extrabold uppercase tracking-[0.02em] whitespace-nowrap shrink-0 leading-none inline-block pr-[0.12em] ${
      theme === 'mint'
        ? 'bg-gradient-to-r from-[#0B1D3A] via-[#173B7A] to-[#2563EB] bg-clip-text text-transparent'
        : 'bg-gradient-to-r from-[#FFFFFF] via-[#E0F2FE] to-[#60A5FA] bg-clip-text text-transparent drop-shadow-[0_1px_6px_rgba(15,23,42,0.55)]'
    } ${className}`}
  >
    DIMENSA
  </span>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  theme = 'mint',
  iconOnly = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const isMint = theme === 'mint';

  const hexStrokeId = `dmHexGrad_${uid}`;
  const bgFillId = `dmBgGrad_${uid}`;
  const prismFrontId = `dmPrismFront_${uid}`;
  const prismSideId = `dmPrismSide_${uid}`;
  const prismBackId = `dmPrismBack_${uid}`;
  const prismGlossId = `dmPrismGloss_${uid}`;
  const shadowId = `dmPrismShadow_${uid}`;

  const iconSize =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'nav'
        ? 'w-10 h-10 sm:w-11 sm:h-11'
        : size === 'lg'
          ? 'w-14 h-14 sm:w-16 sm:h-16'
          : 'w-10 h-10';

  const textSize =
    size === 'sm'
      ? 'text-lg sm:text-xl'
      : size === 'nav'
        ? 'text-xl sm:text-[1.55rem]'
        : size === 'lg'
          ? 'text-3xl sm:text-4xl lg:text-[2.65rem]'
          : 'text-xl sm:text-2xl';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 drop-shadow-[0_3px_8px_rgba(37,99,235,0.22)]`}
        aria-hidden="true"
      >
        <defs>
          {/* Outer Hexagon Frame Gradient: Cyan -> Electric Blue -> Purple */}
          <linearGradient id={hexStrokeId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isMint ? '#06B6D4' : '#38BDF8'} />
            <stop offset="50%" stopColor={isMint ? '#2563EB' : '#3B82F6'} />
            <stop offset="100%" stopColor={isMint ? '#7C3AED' : '#A855F7'} />
          </linearGradient>

          {/* Hexagon Glass Backdrop Fill */}
          <linearGradient id={bgFillId} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isMint ? '#F0FAFF' : '#0B172A'} />
            <stop offset="55%" stopColor={isMint ? '#EEF5FF' : '#101F3E'} />
            <stop offset="100%" stopColor={isMint ? '#F3EEFF' : '#1E1B4B'} />
          </linearGradient>

          {/* 3D Prism Front Translucent Glass Face (Cyan -> Electric Blue) */}
          <linearGradient id={prismFrontId} x1="16" y1="16" x2="38" y2="47" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A5F3FC" stopOpacity="0.94" />
            <stop offset="45%" stopColor="#22D3EE" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.88" />
          </linearGradient>

          {/* 3D Prism Extruded Right Facet (Electric Blue -> Purple) */}
          <linearGradient id={prismSideId} x1="28" y1="14" x2="48" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.86" />
            <stop offset="48%" stopColor="#2563EB" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.94" />
          </linearGradient>

          {/* 3D Prism Internal Refracted Back Plane */}
          <linearGradient id={prismBackId} x1="17" y1="16" x2="47" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.38" />
          </linearGradient>

          {/* Glossy Specular Reflection Sweep */}
          <linearGradient id={prismGlossId} x1="20" y1="16" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#E0F7FF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Grounded Soft Ambient Shadow */}
          <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Preserved Outer Hexagon Frame */}
        <path
          d="M32 3.5L56.68 17.75V46.25L32 60.5L7.32 46.25V17.75L32 3.5Z"
          fill={`url(#${bgFillId})`}
          stroke={`url(#${hexStrokeId})`}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* Subtle Inner Glass Rim */}
        <path
          d="M32 7.5L53.2 19.75V44.25L32 56.5L10.8 44.25V19.75L32 7.5Z"
          stroke={isMint ? '#FFFFFF' : '#7DD3FC'}
          strokeOpacity={isMint ? '0.7' : '0.22'}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Soft Floating Shadow Beneath 3D Prism */}
        <ellipse cx="32.5" cy="50.5" rx="14" ry="2.6" fill={`url(#${shadowId})`} />

        {/* Back Internal Glass Planes (3D Depth & Transparency) */}
        <polygon
          points="27.5,16.5 38.0,14.0 27.0,40.5 16.5,43.0"
          fill={`url(#${prismBackId})`}
        />
        <polygon
          points="16.5,43.0 27.0,40.5 48.0,44.0 37.5,46.5"
          fill="#4F46E5"
          fillOpacity="0.26"
        />

        {/* Internal Refracted Back Edges */}
        <path
          d="M38 14L27 40.5M27 40.5L16.5 43M27 40.5L48 44"
          stroke="#C4B5FD"
          strokeOpacity="0.5"
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right Extruded 3D Facet (Electric Blue -> Purple) */}
        <polygon
          points="27.5,16.5 38.0,14.0 48.0,44.0 37.5,46.5"
          fill={`url(#${prismSideId})`}
        />

        {/* Glossy Highlight Sheen on Right Facet */}
        <polygon
          points="27.5,16.5 38.0,14.0 42.5,27.5 32.8,31.5"
          fill="#FFFFFF"
          fillOpacity="0.22"
        />

        {/* Front Translucent Glass Triangular Face (Cyan -> Electric Blue) */}
        <polygon
          points="27.5,16.5 16.5,43.0 37.5,46.5"
          fill={`url(#${prismFrontId})`}
        />

        {/* Diagonal Specular Glass Reflection on Front Face */}
        <polygon
          points="27.5,16.5 20.6,33.2 31.8,30.2 34.4,37.4 27.5,16.5"
          fill={`url(#${prismGlossId})`}
        />
        <polygon
          points="27.5,16.5 21.8,30.4 30.8,26.8"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />

        {/* Crisp 3D Glass Bevel & Specular Edge Lines */}
        <polygon
          points="27.5,16.5 38.0,14.0 48.0,44.0 37.5,46.5"
          stroke="#DDD6FE"
          strokeOpacity="0.78"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <polygon
          points="27.5,16.5 16.5,43.0 37.5,46.5"
          stroke="#E0F7FF"
          strokeOpacity="0.92"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Primary Specular Ridge Highlight */}
        <path
          d="M27.5 16.5L37.5 46.5M27.5 16.5L38 14"
          stroke="#FFFFFF"
          strokeOpacity="0.92"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="27.5" cy="16.6" r="1.35" fill="#FFFFFF" fillOpacity="0.95" />
      </svg>

      {!iconOnly && <BrandWordmark className={textSize} theme={theme} />}
    </div>
  );
};
