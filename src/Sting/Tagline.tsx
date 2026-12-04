import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { fontAm, fontEn } from './fonts';

interface TaglineProps {
  taglineEn: string;
  taglineAm: string;
  goldBright: string;
  gold: string;
  goldDeep: string;
  compact?: boolean;
}

export const Tagline: React.FC<TaglineProps> = ({
  taglineEn,
  taglineAm,
  goldBright,
  gold,
  goldDeep,
  compact = false,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [88, 102, 112, 126],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(frame, [88, 102], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (opacity <= 0) return null;

  const goldTextStyle: React.CSSProperties = {
    background: `linear-gradient(180deg, ${goldBright} 0%, ${gold} 55%, ${goldDeep} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        opacity,
        transform: `translateY(${translateY}px)`,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: fontEn,
          fontWeight: 600,
          fontSize: compact ? 24 : 26,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          ...goldTextStyle,
        }}
      >
        {taglineEn}
      </div>
      {taglineAm.trim().length > 0 && (
        <div
          style={{
            fontFamily: fontAm,
            fontWeight: 500,
            fontSize: compact ? 22 : 24,
            ...goldTextStyle,
          }}
        >
          {taglineAm}
        </div>
      )}
    </div>
  );
};
