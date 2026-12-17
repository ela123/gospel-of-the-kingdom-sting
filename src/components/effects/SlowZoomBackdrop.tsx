import React from 'react';
import {
  AbsoluteFill,
  Img,
  getStaticFiles,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EASINGS } from '../../config/animation';
import { BRAND, BrandConfig } from '../../config/brand';

export interface SlowZoomBackdropProps {
  brand?: BrandConfig;
  imageOpacity?: number;
}

const hasPublicFile = (path: string): boolean => {
  try {
    return getStaticFiles().some((f) => f.name === path);
  } catch {
    return false;
  }
};

export const SlowZoomBackdrop: React.FC<SlowZoomBackdropProps> = ({
  brand = BRAND,
  imageOpacity = 0.22,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.linear,
  });

  const bannerAvailable = Boolean(brand.assets.banner) && hasPublicFile(brand.assets.banner);

  return (
    <AbsoluteFill style={{ background: brand.gradients.background, overflow: 'hidden' }}>
      {bannerAvailable && (
        <AbsoluteFill
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
            opacity: imageOpacity,
          }}
        >
          <Img
            src={staticFile(brand.assets.banner)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'blur(3px) saturate(1.1)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Deep atmospheric scrim to guarantee wordmark legibility */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 48%, ${brand.colors.bgPrimary}88 0%, ${brand.colors.bgPrimary}E6 78%, #020610 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
