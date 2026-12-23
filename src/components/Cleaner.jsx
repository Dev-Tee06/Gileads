import { solveTwoBoneIK } from '../utils/ik';

/**
 * Reusable adult SVG Cleaner component with realistic proportions,
 * Black Nigerian skin tones, lime (#25D366) uniform shirt, black (#10233F) apron & cap,
 * and two-joint inverse kinematics for both arms.
 *
 * Coordinate convention:
 * - (x, y) is the ground contact point between the cleaner's shoes in scene coordinates.
 * - rightHandTarget & leftHandTarget are in scene coordinates so tools lock onto surfaces.
 */
export default function Cleaner({
  x = 0,
  y = 0,
  scale = 1,
  facing = 'right', // 'right' | 'left'
  skinTone = '#5A3118',
  skinHighlight = '#754426',
  headgear = 'cap', // 'cap' | 'hardhat' | 'mask'
  torsoLean = 0, // degrees
  stride = 0, // -1 to 1 subtle stance offset
  rightHandTarget, // { x, y } in scene space
  leftHandTarget, // { x, y } in scene space
  rightBend = 1,
  leftBend = -1,
  renderRightTool,
  renderLeftTool,
}) {
  const dir = facing === 'left' ? -1 : 1;

  // Convert scene coordinates to character-local coordinates (feet at 0,0)
  const toLocal = (pt) => {
    if (!pt) return null;
    return {
      x: ((pt.x - x) / scale) * dir,
      y: (pt.y - y) / scale,
    };
  };

  // Convert character-local coordinates back to scene coordinates
  const toWorld = (pt) => ({
    x: x + pt.x * dir * scale,
    y: y + pt.y * scale,
  });

  // Adult proportions (~178 units tall)
  const hipY = -88;
  const shoulderY = -142;
  const headY = -164;
  const leanRad = (torsoLean * Math.PI) / 180;
  const shoulderOffsetX = Math.sin(leanRad) * 44;

  const frontShoulder = { x: 6 + shoulderOffsetX, y: shoulderY };
  const backShoulder = { x: -8 + shoulderOffsetX, y: shoulderY + 2 };

  const upperArmLen = 30;
  const forearmLen = 28;

  const defaultRightLocal = { x: 28, y: -102 };
  const defaultLeftLocal = { x: -16, y: -98 };

  const rightTargetLocal = toLocal(rightHandTarget) || defaultRightLocal;
  const leftTargetLocal = toLocal(leftHandTarget) || defaultLeftLocal;

  const rightIK = solveTwoBoneIK(
    frontShoulder,
    rightTargetLocal,
    upperArmLen,
    forearmLen,
    rightBend
  );
  const leftIK = solveTwoBoneIK(
    backShoulder,
    leftTargetLocal,
    upperArmLen,
    forearmLen,
    leftBend
  );

  const rightHandWorld = toWorld(rightIK.hand);
  const rightElbowWorld = toWorld(rightIK.elbow);
  const leftHandWorld = toWorld(leftIK.hand);
  const leftElbowWorld = toWorld(leftIK.elbow);

  // Leg positions grounded at y = 0
  const backFootX = -10 - stride * 8;
  const frontFootX = 11 + stride * 8;

  return (
    <g>
      <g transform={`translate(${x}, ${y}) scale(${dir * scale}, ${scale})`}>
        {/* Subtle ground shadow */}
        <ellipse cx="0" cy="0" rx="22" ry="4.5" fill="#10233F" opacity="0.16" />

        {/* Back Arm (Left) */}
        <g>
          {/* Upper arm + lime sleeve */}
          <line
            x1={leftIK.shoulder.x}
            y1={leftIK.shoulder.y}
            x2={leftIK.elbow.x}
            y2={leftIK.elbow.y}
            stroke={skinTone}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <line
            x1={leftIK.shoulder.x}
            y1={leftIK.shoulder.y}
            x2={
              leftIK.shoulder.x +
              (leftIK.elbow.x - leftIK.shoulder.x) * 0.58
            }
            y2={
              leftIK.shoulder.y +
              (leftIK.elbow.y - leftIK.shoulder.y) * 0.58
            }
            stroke="#25D366"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Forearm */}
          <line
            x1={leftIK.elbow.x}
            y1={leftIK.elbow.y}
            x2={leftIK.hand.x}
            y2={leftIK.hand.y}
            stroke={skinTone}
            strokeWidth="7.2"
            strokeLinecap="round"
          />
          <circle cx={leftIK.hand.x} cy={leftIK.hand.y} r="4.5" fill={skinTone} />
        </g>

        {/* Back Leg */}
        <path
          d={`M -6 ${hipY} L ${backFootX - 2} -44 L ${backFootX} -5`}
          stroke="#1B1B1B"
          strokeWidth="13.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Back Shoe */}
        <path
          d={`M ${backFootX - 7} -6 L ${backFootX + 10} -6 Q ${backFootX + 13} -2 ${backFootX + 11} 0 L ${backFootX - 7} 0 Z`}
          fill="#10233F"
        />

        {/* Front Leg */}
        <path
          d={`M 5 ${hipY} L ${frontFootX + 1} -44 L ${frontFootX} -5`}
          stroke="#10233F"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Front Shoe */}
        <path
          d={`M ${frontFootX - 7} -6 L ${frontFootX + 11} -6 Q ${frontFootX + 14} -2 ${frontFootX + 12} 0 L ${frontFootX - 7} 0 Z`}
          fill="#10233F"
        />

        {/* Torso (Lime Uniform Shirt) */}
        <path
          d={`M ${-13 + shoulderOffsetX * 0.6} ${shoulderY - 2}
              Q ${shoulderOffsetX} ${shoulderY - 6} ${14 + shoulderOffsetX * 0.8} ${shoulderY}
              L 13 ${hipY + 4}
              L -12 ${hipY + 4} Z`}
          fill="#25D366"
          stroke="#10233F"
          strokeWidth="1.6"
        />

        {/* Black Apron */}
        <path
          d={`M ${-9 + shoulderOffsetX * 0.4} ${shoulderY + 12}
              L ${11 + shoulderOffsetX * 0.4} ${shoulderY + 12}
              L 13.5 ${hipY + 26}
              L -12.5 ${hipY + 26} Z`}
          fill="#10233F"
        />
        {/* Apron Neck Strap & Pocket */}
        <path
          d={`M ${-6 + shoulderOffsetX * 0.5} ${shoulderY + 12} L ${-4 + shoulderOffsetX * 0.7} ${shoulderY - 2}
              M ${8 + shoulderOffsetX * 0.5} ${shoulderY + 12} L ${6 + shoulderOffsetX * 0.7} ${shoulderY - 2}`}
          stroke="#10233F"
          strokeWidth="2.2"
          fill="none"
        />
        <rect
          x="-5"
          y={hipY - 12}
          width="11"
          height="10"
          rx="1.5"
          fill="#10233F"
          stroke="#25D366"
          strokeWidth="1"
        />

        {/* Neck */}
        <rect
          x={-4 + shoulderOffsetX * 0.85}
          y={shoulderY - 12}
          width="8.5"
          height="13"
          rx="3"
          fill={skinTone}
        />

        {/* Head */}
        <g transform={`translate(${shoulderOffsetX * 0.9}, ${headY})`}>
          <ellipse cx="1" cy="0" rx="11.5" ry="13.5" fill={skinTone} />
          {/* Warm skin highlight */}
          <ellipse cx="4" cy="-2" rx="5.5" ry="7" fill={skinHighlight} opacity="0.45" />
          {/* Ear */}
          <ellipse cx="-9.5" cy="1" rx="2.2" ry="3.5" fill={skinTone} />
          {/* Eye & Brow */}
          <circle cx="6.5" cy="-1.5" r="1.4" fill="#10233F" />
          <path d="M 4 -4.5 Q 6.8 -5.5 9 -4.2" stroke="#10233F" strokeWidth="1.2" fill="none" />

          {/* Protective Mask (Fumigation / Industrial) */}
          {headgear === 'mask' ? (
            <g>
              {/* Goggles */}
              <rect x="2" y="-5" width="9.5" height="5.5" rx="2" fill="#25D366" stroke="#10233F" strokeWidth="1.4" />
              <line x1="-10" y1="-2.5" x2="2" y2="-2.5" stroke="#10233F" strokeWidth="1.8" />
              {/* Respirator */}
              <path d="M 1 2.5 L 12 2.5 L 10.5 11.5 L 1 11 Z" fill="#10233F" stroke="#25D366" strokeWidth="1" />
              <circle cx="7.5" cy="7" r="2.6" fill="#25D366" />
              {/* Black Cap */}
              <path d="M -11 -5 Q -2 -17 12 -6 Z" fill="#10233F" />
              <path d="M 4 -7 L 19 -5.5 Q 16 -3.5 5 -4.5 Z" fill="#10233F" />
            </g>
          ) : headgear === 'hardhat' ? (
            <g>
              <path d="M 3 5.5 Q 6.5 7 9.5 5.2" stroke="#10233F" strokeWidth="1.2" fill="none" />
              {/* Hard Hat */}
              <path d="M -12 -4 Q -1 -20 13 -4 Z" fill="#25D366" stroke="#10233F" strokeWidth="1.6" />
              <path d="M -13 -4 L 18 -3.5 L 17 -1 L -13 -1.5 Z" fill="#10233F" />
            </g>
          ) : (
            <g>
              {/* Friendly subtle smile */}
              <path d="M 3.5 5.5 Q 6.5 7.2 9.5 5.2" stroke="#10233F" strokeWidth="1.2" fill="none" />
              {/* Black Cap */}
              <path d="M -11 -5 Q -2 -17 12 -6 Z" fill="#10233F" />
              <path d="M 4 -7 L 20 -5.2 Q 17 -3 5 -4.5 Z" fill="#10233F" />
            </g>
          )}
        </g>

        {/* Front Arm (Right) */}
        <g>
          <line
            x1={rightIK.shoulder.x}
            y1={rightIK.shoulder.y}
            x2={rightIK.elbow.x}
            y2={rightIK.elbow.y}
            stroke={skinTone}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <line
            x1={rightIK.shoulder.x}
            y1={rightIK.shoulder.y}
            x2={
              rightIK.shoulder.x +
              (rightIK.elbow.x - rightIK.shoulder.x) * 0.58
            }
            y2={
              rightIK.shoulder.y +
              (rightIK.elbow.y - rightIK.shoulder.y) * 0.58
            }
            stroke="#25D366"
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <line
            x1={rightIK.elbow.x}
            y1={rightIK.elbow.y}
            x2={rightIK.hand.x}
            y2={rightIK.hand.y}
            stroke={skinTone}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx={rightIK.hand.x} cy={rightIK.hand.y} r="4.8" fill={skinTone} />
        </g>
      </g>

      {/* Tools rendered in world/scene coordinates anchored directly to IK hands */}
      {renderLeftTool &&
        renderLeftTool({
          hand: leftHandWorld,
          elbow: leftElbowWorld,
          angle: leftIK.handAngle,
        })}
      {renderRightTool &&
        renderRightTool({
          hand: rightHandWorld,
          elbow: rightElbowWorld,
          angle: rightIK.handAngle,
        })}
    </g>
  );
}
