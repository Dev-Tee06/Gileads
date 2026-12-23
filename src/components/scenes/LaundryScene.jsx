import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function LaundryScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.35);

  const ironX = 225 + Math.sin(time * 2.1) * 38;
  const drumAngle = (time * 220) % 360;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Laundry scene with a cleaner ironing on an ironing board beside spinning washing machines"
      >
        {/* Wall & Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Two Spinning Washing Machines */}
        {[390, 500].map((wx, idx) => (
          <g key={wx} transform={`translate(${wx}, 215)`}>
            <rect x="0" y="0" width="96" height="130" rx="4" fill="#25D366" stroke="#10233F" strokeWidth="2" />
            <rect x="10" y="10" width="76" height="14" rx="2" fill="#10233F" />
            <circle cx="22" cy="17" r="3" fill="#25D366" />
            <circle cx="34" cy="17" r="3" fill="#FFFFFF" />
            {/* Spinning Drum */}
            <circle cx="48" cy="76" r="30" fill="#FFFFFF" stroke="#10233F" strokeWidth="3" />
            <g transform={`translate(48, 76) rotate(${drumAngle * (idx === 0 ? 1 : -1.15)})`}>
              <path d="M -20 0 Q 0 -16 20 0 Q 0 16 -20 0 Z" fill="#25D366" opacity="0.7" />
              <circle cx="-10" cy="-6" r="4" fill="#10233F" opacity="0.25" />
              <circle cx="10" cy="6" r="5" fill="#10233F" opacity="0.2" />
            </g>
          </g>
        ))}

        {/* Ironing Board */}
        <g>
          <line x1="165" y1="262" x2="295" y2="345" stroke="#10233F" strokeWidth="4" />
          <line x1="295" y1="262" x2="165" y2="345" stroke="#10233F" strokeWidth="4" />
          <rect x="145" y="252" width="175" height="12" rx="6" fill="#10233F" />
          {/* Garment laid flat on ironing board */}
          <rect x="175" y="246" width="115" height="6" rx="2" fill="#25D366" stroke="#10233F" strokeWidth="1" />
        </g>

        {/* Cleaner Ironing */}
        <Cleaner
          x={145}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#5A3118"
          torsoLean={5}
          rightHandTarget={{ x: ironX, y: 232 }}
          leftHandTarget={{ x: 182, y: 244 }}
          rightBend={1}
          renderRightTool={({ hand }) => (
            <g>
              {/* Steam Iron resting flush on garment at y=246 */}
              <path
                d={`M ${hand.x - 14} 246 L ${hand.x + 18} 246 L ${hand.x + 8} 233 L ${hand.x - 12} 233 Z`}
                fill="#10233F"
              />
              <path
                d={`M ${hand.x - 10} 233 L ${hand.x - 8} 226 L ${hand.x + 4} 226 L ${hand.x + 6} 233`}
                fill="none"
                stroke="#25D366"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}
        />
      </svg>
    </div>
  );
}
