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

interface LogoBadgeProps {
  logoPath: string;
  goldBright: string;
  gold: string;
  goldDeep: string;
  size: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export const LogoBadge: React.FC<LogoBadgeProps> = ({
  logoPath,
  goldBright,
  gold,
  goldDeep,
  size,
  startX,
  startY,
  endX,
  endY,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring: 12 -> 35
  const enterSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 12, stiffness: 130, mass: 0.9 },
  });

  const enterOpacity = interpolate(frame, [10, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Shift to CTA layout: 45 -> 75 (ease-in-out cubic)
  const shiftProgress = interpolate(frame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Exit: 110 -> 132
  const exitProgress = interpolate(frame, [110, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  const exitOpacity = interpolate(frame, [112, 128], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = enterOpacity * exitOpacity;
  if (opacity <= 0) return null;

  const baseScale = interpolate(enterSpring, [0, 1], [0.6, 1.0]);
  const shiftScale = interpolate(shiftProgress, [0, 1], [1.0, 0.78]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 1.15]);
  const scale = baseScale * shiftScale * exitScale;

  // Gentle +-6px sine float between 30 and 110
  const floatEnvelope = interpolate(
    frame,
    [28, 38, 108, 118],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const floatY = Math.sin((frame - 30) * 0.085) * 6 * floatEnvelope;

  const x = interpolate(shiftProgress, [0, 1], [startX, endX]);
  const y =
    interpolate(shiftProgress, [0, 1], [startY, endY]) +
    floatY -
    exitProgress * 28;

  // Gold drop-shadow glow that pulses once around frame 24
  const glowPulse = interpolate(frame, [14, 24, 38], [0.2, 1.0, 0.38], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Diagonal shine sweep across logo once (frames 24 -> 42)
  const shinePos = interpolate(frame, [24, 42], [-130, 150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shineOpacity = interpolate(frame, [24, 30, 38, 42], [0, 0.85, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: `scale(${scale})`,
        opacity,
        borderRadius: '50%',
        boxShadow: `0 0 ${28 * glowPulse + 14}px ${gold}88, 0 0 ${64 * glowPulse}px ${goldBright}44`,
      }}
    >
      {/* Outer gold rim */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          overflow: 'hidden',
          border: `3px solid ${gold}`,
          boxShadow: `inset 0 0 18px ${goldDeep}88`,
          position: 'relative',
          backgroundColor: '#0A1330',
        }}
      >
        <Img
          src={staticFile(logoPath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            // Slight scale-up so square dark corners are cleanly cropped
            transform: 'scale(1.06)',
          }}
        />
        {/* Masked diagonal shine sweep */}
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
