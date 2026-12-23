import Cleaner from '../Cleaner';
import { useSceneAnimation } from '../../hooks/useSceneAnimation';

export default function IndustrialScene({ className = '' }) {
  const { containerRef, time } = useSceneAnimation(0.4);

  const gearAngle = (time * 45) % 360;
  const scrubY = 205 + Math.sin(time * 2.5) * 28;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto block bg-[#FFFFFF] rounded border border-[#10233F]"
        role="img"
        aria-label="Industrial factory cleaning scene with conveyor, rotating gears, and tank cleaning"
      >
        {/* Factory Wall & Floor */}
        <rect x="0" y="0" width="640" height="345" fill="#FFFFFF" />
        <rect x="0" y="345" width="640" height="35" fill="#25D366" />
        <line x1="0" y1="345" x2="640" y2="345" stroke="#10233F" strokeWidth="2" />

        {/* Rotating Gears */}
        {[
          { cx: 105, cy: 115, r: 28, dir: 1 },
          { cx: 158, cy: 142, r: 20, dir: -1.4 },
        ].map((g, idx) => (
          <g key={idx} transform={`translate(${g.cx}, ${g.cy}) rotate(${gearAngle * g.dir})`}>
            <circle cx="0" cy="0" r={g.r} fill="#25D366" stroke="#10233F" strokeWidth="2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <rect
                key={a}
                x="-4"
                y={-g.r - 5}
                width="8"
                height="8"
                fill="#10233F"
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="0" r="8" fill="#25D366" stroke="#10233F" strokeWidth="1.5" />
          </g>
        ))}

        {/* Conveyor Belt */}
        <g>
          <rect x="45" y="255" width="210" height="18" rx="9" fill="#10233F" />
          {[65, 105, 145, 185, 225].map((rx) => (
            <circle key={rx} cx={rx} cy="264" r="5" fill="#25D366" />
          ))}
          <rect x="75" y="273" width="10" height="72" fill="#10233F" />
          <rect x="215" y="273" width="10" height="72" fill="#10233F" />
        </g>

        {/* Large Industrial Tank */}
        <g>
          <rect x="405" y="100" width="165" height="215" rx="18" fill="#25D366" stroke="#10233F" strokeWidth="2.5" />
          <rect x="405" y="160" width="165" height="22" fill="#25D366" stroke="#10233F" strokeWidth="1.5" />
          <rect x="425" y="315" width="14" height="30" fill="#10233F" />
          <rect x="535" y="315" width="14" height="30" fill="#10233F" />
          {/* Pressure Gauge */}
          <circle cx="488" cy="132" r="14" fill="#FFFFFF" stroke="#10233F" strokeWidth="1.5" />
          <line x1="488" y1="132" x2="495" y2="124" stroke="#10233F" strokeWidth="1.8" />
        </g>

        {/* Cleaner Scrubbing Industrial Tank */}
        <Cleaner
          x={325}
          y={345}
          scale={0.98}
          facing="right"
          skinTone="#63361B"
          headgear="hardhat"
          torsoLean={5}
          rightHandTarget={{ x: 372, y: scrubY + 12 }}
          leftHandTarget={{ x: 348, y: 235 }}
          rightBend={1}
          renderRightTool={({ hand }) => (
            <g>
              {/* Short handle to brush touching tank wall at x=405 */}
              <line
                x1={hand.x}
                y1={hand.y}
                x2={398}
                y2={scrubY}
                stroke="#10233F"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Brush head flush against tank wall x=405 */}
              <rect
                x={397}
                y={scrubY - 16}
                width="8"
                height="32"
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
