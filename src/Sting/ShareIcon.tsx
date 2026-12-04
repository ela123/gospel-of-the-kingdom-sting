import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface ShareIconProps {
  startFrame: number;
  goldBright: string;
  gold: string;
  goldDeep: string;
  size?: number;
}

export const ShareIcon: React.FC<ShareIconProps> = ({
  startFrame,
  goldBright,
  gold,
  goldDeep,
  size = 34,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  // Arrow launches up/right (frames 6->14) then returns (14->22)
  const launch = interpolate(localFrame, [6, 14, 22], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const tx = launch * 10;
  const ty = -launch * 10;
  const gradId = 'shareGoldGrad';

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Short gold trail */}
      {launch > 0.05 && (
        <div
          style={{
            position: 'absolute',
            width: 14 * launch,
            height: 2.5,
            background: `linear-gradient(90deg, transparent, ${goldBright})`,
            transform: `translate(${tx - 8}px, ${ty + 8}px) rotate(-45deg)`,
            opacity: launch * 0.85,
            borderRadius: 2,
          }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={{ transform: `translate(${tx}px, ${ty}px)` }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={goldBright} />
            <stop offset="50%" stopColor={gold} />
            <stop offset="100%" stopColor={goldDeep} />
          </linearGradient>
        </defs>
        <path
          d="M22 2L11 13"
          stroke={`url(#${gradId})`}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 2L15 22L11 13L2 9L22 2Z"
          fill={`url(#${gradId})`}
          stroke={`url(#${gradId})`}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
