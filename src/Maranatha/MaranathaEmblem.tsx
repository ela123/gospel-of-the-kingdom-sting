import React from 'react';
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface MaranathaEmblemProps {
  logoPath: string;
  goldBright: string;
  gold: string;
  goldDeep: string;
  sapphireDeep: string;
  size: number;
  startY: number;
  endY: number;
  centerX: number;
}

export const MaranathaEmblem: React.FC<MaranathaEmblemProps> = ({
  logoPath,
  goldBright,
  gold,
  goldDeep,
  sapphireDeep,
  size,
  startY,
  endY,
  centerX,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (frames 6 -> 32)
  const enterSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.95 },
  });

  const enterOpacity = interpolate(frame, [6, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glide straight up to crown position (frames 36 -> 64)
  const riseProgress = interpolate(frame, [36, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Exit fade & subtle lift (frames 124 -> 142)
  const exitOpacity = interpolate(frame, [124, 140], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitLift = interpolate(frame, [124, 140], [0, -24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  const opacity = enterOpacity * exitOpacity;
  if (opacity <= 0) return null;

  const baseScale = interpolate(enterSpring, [0, 1], [0.55, 1.0]);
  const crownScale = interpolate(riseProgress, [0, 1], [1.0, 0.72]);
  const scale = baseScale * crownScale;

  const y = interpolate(riseProgress, [0, 1], [startY, endY]) + exitLift;

  // Outer halo ring rotation & pulse
  const haloRotation = interpolate(frame, [0, 150], [0, 36]);
  const haloGlow = interpolate(frame, [10, 26, 48, 120], [0.3, 1.0, 0.55, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Shine sweep across emblem (frames 20 -> 38)
  const shinePos = interpolate(frame, [20, 38], [-140, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shineOpacity = interpolate(frame, [20, 26, 33, 38], [0, 0.85, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: centerX - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {/* Rotating outer sunrise halo ring */}
      <svg
        width={size + 36}
        height={size + 36}
        viewBox={`0 0 ${size + 36} ${size + 36}`}
        style={{
          position: 'absolute',
          left: -18,
          top: -18,
          transform: `rotate(${haloRotation}deg)`,
          opacity: 0.75 * haloGlow,
          pointerEvents: 'none',
        }}
      >
        <circle
          cx={(size + 36) / 2}
          cy={(size + 36) / 2}
          r={(size + 26) / 2}
          fill="none"
          stroke={goldBright}
          strokeWidth={1.5}
          strokeDasharray="10 12"
        />
      </svg>

      {/* Main circular emblem */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          overflow: 'hidden',
          border: `3px solid ${gold}`,
          boxShadow: `0 0 ${32 * haloGlow + 12}px ${gold}80, 0 0 ${70 * haloGlow}px ${goldBright}38, inset 0 0 18px ${goldDeep}88`,
          position: 'relative',
          backgroundColor: sapphireDeep,
        }}
      >
        <Img
          src={staticFile(logoPath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.04)',
          }}
        />
        {shineOpacity > 0 && (
          <div
            style={{
              position: 'absolute',
              inset: -size * 0.25,
              transform: `translateX(${shinePos}%) rotate(-25deg)`,
              background: `linear-gradient(90deg, transparent 0%, ${goldBright}00 32%, ${goldBright}CC 50%, ${goldBright}00 68%, transparent 100%)`,
              opacity: shineOpacity,
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>
    </div>
  );
};
