import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function UpholsteryScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.2);

  // Brush sweeps back and forth across sofa cushions while stains fade
  const cycle = (time * 0.4) % 1;
  const brushX = 248 + Math.sin(time * 3.0) * 44;
  const stainOpacity = Math.max(0.06, 0.85 - cycle * 0.82);

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Upholstery cleaning scene with a cleaner brushing a sofa and stains fading"
      >
        {/* Room Background & Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Wall Frame */}
        <rect x="240" y="45" width="160" height="90" fill="#25D366" stroke="#10233F" strokeWidth="1.5" />
        <line x1="265" y1="90" x2="375" y2="90" stroke="#10233F" strokeWidth="1.5" />

        {/* 3-Seater Sofa */}
        <g>
          {/* Backrest */}
          <rect x="190" y="195" width="240" height="72" rx="8" fill="#25D366" stroke="#10233F" strokeWidth="2" />
          {/* Seat Cushions */}
          <rect x="190" y="256" width="80" height="34" rx="4" fill="#FFFFFF" stroke="#10233F" strokeWidth="2" />
          <rect x="270" y="256" width="80" height="34" rx="4" fill="#FFFFFF" stroke="#10233F" strokeWidth="2" />
          <rect x="350" y="256" width="80" height="34" rx="4" fill="#FFFFFF" stroke="#10233F" strokeWidth="2" />
          {/* Armrests */}
          <rect x="172" y="228" width="24" height="75" rx="5" fill="#10233F" />
          <rect x="424" y="228" width="24" height="75" rx="5" fill="#10233F" />
          {/* Base & Legs */}
          <rect x="190" y="290" width="240" height="22" fill="#10233F" />
          <rect x="196" y="312" width="10" height="33" fill="#10233F" />
          <rect x="414" y="312" width="10" height="33" fill="#10233F" />

          {/* Fading Stains on Cushions */}
          <ellipse cx="235" cy="256" rx="16" ry="5" fill="#10233F" opacity={stainOpacity} />
          <ellipse cx="288" cy="256" rx="14" ry="4.5" fill="#10233F" opacity={stainOpacity * 0.85} />
        </g>

        {/* Side Armchair */}
        <g>
          <rect x="485" y="222" width="90" height="52" rx="6" fill="#25D366" stroke="#10233F" strokeWidth="2" />
          <rect x="485" y="266" width="90" height="26" rx="4" fill="#FFFFFF" stroke="#10233F" strokeWidth="2" />
          <rect x="475" y="242" width="16" height="58" rx="4" fill="#10233F" />
          <rect x="569" y="242" width="16" height="58" rx="4" fill="#10233F" />
          <rect x="492" y="292" width="8" height="53" fill="#10233F" />
          <rect x="560" y="292" width="8" height="53" fill="#10233F" />
        </g>

        {/* Cleaner: Brushing the Sofa */}
        <Cleaner
          x={132}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#5A3118"
          torsoLean={10}
          stride={0.25}
          rightHandTarget={{ x: brushX, y: 245 }}
          leftHandTarget={{ x: 168, y: 230 }}
          rightBend={1}
          renderRightTool={({ hand }) => (
            <g>
              {/* Upholstery brush touching sofa cushion top y=256 */}
              <rect
                x={hand.x - 16}
                y={245}
                width="32"
                height="7"
                rx="2"
                fill="#10233F"
              />
              <rect
                x={hand.x - 15}
                y={252}
                width="30"
                height="5"
                fill="#25D366"
                stroke="#10233F"
                strokeWidth="1"
              />
            </g>
          )}
        />
      </svg>
    </div>
  );
}
