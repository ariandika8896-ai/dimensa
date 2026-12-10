import React, { useId } from 'react';

interface CyberProfileAvatarProps {
  className?: string;
}

export const CyberProfileAvatar: React.FC<CyberProfileAvatarProps> = ({
  className = 'w-11 h-11',
}) => {
  const uid = useId().replace(/:/g, '');
  const ringGradId = `cpaRing_${uid}`;
  const bgGradId = `cpaBg_${uid}`;
  const suitGradId = `cpaSuit_${uid}`;
  const visorGradId = `cpaVisor_${uid}`;
  const hairGradId = `cpaHair_${uid}`;

  return (
    <div
      className={`relative rounded-full p-[2px] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.42)] shrink-0 ${className}`}
      style={{
        background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 52%, #7C3AED 100%)',
      }}
      aria-hidden="true"
    >
      <div className="w-full h-full rounded-full overflow-hidden bg-white">
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full block"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={bgGradId} x1="8" y1="6" x2="72" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F2654" />
              <stop offset="55%" stopColor="#164E8A" />
              <stop offset="100%" stopColor="#3B1F7A" />
            </linearGradient>

            <linearGradient id={ringGradId} x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.55" />
            </linearGradient>

            <linearGradient id={suitGradId} x1="18" y1="50" x2="62" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="55%" stopColor="#0891B2" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>

            <linearGradient id={visorGradId} x1="25" y1="29" x2="55" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A5F3FC" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>

            <linearGradient id={hairGradId} x1="24" y1="13" x2="56" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="55%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>
          </defs>

          {/* Deep Cyber Backdrop */}
          <circle cx="40" cy="40" r="40" fill={`url(#${bgGradId})`} />

          {/* Subtle Cyber Hexagon & Circuit Aura */}
          <polygon
            points="40,7 68,23 68,57 40,73 12,57 12,23"
            stroke={`url(#${ringGradId})`}
            strokeWidth="1.2"
            strokeDasharray="4 3"
            fill="none"
          />
          <circle cx="15" cy="24" r="1.8" fill="#67E8F9" opacity="0.85" />
          <circle cx="65" cy="24" r="1.8" fill="#C4B5FD" opacity="0.85" />

          {/* Futuristic Armored Jacket / Shoulders */}
          <path
            d="M14 78 C15 61 24 53 40 53 C56 53 65 61 66 78 Z"
            fill={`url(#${suitGradId})`}
          />
          {/* White Tech Collar & Chest Trim */}
          <path
            d="M27 54 L40 65 L53 54"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 65 L31 61 M58 65 L49 61"
            stroke="#67E8F9"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Chest Core Node */}
          <polygon points="40,66 44,70 40,74 36,70" fill="#67E8F9" stroke="#FFFFFF" strokeWidth="1" />

          {/* Neck */}
          <rect x="35" y="45" width="10" height="10" rx="4" fill="#F8FAFC" />

          {/* Futuristic Cyber Helmet / Hair Crown */}
          <path
            d="M24 35 C24 21 31 14 40 14 C49 14 56 21 56 35"
            fill={`url(#${hairGradId})`}
          />

          {/* Cyber Comms Headset (Left & Right Ear Modules) */}
          <rect x="20" y="29" width="5.5" height="13" rx="2.5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="22.75" cy="35.5" r="1.6" fill="#06B6D4" />
          <rect x="54.5" y="29" width="5.5" height="13" rx="2.5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.2" />
          <circle cx="57.25" cy="35.5" r="1.6" fill="#7C3AED" />
          {/* Headset Mic Antenna */}
          <path d="M57 41 C57 46 53 48 47 48" stroke="#67E8F9" strokeWidth="1.6" strokeLinecap="round" />

          {/* Head / Face Silhouette */}
          <rect x="25" y="21" width="30" height="27" rx="13" fill="#FFFFFF" />

          {/* Sleek Forehead Crest */}
          <path
            d="M27 25 C31 19 49 19 53 25 C49 23 31 23 27 25 Z"
            fill="#2563EB"
          />
          <rect x="37" y="18.5" width="6" height="2.4" rx="1.2" fill="#22D3EE" />

          {/* Futuristic Glowing Cyber Visor */}
          <rect
            x="26.5"
            y="29"
            width="27"
            height="10.5"
            rx="5.2"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <rect
            x="28.5"
            y="30.8"
            width="23"
            height="6.9"
            rx="3.4"
            fill={`url(#${visorGradId})`}
          />
          {/* Visor Digital Eye Highlights & Reflection */}
          <rect x="31.5" y="32.6" width="5" height="3.2" rx="1.5" fill="#FFFFFF" opacity="0.92" />
          <rect x="43.5" y="32.6" width="5" height="3.2" rx="1.5" fill="#FFFFFF" opacity="0.92" />
          <path d="M29.5 32.5 L33 31.2" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.7" />

          {/* Confident Subtle Smile */}
          <path
            d="M36.5 43.2 Q40 45.4 43.5 43.2"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};
