import React from 'react';

interface WorldMapLandmarkProps {
  levelNumber: number;
  locked: boolean;
  completed: boolean;
  activeCurrent: boolean;
  selected: boolean;
}

const renderRegionEmblem = (levelNumber: number) => {
  switch (levelNumber) {
    case 1:
      // Pegunungan: ikon gunung dengan puncak salju yang jelas
      return (
        <g>
          <path d="M10.5 22 L15.5 13 L20.5 22 Z" fill="#64748B" />
          <path d="M15.5 13 L17.6 16.8 L15.8 16.2 L14.4 17.2 L13.4 16.4 Z" fill="#E2E8F0" />
          <path d="M14.5 22 L20.5 10.6 L26.2 22 Z" fill="#94A3B8" />
          <path d="M20.5 10.6 L26.2 22 L20.5 22 Z" fill="#475569" />
          <path d="M20.5 10.6 L22.8 15.1 L21.2 14.3 L19.8 15.4 L18.2 14.7 Z" fill="#FFFFFF" />
        </g>
      );

    case 2:
      // Panen Raya: ikon gandum / tanaman hasil panen
      return (
        <g>
          <path d="M18 24.2 C18 19.8 18 15 18 10.8" stroke="#D97706" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M18 22.8 C15 21.8 13.4 19.6 13.4 17.6 C15.4 18 17 19.8 18 22.8 Z" fill="#84CC16" />
          <path d="M18 22.8 C21 21.8 22.6 19.6 22.6 17.6 C20.6 18 19 19.8 18 22.8 Z" fill="#65A30D" />
          {/* Bulir gandum kiri & kanan */}
          <ellipse cx="16.1" cy="17.2" rx="1.5" ry="2.2" transform="rotate(-28 16.1 17.2)" fill="#FACC15" />
          <ellipse cx="19.9" cy="17.2" rx="1.5" ry="2.2" transform="rotate(28 19.9 17.2)" fill="#F59E0B" />
          <ellipse cx="16.2" cy="14.1" rx="1.4" ry="2.1" transform="rotate(-24 16.2 14.1)" fill="#FDE047" />
          <ellipse cx="19.8" cy="14.1" rx="1.4" ry="2.1" transform="rotate(24 19.8 14.1)" fill="#FACC15" />
          <ellipse cx="18" cy="10.7" rx="1.35" ry="2.1" fill="#FEF08A" />
        </g>
      );

    case 3:
      // Hutan Beracun: ikon tengkorak racun berpendar hijau
      return (
        <g>
          <circle cx="18" cy="16.2" r="7.2" fill="#22C55E" fillOpacity="0.22" />
          <path
            d="M18 9.8 C14.1 9.8 11.8 12.2 11.8 15.2 C11.8 17.2 12.8 18.6 14 19.3 L14.2 21.6 C14.2 22.3 14.8 22.8 15.6 22.8 H20.4 C21.2 22.8 21.8 22.3 21.8 21.6 L22 19.3 C23.2 18.6 24.2 17.2 24.2 15.2 C24.2 12.2 21.9 9.8 18 9.8 Z"
            fill="#D9F99D"
            stroke="#4D7C0F"
            strokeWidth="0.9"
          />
          <circle cx="15.5" cy="15.4" r="1.75" fill="#142912" />
          <circle cx="20.5" cy="15.4" r="1.75" fill="#142912" />
          <circle cx="15.5" cy="15.4" r="0.6" fill="#4ADE80" />
          <circle cx="20.5" cy="15.4" r="0.6" fill="#4ADE80" />
          <path d="M18 17.2 L17.1 19.1 H18.9 Z" fill="#142912" />
          <line x1="16" y1="20.5" x2="16" y2="22.4" stroke="#365314" strokeWidth="1" />
          <line x1="18" y1="20.5" x2="18" y2="22.4" stroke="#365314" strokeWidth="1" />
          <line x1="20" y1="20.5" x2="20" y2="22.4" stroke="#365314" strokeWidth="1" />
        </g>
      );

    case 4:
      // Gunung Berapi: ikon gunung berapi dengan semburan & aliran lava
      return (
        <g>
          <path d="M10.2 22.8 L15.4 13.4 H20.6 L25.8 22.8 Z" fill="#44403C" stroke="#1C1917" strokeWidth="0.75" />
          <ellipse cx="18" cy="13.4" rx="2.7" ry="0.9" fill="#FACC15" />
          <path
            d="M17.2 13.4 C16.6 15.8 15.2 17.8 14.3 22.4 M18.5 13.5 C19.1 16.4 20.6 18.6 21.4 22.4"
            fill="none"
            stroke="#F97316"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path d="M18 13.2 C18 15.5 17.7 17.8 17.4 21.6" fill="none" stroke="#FDE047" strokeWidth="0.95" strokeLinecap="round" />
          <circle cx="16.5" cy="10.7" r="0.8" fill="#FB923C" />
          <circle cx="19.4" cy="10.2" r="0.7" fill="#FACC15" />
        </g>
      );

    case 5:
      // Gurun: ikon matahari bersinar terang
      return (
        <g>
          <circle cx="18" cy="16.2" r="4.1" fill="#FBBF24" stroke="#FEF08A" strokeWidth="0.8" />
          <circle cx="18" cy="16.2" r="2.2" fill="#FEF08A" />
          <g stroke="#FACC15" strokeWidth="1.5" strokeLinecap="round">
            <line x1="18" y1="9.4" x2="18" y2="11" />
            <line x1="18" y1="21.4" x2="18" y2="23" />
            <line x1="11.2" y1="16.2" x2="12.8" y2="16.2" />
            <line x1="23.2" y1="16.2" x2="24.8" y2="16.2" />
            <line x1="13.2" y1="11.4" x2="14.4" y2="12.6" />
            <line x1="21.6" y1="19.8" x2="22.8" y2="21" />
            <line x1="22.8" y1="11.4" x2="21.6" y2="12.6" />
            <line x1="14.4" y1="19.8" x2="13.2" y2="21" />
          </g>
        </g>
      );

    case 6:
      // Blood Moon: ikon bulan merah darah dengan efek gerhana & aura merah gelap yang khas
      return (
        <g>
          {/* Aura merah gelap khas gerhana */}
          <circle cx="18" cy="16.2" r="8.1" fill="#7F1D1D" fillOpacity="0.65" />
          <circle cx="18" cy="16.2" r="6.7" fill="none" stroke="#EF4444" strokeOpacity="0.75" strokeWidth="1.15" />
          {/* Cakram bulan merah darah */}
          <circle cx="18" cy="16.2" r="5.6" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="0.65" />
          {/* Detail kawah darah */}
          <circle cx="19.9" cy="14.4" r="1.2" fill="#7F1D1D" fillOpacity="0.7" />
          <circle cx="20.6" cy="17.8" r="0.9" fill="#7F1D1D" fillOpacity="0.65" />
          {/* Bayangan gerhana hitam pekat di sisi kiri-tengah meninggalkan cincin/sabit merah menyala */}
          <circle cx="16.4" cy="16.2" r="4.1" fill="#160407" />
          <path
            d="M19.5 11.4 A 5.5 5.5 0 0 1 19.5 21"
            fill="none"
            stroke="#FECACA"
            strokeOpacity="0.85"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </g>
      );

    case 7:
      // Pulau Salju: ikon kepingan salju simetris
      return (
        <g stroke="#E0F2FE" strokeWidth="1.35" strokeLinecap="round">
          <line x1="18" y1="9.6" x2="18" y2="22.8" />
          <line x1="12.3" y1="12.9" x2="23.7" y2="19.5" />
          <line x1="23.7" y1="12.9" x2="12.3" y2="19.5" />
          <path d="M16.5 11.4 L18 12.7 L19.5 11.4 M16.5 21 L18 19.7 L19.5 21" fill="none" stroke="#38BDF8" strokeWidth="1.1" />
          <circle cx="18" cy="16.2" r="1.7" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="0.9" />
        </g>
      );

    case 8:
      // Hutan Senja: ikon bulan sabit emas-jingga hangat (berbeda kontras dari gerhana merah Blood Moon)
      return (
        <g>
          <path
            d="M20.2 10.6 C16.3 10.8 13.4 13.6 13.4 17.1 C13.4 20.6 16.3 23.1 20.1 22.8 C17.7 21.8 16.4 19.6 16.4 17.1 C16.4 14.4 17.8 12.1 20.2 10.6 Z"
            fill="#FDBA74"
            stroke="#FEF3C7"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <path d="M21.4 13.6 L22.1 15 L23.5 15.2 L22.4 16.1 L22.7 17.5 L21.4 16.8 L20.1 17.5 L20.4 16.1 L19.3 15.2 L20.7 15 Z" fill="#FDE68A" />
        </g>
      );

    case 9:
      // Hutan Aurora: ikon pohon fantasi bercahaya dengan pita aurora di puncaknya
      return (
        <g>
          {/* Pita cahaya aurora hijau-biru-ungu di atas tajuk pohon */}
          <path
            d="M11.6 13.2 Q 14.8 9.6, 18 11.4 T 24.4 10.6"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M12.4 14.3 Q 15.4 11.2, 18.4 12.6 T 23.8 11.8"
            fill="none"
            stroke="#A78BFA"
            strokeOpacity="0.85"
            strokeWidth="1.0"
            strokeLinecap="round"
          />
          {/* Pohon pinus fantasi */}
          <path d="M18 12 L13.8 17.2 H16.2 L12.8 21.2 H23.2 L19.8 17.2 H22.2 Z" fill="#10B981" stroke="#065F46" strokeWidth="0.7" strokeLinejoin="round" />
          <rect x="17.1" y="21.1" width="1.8" height="2.3" rx="0.4" fill="#92400E" />
        </g>
      );

    case 10:
    default:
      // Dragon Realm: ikon kepala naga emas gagah
      return (
        <g>
          {/* Tanduk naga melengkung */}
          <path d="M16.2 12.8 C14.5 10.2 12.6 9.5 11.4 9.8 C13.1 11 14 12.4 14.6 13.8 Z" fill="#FDE047" />
          <path d="M18.6 12.2 C18.2 9.8 16.8 8.8 15.5 8.8 C16.6 10.1 17 11.4 17 12.8 Z" fill="#FACC15" />
          {/* Kepala & moncong naga */}
          <path
            d="M13.6 14.4 C14.6 12.8 17 12.2 19.6 13.2 L24.2 14.8 C24.8 15.1 24.7 16.2 23.8 16.6 L20.6 17.4 L23.2 18.8 C22.5 19.8 20.6 20.2 19 19.6 L16.8 21.8 L13.4 21.2 C13.2 18.8 12.9 16.4 13.6 14.4 Z"
            fill="#F59E0B"
            stroke="#FEF08A"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          {/* Mata naga menyala */}
          <circle cx="19.1" cy="15.1" r="1.05" fill="#FEF9C3" />
          <circle cx="19.3" cy="15.1" r="0.45" fill="#7C2D12" />
        </g>
      );
  }
};

