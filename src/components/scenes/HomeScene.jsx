import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function HomeScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.4);

  // Cleaner 1 wipes countertop at y = 248
  const wipeX = 195 + Math.sin(time * 2.4) * 34;
  const wipeTarget = { x: wipeX, y: 245 };

  // Cleaner 2 mops floor at y = 345
  const mopSweep = Math.sin(time * 1.8);
  const mopHeadX = 372 + mopSweep * 32;
  const mopHandRight = { x: 438 + mopSweep * 12, y: 248 + Math.cos(time * 1.8) * 3 };
  const mopHandLeft = { x: 452 + mopSweep * 10, y: 222 + Math.cos(time * 1.8) * 3 };

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#25D366] rounded border border-[#10233F]"
        role="img"
        aria-label="Two Gileads cleaners inside a home wiping the kitchen counter and mopping the floor"
      >
        {/* Room Wall & Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Floor tile perspective lines */}
        {[120, 220, 320, 420, 520].map((lx) => (
          <line key={lx} x1={lx} y1="345" x2={lx - 15} y2="380" stroke="#10233F" strokeWidth="1" opacity="0.2" />
        ))}

        {/* Living/Kitchen Window */}
        <rect x="260" y="42" width="160" height="118" fill="#25D366" stroke="#10233F" strokeWidth="2" />
        <line x1="340" y1="42" x2="340" y2="160" stroke="#10233F" strokeWidth="1.5" />
        <line x1="260" y1="101" x2="420" y2="101" stroke="#10233F" strokeWidth="1.5" />

        {/* Framed Wall Art */}
        <rect x="92" y="64" width="68" height="84" fill="#FFFFFF" stroke="#10233F" strokeWidth="1.5" />
        <circle cx="126" cy="106" r="18" fill="#25D366" stroke="#10233F" strokeWidth="1.2" />

        {/* Kitchen Countertop */}
        <rect x="65" y="250" width="210" height="95" fill="#25D366" stroke="#10233F" strokeWidth="2" />
        <rect x="58" y="246" width="224" height="10" fill="#10233F" />
        <line x1="170" y1="256" x2="170" y2="345" stroke="#10233F" strokeWidth="1.5" />
        {/* Clean shine streaks on counter */}
        <line x1={wipeX - 18} y1="243" x2={wipeX + 18} y2="243" stroke="#25D366" strokeWidth="2.5" strokeLinecap="round" />

        {/* Potted Plant on Right */}
        <rect x="555" y="295" width="36" height="50" fill="#10233F" rx="2" />
        <path d="M 573 295 Q 555 255 545 270 Q 565 280 573 295 Z" fill="#25D366" stroke="#10233F" strokeWidth="1.2" />
        <path d="M 573 295 Q 573 245 578 262 Q 582 280 573 295 Z" fill="#25D366" stroke="#10233F" strokeWidth="1.2" />
        <path d="M 573 295 Q 595 258 602 273 Q 585 283 573 295 Z" fill="#25D366" stroke="#10233F" strokeWidth="1.2" />

        {/* Cleaner 1: Wiping Countertop */}
        <Cleaner
          x={128}
          y={345}
          scale={0.95}
          facing="right"
          skinTone="#5A3118"
          torsoLean={6}
          rightHandTarget={wipeTarget}
          leftHandTarget={{ x: 158, y: 244 }}
          rightBend={1}
          renderRightTool={({ hand }) => (
            <g>
              {/* Microfiber cloth touching counter top at y=246 */}
              <rect
                x={hand.x - 13}
                y={239}
                width="26"
                height="7"
                rx="2"
                fill="#25D366"
                stroke="#10233F"
                strokeWidth="1.4"
              />
            </g>
          )}
        />

        {/* Cleaner 2: Mopping Floor */}
        <Cleaner
          x={478}
          y={345}
          scale={0.98}
          facing="left"
          skinTone="#45220F"
          torsoLean={8}
          stride={0.3}
          rightHandTarget={mopHandRight}
          leftHandTarget={mopHandLeft}
          rightBend={-1}
          leftBend={-1}
          renderRightTool={({ hand }) => {
            const poleTopX = hand.x + (hand.x - mopHeadX) * 0.35;
            const poleTopY = hand.y + (hand.y - 340) * 0.35;
            return (
              <g>
                {/* Mop handle extending through actual IK hand to floor */}
                <line
                  x1={poleTopX}
                  y1={poleTopY}
                  x2={mopHeadX}
                  y2={340}
                  stroke="#10233F"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Mop head flush on floor y=345 */}
                <rect
                  x={mopHeadX - 20}
                  y={337}
                  width="40"
                  height="8"
                  rx="2"
                  fill="#25D366"
                  stroke="#10233F"
                  strokeWidth="1.5"
                />
              </g>
            );
          }}
        />
      </svg>
    </div>
  );
}
