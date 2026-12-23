import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function PostConstructionScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.4);

  const sweep = Math.sin(time * 2.0);
  const broomHeadX = 372 + sweep * 26;
  const sweepHandRight = { x: 324 + sweep * 12, y: 248 };
  const sweepHandLeft = { x: 310 + sweep * 10, y: 222 };
  const beamY = 205 + Math.sin(time * 2.3) * 18;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Post-construction cleaning scene with scaffolding, crane, rubble, and cleaners in hard hats"
      >
        {/* Background Sky/Site */}
        <rect x="0" y="0" width="640" height="345" fill="#25D366" />
        <rect x="0" y="345" width="640" height="35" fill="#FFFFFF" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Distant Tower Crane */}
        <g opacity="0.28">
          <rect x="495" y="45" width="12" height="300" fill="#10233F" />
          <rect x="360" y="55" width="210" height="10" fill="#10233F" />
          <line x1="501" y1="32" x2="375" y2="55" stroke="#10233F" strokeWidth="2" />
          <line x1="501" y1="32" x2="565" y2="55" stroke="#10233F" strokeWidth="2" />
          <line x1="410" y1="65" x2="410" y2="120" stroke="#10233F" strokeWidth="2" />
        </g>

        {/* Scaffolding on Left */}
        <g>
          <line x1="55" y1="65" x2="55" y2="345" stroke="#10233F" strokeWidth="4" />
          <line x1="185" y1="65" x2="185" y2="345" stroke="#10233F" strokeWidth="4" />
          <rect x="45" y="130" width="150" height="8" fill="#10233F" />
          <rect x="45" y="225" width="150" height="8" fill="#10233F" />
          <line x1="55" y1="138" x2="185" y2="225" stroke="#10233F" strokeWidth="2" />
          <line x1="185" y1="138" x2="55" y2="225" stroke="#10233F" strokeWidth="2" />
        </g>

        {/* Rubble & Dust Pile on Right */}
        <g>
          <path
            d="M 410 345 L 435 316 L 468 308 L 510 318 L 548 345 Z"
            fill="#10233F"
            opacity="0.16"
          />
          <polygon points="435,345 452,326 472,345" fill="#10233F" opacity="0.28" />
          <polygon points="480,345 498,320 520,345" fill="#10233F" opacity="0.22" />
          <rect x="462" y="333" width="16" height="12" fill="#25D366" stroke="#10233F" strokeWidth="1.2" />
        </g>

        {/* Cleaner 1: Wiping Scaffolding Frame in Hard Hat */}
        <Cleaner
          x={132}
          y={345}
          scale={0.95}
          facing="left"
          skinTone="#4B2612"
          headgear="hardhat"
          torsoLean={5}
          rightHandTarget={{ x: 64, y: beamY }}
          leftHandTarget={{ x: 112, y: 245 }}
          rightBend={-1}
          renderRightTool={({ hand }) => (
            <rect
              x={55}
              y={hand.y - 10}
              width="14"
              height="20"
              rx="2"
              fill="#25D366"
              stroke="#10233F"
              strokeWidth="1.4"
            />
          )}
        />

        {/* Cleaner 2: Sweeping Rubble Dust on Floor in Hard Hat */}
        <Cleaner
          x={285}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#63361B"
          headgear="hardhat"
          torsoLean={8}
          stride={0.25}
          rightHandTarget={sweepHandRight}
          leftHandTarget={sweepHandLeft}
          rightBend={1}
          renderRightTool={({ hand }) => {
            const poleTopX = hand.x + (hand.x - broomHeadX) * 0.35;
            const poleTopY = hand.y + (hand.y - 338) * 0.35;
            return (
              <g>
                {/* Broom pole anchored through actual IK hand to floor */}
                <line
                  x1={poleTopX}
                  y1={poleTopY}
                  x2={broomHeadX}
                  y2={338}
                  stroke="#10233F"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Broom head touching floor y=345 */}
                <rect
                  x={broomHeadX - 18}
                  y={334}
                  width="38"
                  height="11"
                  rx="1.5"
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
