import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function OfficeScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.5);

  const deskWipeX = 215 + Math.sin(time * 2.2) * 32;
  const windowWipeY = 160 + Math.cos(time * 1.9) * 24;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Office cleaning scene with desks, dual monitors, and a Lagos city window"
      >
        {/* Office Wall & Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* City Window */}
        <rect x="340" y="38" width="265" height="190" fill="#25D366" stroke="#10233F" strokeWidth="2" />
        {/* Lagos Skyline Silhouettes */}
        <rect x="360" y="130" width="38" height="98" fill="#10233F" opacity="0.14" />
        <rect x="408" y="96" width="46" height="132" fill="#10233F" opacity="0.18" />
        <rect x="466" y="116" width="34" height="112" fill="#10233F" opacity="0.12" />
        <rect x="510" y="80" width="52" height="148" fill="#10233F" opacity="0.2" />
        <rect x="570" y="142" width="25" height="86" fill="#10233F" opacity="0.14" />
        <line x1="472" y1="38" x2="472" y2="228" stroke="#10233F" strokeWidth="1.5" />

        {/* Office Desk */}
        <rect x="75" y="248" width="255" height="10" fill="#10233F" />
        <rect x="92" y="258" width="12" height="87" fill="#10233F" />
        <rect x="302" y="258" width="12" height="87" fill="#10233F" />

        {/* Dual Monitors */}
        <rect x="115" y="182" width="76" height="48" rx="2" fill="#10233F" />
        <rect x="120" y="187" width="66" height="38" fill="#25D366" />
        <rect x="148" y="230" width="10" height="18" fill="#10233F" />

        <rect x="210" y="182" width="76" height="48" rx="2" fill="#10233F" />
        <rect x="215" y="187" width="66" height="38" fill="#25D366" opacity="0.45" />
        <rect x="243" y="230" width="10" height="18" fill="#10233F" />

        {/* Cleaner 1: Wiping Office Desk */}
        <Cleaner
          x={140}
          y={345}
          scale={0.96}
          facing="right"
          skinTone="#5A3118"
          torsoLean={5}
          rightHandTarget={{ x: deskWipeX, y: 245 }}
          leftHandTarget={{ x: 170, y: 245 }}
          rightBend={1}
          renderRightTool={({ hand }) => (
            <rect
              x={hand.x - 13}
              y={241}
              width="26"
              height="7"
              rx="2"
              fill="#25D366"
              stroke="#10233F"
              strokeWidth="1.4"
            />
          )}
        />

        {/* Cleaner 2: Cleaning City Window */}
        <Cleaner
          x={495}
          y={345}
          scale={0.96}
          facing="left"
          skinTone="#6D3B1D"
          torsoLean={4}
          rightHandTarget={{ x: 445, y: windowWipeY }}
          leftHandTarget={{ x: 515, y: 248 }}
          rightBend={-1}
          renderRightTool={({ hand }) => (
            <g>
              {/* Glass cloth touching window pane */}
              <rect
                x={hand.x - 10}
                y={hand.y - 12}
                width="20"
                height="24"
                rx="3"
                fill="#25D366"
                stroke="#10233F"
                strokeWidth="1.4"
              />
            </g>
          )}
        />
      </svg>
    </div>
  );
}
