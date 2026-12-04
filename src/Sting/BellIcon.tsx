import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface BellIconProps {
  ringStartFrame: number;
  goldBright: string;
  gold: string;
  goldDeep: string;
  size?: number;
}

export const BellIcon: React.FC<BellIconProps> = ({
  ringStartFrame,
  goldBright,
  gold,
  goldDeep,
  size = 34,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - ringStartFrame);

  // Damped sine wiggle for bell ring
  const decay = Math.exp(-localFrame * 0.14);
  const wiggle = localFrame > 0 ? Math.sin(localFrame * 1.25) * 18 * decay : 0;

  // 3 tiny ring arcs
  const arcOpacity = interpolate(localFrame, [1, 5, 18], [0, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const gradId = 'bellGoldGrad';

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={{
          transform: `rotate(${wiggle}deg)`,
          transformOrigin: '50% 15%',
        }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={goldBright} />
            <stop offset="50%" stopColor={gold} />
            <stop offset="100%" stopColor={goldDeep} />
          </linearGradient>
        </defs>
        <path
          d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
          fill={`url(#${gradId})`}
          stroke={`url(#${gradId})`}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.73 21a2 2 0 0 1-3.46 0"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </svg>
      {arcOpacity > 0 && (
        <svg
          width={size * 1.6}
          height={size * 1.6}
          viewBox="0 0 36 36"
          style={{ position: 'absolute', pointerEvents: 'none', opacity: arcOpacity }}
        >
          <path d="M7 11 A10 10 0 0 1 10 6" fill="none" stroke={goldBright} strokeWidth={1.5} strokeLinecap="round" />
          <path d="M29 11 A10 10 0 0 0 26 6" fill="none" stroke={goldBright} strokeWidth={1.5} strokeLinecap="round" />
          <path d="M15 3 A8 8 0 0 1 21 3" fill="none" stroke={goldBright} strokeWidth={1.5} strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};
