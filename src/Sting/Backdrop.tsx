import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

interface BackdropProps {
  bannerPath: string;
  navyDeep: string;
  amberBrown: string;
  isOverlay: boolean;
}

export const Backdrop: React.FC<BackdropProps> = ({
  bannerPath,
  navyDeep,
  amberBrown,
  isOverlay,
}) => {
  const frame = useCurrentFrame();

  if (isOverlay) {
    return null;
  }

  // Fade in 12 -> 28, fade out 120 -> 135
  const opacity = interpolate(
    frame,
    [0, 10, 12, 26, 120, 134],
    [0, 0, 0.2, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Slow push-in 1.0 -> 1.08 across the whole sting
  const scale = interpolate(frame, [12, 134], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: navyDeep, opacity }}>
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(bannerPath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter: 'blur(11px) brightness(0.35)',
          }}
        />
      </AbsoluteFill>
      {/* Subtle warm navy/amber vignette for contrast */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${amberBrown}22 0%, ${navyDeep}B8 70%, ${navyDeep}EB 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
