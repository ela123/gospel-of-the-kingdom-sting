import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASINGS, SPRING_CONFIGS, TIMING } from '../../config/animation';
import { BRAND, BrandConfig } from '../../config/brand';

export interface ChannelLogoProps {
  brand?: BrandConfig;
  startFrame?: number;
  compact?: boolean;
}

const RING_CIRCUMFERENCE = 2 * Math.PI * 62;
const INNER_RING_CIRCUMFERENCE = 2 * Math.PI * 52;
const CROSS_STROKE_LENGTH = 90;
const MOTIF_STROKE_LENGTH = 160;

export const ChannelLogo: React.FC<ChannelLogoProps> = ({
  brand = BRAND,
  startFrame = TIMING.intro.crestStart,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);

  // Emblem scale + draw-in
  const emblemSpring = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.emblem,
  });

  const emblemScale = interpolate(emblemSpring, [0, 1], [0.78, 1]);
  const emblemOpacity = interpolate(localFrame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.smoothOut,
  });

  const outerRingOffset = interpolate(localFrame, [0, 34], [RING_CIRCUMFERENCE, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.cinematic,
  });

  const innerRingOffset = interpolate(localFrame, [8, 40], [INNER_RING_CIRCUMFERENCE, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.cinematic,
  });

  const crossOffset = interpolate(localFrame, [16, 42], [CROSS_STROKE_LENGTH, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.cinematic,
  });

  const motifOffset = interpolate(localFrame, [22, 50], [MOTIF_STROKE_LENGTH, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.cinematic,
  });

  // Two-tone wordmark reveal
  const word1Spring = spring({
    frame: Math.max(0, localFrame - 24),
    fps,
    config: SPRING_CONFIGS.wordmark,
  });
  const word2Spring = spring({
    frame: Math.max(0, localFrame - 34),
    fps,
    config: SPRING_CONFIGS.wordmark,
  });

  const word1Y = interpolate(word1Spring, [0, 1], [24, 0]);
  const word2Y = interpolate(word2Spring, [0, 1], [24, 0]);

  // Expanding accent divider
  const dividerSpring = spring({
    frame: Math.max(0, localFrame - 46),
    fps,
    config: SPRING_CONFIGS.divider,
  });

  const emblemSize = compact ? 104 : 148;
  const titleFontSize = compact ? 46 : 74;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: compact ? 16 : 26,
      }}
    >
      {/* Animated Custom SVG Emblem */}
      <div
        style={{
          width: emblemSize,
          height: emblemSize,
          transform: `scale(${emblemScale})`,
          opacity: emblemOpacity,
          filter: `drop-shadow(0 0 24px ${brand.colors.accent}44)`,
        }}
      >
        <svg
          viewBox="0 0 140 140"
          width={emblemSize}
          height={emblemSize}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Crest Ring */}
          <circle
            cx="70"
            cy="70"
            r="62"
            stroke={brand.colors.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={outerRingOffset}
            transform="rotate(-90 70 70)"
          />

          {/* Inner Subtle Ring */}
          <circle
            cx="70"
            cy="70"
            r="52"
            stroke={brand.colors.accentBright}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray={INNER_RING_CIRCUMFERENCE}
            strokeDashoffset={innerRingOffset}
            transform="rotate(90 70 70)"
          />

          {/* Niche-Specific Motif */}
          {brand.emblemVariant === 'sunrise-cross' ? (
            <>
              {/* Horizon Arc */}
              <path
                d="M 32 86 Q 70 64 108 86"
                stroke={brand.colors.accentSecondary}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={MOTIF_STROKE_LENGTH}
                strokeDashoffset={motifOffset}
              />
              {/* Sunrise Rays */}
              <path
                d="M 42 54 L 35 47 M 98 54 L 105 47 M 48 40 L 44 31 M 92 40 L 96 31"
                stroke={brand.colors.accentBright}
                strokeOpacity="0.75"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray={MOTIF_STROKE_LENGTH}
                strokeDashoffset={motifOffset}
              />
            </>
          ) : (
            <>
              {/* Royal Crown Arc */}
              <path
                d="M 44 46 L 52 32 L 70 40 L 88 32 L 96 46 Z"
                stroke={brand.colors.accentBright}
                strokeWidth="2"
                strokeLinejoin="round"
                strokeDasharray={MOTIF_STROKE_LENGTH}
                strokeDashoffset={motifOffset}
              />
              {/* Subtle Lower Shield Curve */}
              <path
                d="M 42 94 Q 70 108 98 94"
                stroke={brand.colors.accentDeep}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray={MOTIF_STROKE_LENGTH}
                strokeDashoffset={motifOffset}
              />
            </>
          )}

          {/* Central Cross */}
          <path
            d="M 70 36 L 70 102"
            stroke={brand.colors.textPrimary}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeDasharray={CROSS_STROKE_LENGTH}
            strokeDashoffset={crossOffset}
          />
          <path
            d="M 48 58 L 92 58"
            stroke={brand.colors.accent}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeDasharray={CROSS_STROKE_LENGTH}
            strokeDashoffset={crossOffset}
          />
        </svg>
      </div>

      {/* Two-Tone Display Wordmark */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: compact ? 14 : 22,
          fontFamily: brand.fonts.display,
          fontSize: titleFontSize,
          fontWeight: 700,
          letterSpacing: '0.12em',
          lineHeight: 1.08,
          textAlign: 'center',
          textShadow: '0 6px 28px rgba(0, 0, 0, 0.55)',
        }}
      >
        <span
          style={{
            color: brand.colors.textPrimary,
            opacity: word1Spring,
            transform: `translateY(${word1Y}px)`,
            display: 'inline-block',
          }}
        >
          {brand.nameFirst}
        </span>
        <span
          style={{
            color: brand.colors.accent,
            opacity: word2Spring,
            transform: `translateY(${word2Y}px)`,
            display: 'inline-block',
          }}
        >
          {brand.nameSecond}
        </span>
      </div>

      {/* Expanding Accent Divider Line */}
      <div
        style={{
          width: compact ? 320 : 520,
          height: 2,
          background: brand.gradients.accentLine,
          transform: `scaleX(${dividerSpring})`,
          transformOrigin: 'center',
          opacity: interpolate(dividerSpring, [0, 0.2, 1], [0, 1, 0.95]),
        }}
      />
    </div>
  );
};
