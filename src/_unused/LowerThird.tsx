import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { fontAm, fontEn, waitForStingFonts } from '../Sting/fonts';
import { PaperTexture } from '../Sting/paper-texture.element';
import { StingProps } from '../Sting/schema';

export const LowerThird: React.FC<StingProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const [fontHandle] = useState(() => delayRender('Loading LowerThird fonts'));
  useEffect(() => {
    waitForStingFonts()
      .then(() => continueRender(fontHandle))
      .catch(() => continueRender(fontHandle));
  }, [fontHandle]);

  // Slide in 0 -> 18, hold 18 -> 100, fade out 100 -> 119
  const slideIn = interpolate(frame, [0, 18], [80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(frame, [0, 12, 100, 118], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subscribe button press around frame 45, release with spring
  const pressScale = interpolate(frame, [42, 46, 52], [1, 0.93, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isSubscribed = frame >= 48;
  const checkSpring = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  if (opacity <= 0) {
    return <AbsoluteFill style={{ backgroundColor: 'transparent' }} />;
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 72,
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 22,
          padding: '18px 28px',
          borderRadius: 24,
          overflow: 'hidden',
          border: `1.5px solid ${props.gold}`,
          boxShadow: `0 16px 40px rgba(0, 0, 0, 0.38), 0 0 24px ${props.gold}33`,
          opacity,
          transform: `translateY(${slideIn}px)`,
        }}
      >
        <PaperTexture
          colorFront={props.cream}
          colorBack={props.parchment}
          opacity={1}
        />

        {/* Circular Logo Avatar */}
        <div
          style={{
            position: 'relative',
            width: 72,
            height: 72,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `2px solid ${props.goldDeep}`,
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile(props.logoPath)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.06)',
            }}
          />
        </div>

        {/* Channel Name & Amharic */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            marginRight: 16,
          }}
        >
          <div
            style={{
              fontFamily: fontEn,
              fontWeight: 700,
              fontSize: 24,
              color: props.ink,
              letterSpacing: '0.03em',
            }}
          >
            Gospel of the Kingdom
          </div>
          <div
            style={{
              fontFamily: fontAm,
              fontWeight: 600,
              fontSize: 19,
              color: props.amberBrown,
            }}
          >
            {props.titleAm}
          </div>
          {props.subscriberCount.trim().length > 0 && (
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                fontWeight: 500,
                color: '#4A4B52',
                marginTop: 2,
              }}
            >
              {props.subscriberCount}
            </div>
          )}
        </div>

        {/* Fixed-width 200px Subscribe Button */}
        <div
          style={{
            position: 'relative',
            width: 200,
            height: 48,
            borderRadius: 999,
            backgroundColor: isSubscribed ? '#27272A' : props.ink,
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 16,
            transform: `scale(${pressScale})`,
          }}
        >
          {isSubscribed && (
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              style={{ transform: `scale(${checkSpring})` }}
            >
              <path
                d="M20 6L9 17L4 12"
                fill="none"
                stroke={props.goldBright}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
