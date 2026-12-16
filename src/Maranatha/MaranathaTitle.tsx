import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { fontAm, fontEn } from '../Sting/fonts';

interface MaranathaTitleProps {
  channelNameAm: string;
  channelName: string;
  verseAm: string;
  verseEn: string;
  goldBright: string;
  gold: string;
  goldDeep: string;
  sapphireDeep: string;
  isVertical: boolean;
}

export const MaranathaTitle: React.FC<MaranathaTitleProps> = ({
  channelNameAm,
  channelName,
  verseAm,
  verseEn,
  goldBright,
  gold,
  goldDeep,
  sapphireDeep,
  isVertical,
}) => {
  const frame = useCurrentFrame();

  // Exit fade & lift (frames 122 -> 138)
  const exitOpacity = interpolate(frame, [122, 138], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitY = interpolate(frame, [122, 138], [0, -20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  if (exitOpacity <= 0 || frame < 44) return null;

  // Golden Horizon Bar expands from center (frames 46 -> 66)
  const barProgress = interpolate(frame, [46, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Amharic rises above the horizon bar (frames 50 -> 64)
  const amOpacity = interpolate(frame, [50, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const amY = interpolate(frame, [50, 64], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // English drops below the horizon bar (frames 56 -> 70)
  const enOpacity = interpolate(frame, [56, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enY = interpolate(frame, [56, 70], [-18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const enTracking = interpolate(frame, [56, 72], [0.22, 0.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Scripture Verse Badge fades in (frames 68 -> 82)
  const verseOpacity = interpolate(frame, [68, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const verseScale = interpolate(frame, [68, 82], [0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const goldTextStyle: React.CSSProperties = {
    background: `linear-gradient(180deg, ${goldBright} 0%, ${gold} 58%, ${goldDeep} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const barWidth = isVertical ? 680 : 820;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        opacity: exitOpacity,
        transform: `translateY(${exitY}px)`,
        width: '100%',
      }}
    >
      {/* Amharic Title rising above the horizon */}
      <div style={{ overflow: 'hidden', paddingBottom: 4 }}>
        <div
          style={{
            fontFamily: fontAm,
            fontWeight: 700,
            fontSize: isVertical ? 54 : 64,
            lineHeight: 1.15,
            opacity: amOpacity,
            transform: `translateY(${amY}px)`,
            ...goldTextStyle,
          }}
        >
          {channelNameAm}
        </div>
      </div>

      {/* Expanding Golden Horizon Bar with center diamond */}
      <div
        style={{
          position: 'relative',
          width: barWidth,
          height: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '10px 0',
        }}
      >
        <div
          style={{
            width: `${barProgress * 100}%`,
            height: 2,
            background: `linear-gradient(90deg, transparent 0%, ${goldDeep} 18%, ${goldBright} 50%, ${goldDeep} 82%, transparent 100%)`,
            boxShadow: `0 0 12px ${gold}88`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 10,
            height: 10,
            backgroundColor: goldBright,
            transform: `rotate(45deg) scale(${barProgress})`,
            boxShadow: `0 0 14px ${goldBright}`,
          }}
        />
      </div>

      {/* English Title descending from the horizon */}
      <div style={{ overflow: 'hidden', paddingTop: 2 }}>
        <div
          style={{
            fontFamily: fontEn,
            fontWeight: 700,
            fontSize: isVertical ? 40 : 48,
            letterSpacing: `${enTracking}em`,
            lineHeight: 1.1,
            textTransform: 'uppercase',
            opacity: enOpacity,
            transform: `translateY(${enY}px)`,
            color: '#FFF8E7',
            textShadow: `0 2px 18px ${sapphireDeep}CC`,
          }}
        >
          {channelName}
        </div>
      </div>

      {/* Revelation 22:20 Scripture Pill */}
      <div
        style={{
          marginTop: 18,
          padding: '8px 26px',
          borderRadius: 999,
          background: `${sapphireDeep}BF`,
          border: `1px solid ${gold}55`,
          boxShadow: `0 4px 20px ${sapphireDeep}88`,
          opacity: verseOpacity,
          transform: `scale(${verseScale})`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontFamily: fontAm,
            fontWeight: 600,
            fontSize: isVertical ? 20 : 22,
            color: goldBright,
          }}
        >
          {verseAm}
        </span>
        <span style={{ color: `${gold}88`, fontSize: 18 }}>•</span>
        <span
          style={{
            fontFamily: fontEn,
            fontWeight: 600,
            fontSize: isVertical ? 16 : 18,
            letterSpacing: '0.14em',
            color: '#FFF8E7E6',
          }}
        >
          {verseEn}
        </span>
      </div>
    </div>
  );
};
