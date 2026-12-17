import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_CONFIGS, TIMING } from '../../config/animation';
import { BRAND, BrandConfig } from '../../config/brand';

export interface TextRevealProps {
  brand?: BrandConfig;
  startFrame?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  brand = BRAND,
  startFrame = TIMING.intro.taglineStart,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);

  const taglineSpring = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.gentle,
  });

  const handleSpring = spring({
    frame: Math.max(0, localFrame - 14),
    fps,
    config: SPRING_CONFIGS.gentle,
  });

  const taglineY = interpolate(taglineSpring, [0, 1], [20, 0]);
  const handleY = interpolate(handleSpring, [0, 1], [14, 0]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        marginTop: 24,
      }}
    >
      {/* Tagline */}
      <div style={{ overflow: 'hidden', padding: '2px 12px' }}>
        <div
          style={{
            fontFamily: brand.fonts.body,
            fontSize: 24,
            fontWeight: 500,
            letterSpacing: '0.08em',
            color: brand.colors.textMuted,
            textAlign: 'center',
            opacity: taglineSpring,
            transform: `translateY(${taglineY}px)`,
          }}
        >
          {brand.tagline}
        </div>
      </div>

      {/* Handle Pill */}
      {brand.handle && (
        <div
          style={{
            fontFamily: brand.fonts.body,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '0.14em',
            color: brand.colors.accentBright,
            padding: '7px 22px',
            borderRadius: 999,
            border: `1px solid ${brand.colors.accent}55`,
            backgroundColor: `${brand.colors.bgPrimary}AA`,
            opacity: handleSpring,
            transform: `translateY(${handleY}px)`,
          }}
        >
          {brand.handle}
        </div>
      )}
    </div>
  );
};
