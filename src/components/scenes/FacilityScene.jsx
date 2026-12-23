import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function FacilityScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.4);

  const sweep = Math.sin(time * 1.8);
  const rightHandTarget = { x: 206 + sweep * 14, y: 248 };
  const leftHandTarget = { x: 192 + sweep * 10, y: 222 };
  const mopHeadX = 278 + sweep * 36;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Facility lobby cleaning scene with lift doors, wet floor sign, and floor cleaning"
      >
        {/* Lobby Wall & Polished Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Lift / Elevator Doors */}
        <rect x="210" y="75" width="220" height="270" fill="#25D366" stroke="#10233F" strokeWidth="2.5" />
        <rect x="224" y="90" width="94" height="255" fill="#FFFFFF" stroke="#10233F" strokeWidth="1.5" />
        <rect x="322" y="90" width="94" height="255" fill="#FFFFFF" stroke="#10233F" strokeWidth="1.5" />
        {/* Floor Indicator Above Lift */}
        <rect x="295" y="42" width="50" height="22" rx="2" fill="#10233F" />
        <circle cx="320" cy="53" r="4.5" fill="#25D366" />
        {/* Call Button Panel */}
        <rect x="444" y="190" width="16" height="34" rx="2" fill="#10233F" />
        <circle cx="452" cy="202" r="2.5" fill="#25D366" />
        <circle cx="452" cy="212" r="2.5" fill="#FFFFFF" />

        {/* Wet Floor A-Frame Sign */}
        <g transform="translate(505, 290)">
          <polygon points="0,55 18,0 32,0 50,55 40,55 25,12 10,55" fill="#25D366" stroke="#10233F" strokeWidth="1.8" />
          <polygon points="25,18 33,34 17,34" fill="#10233F" />
          <line x1="25" y1="23" x2="25" y2="29" stroke="#25D366" strokeWidth="1.8" />
        </g>

        {/* Cleaner Operating Lobby Floor Mop/Polisher */}
        <Cleaner
          x={168}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#45220F"
          torsoLean={7}
          stride={0.25}
          rightHandTarget={rightHandTarget}
          leftHandTarget={leftHandTarget}
          rightBend={1}
          renderRightTool={({ hand }) => {
            const topDx = hand.x - mopHeadX;
            const topDy = hand.y - 338;
            const poleTopX = hand.x + topDx * 0.35;
            const poleTopY = hand.y + topDy * 0.35;
            return (
              <g>
                {/* Pole anchored directly through actual IK hand to floor pad */}
                <line
                  x1={poleTopX}
                  y1={poleTopY}
                  x2={mopHeadX}
                  y2={338}
                  stroke="#10233F"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Flat floor cleaning pad flush on y=345 */}
                <rect
                  x={mopHeadX - 24}
                  y={336}
                  width="48"
                  height="9"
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
