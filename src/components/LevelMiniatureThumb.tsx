import React from 'react';

interface LevelMiniatureThumbProps {
  levelNumber: number;
  locked?: boolean;
}

/**
 * Miniatur pemandangan tematik Level 1–10 untuk simpul Peta Dunia.
 * Setiap level memiliki lanskap ikonik yang membedakan biomanya secara langsung.
 */
export const LevelMiniatureThumb: React.FC<LevelMiniatureThumbProps> = ({
  levelNumber,
  locked = false,
}) => {
  const renderScene = () => {
    switch (levelNumber) {
      // Level 1: Pegunungan Hijau & Jembatan Lembah
      case 1:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m1Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="65%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m1Sky)" />
            <circle cx="50" cy="14" r="6" fill="#FEF08A" />
            <ellipse cx="18" cy="14" rx="10" ry="4" fill="#FFFFFF" opacity="0.85" />
            <polygon points="-4,48 16,20 34,48" fill="#1E3A5F" />
            <polygon points="10,27 16,20 22,27 19,25 16,28 13,25" fill="#F8FAFC" />
            <polygon points="22,48 44,18 66,48" fill="#0F766E" />
            <polygon points="37,27 44,18 51,27 47,25 44,29 41,25" fill="#F1F5F9" />
            <path d="M0 44 Q18 36 34 44 T64 42 L64 64 L0 64 Z" fill="#16A34A" />
            <path d="M0 50 Q26 44 64 52 L64 64 L0 64 Z" fill="#15803D" />
            <rect x="20" y="42" width="24" height="3" rx="1" fill="#92400E" />
            <rect x="23" y="38" width="2" height="7" fill="#78350F" />
            <rect x="39" y="38" width="2" height="7" fill="#78350F" />
            <polygon points="48,34 54,37 48,40" fill="#FACC15" />
            <rect x="47" y="34" width="1.5" height="12" fill="#E2E8F0" />
          </svg>
        );

      // Level 2: Musim Panen Raya (Perkebunan, Lumbung & Buah)
      case 2:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m2Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m2Sky)" />
            <circle cx="14" cy="14" r="6" fill="#FACC15" />
            <path d="M0 40 Q20 30 42 38 T64 36 L64 64 L0 64 Z" fill="#4ADE80" />
            <path d="M0 47 Q32 41 64 49 L64 64 L0 64 Z" fill="#16A34A" />
            {/* Harvest Barn */}
            <rect x="34" y="29" width="18" height="14" fill="#DC2626" />
            <polygon points="31,30 43,20 55,30" fill="#991B1B" />
            <rect x="40" y="35" width="6" height="8" fill="#78350F" />
            {/* Fruit Tree */}
            <rect x="13" y="35" width="4" height="12" fill="#78350F" />
            <circle cx="15" cy="31" r="9" fill="#15803D" />
            <circle cx="12" cy="29" r="2" fill="#F97316" />
            <circle cx="18" cy="32" r="2" fill="#FACC15" />
            <circle cx="15" cy="26" r="1.8" fill="#EF4444" />
            {/* Golden crops */}
            <rect x="6" y="53" width="52" height="3" fill="#FBBF24" opacity="0.85" />
            <rect x="10" y="58" width="44" height="3" fill="#F59E0B" opacity="0.85" />
          </svg>
        );

      // Level 3: Hujan Asam Beracun (Hutan Tercemar & Lautan Asam Hijau)
      case 3:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m3Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="60%" stopColor="#365314" />
                <stop offset="100%" stopColor="#14532D" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m3Sky)" />
            {/* Acid Clouds */}
            <ellipse cx="22" cy="13" rx="14" ry="6" fill="#4D7C0F" opacity="0.85" />
            <ellipse cx="44" cy="16" rx="13" ry="5" fill="#3F6212" opacity="0.85" />
            {/* Acid Rain Streaks */}
            <g stroke="#A3E635" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
              <line x1="14" y1="22" x2="11" y2="30" />
              <line x1="26" y1="20" x2="23" y2="28" />
              <line x1="38" y1="24" x2="35" y2="32" />
              <line x1="50" y1="21" x2="47" y2="29" />
            </g>
            {/* Dark Dead Trees */}
            <path d="M10 47 L10 31 L5 26 M10 35 L15 30" stroke="#0F172A" strokeWidth="2.4" fill="none" />
            <path d="M52 47 L52 29 L47 24 M52 34 L57 29" stroke="#0F172A" strokeWidth="2.4" fill="none" />
            {/* Glowing Acid River & Wooden Bridge */}
            <rect x="0" y="48" width="64" height="16" fill="#22C55E" />
            <rect x="0" y="51" width="64" height="6" fill="#84CC16" opacity="0.7" />
            <circle cx="22" cy="54" r="2.2" fill="#ECFCCB" />
            <circle cx="44" cy="56" r="1.8" fill="#ECFCCB" />
            <rect x="14" y="44" width="36" height="4" fill="#78350F" />
          </svg>
        );

      // Level 4: Hujan Meteor (Kawah Vulkanik & Meteor Jatuh)
      case 4:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m4Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E0B2E" />
                <stop offset="60%" stopColor="#7C2D12" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m4Sky)" />
            {/* Falling Meteors */}
            <line x1="8" y1="6" x2="22" y2="20" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="23" cy="21" r="3.5" fill="#F97316" />
            <circle cx="23" cy="21" r="1.8" fill="#FEF08A" />
            <line x1="40" y1="4" x2="52" y2="16" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
            <circle cx="53" cy="17" r="2.8" fill="#EA580C" />
            {/* Erupting Volcano */}
            <polygon points="10,52 28,24 38,24 56,52" fill="#292524" />
            <polygon points="29,24 37,24 41,34 33,29 26,35" fill="#F97316" />
            <circle cx="33" cy="21" r="4" fill="#FB923C" opacity="0.8" />
            {/* Lava Floor */}
            <rect x="0" y="50" width="64" height="14" fill="#1C1917" />
            <path d="M0 54 Q16 50 32 55 T64 53 L64 64 L0 64 Z" fill="#EA580C" />
            <rect x="8" y="57" width="18" height="2.5" rx="1" fill="#FACC15" />
            <rect x="38" y="58" width="16" height="2" rx="1" fill="#FDE047" />
          </svg>
        );

      // Level 5: Gurun Mesir (Piramida, Oasis & Unta/Palem)
      case 5:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m5Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m5Sky)" />
            <circle cx="50" cy="15" r="7" fill="#FEF08A" />
            {/* Pyramids */}
            <polygon points="6,46 22,20 38,46" fill="#D97706" />
            <polygon points="22,20 38,46 22,46" fill="#B45309" />
            <polygon points="29,46 42,27 55,46" fill="#F59E0B" />
            <polygon points="42,27 55,46 42,46" fill="#B45309" />
            {/* Sand Dunes & Blue Oasis */}
            <path d="M0 44 Q18 39 34 45 T64 43 L64 64 L0 64 Z" fill="#FBBF24" />
            <ellipse cx="44" cy="54" rx="14" ry="5" fill="#0EA5E9" />
            <ellipse cx="44" cy="54" rx="9" ry="2.5" fill="#7DD3FC" />
            {/* Palm Tree */}
            <rect x="13" y="38" width="2.8" height="14" fill="#78350F" />
            <path d="M14 38 Q7 34 5 39 M14 38 Q21 34 23 39 M14 38 Q12 31 16 31" stroke="#15803D" strokeWidth="2.2" fill="none" />
          </svg>
        );

      // Level 6: Blue Moon — Kutukan Bulan Merah & Kastil Gothic
      case 6:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m6Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090414" />
                <stop offset="65%" stopColor="#2E1065" />
                <stop offset="100%" stopColor="#450A0A" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m6Sky)" />
            {/* Giant Red Blood Moon */}
            <circle cx="44" cy="18" r="11" fill="#DC2626" />
            <circle cx="42" cy="16" r="8.5" fill="#EF4444" opacity="0.8" />
            <circle cx="47" cy="20" r="2.2" fill="#991B1B" />
            {/* Gothic Castle Silhouette */}
            <rect x="10" y="30" width="24" height="22" fill="#0F172A" />
            <polygon points="9,30 14,18 19,30" fill="#1E1B4B" />
            <polygon points="25,30 30,16 35,30" fill="#1E1B4B" />
            <rect x="15" y="34" width="3" height="5" fill="#F97316" />
            <rect x="26" y="34" width="3" height="5" fill="#F97316" />
            {/* Crimson Mist */}
            <rect x="0" y="50" width="64" height="14" fill="#020617" />
            <ellipse cx="32" cy="51" rx="34" ry="5" fill="#991B1B" opacity="0.55" />
          </svg>
        );

      // Level 7: Musim Dingin (Gunung Fuji Malam Bersalju & Desa Salju)
      case 7:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m7Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#030816" />
                <stop offset="65%" stopColor="#102752" />
                <stop offset="100%" stopColor="#1E3A8A" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m7Sky)" />
            <circle cx="49" cy="14" r="7" fill="#E0F2FE" />
            {/* Mt. Fuji */}
            <polygon points="4,48 26,18 36,18 58,48" fill="#1E3A66" />
            <polygon points="17,30 26,18 36,18 45,30 39,28 34,32 29,28 23,31" fill="#F8FAFC" />
            {/* Snow Ground & Village House */}
            <rect x="0" y="46" width="64" height="18" fill="#E0F2FE" />
            <rect x="38" y="39" width="14" height="9" fill="#334155" />
            <polygon points="35,40 45,32 55,40" fill="#F8FAFC" />
            <rect x="43" y="42" width="4" height="4" fill="#FACC15" />
            {/* Snowflakes */}
            <circle cx="12" cy="16" r="1.3" fill="#FFFFFF" />
            <circle cx="22" cy="10" r="1.2" fill="#BAE6FD" />
            <circle cx="56" cy="28" r="1.3" fill="#FFFFFF" />
            <circle cx="16" cy="36" r="1.2" fill="#FFFFFF" />
          </svg>
        );

      // Level 8: Musim Gugur — Hutan Senja & Daun Berguguran
      case 8:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m8Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#431407" />
                <stop offset="55%" stopColor="#9A3412" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m8Sky)" />
            <circle cx="48" cy="15" r="7" fill="#FDE047" opacity="0.9" />
            {/* Distant autumn mountains */}
            <polygon points="0,46 18,22 36,46" fill="#7C2D12" />
            <polygon points="24,46 44,19 64,46" fill="#581C0C" />
            {/* Autumn Trees */}
            <rect x="11" y="34" width="4" height="14" fill="#451A03" />
            <circle cx="13" cy="30" r="8" fill="#EA580C" />
            <circle cx="9" cy="27" r="5" fill="#F59E0B" />
            <rect x="46" y="32" width="4" height="16" fill="#451A03" />
            <circle cx="48" cy="28" r="9" fill="#DC2626" />
            <circle cx="52" cy="25" r="5" fill="#FACC15" />
            {/* Pumpkin Scarecrow silhouette */}
            <rect x="29" y="34" width="6" height="12" fill="#92400E" />
            <circle cx="32" cy="31" r="4.5" fill="#F97316" />
            <rect x="29" y="25" width="6" height="2" fill="#FACC15" />
            {/* Autumn forest floor & falling leaves */}
            <rect x="0" y="46" width="64" height="18" fill="#78350F" />
            <rect x="0" y="46" width="64" height="5" fill="#D97706" />
            <rect x="20" y="14" width="3" height="2" fill="#FACC15" />
            <rect x="34" y="18" width="3" height="2" fill="#EF4444" />
            <rect x="24" y="24" width="2.5" height="2" fill="#FB923C" />
          </svg>
        );

      // Level 9: Hutan Aurora (Vivid Green/Cyan/Purple Aurora Borealis + Black Eclipse + Pine Forest)
      case 9:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m9Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#030714" />
                <stop offset="52%" stopColor="#0A1930" />
                <stop offset="100%" stopColor="#0F2D36" />
              </linearGradient>
              <linearGradient id="m9AuroraMain" x1="0" y1="1" x2="0.2" y2="0">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.92" />
                <stop offset="42%" stopColor="#34D399" stopOpacity="0.86" />
                <stop offset="72%" stopColor="#38BDF8" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="m9AuroraRibbon" x1="0" y1="1" x2="0.6" y2="0">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#A855F7" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#C084FC" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m9Sky)" />
            {/* Stars */}
            <circle cx="9" cy="9" r="0.9" fill="#E2E8F0" />
            <circle cx="24" cy="7" r="1.1" fill="#A7F3D0" />
            <circle cx="38" cy="11" r="0.9" fill="#DDD6FE" />
            {/* Vivid Multi-Ribbon Aurora Borealis Curtains */}
            <path d="M-2 29 Q14 14 31 24 T66 16 L66 4 Q42 12 25 6 T-2 15 Z" fill="url(#m9AuroraMain)" />
            <path d="M4 33 Q22 20 40 28 T66 20 L66 13 Q44 19 28 14 T4 24 Z" fill="url(#m9AuroraRibbon)" />
            {/* Black Eclipse */}
            <circle cx="51" cy="14" r="6" fill="#6EE7B7" opacity="0.88" />
            <circle cx="51" cy="14" r="4.8" fill="#020617" />
            {/* Diverse Aurora-Lit Pine & Canopy Trees */}
            <polygon points="5,50 13,26 21,50" fill="#062229" />
            <polygon points="8,42 13,26 18,42" fill="#0D4A48" opacity="0.65" />
            <polygon points="20,52 28,29 36,52" fill="#082A33" />
            <polygon points="36,52 44,31 52,52" fill="#062229" />
            <circle cx="56" cy="40" r="7" fill="#0E3B43" />
            <circle cx="55" cy="38" r="4.5" fill="#10B981" opacity="0.38" />
            {/* Aurora-reflecting forest floor */}
            <rect x="0" y="48" width="64" height="16" fill="#071B20" />
            <rect x="0" y="48" width="64" height="2.5" fill="#34D399" opacity="0.55" />
            <ellipse cx="26" cy="54" rx="20" ry="3.5" fill="#38BDF8" opacity="0.22" />
          </svg>
        );

      // Level 10: Dragon Realm (Istana Tiongkok, Pulau Melayang, Air Terjun, Bulan & Jembatan Naga)
      default:
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="m10Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070316" />
                <stop offset="55%" stopColor="#23104C" />
                <stop offset="100%" stopColor="#3B1A6E" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#m10Sky)" />
            {/* Moon */}
            <circle cx="48" cy="14" r="7" fill="#FEF08A" />
            <circle cx="48" cy="14" r="9.5" fill="#FDE047" opacity="0.2" />
            {/* Floating Island + Waterfall */}
            <polygon points="6,20 22,20 18,28 10,27" fill="#312E81" />
            <rect x="7" y="18" width="14" height="3" fill="#4C1D95" />
            <rect x="13" y="21" width="3" height="22" fill="#38BDF8" opacity="0.75" />
            {/* Multi-tiered Chinese Palace */}
            <rect x="24" y="34" width="24" height="14" fill="#7F1D1D" />
            <polygon points="20,34 36,24 52,34" fill="#B91C1C" />
            <rect x="28" y="22" width="16" height="8" fill="#991B1B" />
            <polygon points="25,22 36,13 47,22" fill="#FACC15" />
            <rect x="34" y="40" width="4" height="8" fill="#FACC15" />
            {/* Stone Dragon Bridge */}
            <rect x="0" y="47" width="64" height="6" fill="#475569" />
            <rect x="0" y="45" width="64" height="2" fill="#DC2626" />
            <circle cx="14" cy="43" r="1.5" fill="#FACC15" />
            <circle cx="32" cy="43" r="1.5" fill="#FACC15" />
            <circle cx="50" cy="43" r="1.5" fill="#FACC15" />
            <rect x="0" y="53" width="64" height="11" fill="#1E1B4B" />
          </svg>
        );
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {renderScene()}
      {locked && (
        <div
          className="absolute inset-0 bg-slate-950/55 backdrop-brightness-75"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
