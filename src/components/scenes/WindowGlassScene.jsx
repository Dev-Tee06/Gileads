import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function WindowGlassScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.35);

  // Squeegee sweeps left-to-right clearing fogged glass
  const sweepProgress = (Math.sin(time * 1.5) + 1) / 2; // 0..1
  const squeegeeX = 225 + sweepProgress * 140;
  const squeegeeY = 175 + Math.cos(time * 1.5) * 14;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Window and glass cleaning scene with a squeegee clearing fogged glass"
      >
        <defs>
          {/* Fogged region to the right of the squeegee blade */}
          <clipPath id="fogClip">
            <rect x={squeegeeX} y="54" width={480 - squeegeeX} height="232" />
          </clipPath>
        </defs>

        {/* Room Wall & Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Large Glass Window Frame */}
        <rect x="160" y="50" width="324" height="240" fill="#25D366" stroke="#10233F" strokeWidth="3" />
        {/* Clear Glass Reflection Streaks */}
        <line x1="185" y1="80" x2="215" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <line x1="198" y1="75" x2="225" y2="102" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

        {/* Fogged Glass Layer (gets cleared as squeegee moves right) */}
        <g clipPath="url(#fogClip)">
          <rect x="164" y="54" width="316" height="232" fill="#10233F" opacity="0.14" />
          {[280, 340, 410, 450].map((dx, i) => (
            <circle key={dx} cx={dx} cy={100 + i * 38} r="4" fill="#FFFFFF" opacity="0.65" />
          ))}
        </g>

        {/* Window Sill */}
        <rect x="150" y="290" width="344" height="10" fill="#10233F" />

        {/* Cleaner: Holding Squeegee on Glass */}
        <Cleaner
          x={185}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#4E2914"
          torsoLean={5}
          rightHandTarget={{ x: squeegeeX - 4, y: squeegeeY + 26 }}
          leftHandTarget={{ x: 170, y: 235 }}
          rightBend={1}
          renderRightTool={({ hand }) => (
            <g>
              {/* Squeegee Handle */}
              <line
                x1={hand.x}
                y1={hand.y}
                x2={squeegeeX}
                y2={squeegeeY}
                stroke="#10233F"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Squeegee T-Bar & Lime Rubber Blade flush on glass */}
              <rect
                x={squeegeeX - 3}
                y={squeegeeY - 26}
                width="6"
                height="52"
                rx="1.5"
                fill="#25D366"
                stroke="#10233F"
                strokeWidth="1.5"
              />
            </g>
          )}
        />
      </svg>
    </div>
  );
}
