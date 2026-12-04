import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { fontAm, fontEn } from './fonts';

interface TitleLockupProps {
  titleAm: string;
  useTheInEnglish: boolean;
  goldBright: string;
  gold: string;
  goldDeep: string;
  isVertical: boolean;
}

export const TitleLockup: React.FC<TitleLockupProps> = ({
  titleAm,
  useTheInEnglish,
  goldBright,
  gold,
  goldDeep,
  isVertical,
}) => {
  const frame = useCurrentFrame();

  // Exit lift & fade (112 -> 128)
  const exitOpacity = interpolate(frame, [112, 128], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitY = interpolate(frame, [112, 128], [0, -24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  if (exitOpacity <= 0 || frame < 50) return null;

  // 5-frame stagger: GOSPEL (52), OF (57), KINGDOM (62), Amharic (68)
  const gospelOpacity = interpolate(frame, [52, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gospelY = interpolate(frame, [52, 60], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const ofOpacity = interpolate(frame, [57, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const kingdomOpacity = interpolate(frame, [62, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const kingdomScale = interpolate(frame, [62, 71], [0.92, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const kingdomTracking = interpolate(frame, [62, 71], [0.16, 0.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Thin gold line between English title and Amharic line (64 -> 76)
  const lineWidth = isVertical ? 420 : 520;
  const lineProgress = interpolate(frame, [64, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Amharic line fades up last (68 -> 76)
  const amOpacity = interpolate(frame, [68, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const amY = interpolate(frame, [68, 76], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Gold shine sweep across lockup after KINGDOM lands (70 -> 84)
  const shinePos = interpolate(frame, [70, 84], [-100, 200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
        alignItems: isVertical ? 'center' : 'flex-start',
        opacity: exitOpacity,
        transform: `translateY(${exitY}px)`,
        position: 'relative',
      }}
    >
      {/* English Title Row */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'baseline',
          flexWrap: 'wrap',
          justifyContent: isVertical ? 'center' : 'flex-start',
          gap: isVertical ? 14 : 18,
          fontFamily: fontEn,
          fontWeight: 700,
          lineHeight: 1.05,
        }}
      >
        <span
          style={{
            fontSize: isVertical ? 54 : 66,
            letterSpacing: '0.08em',
            opacity: gospelOpacity,
            transform: `translateY(${gospelY}px)`,
            display: 'inline-block',
            ...goldTextStyle,
          }}
        >
          GOSPEL
        </span>
        <span
          style={{
            fontSize: isVertical ? 28 : 34,
            letterSpacing: '0.12em',
            opacity: ofOpacity,
            display: 'inline-block',
            ...goldTextStyle,
          }}
        >
          {useTheInEnglish ? 'OF THE' : 'OF'}
        </span>
        <span
          style={{
            fontSize: isVertical ? 54 : 66,
            letterSpacing: `${kingdomTracking}em`,
            opacity: kingdomOpacity,
            transform: `scale(${kingdomScale})`,
            display: 'inline-block',
            ...goldTextStyle,
          }}
        >
          KINGDOM
        </span>
      </div>

      {/* Thin gold divider line */}
      <svg
        width={lineWidth}
        height={6}
        viewBox={`0 0 ${lineWidth} 6`}
        style={{ marginTop: 12, marginBottom: 12 }}
      >
        <defs>
          <linearGradient id="lockupDividerGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={goldDeep} stopOpacity={isVertical ? 0 : 0.9} />
            <stop offset="50%" stopColor={goldBright} />
            <stop offset="100%" stopColor={goldDeep} stopOpacity={0} />
          </linearGradient>
        </defs>
        <line
          x1={0}
          y1={3}
          x2={lineWidth}
          y2={3}
          stroke="url(#lockupDividerGold)"
          strokeWidth={2}
          strokeDasharray={lineWidth}
          strokeDashoffset={lineWidth * (1 - lineProgress)}
        />
      </svg>

      {/* Amharic Title */}
      <div
        style={{
          fontFamily: fontAm,
          fontWeight: 700,
          fontSize: isVertical ? 40 : 46,
          opacity: amOpacity,
          transform: `translateY(${amY}px)`,
          ...goldTextStyle,
        }}
      >
        {titleAm}
      </div>

      {/* Subtle gold shine sweep over lockup */}
      {frame >= 70 && frame <= 84 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(105deg, transparent ${shinePos - 25}%, ${goldBright}44 ${shinePos}%, transparent ${shinePos + 25}%)`,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
