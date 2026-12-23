/**
 * Two-joint inverse kinematics solver using the law of cosines.
 * Keeps elbow bending natural and prevents hyperextension.
 */
export function solveTwoBoneIK(shoulder, target, L1, L2, bendDir = 1) {
  const dx = target.x - shoulder.x;
  const dy = target.y - shoulder.y;
  const rawDist = Math.hypot(dx, dy);

  const minReach = Math.abs(L1 - L2) + 0.5;
  const maxReach = L1 + L2 - 0.5;
  const d = Math.max(minReach, Math.min(maxReach, rawDist || 0.5));

  const baseAngle = Math.atan2(dy, dx);
  const cosAngle1 = Math.max(
    -1,
    Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))
  );
  const angle1 = Math.acos(cosAngle1);
  const shoulderAngle = baseAngle + bendDir * angle1;

  const elbow = {
    x: shoulder.x + L1 * Math.cos(shoulderAngle),
    y: shoulder.y + L1 * Math.sin(shoulderAngle),
  };

  const handAngle = Math.atan2(target.y - elbow.y, target.x - elbow.x);
  const hand = {
    x: elbow.x + L2 * Math.cos(handAngle),
    y: elbow.y + L2 * Math.sin(handAngle),
  };

  return { shoulder, elbow, hand, shoulderAngle, handAngle };
}
