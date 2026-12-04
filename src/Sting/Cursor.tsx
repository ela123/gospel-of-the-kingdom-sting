import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface CursorProps {
  enterFrame: number;
  clickFrame: number;
  cream: string;
  navyDeep: string;
}

export const Cursor: React.FC<CursorProps> = ({
  enterFrame,
  clickFrame,
  cream,
  navyDeep,
}) => {
  const frame = useCurrentFrame();

  const moveProgress = interpolate(frame, [enterFrame, clickFrame - 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(
    frame,
    [enterFrame, enterFrame + 4, clickFrame + 14, clickFrame + 20],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  if (opacity <= 0) return null;

  const clickScale = interpolate(
    frame,
    [clickFrame - 1, clickFrame + 2, clickFrame + 6],
    [1, 0.82, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const tx = interpolate(moveProgress, [0, 1], [36, 0]);
  const ty = interpolate(moveProgress, [0, 1], [38, 0]);

  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 24 24"
      style={{
        position: 'absolute',
        right: 14,
        bottom: -10,
        opacity,
        transform: `translate(${tx}px, ${ty}px) scale(${clickScale})`,
        filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.55))',
        pointerEvents: 'none',
      }}
    >
      <path
        d="M5 3L19 12L12 14L9 21L5 3Z"
        fill={cream}
        stroke={navyDeep}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
};
