import React from 'react';

export function PleqsusLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-[88px] sm:w-[104px] h-[28px] sm:h-[32px] overflow-hidden flex items-center justify-center select-none shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/PLEQSUS-2__2__6a408928.png"
        alt="Pleqsus India Foundation"
        referrerPolicy="no-referrer"
        className="w-[98px] sm:w-[116px] h-auto max-w-none translate-y-[4%] mix-blend-multiply pointer-events-none"
      />
    </div>
  );
}

export function QTBharathLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center select-none shrink-0 overflow-hidden ${className}`}
    >
      <img
        src="/assets/aistudio/Blue_White_Bold_UI_UX_Fashion_Collection_Poster_1c88fc26.png"
        alt="QT-BHARATH Logo"
        className="absolute left-1/2 top-1/2 w-[213.14%] h-[301.49%] max-w-none max-h-none pointer-events-none"
        style={{ transform: 'translate(-26.13%, -37.5%)' }}
      />
    </div>
  );
}

export function QTBharathEmblem({ className = '' }: { className?: string }) {
  // 8 rainbow segments matching the exact QT Bharath emblem
  const segments = [
    { start: -90, end: -45, color: '#EA580C' }, // top-right orange
    { start: -45, end: 0, color: '#EAB308' },   // right gold-yellow
    { start: 0, end: 45, color: '#15803D' },    // bottom-right green
    { start: 45, end: 90, color: '#0E7490' },   // bottom teal
    { start: 90, end: 135, color: '#1D4ED8' },  // bottom-left cobalt
    { start: 135, end: 180, color: '#6D28D9' }, // left violet
    { start: 180, end: 225, color: '#B91C1C' }, // top-left crimson
    { start: 225, end: 270, color: '#DC2626' }, // top red
  ];

  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const arcSegmentPath = (
    cx: number,
    cy: number,
    rInner: number,
    rOuter: number,
    startAngle: number,
    endAngle: number
  ) => {
    const gap = 1.6;
    const s = startAngle + gap;
    const e = endAngle - gap;
    const p1 = polarToCartesian(cx, cy, rOuter, s);
    const p2 = polarToCartesian(cx, cy, rOuter, e);
    const p3 = polarToCartesian(cx, cy, rInner, e);
    const p4 = polarToCartesian(cx, cy, rInner, s);

    return [
      `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      'Z',
    ].join(' ');
  };

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      role="img"
      aria-label="QT Bharath Emblem"
    >
      {/* Top head */}
      <path
        d="M 52 24 C 52 13, 68 13, 68 24 L 65 29 L 55 29 Z"
        fill="#0F172A"
      />
      <circle cx="56.8" cy="18.5" r="1.1" fill="#FAF8F4" />
      <circle cx="63.2" cy="18.5" r="1.1" fill="#FAF8F4" />

      {/* Top-left flipper/tentacle */}
      <path
        d="M 33 37 C 21 26, 15 33, 21 44 C 24 49, 28 49, 31 46 Z"
        fill="#0F172A"
      />
      {/* Top-right flipper/tentacle */}
      <path
        d="M 87 37 C 99 26, 105 33, 99 44 C 96 49, 92 49, 89 46 Z"
        fill="#0F172A"
      />
      {/* Bottom-left flipper/tentacle */}
      <path
        d="M 31 74 C 22 80, 19 91, 27 94 C 33 96, 37 89, 39 84 Z"
        fill="#0F172A"
      />
      {/* Bottom-right flipper/tentacle */}
      <path
        d="M 89 74 C 98 80, 101 91, 93 94 C 87 96, 83 89, 81 84 Z"
        fill="#0F172A"
      />
      {/* Bottom tail */}
      <path d="M 55 92 L 60 105 L 65 92 Z" fill="#0F172A" />

      {/* Outer ring backdrop */}
      <circle cx="60" cy="60" r="34.5" fill="#0F172A" />

      {/* 8 Rainbow segments */}
      {segments.map((seg, i) => (
        <path
          key={i}
          d={arcSegmentPath(60, 60, 21, 33, seg.start, seg.end)}
          fill={seg.color}
        />
      ))}

      {/* Inner ivory medallion */}
      <circle cx="60" cy="60" r="20" fill="#FAF8F4" stroke="#0F172A" strokeWidth="1.6" />

      {/* Balanced Scales of Justice */}
      <g stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Pillar & base */}
        <line x1="60" y1="46.5" x2="60" y2="72" />
        <path d="M 53 72.5 L 67 72.5" strokeWidth="2.2" />
        <path d="M 56 72.5 L 60 67.5 L 64 72.5 Z" fill="#0F172A" />
        {/* Beam */}
        <line x1="47.5" y1="51" x2="72.5" y2="51" strokeWidth="2" />
        <circle cx="60" cy="46" r="1.4" fill="#0F172A" />
        {/* Left pan */}
        <line x1="48" y1="51" x2="43.5" y2="62.5" strokeWidth="1.3" />
        <line x1="48" y1="51" x2="52.5" y2="62.5" strokeWidth="1.3" />
        <path d="M 42.5 62.5 Q 48 67 53.5 62.5 Z" fill="#0F172A" />
        {/* Right pan */}
        <line x1="72" y1="51" x2="67.5" y2="62.5" strokeWidth="1.3" />
        <line x1="72" y1="51" x2="76.5" y2="62.5" strokeWidth="1.3" />
        <path d="M 66.5 62.5 Q 72 67 77.5 62.5 Z" fill="#0F172A" />
      </g>
    </svg>
  );
}

