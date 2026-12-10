import React from 'react';

/**
 * Reusable stylized Naruto Uzumaki SVG figure with full ninja outfit, spiky blonde hair,
 * Konoha headband, three cheek whiskers, and configurable pose/expression/rendering style.
 */
const NarutoFigure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: 'stand' | 'crouch' | 'leap' | 'land' | 'forest';
  flipX?: boolean;
}> = ({ x, y, scale = 1, pose = 'stand', flipX = false }) => {
  const transform = `translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`;

  if (pose === 'crouch') {
    return (
      <g transform={transform}>
        {/* Back headband tails */}
        <path d="M -26 -96 Q -62 -108 -78 -92 L -68 -84 Q -50 -94 -24 -88 Z" fill="#1E293B" />
        {/* Back Arm */}
        <path
          d="M -18 -56 L -64 -32 L -78 -14"
          stroke="#1E293B"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="-80" cy="-12" r="8" fill="#FDBA74" />
        {/* Back Leg */}
        <path
          d="M -10 -4 L -32 22 L -42 46"
          stroke="#EA580C"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M -52 46 L -32 46 L -30 56 L -54 56 Z" fill="#1E293B" />
        {/* Torso leaning forward */}
        <g transform="rotate(24, 0, -40)">
          <rect x="-20" y="-66" width="40" height="58" rx="12" fill="url(#narutoJacketGrad)" stroke="#1E293B" strokeWidth="2" />
          <path d="M -18 -66 L 18 -66 L 18 -40 L -18 -40 Z" fill="#1E293B" />
          <rect x="-4" y="-44" width="8" height="36" fill="#0F172A" />
          <path d="M -14 -68 Q 0 -76 14 -68 L 12 -58 L -12 -58 Z" fill="#1E293B" />
        </g>
        {/* Front Leg */}
        <path
          d="M 10 -6 L 26 20 L 8 46"
          stroke="#F97316"
          strokeWidth="19"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="-2" y="16" width="24" height="7" rx="2" fill="#F8FAFC" transform="rotate(-14 10 19)" />
        <path d="M -2 46 L 22 46 L 25 56 L -4 56 Z" fill="#1E293B" />
        {/* Front Arm swept back */}
        <path
          d="M 8 -52 L -28 -26 L -48 -18"
          stroke="#F97316"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="-51" cy="-17" r="8.5" fill="#FED7AA" />
        {/* Head */}
        <g transform="translate(22, -92) rotate(10)">
          <NarutoHead smile="determined" />
        </g>
      </g>
    );
  }

  if (pose === 'leap') {
    return (
      <g transform={transform}>
        {/* Fluttering headband tails */}
        <path d="M -26 -96 Q -66 -98 -88 -82 L -78 -75 Q -54 -88 -26 -88 Z" fill="#1E293B" />
        {/* Trailing Leg */}
        <path
          d="M -12 -6 L -48 10 L -68 28"
          stroke="#EA580C"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M -78 24 L -58 30 L -62 39 L -80 33 Z" fill="#1E293B" />
        {/* Back Arm up */}
        <path
          d="M -12 -56 L -44 -74 L -62 -64"
          stroke="#1E293B"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="-64" cy="-63" r="8" fill="#FDBA74" />
        {/* Dynamic tilted torso */}
        <g transform="rotate(28, 0, -40)">
          <rect x="-20" y="-66" width="40" height="58" rx="12" fill="url(#narutoJacketGrad)" stroke="#1E293B" strokeWidth="2" />
          <path d="M -19 -66 L 19 -66 L 19 -40 L -19 -40 Z" fill="#1E293B" />
          <rect x="-4" y="-44" width="8" height="36" fill="#0F172A" />
        </g>
        {/* Leading tucked knee leg */}
        <path
          d="M 12 -8 L 42 4 L 28 32"
          stroke="#F97316"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="24" y="2" width="20" height="6" rx="2" fill="#F8FAFC" transform="rotate(32 34 5)" />
        <path d="M 18 30 L 40 32 L 42 41 L 16 39 Z" fill="#1E293B" />
        {/* Leading Arm forward */}
        <path
          d="M 12 -52 L 46 -42 L 64 -54"
          stroke="#F97316"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="67" cy="-56" r="8.5" fill="#FED7AA" />
        {/* Head */}
        <g transform="translate(24, -92) rotate(6)">
          <NarutoHead smile="grin" />
        </g>
      </g>
    );
  }

  if (pose === 'land') {
    return (
      <g transform={transform}>
        <path d="M -22 -100 Q -54 -116 -68 -102 L -58 -94 Q -44 -104 -20 -92 Z" fill="#1E293B" />
        {/* Left Leg */}
        <path
          d="M -12 -6 L -22 24 L -26 52"
          stroke="#EA580C"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M -36 50 L -15 50 L -13 60 L -38 60 Z" fill="#1E293B" />
        {/* Right Leg */}
        <path
          d="M 12 -6 L 24 22 L 20 52"
          stroke="#F97316"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="10" y="18" width="22" height="6" rx="2" fill="#F8FAFC" />
        <path d="M 10 50 L 32 50 L 35 60 L 8 60 Z" fill="#1E293B" />
        {/* Left Arm raised cheerfully */}
        <path
          d="M -18 -56 L -44 -42 L -52 -66"
          stroke="#1E293B"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="-53" cy="-70" r="8.5" fill="#FED7AA" />
        {/* Torso */}
        <rect x="-21" y="-68" width="42" height="62" rx="12" fill="url(#narutoJacketGrad)" stroke="#1E293B" strokeWidth="2" />
        <path d="M -20 -68 L 20 -68 L 20 -41 L -20 -41 Z" fill="#1E293B" />
        <rect x="-4" y="-45" width="8" height="39" fill="#0F172A" />
        {/* Right Arm pumping fist */}
        <path
          d="M 20 -56 L 44 -40 L 54 -62"
          stroke="#F97316"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="55" cy="-65" r="8.5" fill="#FED7AA" />
        {/* Head */}
        <g transform="translate(0, -98)">
          <NarutoHead smile="happy" />
        </g>
      </g>
    );
  }

  // Default standing hero pose ('stand' or 'forest')
  return (
    <g transform={transform}>
      <path d="M -24 -102 Q -50 -100 -60 -86 L -50 -80 Q -40 -90 -22 -92 Z" fill="#1E293B" />
      {/* Left & Right Legs */}
      <path
        d="M -12 -6 L -16 26 L -18 54"
        stroke="#EA580C"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M -28 52 L -7 52 L -6 62 L -30 62 Z" fill="#1E293B" />
      <path
        d="M 12 -6 L 16 26 L 18 54"
        stroke="#F97316"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="6" y="18" width="20" height="6" rx="2" fill="#F8FAFC" />
      <path d="M 7 52 L 29 52 L 31 62 L 6 62 Z" fill="#1E293B" />
      {/* Arms */}
      <path
        d="M -20 -56 L -38 -30 L -32 -12"
        stroke="#1E293B"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="-31" cy="-9" r="8" fill="#FED7AA" />
      <path
        d="M 20 -56 L 38 -30 L 32 -12"
        stroke="#1E293B"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="31" cy="-9" r="8" fill="#FED7AA" />
      {/* Torso */}
      <rect x="-21" y="-68" width="42" height="62" rx="12" fill="url(#narutoJacketGrad)" stroke="#1E293B" strokeWidth="2" />
      <path d="M -20 -68 L 20 -68 L 20 -41 L -20 -41 Z" fill="#1E293B" />
      <rect x="-4" y="-45" width="8" height="39" fill="#0F172A" />
      <rect x="-15" y="-73" width="30" height="10" rx="4" fill="#1E293B" />
      {/* Head */}
      <g transform="translate(0, -100)">
        <NarutoHead smile="grin" />
      </g>
    </g>
  );
};

