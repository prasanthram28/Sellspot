import { useId } from 'react';

export default function SellSpotLogo({ size = 'md', withHexagon = true }) {
  const uid = useId().replace(/:/g, '');

  const dimensions = {
    sm: 'h-10 w-10',
    md: 'h-11 w-11',
    lg: 'h-28 w-28',
  }[size] || 'h-11 w-11';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${dimensions}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full drop-shadow-[0_12px_24px_rgba(37,99,235,0.45)]"
      >
        <defs>
          {/* Rounded Translucent Slate-Blue Glass Hexagon */}
          <linearGradient id={`${uid}-hexFill`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B4D70" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#263552" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#1B263E" stopOpacity="0.72" />
          </linearGradient>

          <linearGradient id={`${uid}-hexStroke`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#64748B" stopOpacity="0.3" />
          </linearGradient>

          {/* Top Cyan -> Electric Blue Ribbon Face */}
          <linearGradient id={`${uid}-ribbonBlue`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="40%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          {/* Deep Royal Blue Recessed Back Fold */}
          <linearGradient id={`${uid}-ribbonBlueBack`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>

          {/* Center Diagonal Crossing Ribbon (Blue -> Warm Gold Transition) */}
          <linearGradient id={`${uid}-ribbonDiagonal`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="48%" stopColor="#3B82F6" />
            <stop offset="75%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          {/* Lower Warm Amber -> Golden Yellow Ribbon Face */}
          <linearGradient id={`${uid}-ribbonGold`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="45%" stopColor="#F59E0B" />
            <stop offset="85%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>

          {/* Bottom-Left Gold Recessed Back Fold */}
          <linearGradient id={`${uid}-ribbonGoldBack`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* Drop Shadow Between Overlapping Ribbon Folds */}
          <filter id={`${uid}-foldShadow`} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#050914" floodOpacity="0.55" />
          </filter>

          {/* Soft Glow for the 4-Point Golden Sparkle */}
          <filter id={`${uid}-sparkleGlow`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Optional Rounded Glass Hexagon Container */}
        {withHexagon && (
          <path
            d="M 60 6 Q 65 6 69 8.5 L 103 28 Q 108 31 108 37 L 108 83 Q 108 89 103 92 L 69 111.5 Q 65 114 60 114 Q 55 114 51 111.5 L 17 92 Q 12 89 12 83 L 12 37 Q 12 31 17 28 L 51 8.5 Q 55 6 60 6 Z"
            fill={`url(#${uid}-hexFill)`}
            stroke={`url(#${uid}-hexStroke)`}
            strokeWidth="2.5"
          />
        )}

        {/* Continuous Thick 3D Folded Ribbon "S" */}
        <g transform={withHexagon ? 'translate(0, 0)' : 'translate(-13, -13) scale(1.22)'}>
          {/* 1. Recessed Top-Right Blue Vertical Back-Strap */}
          <path
            d="M 62 24 L 80 34 Q 85 37 85 43 L 85 52 L 68 43 L 68 35 Z"
            fill={`url(#${uid}-ribbonBlueBack)`}
          />

          {/* 2. Recessed Bottom-Left Gold Vertical Back-Strap */}
          <path
            d="M 35 68 L 35 77 Q 35 83 40 86 L 58 96 L 52 85 L 52 77 Z"
            fill={`url(#${uid}-ribbonGoldBack)`}
          />

          {/* 3. Center Diagonal Ribbon Crossing Spine (Behind Top & Bottom Loops) */}
          <path
            d="M 35 45 L 35 58 Q 35 63 40 65 L 80 82 Q 85 84 85 78 L 85 65 Q 85 60 80 58 L 40 41 Q 35 39 35 45 Z"
            fill={`url(#${uid}-ribbonDiagonal)`}
          />

          {/* 4. Top Cyan-to-Blue Ribbon Loop (Overlaps Center Spine with Fold Shadow) */}
          <path
            d="M 35 44 Q 35 38 40 35 L 55 26 Q 60 23 65 26 L 81 35 Q 85 37 81 40 L 72 46 Q 69 48 66 46 L 60 42 L 49 49 L 68 57 L 55 64 L 39 57 Q 35 55 35 50 Z"
            fill={`url(#${uid}-ribbonBlue)`}
            filter={`url(#${uid}-foldShadow)`}
          />

          {/* 5. Bottom Amber-to-Gold Ribbon Loop (Overlaps Center Spine with Fold Shadow) */}
          <path
            d="M 85 76 Q 85 82 80 85 L 65 94 Q 60 97 55 94 L 39 85 Q 35 83 39 80 L 48 74 Q 51 72 54 74 L 60 78 L 71 71 L 52 63 L 65 56 L 81 63 Q 85 65 85 70 Z"
            fill={`url(#${uid}-ribbonGold)`}
            filter={`url(#${uid}-foldShadow)`}
          />

          {/* Glossy Edge Highlight on Upper Cyan Ridge */}
          <path
            d="M 39 38 L 57 27 Q 60 25.5 63 27 L 79 36"
            fill="none"
            stroke="#E0F2FE"
            strokeOpacity="0.9"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Glossy Edge Highlight on Lower Gold Ridge */}
          <path
            d="M 41 84 L 57 93 Q 60 94.5 63 93 L 81 82"
            fill="none"
            stroke="#FEF9C3"
            strokeOpacity="0.9"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* 4-Point Golden Sparkle Tucked Into Upper-Right Curve */}
          <path
            d="M 83 36 Q 83 44 91 44 Q 83 44 83 52 Q 83 44 75 44 Q 83 44 83 36 Z"
            fill="#FEF08A"
            filter={`url(#${uid}-sparkleGlow)`}
          />
        </g>
      </svg>
    </div>
  );
}