export const WorldMapLandmark: React.FC<WorldMapLandmarkProps> = ({
  levelNumber,
  locked,
  completed,
  activeCurrent,
}) => {
  const isBloodMoon = levelNumber === 6;

  return (
    <span
      className={`relative inline-flex items-center justify-center select-none ${
        locked ? 'opacity-85' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 44"
        className="w-5 h-6 sm:w-7 sm:h-9 md:w-8 md:h-10 drop-shadow-[0_3px_6px_rgba(6,10,18,0.82)]"
      >
        {/* Teardrop Map Pin Body */}
        <path
          d="M18 2 C9.5 2 3 8.5 3 16.5 C3 26.8 18 42 18 42 C18 42 33 26.8 33 16.5 C33 8.5 26.5 2 18 2 Z"
          fill={
            isBloodMoon
              ? locked
                ? '#3B1D24'
                : '#2A0A12'
              : locked
                ? '#DDD9D0'
                : activeCurrent
                  ? '#FFFDF7'
                  : '#F6F1E6'
          }
          stroke={isBloodMoon ? '#FCA5A5' : locked ? '#475569' : '#231B12'}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Subtle Inner Highlight Arc for Sculpted Pin Depth */}
        <path
          d="M10.4 10.5 A 9.4 9.4 0 0 1 22.4 7.2"
          fill="none"
          stroke={isBloodMoon ? '#F87171' : '#FFFFFF'}
          strokeOpacity={locked ? 0.35 : 0.8}
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Center Emblem Medallion */}
        <circle
          cx="18"
          cy="16.2"
          r="9.6"
          fill={
            isBloodMoon
              ? '#120307'
              : locked
                ? '#273549'
                : completed
                  ? '#132622'
                  : '#141E2B'
          }
          stroke={
            isBloodMoon
              ? '#DC2626'
              : activeCurrent
                ? '#E5C16C'
                : completed
                  ? '#6EE7B7'
                  : '#64748B'
          }
          strokeOpacity={locked ? 0.55 : 0.92}
          strokeWidth="1.2"
        />

        {/* Unique Region Icon Always Visible in Center */}
        <g opacity={locked ? 0.82 : 1}>{renderRegionEmblem(levelNumber)}</g>

        {/* Compact Corner State Seal (Non-Hue-Only Progress Affordance) */}
        {completed && (
          <g transform="translate(26.5, 25.5)">
            <circle cx="0" cy="0" r="4.6" fill="#065F46" stroke="#A7F3D0" strokeWidth="1.1" />
            <path
              d="M-1.9 0.1 L-0.5 1.5 L2.1 -1.4"
              fill="none"
              stroke="#ECFDF5"
              strokeWidth="1.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {locked && (
          <g transform="translate(26.5, 25.5)">
            <circle cx="0" cy="0" r="4.6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.05" />
            <path
              d="M-1.4 -0.3 V-1.1 A1.4 1.4 0 0 1 1.4 -1.1 V-0.3 M-2.1 -0.3 H2.1 V2.2 H-2.1 Z"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </span>
  );
};