export function OctopusPrideMascot({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      role="img"
      aria-label="QT Bharath Pride Emblem"
    >
      <defs>
        <radialGradient id="octoGlow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#F472B6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="octoHead" x1="20" y1="16" x2="60" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FBCFE8" />
        </linearGradient>
      </defs>

      {/* Soft aura */}
      <circle cx="40" cy="40" r="37" fill="url(#octoGlow)" />

      {/* Outer golden ring */}
      <circle
        cx="40"
        cy="39"
        r="24"
        fill="#1E0B1A"
        fillOpacity="0.45"
        stroke="#FACC15"
        strokeWidth="2.2"
      />

      {/* Rainbow curved tentacles */}
      <path d="M27 45 C22 52, 18 56, 20 60" stroke="#F43F5E" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M31 47 C27 54, 25 59, 27 62" stroke="#FB923C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M36 48 C34 55, 34 60, 36 63" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M44 48 C46 55, 46 60, 44 63" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M49 47 C53 54, 55 59, 53 62" stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M53 45 C58 52, 62 56, 60 60" stroke="#A855F7" strokeWidth="3.2" strokeLinecap="round" />

      {/* Cute rounded head */}
      <path
        d="M25 36 C25 25, 32 19, 40 19 C48 19, 55 25, 55 36 C55 43, 50 48, 40 48 C30 48, 25 43, 25 36 Z"
        fill="url(#octoHead)"
        stroke="#FACC15"
        strokeWidth="1.6"
      />
      {/* Cute eyes & cheeks */}
      <circle cx="34.5" cy="34.5" r="2.2" fill="#1E1633" />
      <circle cx="45.5" cy="34.5" r="2.2" fill="#1E1633" />
      <circle cx="33.8" cy="33.8" r="0.7" fill="#FFFFFF" />
      <circle cx="44.8" cy="33.8" r="0.7" fill="#FFFFFF" />
      <circle cx="31" cy="38" r="2" fill="#F472B6" fillOpacity="0.55" />
      <circle cx="49" cy="38" r="2" fill="#F472B6" fillOpacity="0.55" />
      <path d="M37.5 39 C38.8 40.6, 41.2 40.6, 42.5 39" stroke="#1E1633" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
