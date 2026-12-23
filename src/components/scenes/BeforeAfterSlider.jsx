import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/**
 * Interactive Before-and-After SVG comparison slider.
 * Uses custom SVG illustrations (never stock or AI photos).
 */
export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative w-full aspect-[16/9] rounded border border-[#10233F] overflow-hidden shadow-luxury select-none bg-white">
        {/* AFTER: Clean Room (Full Background) */}
        <svg
          viewBox="0 0 800 450"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <rect width="800" height="390" fill="#FFFFFF" />
          <rect y="390" width="800" height="60" fill="#25D366" />
          <line x1="0" y1="390" x2="800" y2="390" stroke="#10233F" strokeWidth="2.5" />

          {/* Clean Window */}
          <rect x="280" y="55" width="240" height="150" fill="#25D366" stroke="#10233F" strokeWidth="2.5" />
          <line x1="400" y1="55" x2="400" y2="205" stroke="#10233F" strokeWidth="2" />
          {/* Sparkles */}
          <path d="M 320 95 L 324 85 L 328 95 L 338 99 L 328 103 L 324 113 L 320 103 L 310 99 Z" fill="#25D366" stroke="#10233F" strokeWidth="1" />
          <path d="M 470 135 L 473 128 L 476 135 L 483 138 L 476 141 L 473 148 L 470 141 L 463 138 Z" fill="#25D366" stroke="#10233F" strokeWidth="1" />

          {/* Clean Sofa */}
          <rect x="190" y="255" width="420" height="90" rx="8" fill="#25D366" stroke="#10233F" strokeWidth="2.5" />
          <rect x="190" y="315" width="420" height="35" fill="#FFFFFF" stroke="#10233F" strokeWidth="2.5" />
          <rect x="210" y="350" width="14" height="40" fill="#10233F" />
          <rect x="576" y="350" width="14" height="40" fill="#10233F" />

          {/* Clean Label */}
          <rect x="650" y="24" width="120" height="34" rx="4" fill="#25D366" stroke="#10233F" strokeWidth="1.5" />
          <text x="710" y="46" textAnchor="middle" fill="#10233F" fontSize="14" fontWeight="700">
            AFTER
          </text>
        </svg>

        {/* BEFORE: Dusty / Stained Room (Clipped by Slider) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full object-cover"
            aria-hidden="true"
          >
            <rect width="800" height="390" fill="#F2F2F2" />
            <rect y="390" width="800" height="60" fill="#E2E2E2" />
            <line x1="0" y1="390" x2="800" y2="390" stroke="#10233F" strokeWidth="2.5" />

            {/* Fogged/Dusty Window */}
            <rect x="280" y="55" width="240" height="150" fill="#D9D9D9" stroke="#10233F" strokeWidth="2.5" />
            <line x1="400" y1="55" x2="400" y2="205" stroke="#10233F" strokeWidth="2" />
            <line x1="295" y1="90" x2="365" y2="115" stroke="#10233F" strokeWidth="2" opacity="0.25" />
            <line x1="430" y1="150" x2="495" y2="135" stroke="#10233F" strokeWidth="2" opacity="0.25" />

            {/* Stained Sofa */}
            <rect x="190" y="255" width="420" height="90" rx="8" fill="#DCDCDC" stroke="#10233F" strokeWidth="2.5" />
            <rect x="190" y="315" width="420" height="35" fill="#E8E8E8" stroke="#10233F" strokeWidth="2.5" />
            <ellipse cx="300" cy="318" rx="34" ry="10" fill="#10233F" opacity="0.25" />
            <ellipse cx="470" cy="322" rx="42" ry="11" fill="#10233F" opacity="0.22" />
            <rect x="210" y="350" width="14" height="40" fill="#10233F" />
            <rect x="576" y="350" width="14" height="40" fill="#10233F" />

            {/* Floor Scuffs */}
            <ellipse cx="140" cy="415" rx="45" ry="7" fill="#10233F" opacity="0.18" />
            <ellipse cx="640" cy="422" rx="55" ry="8" fill="#10233F" opacity="0.18" />

            {/* Before Label */}
            <rect x="30" y="24" width="120" height="34" rx="4" fill="#10233F" />
            <text x="90" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
              BEFORE
            </text>
          </svg>
        </div>

        {/* Divider Handle */}
        <div
          className="absolute inset-y-0 w-1 bg-[#10233F] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#25D366] border-2 border-[#10233F] flex items-center justify-center shadow-luxury">
            <MoveHorizontal className="w-5 h-5 text-[#10233F]" />
          </div>
        </div>

        {/* Accessible Range Input */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and after cleaning comparison slider"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}
