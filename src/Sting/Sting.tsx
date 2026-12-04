import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Backdrop } from './Backdrop';
import { waitForStingFonts } from './fonts';
import { LightSweep } from './LightSweep';
import { LogoBadge } from './LogoBadge';
import { PaperTexture } from './paper-texture.element';
import { Particles } from './Particles';
import { Rays } from './Rays';
import { StingProps } from './schema';
import { StingAudio } from './StingAudio';
import { Tagline } from './Tagline';
import { TitleLockup } from './TitleLockup';
import { YouTubeSubscribeNudge } from './youtube-subscribe-nudge.element';

export const Sting: React.FC<StingProps> = (props) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const [fontHandle] = useState(() => delayRender('Loading Sting fonts'));

  useEffect(() => {
    waitForStingFonts()
      .then(() => continueRender(fontHandle))
      .catch(() => continueRender(fontHandle));
  }, [fontHandle]);

  // Optional 6px camera shake during intro (frames 0 -> 14) that decays
  const shakeDecay = interpolate(frame, [0, 14], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 2.7) * 6 * shakeDecay;
  const shakeY = Math.cos(frame * 3.1) * 4 * shakeDecay;

  // Logo positions
  const logoSize = isVertical ? 340 : 330;
  const logoStartX = width / 2;
  const logoStartY = isVertical ? height * 0.46 : height * 0.48;
  const logoEndX = isVertical ? width / 2 : width * 0.24;
  const logoEndY = isVertical ? height * 0.20 : height * 0.32;

  // CTA container exit lift & fade (130 -> 146)
  const ctaExitOpacity = interpolate(frame, [130, 146], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaExitY = interpolate(frame, [130, 146], [0, -24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: props.isOverlay ? 'transparent' : props.navyDeep,
        overflow: 'hidden',
      }}
    >
      <StingAudio props={props} />

      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <Backdrop
          bannerPath={props.bannerPath}
          navyDeep={props.navyDeep}
          amberBrown={props.amberBrown}
          isOverlay={props.isOverlay || !props.showBanner}
        />

        {!props.isOverlay && (
          <PaperTexture
            colorFront={props.cream}
            colorBack={props.parchment}
            opacity={0.09}
          />
        )}

        <Rays
          goldBright={props.goldBright}
          gold={props.gold}
          centerX={logoEndX}
          centerY={frame < 45 ? logoStartY : logoEndY}
          size={isVertical ? 900 : 1050}
        />

        <Particles
          goldBright={props.goldBright}
          gold={props.gold}
          width={width}
          height={height}
          count={60}
        />

        <LogoBadge
          logoPath={props.logoPath}
          goldBright={props.goldBright}
          gold={props.gold}
          goldDeep={props.goldDeep}
          size={logoSize}
          startX={logoStartX}
          startY={logoStartY}
          endX={logoEndX}
          endY={logoEndY}
        />

        {/* Title Lockup (45-85) */}
        <div
          style={{
            position: 'absolute',
            left: isVertical ? '5%' : width * 0.36,
            right: '5%',
            top: isVertical ? height * 0.31 : height * 0.22,
            display: 'flex',
            justifyContent: isVertical ? 'center' : 'flex-start',
          }}
        >
          <TitleLockup
            titleAm={props.titleAm}
            useTheInEnglish={props.useTheInEnglish}
            goldBright={props.goldBright}
            gold={props.gold}
            goldDeep={props.goldDeep}
            isVertical={isVertical}
          />
        </div>

        {/* YouTube Subscribe Nudge Card (70-148) */}
        <Sequence from={70} durationInFrames={78}>
          <div
            style={{
              position: 'absolute',
              left: '5%',
              right: '5%',
              top: isVertical ? height * 0.56 : height * 0.60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
              opacity: ctaExitOpacity,
              transform: `translateY(${ctaExitY}px)`,
            }}
          >
            <YouTubeSubscribeNudge
              avatarSrc={staticFile(props.avatarSrc)}
              channelName={props.channelName}
              channelNameAm={props.channelNameAm}
              channelHandle={props.channelHandle}
              speed={props.speed}
              sound={props.sound}
              navyDeep={props.navyDeep}
              gold={props.gold}
            />

            <Tagline
              taglineEn={props.taglineEn}
              taglineAm={props.taglineAm}
              goldBright={props.goldBright}
              gold={props.gold}
              goldDeep={props.goldDeep}
              compact={isVertical}
            />
          </div>
        </Sequence>
      </AbsoluteFill>

      <LightSweep
        goldBright={props.goldBright}
        gold={props.gold}
        goldDeep={props.goldDeep}
      />

      {/* Optional 90% Safe Area Guide */}
      {props.showSafeArea && (
        <div
          style={{
            position: 'absolute',
            left: '5%',
            top: '5%',
            width: '90%',
            height: '90%',
            border: `2px dashed ${props.goldBright}88`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
