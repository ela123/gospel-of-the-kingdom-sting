import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { EASINGS, TIMING } from '../../config/animation';
import { BRAND, BrandConfig } from '../../config/brand';

export interface AudioReactiveGlowProps {
  brand?: BrandConfig;
  peakFrame?: number;
}

export const AudioReactiveGlow: React.FC<AudioReactiveGlowProps> = ({
  brand = BRAND,
  peakFrame = TIMING.intro.crestStart + 10,
}) => {
  const frame = useCurrentFrame();

  const burst = interpolate(
    frame,
    [TIMING.intro.crestStart, peakFrame, peakFrame + 45],
    [0.2, 1.0, 0.65],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASINGS.smoothOut,
    },
  );

  const breathe = 0.92 + 0.08 * Math.sin(frame * 0.06);
  const scale = 0.85 + 0.25 * burst * breathe;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: brand.gradients.glow,
          transform: `scale(${scale})`,
          opacity: 0.75 * burst,
          filter: 'blur(28px)',
        }}
      />
    </AbsoluteFill>
  );
};
