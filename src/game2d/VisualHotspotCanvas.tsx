import React from 'react';
import { CheckCircle2, Crosshair, Search, Sparkles, XCircle } from 'lucide-react';
import { VisualHotspotScene, VisualSceneTheme } from '../types/game';
import { soundEngine } from '../utils/audio';

interface VisualHotspotCanvasProps {
  scene: VisualHotspotScene;
  selectedHotspotId: string | null;
  submitted: boolean;
  onSelect: (hotspotId: string) => void;
}

const THEME_PALETTES: Record<
  VisualSceneTheme,
  { bg: string; grid: string; accent: string; badgeBg: string; titleColor: string }
> = {
  lab: {
    bg: '#081826',
    grid: '#10324D',
    accent: '#38BDF8',
    badgeBg: '#0C4A6E',
    titleColor: '#7DD3FC',
  },
  ecosystem: {
    bg: '#061D17',
    grid: '#0D3B2E',
    accent: '#34D399',
    badgeBg: '#064E3B',
    titleColor: '#6EE7B7',
  },
  earth: {
    bg: '#121224',
    grid: '#242449',
    accent: '#F59E0B',
    badgeBg: '#451A03',
    titleColor: '#FCD34D',
  },
  society: {
    bg: '#161124',
    grid: '#2A1F47',
    accent: '#A78BFA',
    badgeBg: '#3B0764',
    titleColor: '#DDD6FE',
  },
  economy: {
    bg: '#0B192C',
    grid: '#173052',
    accent: '#2DD4BF',
    badgeBg: '#134E4A',
    titleColor: '#99F6E4',
  },
  history: {
    bg: '#1D140A',
    grid: '#3A2814',
    accent: '#FBBF24',
    badgeBg: '#78350F',
    titleColor: '#FDE68A',
  },
  tech: {
    bg: '#050E1D',
    grid: '#0F2547',
    accent: '#22D3EE',
    badgeBg: '#164E63',
    titleColor: '#67E8F9',
  },
  map: {
    bg: '#091A24',
    grid: '#14384D',
    accent: '#60A5FA',
    badgeBg: '#1E3A8A',
    titleColor: '#BFDBFE',
  },
};

function renderThemeBackdrop(theme: VisualSceneTheme, accent: string, grid: string) {
  switch (theme) {
    case 'lab':
      return (
        <g opacity="0.24" stroke={accent} fill="none">
          <path d="M24 148 L24 128 L34 110 L34 96 M46 96 L46 110 L56 128 L56 148 Z" strokeWidth="1.5" />
          <circle cx="328" cy="132" r="16" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="12" y1="34" x2="348" y2="34" stroke={grid} strokeWidth="1" />
        </g>
      );
    case 'ecosystem':
      return (
        <g opacity="0.25" stroke={accent} fill="none">
          <path d="M18 156 Q90 132 180 148 T342 140" strokeWidth="2" />
          <circle cx="324" cy="48" r="14" strokeWidth="1.4" />
          <path d="M36 150 L36 122 M28 134 L36 122 L44 134" strokeWidth="1.6" />
        </g>
      );
    case 'earth':
      return (
        <g opacity="0.25" stroke={accent} fill="none">
          <ellipse cx="180" cy="96" rx="145" ry="52" strokeDasharray="4 4" strokeWidth="1.2" />
          <polygon points="18,162 66,118 112,162" strokeWidth="1.4" />
          <circle cx="318" cy="52" r="15" strokeWidth="1.4" />
        </g>
      );
    case 'tech':
      return (
        <g opacity="0.24" stroke={accent} fill="none">
          <path d="M12 96 H348 M180 34 V166" stroke={grid} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="168" y="84" width="24" height="24" rx="4" strokeWidth="1.5" />
        </g>
      );
    case 'map':
      return (
        <g opacity="0.26" stroke={accent} fill="none">
          <path d="M20 68 Q120 42 180 96 T340 120" strokeDasharray="5 3" strokeWidth="1.5" />
          <circle cx="332" cy="48" r="12" strokeWidth="1.2" />
          <path d="M332 34 V62 M318 48 H346" strokeWidth="1" />
        </g>
      );
    default:
      return (
        <g opacity="0.2" stroke={accent} fill="none">
          <rect x="10" y="34" width="340" height="128" rx="8" stroke={grid} strokeWidth="1.2" />
          <line x1="180" y1="36" x2="180" y2="160" stroke={grid} strokeDasharray="3 3" />
          <line x1="14" y1="98" x2="346" y2="98" stroke={grid} strokeDasharray="3 3" />
        </g>
      );
  }
}

function wrapHotspotLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.length > maxChars ? word.slice(0, maxChars) : word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) break;
      current = word.length > maxChars ? word.slice(0, maxChars) : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

