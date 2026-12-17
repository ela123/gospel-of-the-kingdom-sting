import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface VignetteProps {
  strength?: number;
}

export const Vignette: React.FC<VignetteProps> = ({ strength = 0.72 }) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: `radial-gradient(ellipse at center, transparent 48%, rgba(2, 6, 16, ${strength}) 100%)`,
      }}
    />
  );
};
