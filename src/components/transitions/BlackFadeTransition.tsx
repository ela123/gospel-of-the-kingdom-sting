import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASINGS, TIMING } from '../../config/animation';

export interface BlackFadeTransitionProps {
  fadeInFrames?: number;
  fadeOutStart?: number;
}

export const BlackFadeTransition: React.FC<BlackFadeTransitionProps> = ({
  fadeInFrames = TIMING.intro.fadeInFrames,
  fadeOutStart = TIMING.intro.fadeOutStart,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeInOverlay = interpolate(frame, [0, fadeInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.smoothOut,
  });

  const fadeOutOverlay = interpolate(frame, [fadeOutStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.smoothInOut,
  });

  const blackness = Math.max(fadeInOverlay, fadeOutOverlay);

  if (blackness <= 0.001) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        backgroundColor: '#000000',
        opacity: blackness,
      }}
    />
  );
};
