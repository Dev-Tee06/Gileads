import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function FumigationScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.4);

  const wandBob = Math.sin(time * 2.5) * 6;
  const sprayPulse = (time * 1.8) % 1;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Fumigation scene with a cleaner in protective mask and gear spraying pests along a wall"
      >
        {/* Room Corner & Baseboard */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <rect x="0" y="328" width="640" height="17" fill="#25D366" stroke="#10233F" strokeWidth="1.5" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />
        <line x1="500" y1="0" x2="500" y2="328" stroke="#10233F" strokeWidth="1.5" opacity="0.25" />

        {/* Small Pests Near Baseboard */}
        {[455, 485, 515].map((px, idx) => (
          <g key={px} transform={`translate(${px + Math.sin(time * 4 + idx) * 2}, 338)`}>
            <ellipse cx="0" cy="0" rx="5.5" ry="3.2" fill="#10233F" />
            <line x1="-4" y1="-2" x2="-7" y2="-5" stroke="#10233F" strokeWidth="1" />
            <line x1="4" y1="-2" x2="7" y2="-5" stroke="#10233F" strokeWidth="1" />
            <line x1="-3" y1="2" x2="-5" y2="5" stroke="#10233F" strokeWidth="1" />
            <line x1="3" y1="2" x2="5" y2="5" stroke="#10233F" strokeWidth="1" />
          </g>
        ))}

        {/* Backpack Tank on Cleaner */}
        <rect x="196" y="210" width="22" height="44" rx="4" fill="#25D366" stroke="#10233F" strokeWidth="1.8" />
        <rect x="200" y="216" width="14" height="8" fill="#10233F" />

        {/* Cleaner with Protective Mask & Goggles */}
        <Cleaner
          x={235}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#5A3118"
          headgear="mask"
          torsoLean={7}
          stride={0.2}
          rightHandTarget={{ x: 288, y: 266 + wandBob }}
          leftHandTarget={{ x: 260, y: 245 }}
          rightBend={1}
          renderRightTool={({ hand }) => {
            const nozzleX = 415;
            const nozzleY = 326 + wandBob * 0.5;
            return (
              <g>
                {/* Hose from backpack to hand */}
                <path
                  d={`M 207 254 Q 230 288 ${hand.x} ${hand.y}`}
                  fill="none"
                  stroke="#10233F"
                  strokeWidth="2.5"
                />
                {/* Sprayer Wand reaching toward baseboard */}
                <line
                  x1={hand.x}
                  y1={hand.y}
                  x2={nozzleX}
                  y2={nozzleY}
                  stroke="#10233F"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx={nozzleX} cy={nozzleY} r="3.5" fill="#25D366" stroke="#10233F" strokeWidth="1.2" />

                {/* Targeted Spray Mist reaching the pests */}
                <polygon
                  points={`${nozzleX},${nozzleY} 495,314 505,343`}
                  fill="#25D366"
                  opacity={0.35 + sprayPulse * 0.2}
                />
                {[0.25, 0.5, 0.75, 0.95].map((p, i) => {
                  const mx = nozzleX + ((p + sprayPulse) % 1) * 78;
                  const my = nozzleY + ((p + sprayPulse) % 1) * (338 - nozzleY) + (i - 1.5) * 4;
                  return <circle key={i} cx={mx} cy={my} r="2.2" fill="#10233F" opacity="0.45" />;
                })}
              </g>
            );
          }}
        />
      </svg>
    </div>
  );
}
