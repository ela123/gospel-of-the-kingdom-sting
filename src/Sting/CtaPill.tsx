import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { fontAm, fontEn } from './fonts';

interface CtaPillProps {
  startFrame: number;
  labelEn: string;
  labelAm: string;
  icon: React.ReactNode;
  trailingIcon?: React.ReactNode;
  overlayElement?: React.ReactNode;
  goldBright: string;
  gold: string;
  goldDeep: string;
  navyDeep: string;
  isSubscribe?: boolean;
  accentRed?: string;
  maroonDark?: string;
  clickFrame?: number;
  compact?: boolean;
}

export const CtaPill: React.FC<CtaPillProps> = ({
  startFrame,
  labelEn,
  labelAm,
  icon,
  trailingIcon,
  overlayElement,
  goldBright,
  gold,
  goldDeep,
  navyDeep,
  isSubscribe = false,
  accentRed = '#C8102E',
  maroonDark = '#2A0F10',
  clickFrame = 92,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 10, stiffness: 170, mass: 0.8 },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subscribe button click press: 0.94 then back
  const clickScale = isSubscribe
    ? interpolate(
        frame,
        [clickFrame - 1, clickFrame + 2, clickFrame + 7],
        [1, 0.94, 1],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      )
    : 1;

  const scale = interpolate(enter, [0, 1], [0.75, 1]) * clickScale;
  const translateY = interpolate(enter, [0, 1], [22, 0]);

  const bgStyle = isSubscribe
    ? `linear-gradient(135deg, ${accentRed}D9 0%, ${maroonDark}EB 100%)`
    : `linear-gradient(135deg, ${navyDeep}D9 0%, rgba(22, 34, 74, 0.82) 100%)`;

  const goldTextStyle: React.CSSProperties = {
    background: `linear-gradient(180deg, ${goldBright} 0%, ${gold} 55%, ${goldDeep} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: compact ? 12 : 16,
        padding: compact ? '14px 22px' : '16px 28px',
        borderRadius: 999,
        background: bgStyle,
        border: `1.5px solid ${gold}`,
        boxShadow: `inset 0 0 18px ${gold}28, 0 8px 24px rgba(0, 0, 0, 0.45)`,
        backdropFilter: 'blur(8px)',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      {icon}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          lineHeight: 1.15,
        }}
      >
        <span
          style={{
            fontFamily: fontEn,
            fontWeight: 700,
            fontSize: compact ? 22 : 24,
            letterSpacing: '0.08em',
            ...goldTextStyle,
          }}
        >
          {labelEn}
        </span>
        <span
          style={{
            fontFamily: fontAm,
            fontWeight: 600,
            fontSize: compact ? 18 : 20,
            marginTop: 2,
            ...goldTextStyle,
          }}
        >
          {labelAm}
        </span>
      </div>
      {trailingIcon}
      {overlayElement}
    </div>
  );
};
