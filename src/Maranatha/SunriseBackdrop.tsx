import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

interface SunriseBackdropProps {
  bannerPath: string;
  sapphireDeep: string;
  horizonAmber: string;
  sunriseGold: string;
  isOverlay: boolean;
}

export const SunriseBackdrop: React.FC<SunriseBackdropProps> = ({
  bannerPath,
  sapphireDeep,
  horizonAmber,
  sunriseGold,
  isOverlay,
}) => {
  const frame = useCurrentFrame();

  if (isOverlay) {
    return null;
  }

  const opacity = interpolate(
    frame,
    [0, 14, 124, 140],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Gentle slow pan from right (sunrise) toward center-left
  const scale = interpolate(frame, [0, 140], [1.12, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, 140], [-18, 12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Horizon bloom pulse
  const bloomOpacity = interpolate(frame, [20, 55, 115, 138], [0.15, 0.55, 0.45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: sapphireDeep, opacity }}>
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(bannerPath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateX(${panX}px)`,
            filter: 'blur(9px) brightness(0.32) saturate(1.15)',
          }}
        />
      </AbsoluteFill>

      {/* Deep sapphire top & bottom vignette with warm sunrise horizon glow */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${sapphireDeep}EB 0%, ${sapphireDeep}88 38%, ${horizonAmber}26 54%, ${sapphireDeep}B0 74%, ${sapphireDeep}F5 100%)`,
        }}
      />

      {/* Center horizon sunrise bloom */}
      <AbsoluteFill
        style={{
          opacity: bloomOpacity,
          background: `radial-gradient(ellipse 65% 32% at 50% 42%, ${sunriseGold}38 0%, ${horizonAmber}18 45%, transparent 78%)`,
        }}
      />
    </AbsoluteFill>
  );
};