const NarutoHead: React.FC<{ smile?: 'grin' | 'happy' | 'determined' }> = ({ smile = 'grin' }) => (
  <g>
    {/* Ears */}
    <ellipse cx="-26" cy="4" rx="5.5" ry="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.2" />
    <ellipse cx="26" cy="4" rx="5.5" ry="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.2" />
    {/* Face */}
    <path
      d="M -25 -8 C -26 14 -16 29 0 31 C 16 29 26 14 25 -8 C 25 -24 -25 -24 -25 -8 Z"
      fill="url(#narutoSkinGrad)"
      stroke="#9A3412"
      strokeWidth="1.4"
    />
    {/* Hair Spikes Back */}
    <path
      d="M -30 -12 L -42 -26 L -28 -26 L -34 -44 L -16 -36 L -8 -54 L 2 -40 L 14 -54 L 20 -35 L 36 -42 L 29 -24 L 42 -22 L 29 -10 Z"
      fill="url(#narutoHairGrad)"
      stroke="#B45309"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Konoha Headband */}
    <rect x="-26" y="-22" width="52" height="14" rx="4" fill="#1E293B" />
    <rect x="-17" y="-20" width="34" height="10" rx="2.5" fill="url(#headbandPlateGrad)" stroke="#475569" strokeWidth="1" />
    {/* Leaf swirl icon */}
    <path
      d="M 4 -15 C 4 -18 -2 -18 -2 -15 C -2 -12 3 -12 3 -14.5 M -5 -12 L -2 -15 L -6 -16"
      stroke="#1E293B"
      strokeWidth="1.4"
      fill="none"
      strokeLinecap="round"
    />
    {/* Front Hair Strands */}
    <path
      d="M -24 -9 L -18 0 L -11 -8 L -3 1 L 4 -8 L 12 0 L 18 -8 L 24 -2 L 24 -10 Z"
      fill="#FACC15"
    />
    {/* Eyes & Brows */}
    <path d="M -17 -2 L -7 0" stroke="#B45309" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M 17 -2 L 7 0" stroke="#B45309" strokeWidth="2.1" strokeLinecap="round" />
    <ellipse cx="-11" cy="5" rx="4.8" ry="5.4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
    <circle cx="-10.5" cy="5.2" r="3" fill="#0284C7" />
    <circle cx="-10.5" cy="5.2" r="1.4" fill="#0F172A" />
    <circle cx="-11.6" cy="3.8" r="1" fill="#FFFFFF" />
    <ellipse cx="11" cy="5" rx="4.8" ry="5.4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
    <circle cx="10.5" cy="5.2" r="3" fill="#0284C7" />
    <circle cx="10.5" cy="5.2" r="1.4" fill="#0F172A" />
    <circle cx="9.4" cy="3.8" r="1" fill="#FFFFFF" />
    {/* Cheek Whiskers */}
    <path d="M -20 9 L -13 10.5 M -21 13 L -13 13.5 M -19 17 L -13 16.5" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M 20 9 L 13 10.5 M 21 13 L 13 13.5 M 19 17 L 13 16.5" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" />
    {/* Nose */}
    <path d="M -1 12 L 1 13.5" stroke="#C2410C" strokeWidth="1.4" strokeLinecap="round" />
    {/* Mouth */}
    {smile === 'happy' ? (
      <path d="M -7 19 Q 0 27 7 19 Z" fill="#991B1B" stroke="#78350F" strokeWidth="1.2" />
    ) : smile === 'determined' ? (
      <path d="M -6 20 Q 1 17 7 20" stroke="#78350F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M -7 19 Q 0 24 8 18.5" stroke="#78350F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    )}
  </g>
);

const SharedNarutoDefs: React.FC = () => (
  <defs>
    <linearGradient id="narutoSkinGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FED7AA" />
      <stop offset="100%" stopColor="#FDBA74" />
    </linearGradient>
    <linearGradient id="narutoHairGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FEF08A" />
      <stop offset="60%" stopColor="#FACC15" />
      <stop offset="100%" stopColor="#EAB308" />
    </linearGradient>
    <linearGradient id="narutoJacketGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#FB923C" />
      <stop offset="65%" stopColor="#F97316" />
      <stop offset="100%" stopColor="#EA580C" />
    </linearGradient>
    <linearGradient id="headbandPlateGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#F1F5F9" />
      <stop offset="50%" stopColor="#CBD5E1" />
      <stop offset="100%" stopColor="#94A3B8" />
    </linearGradient>
  </defs>
);

/**
 * Slide 2 Illustration: Half-Wireframe / Half-Shaded 3D Naruto Uzumaki +
 * Vertex, Edge, Face callouts + Primitive 3D Shapes (Cube, Sphere, Cylinder, Cone) + Transform Gizmo.
 */
export const Slide2WireframeIllustration: React.FC = () => (
  <svg
    viewBox="0 0 1280 720"
    className="w-full h-auto block select-none"
    role="img"
    aria-label="Ilustrasi struktur karakter Naruto 3D dan wireframe memperlihatkan Vertex, Edge, Face, bentuk dasar primitive, dan gizmo XYZ"
  >
    <defs>
      <SharedNarutoDefs />
      <linearGradient id="studioWallBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="55%" stopColor="#EEF2F6" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
      <radialGradient id="vertexDotGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="45%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="rgba(245,158,11,0)" />
      </radialGradient>
      <filter id="cyanWireGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="cubeBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
      <radialGradient id="sphereOrange" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="55%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#C2410C" />
      </radialGradient>
      <linearGradient id="cylGreen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#16A34A" />
        <stop offset="40%" stopColor="#4ADE80" />
        <stop offset="100%" stopColor="#15803D" />
      </linearGradient>
      <linearGradient id="coneYellow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="55%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
      <clipPath id="narutoLeftHalf">
        <rect x="0" y="0" width="445" height="720" />
      </clipPath>
      <clipPath id="narutoRightHalf">
        <rect x="445" y="0" width="400" height="720" />
      </clipPath>
    </defs>

    {/* Studio floor & subtle background */}
    <rect width="1280" height="720" fill="url(#studioWallBg)" />
    <ellipse cx="640" cy="140" rx="520" ry="120" fill="#FFFFFF" opacity="0.65" />

    {/* Perspective Floor Grid */}
    <g stroke="#CBD5E1" strokeWidth="1.3">
      <line x1="0" y1="430" x2="1280" y2="430" />
      <line x1="0" y1="480" x2="1280" y2="480" />
      <line x1="0" y1="540" x2="1280" y2="540" />
      <line x1="0" y1="612" x2="1280" y2="612" />
      <line x1="0" y1="696" x2="1280" y2="696" />
      {[-520, -340, -180, -40, 100, 240, 380, 520].map((dx, i) => (
        <line key={i} x1={640 + dx * 0.45} y1="415" x2={640 + dx * 1.35} y2="720" />
      ))}
    </g>

    {/* Contact shadow beneath Naruto */}
    <ellipse cx="445" cy="634" rx="145" ry="26" fill="#0F172A" opacity="0.16" />

    {/* ================= NARUTO HALF-WIREFRAME (LEFT) + HALF-SHADED FACE (RIGHT) ================= */}
    {/* Right Half: Smooth Shaded 3D Polygonal Naruto */}
    <g clipPath="url(#narutoRightHalf)">
      <g transform="translate(445, 456) scale(2.85)">
        <path d="M 10 -6 L 26 26 L 24 55" stroke="#EA580C" strokeWidth="17" strokeLinecap="round" fill="none" />
        <path d="M 12 52 L 35 52 L 38 62 L 10 62 Z" fill="#7F1D1D" />
        <path d="M 19 -56 L 52 -32 L 62 -16" stroke="#EA580C" strokeWidth="14" strokeLinecap="round" fill="none" />
        <circle cx="64" cy="-14" r="7.5" fill="#FB923C" />
        <rect x="-21" y="-68" width="42" height="62" rx="12" fill="#F97316" />
        <path d="M -20 -68 L 20 -68 L 20 -41 L -20 -41 Z" fill="#C2410C" />
        <g transform="translate(0, -100)">
          <path
            d="M -25 -8 C -26 14 -16 29 0 31 C 16 29 26 14 25 -8 C 25 -24 -25 -24 -25 -8 Z"
            fill="#FB923C"
          />
          <path
            d="M -30 -12 L -42 -26 L -28 -26 L -34 -44 L -16 -36 L -8 -54 L 2 -40 L 14 -54 L 20 -35 L 36 -42 L 29 -24 L 42 -22 L 29 -10 Z"
            fill="#FACC15"
          />
          <rect x="-26" y="-22" width="52" height="14" rx="4" fill="#DC2626" />
          <rect x="-17" y="-20" width="34" height="10" rx="2" fill="#F1F5F9" />
          <ellipse cx="11" cy="5" rx="4.4" ry="5" fill="#FFFFFF" />
          <circle cx="10.5" cy="5" r="2.6" fill="#0284C7" />
          <path d="M 20 9 L 13 10.5 M 21 13 L 13 13.5 M 19 17 L 13 16.5" stroke="#7C2D12" strokeWidth="1.2" />
          <path d="M 0 19 Q 4 21 8 18" stroke="#7C2D12" strokeWidth="1.6" fill="none" />
        </g>
      </g>
      {/* Facet shading lines */}
      <g stroke="#FED7AA" strokeWidth="1" opacity="0.35">
        <line x1="445" y1="120" x2="495" y2="175" />
        <line x1="445" y1="210" x2="508" y2="265" />
        <line x1="445" y1="305" x2="515" y2="365" />
        <line x1="445" y1="420" x2="510" y2="490" />
      </g>
    </g>

    {/* Left Half: Dark Slate Polygons + Glowing Cyan Wireframe Edges + Orange Vertex Dots */}
    <g clipPath="url(#narutoLeftHalf)">
      <g transform="translate(445, 456) scale(2.85)">
        <path d="M -10 -6 L -26 26 L -24 55" stroke="#1E293B" strokeWidth="17" strokeLinecap="round" fill="none" />
        <path d="M -36 52 L -12 52 L -10 62 L -38 62 Z" fill="#0F172A" />
        <path d="M -19 -56 L -52 -32 L -62 -16" stroke="#1E293B" strokeWidth="14" strokeLinecap="round" fill="none" />
        <circle cx="-64" cy="-14" r="7.5" fill="#334155" />
        <rect x="-21" y="-68" width="42" height="62" rx="12" fill="#1E293B" />
        <g transform="translate(0, -100)">
          <path d="M -25 -8 C -26 14 -16 29 0 31 C 16 29 26 14 25 -8 C 25 -24 -25 -24 -25 -8 Z" fill="#1E293B" />
          <path
            d="M -30 -12 L -42 -26 L -28 -26 L -34 -44 L -16 -36 L -8 -54 L 2 -40 L 14 -54 L 20 -35 L 36 -42 L 29 -24 L 42 -22 L 29 -10 Z"
            fill="#1E293B"
          />
        </g>
      </g>

      {/* Crisp Neon Cyan Wireframe Edges on Naruto's Left Silhouette */}
      <g stroke="#22D3EE" strokeWidth="2.1" fill="none" filter="url(#cyanWireGlow)" strokeLinejoin="round">
        {/* Head & Spiky Hair Mesh */}
        <polygon points="445,25 422,55 398,28 386,78 346,66 362,108 326,108 360,138 372,188 400,224 445,244" />
        <line x1="445" y1="68" x2="386" y2="78" />
        <line x1="445" y1="115" x2="362" y2="108" />
        <line x1="445" y1="115" x2="405" y2="148" />
        <line x1="445" y1="158" x2="372" y2="188" />
        <line x1="405" y1="148" x2="372" y2="188" />
        <line x1="445" y1="202" x2="400" y2="224" />
        <line x1="445" y1="158" x2="400" y2="224" />
        {/* Torso & Arm Mesh */}
        <polygon points="445,250 385,264 338,312 280,388 264,424 295,436 348,356 385,318 385,438 445,446" />
        <line x1="445" y1="296" x2="385" y2="264" />
        <line x1="445" y1="296" x2="348" y2="356" />
        <line x1="445" y1="350" x2="385" y2="318" />
        <line x1="445" y1="350" x2="385" y2="438" />
        <line x1="385" y1="385" x2="445" y2="402" />
        <line x1="338" y1="312" x2="312" y2="385" />
        {/* Left Leg & Sandal Mesh */}
        <polygon points="445,446 385,438 370,530 374,606 340,632 414,632 420,540 445,485" />
        <line x1="370" y1="530" x2="420" y2="540" />
        <line x1="374" y1="606" x2="416" y2="594" />
        <line x1="385" y1="438" x2="420" y2="540" />
      </g>

      {/* Glowing Orange Vertex Dots */}
      {[
        [445, 25], [398, 28], [346, 66], [326, 108], [372, 188], [400, 224],
        [445, 115], [405, 148], [385, 264], [338, 312], [280, 388], [264, 424],
        [348, 356], [385, 438], [445, 296], [445, 350], [370, 530], [420, 540],
        [374, 606], [340, 632], [414, 632],
      ].map(([vx, vy], idx) => (
        <g key={idx} transform={`translate(${vx}, ${vy})`}>
          <circle r="10" fill="url(#vertexDotGlow)" />
          <circle r="3.4" fill="#FEF08A" />
        </g>
      ))}
    </g>

    {/* Center Split Seam Line */}
    <line x1="445" y1="30" x2="445" y2="632" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.7" />

    {/* Callouts matching original Slide 2 */}
    <g fontFamily="Outfit, system-ui, sans-serif" fill="#1E293B">
      <text x="165" y="190" fontSize="28" fontWeight="800" textAnchor="middle">VERTEX</text>
      <text x="165" y="216" fontSize="17" fontWeight="600" textAnchor="middle" fill="#334155">(GLOWING DOTS)</text>
      <line x1="238" y1="196" x2="342" y2="238" stroke="#1E293B" strokeWidth="2.8" />

      <text x="155" y="576" fontSize="28" fontWeight="800" textAnchor="middle">EDGE</text>
      <text x="155" y="602" fontSize="17" fontWeight="600" textAnchor="middle" fill="#334155">(CYAN LINES)</text>
      <line x1="215" y1="566" x2="352" y2="520" stroke="#1E293B" strokeWidth="2.8" />

      <text x="615" y="458" fontSize="28" fontWeight="800" textAnchor="middle">FACE</text>
      <text x="615" y="484" fontSize="17" fontWeight="600" textAnchor="middle" fill="#334155">(SHADED SURFACE)</text>
      <line x1="568" y1="430" x2="508" y2="386" stroke="#1E293B" strokeWidth="2.8" />
    </g>

    {/* ================= PRIMITIVE 3D SHAPES (TOP RIGHT) ================= */}
    <text x="955" y="168" fontFamily="Outfit, system-ui, sans-serif" fontSize="27" fontWeight="800" fill="#1E293B" textAnchor="middle">
      PRIMITIVE 3D SHAPES
    </text>

    {/* Shadows */}
    <ellipse cx="776" cy="318" rx="64" ry="12" fill="#0F172A" opacity="0.16" />
    <ellipse cx="914" cy="316" rx="54" ry="11" fill="#0F172A" opacity="0.16" />
    <ellipse cx="1044" cy="318" rx="48" ry="11" fill="#0F172A" opacity="0.16" />
    <ellipse cx="1164" cy="318" rx="54" ry="11" fill="#0F172A" opacity="0.16" />

    {/* Blue Cube */}
    <g transform="translate(716, 212)">
      <polygon points="0,16 74,16 74,104 0,104" fill="url(#cubeBlue)" />
      <polygon points="0,16 32,0 106,0 74,16" fill="#93C5FD" />
      <polygon points="74,16 106,0 106,86 74,104" fill="#1D4ED8" />
    </g>
    {/* Orange Sphere */}
    <circle cx="914" cy="264" r="52" fill="url(#sphereOrange)" />
    {/* Green Cylinder */}
    <g transform="translate(1000, 198)">
      <path d="M 0 18 L 0 108 A 44 13 0 0 0 88 108 L 88 18 Z" fill="url(#cylGreen)" />
      <ellipse cx="44" cy="18" rx="44" ry="13" fill="#86EFAC" />
    </g>
    {/* Yellow Cone */}
    <g transform="translate(1114, 196)">
      <path d="M 50 0 L 0 112 A 50 12 0 0 0 100 112 Z" fill="url(#coneYellow)" />
    </g>

    {/* ================= 3D TRANSFORM GIZMO (BOTTOM RIGHT) ================= */}
    <text x="975" y="424" fontFamily="Outfit, system-ui, sans-serif" fontSize="27" fontWeight="800" fill="#1E293B" textAnchor="middle">
      3D TRANSFORM GIZMO
    </text>
    <g transform="translate(996, 560)">
      {/* Rotation gimbal rings */}
      <ellipse cx="0" cy="0" rx="108" ry="30" stroke="#16A34A" strokeWidth="7" fill="none" />
      <ellipse cx="0" cy="0" rx="58" ry="102" transform="rotate(-24)" stroke="#DC2626" strokeWidth="7" fill="none" />
      <ellipse cx="0" cy="0" rx="58" ry="102" transform="rotate(24)" stroke="#2563EB" strokeWidth="7" fill="none" />
      {/* Center RGB Cube */}
      <rect x="-14" y="-14" width="28" height="28" rx="3" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
      {/* Y Axis Arrow (Up Green) */}
      <line x1="0" y1="0" x2="0" y2="-110" stroke="#22C55E" strokeWidth="9" strokeLinecap="round" />
      <polygon points="0,-134 -14,-104 14,-104" fill="#22C55E" />
      <text x="16" y="-102" fontFamily="Outfit, sans-serif" fontSize="26" fontWeight="900" fill="#22C55E">Y</text>
      {/* X Axis Arrow (Down-Left Red) */}
      <line x1="0" y1="0" x2="-92" y2="36" stroke="#EF4444" strokeWidth="9" strokeLinecap="round" />
      <polygon points="-116,46 -84,22 -78,48" fill="#EF4444" />
      <text x="-136" y="54" fontFamily="Outfit, sans-serif" fontSize="26" fontWeight="900" fill="#EF4444">X</text>
      {/* Z Axis Arrow (Down-Right Blue) */}
      <line x1="0" y1="0" x2="108" y2="28" stroke="#2563EB" strokeWidth="9" strokeLinecap="round" />
      <polygon points="134,35 100,14 96,40" fill="#2563EB" />
      <rect x="148" y="4" width="24" height="24" rx="3" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2" />
      <text x="128" y="52" fontFamily="Outfit, sans-serif" fontSize="26" fontWeight="900" fill="#2563EB">Z</text>
    </g>
  </svg>
);

/**
 * Slide 6 Illustration: Keyframe & Timeline Animation (F0 Prep & Launch -> F15 Peak Jump -> F30 Landing)
 * featuring Naruto Uzumaki along a glowing cyan jump parabola & diamond keyframe Timeline.
 */
export const Slide6KeyframeIllustration: React.FC = () => (
  <svg
    viewBox="0 0 1280 720"
    className="w-full h-auto block select-none"
    role="img"
    aria-label="Karakter Naruto Uzumaki 3D dalam tiga pose gerakan melompat sepanjang lintasan lengkung di atas Timeline berpenanda Keyframe wajik pada Frame 0, 15, dan 30"
  >
    <defs>
      <SharedNarutoDefs />
      <linearGradient id="stage6Bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93B7D3" />
        <stop offset="30%" stopColor="#4682B4" />
        <stop offset="65%" stopColor="#133A63" />
        <stop offset="100%" stopColor="#09192F" />
      </linearGradient>
      <linearGradient id="curvedGridWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0.18" />
      </linearGradient>
      <radialGradient id="padCyanGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#A5F3FC" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#06B6D4" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
      </radialGradient>
      <filter id="arcGlow6" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Backdrop */}
    <rect width="1280" height="720" fill="url(#stage6Bg)" />

    {/* Curved Sci-Fi Grid Screen */}
    <path d="M 0 180 Q 640 245 1280 180 L 1280 480 Q 640 535 0 480 Z" fill="url(#curvedGridWall)" />
    <g stroke="#7DD3FC" strokeWidth="1.2" opacity="0.42" fill="none">
      {[0, 1, 2, 3, 4, 5, 6].map((row) => {
        const y = 195 + row * 46;
        return <path key={row} d={`M 0 ${y} Q 640 ${y + 52} 1280 ${y}`} />;
      })}
      {Array.from({ length: 25 }).map((_, col) => {
        const x = col * 54;
        return <line key={col} x1={x} y1="185" x2={x} y2="495" />;
      })}
      <path d="M 0 180 Q 640 245 1280 180" stroke="#BAE6FD" strokeWidth="3.5" opacity="0.9" />
    </g>

    {/* Sci-fi Floor Strips */}
    <rect x="0" y="485" width="1280" height="235" fill="#172A45" opacity="0.88" />
    <g fill="#38BDF8" opacity="0.32">
      <polygon points="150,552 380,552 365,574 135,574" />
      <polygon points="560,552 720,552 715,574 555,574" />
      <polygon points="880,552 1130,552 1145,574 895,574" />
    </g>

    {/* Top Stage Labels */}
    {[
      { x: 224, label: 'PREP & LAUNCH', frame: '(F0)' },
      { x: 640, label: 'PEAK JUMP', frame: '(F15)' },
      { x: 1054, label: 'LANDING', frame: '(F30)' },
    ].map((pill, i) => (
      <g key={i} transform={`translate(${pill.x}, 72)`}>
        <rect x="-126" y="-24" width="252" height="48" rx="14" fill="#1E293B" fillOpacity="0.86" stroke="#64748B" strokeWidth="1.5" />
        <text x="0" y="7" fontFamily="Outfit, system-ui, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle" fill="#F8FAFC">
          {pill.label}{' '}
          <tspan fill="#FACC15">{pill.frame}</tspan>
        </text>
      </g>
    ))}

    {/* Glowing Launch & Landing Hologram Pads */}
    <g transform="translate(226, 520)">
      <ellipse cx="0" cy="0" rx="145" ry="28" fill="url(#padCyanGlow)" />
      <ellipse cx="0" cy="0" rx="120" ry="20" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
      <ellipse cx="0" cy="0" rx="92" ry="13" fill="none" stroke="#BAE6FD" strokeWidth="2" />
    </g>
    <g transform="translate(1054, 520)">
      <ellipse cx="0" cy="0" rx="145" ry="28" fill="url(#padCyanGlow)" />
      <ellipse cx="0" cy="0" rx="120" ry="20" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
      <ellipse cx="0" cy="0" rx="92" ry="13" fill="none" stroke="#BAE6FD" strokeWidth="2" />
    </g>

    {/* Glowing Cyan Jump Arc Parabola + Sparkles */}
    <path
      d="M 278 518 Q 640 80 1004 516"
      stroke="#38BDF8"
      strokeWidth="6"
      fill="none"
      filter="url(#arcGlow6)"
      strokeLinecap="round"
    />
    <path d="M 278 518 Q 640 80 1004 516" stroke="#E0F2FE" strokeWidth="2.5" fill="none" />
    {[
      [330, 442, 4], [372, 392, 3], [435, 340, 5], [492, 304, 3],
      [788, 304, 3], [848, 342, 4.5], [912, 398, 3], [964, 464, 4],
    ].map(([sx, sy, sr], idx) => (
      <circle key={idx} cx={sx} cy={sy} r={sr} fill="#E0F2FE" opacity="0.88" />
    ))}

    {/* Landing Dust Puffs */}
    <g fill="#E2E8F0" opacity="0.45">
      <circle cx="966" cy="512" r="14" />
      <circle cx="984" cy="518" r="10" />
      <circle cx="1138" cy="512" r="15" />
      <circle cx="1120" cy="518" r="11" />
    </g>

    {/* THREE NARUTO UZUMAKI POSES */}
    <NarutoFigure x={228} y={448} scale={1.32} pose="crouch" />
    <NarutoFigure x={642} y={248} scale={1.32} pose="leap" />
    <NarutoFigure x={1054} y={444} scale={1.32} pose="land" />

    {/* ================= BOTTOM KEYFRAME TIMELINE BAR (0..45) ================= */}
    <g transform="translate(96, 594)">
      <rect x="0" y="18" width="1088" height="64" rx="32" fill="#0B192E" stroke="#38BDF8" strokeWidth="3.5" />
      {/* Ruler Ticks & Numbers */}
      <g stroke="#94A3B8" strokeWidth="1.8">
        {Array.from({ length: 46 }).map((_, f) => {
          const fx = 50 + (f / 45) * 988;
          const isMajor = f % 5 === 0;
          return (
            <g key={f}>
              <line x1={fx} y1="22" x2={fx} y2={isMajor ? 33 : 28} />
              {isMajor && (
                <text
                  x={fx}
                  y="62"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="19"
                  fontWeight={f === 0 || f === 15 || f === 30 ? '800' : '500'}
                  textAnchor="middle"
                  fill={f === 0 || f === 15 || f === 30 ? '#FFFFFF' : '#CBD5E1'}
                  stroke="none"
                >
                  {f}
                </text>
              )}
            </g>
          );
        })}
      </g>
      {/* Yellow Diamond Keyframe Markers at Frame 0, 15, 30 */}
      {[0, 15, 30].map((kf) => {
        const kx = 50 + (kf / 45) * 988;
        return (
          <g key={kf}>
            <polygon points={`${kx},-4 ${kx + 14},18 ${kx},40 ${kx - 14},18`} fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
            <polygon points={`${kx},64 ${kx + 14},86 ${kx},108 ${kx - 14},86`} fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
          </g>
        );
      })}
    </g>
  </svg>
);