export const VisualHotspotCanvas: React.FC<VisualHotspotCanvasProps> = ({
  scene,
  selectedHotspotId,
  submitted,
  onSelect,
}) => {
  const palette = THEME_PALETTES[scene.theme] || THEME_PALETTES.lab;
  const modeBadge =
    scene.mode === 'spot_error'
      ? 'TEMUKAN KESALAHAN VISUAL'
      : scene.mode === 'find_object'
        ? 'KLIK OBJEK / ZONA TARGET'
        : 'PILIH BAGIAN PADA GAMBAR';

  return (
    <div className="rounded-xl border-2 border-[#54BCEB]/70 bg-[#F0F8FF] p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-[#1D82BA]">
          <Search className="w-3.5 h-3.5" />
          <span>{modeBadge}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[#4B6B84] font-medium">
          <Crosshair className="w-3.5 h-3.5 text-[#319FD8]" />
          <span>Klik langsung area di dalam gambar</span>
        </span>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-[#7ABCE0] shadow-inner bg-[#081427]">
        <svg
          viewBox="0 0 360 192"
          className="w-full h-60 sm:h-68 select-none"
          role="group"
          aria-label={scene.title}
        >
          <rect width="360" height="192" fill={palette.bg} />
          {/* Subtle grid */}
          <defs>
            <pattern id={`grid_${scene.theme}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke={palette.grid} strokeWidth="0.7" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="360" height="192" fill={`url(#grid_${scene.theme})`} />
          {renderThemeBackdrop(scene.theme, palette.accent, palette.grid)}

          {/* Scene Header Banner */}
          <text
            x="180"
            y="17"
            textAnchor="middle"
            fill={palette.titleColor}
            fontSize="9.3"
            fontWeight="bold"
          >
            {scene.title.slice(0, 60)}
          </text>
          {scene.subtitle && (
            <text x="180" y="29" textAnchor="middle" fill="#94A3B8" fontSize="6.9">
              {scene.subtitle.slice(0, 80)}
            </text>
          )}

          {/* Interactive Hotspot Regions */}
          {scene.hotspots.map((hs, idx) => {
            const x = idx % 2 === 0 ? 14 : 186;
            const y = idx < 2 ? 38 : 114;
            const w = 160;
            const h = 68;
            const cx = x + w / 2;
            const isSelected = selectedHotspotId === hs.id;
            const isTarget = hs.id === scene.correctHotspotId;

            let fill = '#0F253E';
            let stroke = palette.accent;
            let strokeWidth = 1.5;
            let labelFill = '#E0F2FE';
            let detailFill = '#94A3B8';

            if (submitted) {
              if (isTarget) {
                fill = '#052E16';
                stroke = '#22C55E';
                strokeWidth = 2.4;
                labelFill = '#DCFCE7';
                detailFill = '#86EFAC';
              } else if (isSelected) {
                fill = '#450A0A';
                stroke = '#EF4444';
                strokeWidth = 2.4;
                labelFill = '#FEE2E2';
                detailFill = '#FCA5A5';
              } else {
                fill = '#0B1829';
                stroke = '#334155';
              }
            } else if (isSelected) {
              fill = '#164E63';
              stroke = '#FACC15';
              strokeWidth = 2.6;
              labelFill = '#FEF08A';
              detailFill = '#BAE6FD';
            }

            const titleLines = wrapHotspotLines(hs.label, 23, 2);
            const detailLines = hs.detail ? wrapHotspotLines(hs.detail, 30, 3) : [];
            const detailStartY = titleLines.length > 1 ? y + 36 : y + 30;

            return (
              <g
                key={hs.id}
                onClick={() => {
                  if (submitted) return;
                  soundEngine.playClick();
                  onSelect(hs.id);
                }}
                style={{ cursor: submitted ? 'default' : 'pointer' }}
                role="button"
                tabIndex={submitted ? -1 : 0}
                aria-label={`Area ${idx + 1}: ${hs.label}`}
                onKeyDown={(e) => {
                  if (!submitted && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    soundEngine.playClick();
                    onSelect(hs.id);
                  }
                }}
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="8"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
                {/* Corner Target Marker */}
                <circle
                  cx={x + 12}
                  cy={y + 12}
                  r="6"
                  fill={isSelected ? '#FACC15' : palette.badgeBg}
                  stroke={stroke}
                  strokeWidth="1"
                />
                <text
                  x={x + 12}
                  y={y + 14.7}
                  textAnchor="middle"
                  fill={isSelected ? '#0F172A' : '#FFFFFF'}
                  fontSize="6.8"
                  fontWeight="bold"
                >
                  {idx + 1}
                </text>

                {/* Hotspot Label */}
                {titleLines.map((line, lIdx) => (
                  <text
                    key={`title_${lIdx}`}
                    x={cx + 6}
                    y={y + 14 + lIdx * 9.5}
                    textAnchor="middle"
                    fill={labelFill}
                    fontSize="7.6"
                    fontWeight="bold"
                  >
                    {line}
                  </text>
                ))}

                {/* Hotspot Detail Lines */}
                {detailLines.map((line, dIdx) => (
                  <text
                    key={`detail_${dIdx}`}
                    x={cx}
                    y={detailStartY + dIdx * 9.5}
                    textAnchor="middle"
                    fill={detailFill}
                    fontSize="6.5"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Hotspot Feedback Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
        {selectedHotspotId ? (
          (() => {
            const chosen = scene.hotspots.find((h) => h.id === selectedHotspotId);
            const ok = submitted && selectedHotspotId === scene.correctHotspotId;
            const bad = submitted && selectedHotspotId !== scene.correctHotspotId;
            return (
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  ok ? 'text-[#15803D]' : bad ? 'text-[#B91C1C]' : 'text-[#1D82BA]'
                }`}
              >
                {ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : bad ? (
                  <XCircle className="w-4 h-4 shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 shrink-0" />
                )}
                <span>
                  Area dipilih: <strong>{chosen?.label}</strong>
                  {chosen?.detail ? ` — ${chosen.detail}` : ''}
                </span>
              </span>
            );
          })()
        ) : (
          <span className="text-[#4B6B84] italic">
            Belum ada area yang diklik — pilih salah satu dari 4 zona pada gambar di atas.
          </span>
        )}
      </div>
    </div>
  );
};
