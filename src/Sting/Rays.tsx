import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface RaysProps {
  goldBright: string;
  gold: string;
  centerX: number;
  centerY: number;
  size: number;
}

export const Rays: React.FC<RaysProps> = ({
  goldBright,
  gold,
  centerX,
  centerY,
  size,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [12, 26, 114, 130],
    [0, 0.24, 0.24, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rotation = interpolate(frame, [12, 134], [0, 38], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (opacity <= 0) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: centerX - size / 2,
          top: centerY - size / 2,
          width: size,
          height: size,
          borderRadius: '50%',
          opacity,
          mixBlendMode: 'screen',
          transform: `rotate(${rotation}deg)`,
          background: `conic-gradient(
            from 0deg,
            transparent 0deg,
            ${goldBright}55 12deg,
            transparent 26deg,
            ${gold}44 45deg,
            transparent 62deg,
            ${goldBright}55 88deg,
            transparent 108deg,
            ${gold}33 135deg,
            transparent 155deg,
            ${goldBright}55 182deg,
            transparent 205deg,
            ${gold}44 235deg,
            transparent 260deg,
            ${goldBright}55 288deg,
            transparent 312deg,
            ${gold}33 340deg,
            transparent 360deg
          )`,
          maskImage:
            'radial-gradient(circle, rgba(0,0,0,1) 15%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0) 72%)',
          WebkitMaskImage:
            'radial-gradient(circle, rgba(0,0,0,1) 15%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0) 72%)',
        }}
      />
    </AbsoluteFill>
  );
};