/**
 * Slide 7 Illustration: Camera, Studio Lighting & Rendering Process -> Final Rendered Naruto Forest Scene.
 */
export const Slide7CameraRenderIllustration: React.FC = () => (
  <svg
    viewBox="0 0 1280 720"
    className="w-full h-auto block select-none"
    role="img"
    aria-label="Diagram produksi 3D menghubungkan adegan Naruto Uzumaki dengan dua lampu sorot studio dan kamera virtual menuju monitor hasil render akhir di hutan cerah"
  >
    <defs>
      <SharedNarutoDefs />
      <linearGradient id="stage7Left" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6D8E9E" />
        <stop offset="100%" stopColor="#4F6F80" />
      </linearGradient>
      <linearGradient id="stage7Right" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#425C6C" />
        <stop offset="100%" stopColor="#2C4250" />
      </linearGradient>
      <linearGradient id="spotBeam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#FDE047" stopOpacity="0.06" />
      </linearGradient>
      <linearGradient id="forestSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="45%" stopColor="#BAE6FD" />
        <stop offset="100%" stopColor="#86EFAC" />
      </linearGradient>
      <linearGradient id="renderArrowGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#67E8F9" />
      </linearGradient>
      <clipPath id="monitorScreenClip">
        <rect x="782" y="156" width="386" height="330" rx="14" />
      </clipPath>
    </defs>

    {/* Split Studio Background */}
    <rect x="0" y="0" width="640" height="720" fill="url(#stage7Left)" />
    <rect x="640" y="0" width="640" height="720" fill="url(#stage7Right)" />

    {/* Isometric Wall Grid (Left) */}
    <g stroke="#94B5C6" strokeWidth="1" opacity="0.4">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`v${i}`} x1={38 * i} y1="0" x2={38 * i} y2="380" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`h${i}`} x1="0" y1={40 + i * 52} x2="230" y2={i * 52 - 15} />
      ))}
    </g>

    {/* Top & Bottom Neon Cyan Frame Connectors with Cube Icons */}
    <path d="M 310 175 L 310 72 L 970 72 L 970 116" stroke="#38BDF8" strokeWidth="3.5" fill="none" opacity="0.78" />
    <path d="M 310 562 L 310 648 L 970 648 L 970 598" stroke="#38BDF8" strokeWidth="3.5" fill="none" opacity="0.78" />
    {[72, 648].map((cy, idx) => (
      <g key={idx} transform={`translate(640, ${cy})`}>
        <rect x="-26" y="-26" width="52" height="52" rx="10" fill="#1E3A5F" stroke="#38BDF8" strokeWidth="3" />
        <polygon points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" fill="none" stroke="#67E8F9" strokeWidth="2.2" />
        <polyline points="-12,-7 0,0 12,-7" fill="none" stroke="#67E8F9" strokeWidth="2" />
        <line x1="0" y1="0" x2="0" y2="14" stroke="#67E8F9" strokeWidth="2" />
      </g>
    ))}

    {/* ================= LEFT ISOMETRIC STUDIO STAGE ================= */}
    {/* Isometric Stage Slab */}
    <polygon points="36,418 294,284 560,418 302,554" fill="#475569" stroke="#1E293B" strokeWidth="3" />
    <polygon points="36,418 302,554 302,572 36,436" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
    <polygon points="302,554 560,418 560,436 302,572" fill="#1E293B" />

    {/* Isometric Stage Grid */}
    <g stroke="#64748B" strokeWidth="1.2">
      {[1, 2, 3, 4].map((k) => {
        const t = k / 5;
        return (
          <g key={k}>
            <line x1={36 + 258 * t} y1={418 - 134 * t} x2={302 + 258 * t} y2={554 - 136 * t} />
            <line x1={36 + 266 * t} y1={418 + 136 * t} x2={294 + 266 * t} y2={284 + 134 * t} />
          </g>
        );
      })}
    </g>

    {/* Spotlight Floor Pool */}
    <ellipse cx="300" cy="422" rx="76" ry="38" fill="#FEF08A" opacity="0.34" />

    {/* Spotlight 1 (Left) */}
    <g transform="translate(122, 232)">
      <line x1="0" y1="24" x2="-38" y2="178" stroke="#CBD5E1" strokeWidth="4" />
      <line x1="0" y1="24" x2="0" y2="188" stroke="#94A3B8" strokeWidth="4" />
      <line x1="0" y1="24" x2="36" y2="174" stroke="#CBD5E1" strokeWidth="4" />
      <polygon points="18,-6 210,162 115,212" fill="url(#spotBeam)" />
      <g transform="rotate(24)">
        <rect x="-18" y="-26" width="38" height="44" rx="6" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <ellipse cx="20" cy="-4" rx="10" ry="18" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
      </g>
    </g>

    {/* Spotlight 2 (Back Right) */}
    <g transform="translate(368, 128)">
      <line x1="0" y1="26" x2="-28" y2="205" stroke="#CBD5E1" strokeWidth="3.5" />
      <line x1="0" y1="26" x2="0" y2="215" stroke="#94A3B8" strokeWidth="3.5" />
      <line x1="0" y1="26" x2="28" y2="202" stroke="#CBD5E1" strokeWidth="3.5" />
      <polygon points="-14,16 -46,296 -112,265" fill="url(#spotBeam)" />
      <g transform="rotate(-18)">
        <rect x="-18" y="-26" width="36" height="44" rx="6" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <ellipse cx="-14" cy="14" rx="16" ry="9" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
      </g>
    </g>

    {/* Naruto Uzumaki on Studio Stage */}
    <NarutoFigure x={296} y={358} scale={1.06} pose="stand" />

    {/* Camera Frustum Lines (Cyan wireframe frame) */}
    <g stroke="#67E8F9" strokeWidth="2" fill="none" opacity="0.88">
      <polygon points="200,320 385,244 385,375 200,455" />
      <line x1="200" y1="320" x2="438" y2="348" />
      <line x1="385" y1="244" x2="438" y2="348" />
      <line x1="385" y1="375" x2="438" y2="368" />
      <line x1="200" y1="455" x2="438" y2="368" />
    </g>

    {/* Virtual Movie Camera on Tripod */}
    <g transform="translate(492, 360)">
      <line x1="0" y1="20" x2="-58" y2="178" stroke="#94A3B8" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="0" y1="20" x2="0" y2="188" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="0" y1="20" x2="58" y2="178" stroke="#CBD5E1" strokeWidth="5.5" strokeLinecap="round" />
      {/* Camera Body */}
      <circle cx="-18" cy="-42" r="18" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
      <circle cx="18" cy="-38" r="16" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="-36" y="-24" width="76" height="50" rx="6" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="-24" y="-12" width="44" height="24" rx="3" fill="#0F172A" />
      <polyline points="-20,0 -10,-6 0,4 10,-4 18,0" stroke="#4ADE80" strokeWidth="2" fill="none" />
      {/* Lens */}
      <polygon points="-36,-10 -66,-22 -66,18 -36,8" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
    </g>

    {/* ================= CENTER RENDER PROCESS ARROW ================= */}
    <g transform="translate(640, 355)">
      {/* Gear Icon */}
      <g transform="translate(-8, -76)">
        <circle cx="0" cy="0" r="18" fill="none" stroke="#67E8F9" strokeWidth="4.5" strokeDasharray="8 5" />
        <circle cx="0" cy="0" r="8" fill="none" stroke="#67E8F9" strokeWidth="3" />
      </g>
      <polygon points="-86,-28 24,-28 24,-54 96,0 24,54 24,28 -86,28" fill="url(#renderArrowGrad)" />
      <text x="-18" y="-2" fontFamily="Outfit, system-ui, sans-serif" fontSize="22" fontWeight="900" textAnchor="middle" fill="#0F172A">
        RENDER
      </text>
      <text x="-18" y="21" fontFamily="Outfit, system-ui, sans-serif" fontSize="20" fontWeight="800" textAnchor="middle" fill="#0F172A">
        PROCESS
      </text>
    </g>

    {/* ================= RIGHT FINAL MONITOR WITH FOREST NARUTO ================= */}
    <g transform="translate(762, 136) skewY(-8)">
      <rect x="0" y="0" width="424" height="368" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
    </g>

    <g clipPath="url(#monitorScreenClip)">
      {/* Forest Scene inside Monitor */}
      <rect x="782" y="156" width="386" height="330" fill="url(#forestSky)" />
      {/* Sunbeams */}
      <polygon points="1040,156 1168,156 960,486 830,486" fill="#FEF9C3" opacity="0.38" />
      <polygon points="990,156 1060,156 890,486 815,486" fill="#FFFFFF" opacity="0.24" />
      {/* Distant Forest Hills */}
      <path d="M 782 360 Q 890 315 1010 345 Q 1100 320 1168 350 L 1168 486 L 782 486 Z" fill="#4ADE80" opacity="0.65" />
      {/* Tree Trunks & Canopy */}
      <rect x="788" y="156" width="44" height="320" fill="#78350F" />
      <rect x="1126" y="156" width="42" height="320" fill="#78350F" />
      <circle cx="825" cy="185" r="76" fill="#15803D" />
      <circle cx="885" cy="175" r="58" fill="#16A34A" />
      <circle cx="1115" cy="182" r="70" fill="#15803D" />
      {/* Lush Grass Ground */}
      <path d="M 782 405 Q 980 375 1168 408 L 1168 486 L 782 486 Z" fill="#22C55E" />
      <ellipse cx="975" cy="438" rx="58" ry="12" fill="#14532D" opacity="0.35" />
      {/* Final Rendered Naruto Standing in Forest */}
      <NarutoFigure x={974} y={372} scale={1.12} pose="forest" />
      {/* Foreground Flowers & Leaves */}
      <circle cx="852" cy="442" r="5" fill="#FEF08A" />
      <circle cx="868" cy="452" r="4" fill="#FFFFFF" />
      <circle cx="1085" cy="446" r="5" fill="#FEF08A" />
    </g>

    {/* Bezel Re-stroke cleanly over clipped screen */}
    <path d="M 782 156 L 1168 156 L 1168 486 L 782 486 Z" fill="none" stroke="#38BDF8" strokeWidth="4" rx="14" />

    {/* Bottom Right Label Pill */}
    <g transform="translate(975, 558)">
      <rect x="-185" y="-26" width="370" height="52" rx="14" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
      <text x="0" y="7" fontFamily="Outfit, system-ui, sans-serif" fontSize="21" fontWeight="700" textAnchor="middle" fill="#F8FAFC">
        FINAL RENDERED 3D SCENE
      </text>
    </g>
  </svg>
);
