import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { EASINGS } from '../../config/animation';
import { BRAND, BrandConfig } from '../../config/brand';

export interface LightSweepProps {
  brand?: BrandConfig;
  startFrame?: number;
  durationFrames?: number;
}

export const LightSweep: React.FC<LightSweepProps> = ({
  brand = BRAND,
  startFrame = 65,
  durationFrames = 65,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [-0.4, 1.4],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASINGS.cinematic,
    },
  );

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15, startFrame + durationFrames - 15, startFrame + durationFrames],
    [0, 0.22, 0.22, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const translateX = progress * 1920;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: '-25%',
          left: 0,
          width: 420,
          height: '150%',
          transform: `translateX(${translateX}px) rotate(22deg)`,
          background: `linear-gradient(90deg, transparent 0%, ${brand.colors.accentBright}55 50%, transparent 100%)`,
          opacity,
          filter: 'blur(18px)',
        }}
      />
    </AbsoluteFill>
  );
};
