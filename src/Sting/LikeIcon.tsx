import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface LikeIconProps {
  startFrame: number;
  goldBright: string;
  gold: string;
  goldDeep: string;
  size?: number;
}

export const LikeIcon: React.FC<LikeIconProps> = ({
  startFrame,
  goldBright,
  gold,
  goldDeep,
  size = 36,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const pop = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 9, stiffness: 180, mass: 0.7 },
  });

  const fillProgress = interpolate(localFrame, [8, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Small gold sparkle burst
  const sparkleProgress = interpolate(localFrame, [10, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sparkleOpacity = interpolate(localFrame, [10, 14, 24], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(pop, [0, 1], [0.85, 1.12]);
  const settledScale = localFrame > 16 ? interpolate(localFrame, [16, 24], [1.12, 1], { extrapolateRight: 'clamp' }) : scale;

  const gradId = 'likeGoldGrad';

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={{ transform: `scale(${settledScale})` }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={goldBright} />
            <stop offset="50%" stopColor={gold} />
            <stop offset="100%" stopColor={goldDeep} />
          </linearGradient>
        </defs>
        <path
          d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
          fill={`url(#${gradId})`}
          fillOpacity={fillProgress}
          stroke={`url(#${gradId})`}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {sparkleOpacity > 0 && (
        <svg
          width={size * 1.8}
          height={size * 1.8}
          viewBox="0 0 40 40"
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            opacity: sparkleOpacity,
          }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const r = 10 + sparkleProgress * 8;
            const cx = 20 + Math.cos(rad) * r;
            const cy = 20 + Math.sin(rad) * r;
            return <circle key={deg} cx={cx} cy={cy} r={1.6} fill={goldBright} />;
          })}
        </svg>
      )}
    </div>
  );
};
