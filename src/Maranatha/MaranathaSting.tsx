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
import { waitForStingFonts } from '../Sting/fonts';
import { LightSweep } from '../Sting/LightSweep';
import { PaperTexture } from '../Sting/paper-texture.element';
import { Particles } from '../Sting/Particles';
import { Rays } from '../Sting/Rays';
import { Tagline } from '../Sting/Tagline';
import { YouTubeSubscribeNudge } from '../Sting/youtube-subscribe-nudge.element';
import { MaranathaEmblem } from './MaranathaEmblem';
import { MaranathaTitle } from './MaranathaTitle';
import { MaranathaProps } from './schema';
import { SunriseBackdrop } from './SunriseBackdrop';

export const MaranathaSting: React.FC<MaranathaProps> = (props) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const [fontHandle] = useState(() => delayRender('Loading Maranatha fonts'));

  useEffect(() => {
    waitForStingFonts()
      .then(() => continueRender(fontHandle))
      .catch(() => continueRender(fontHandle));
  }, [fontHandle]);

  const emblemSize = isVertical ? 300 : 290;
  const centerX = width / 2;
  const emblemStartY = isVertical ? height * 0.44 : height * 0.44;
  const emblemEndY = isVertical ? height * 0.16 : height * 0.17;

  // Subscribe card entrance & exit
  const ctaOpacity = interpolate(frame, [72, 84, 130, 146], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaY = interpolate(frame, [72, 86], [28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: props.isOverlay ? 'transparent' : props.sapphireDeep,
        overflow: 'hidden',
      }}
    >
      <SunriseBackdrop
        bannerPath={props.bannerPath}
        sapphireDeep={props.sapphireDeep}
        horizonAmber={props.horizonAmber}
        sunriseGold={props.sunriseGold}
        isOverlay={props.isOverlay || !props.showBanner}
      />

      {!props.isOverlay && (
        <PaperTexture
          colorFront={props.cream}
          colorBack={props.parchment}
          opacity={0.07}
        />
      )}

      {/* Sunrise rays radiating from the emblem crown */}
      <Rays
        goldBright={props.sunriseGoldBright}
        gold={props.sunriseGold}
        centerX={centerX}
        centerY={frame < 36 ? emblemStartY : emblemEndY}
        size={isVertical ? 880 : 1100}
      />

      <Particles
        goldBright={props.sunriseGoldBright}
        gold={props.sunriseGold}
        width={width}
        height={height}
        count={55}
      />

      {/* Centered Emblem Reveal */}
      <MaranathaEmblem
        logoPath={props.logoPath}
        goldBright={props.sunriseGoldBright}
        gold={props.sunriseGold}
        goldDeep={props.sunriseGoldDeep}
        sapphireDeep={props.sapphireDeep}
        size={emblemSize}
        centerX={centerX}
        startY={emblemStartY}
        endY={emblemEndY}
      />

      {/* Centered Sunrise Horizon Title Lockup & Scripture Badge */}
      <div
        style={{
          position: 'absolute',
          left: '5%',
          right: '5%',
          top: isVertical ? height * 0.28 : height * 0.28,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <MaranathaTitle
          channelNameAm={props.channelNameAm}
          channelName={props.channelName}
          verseAm={props.verseAm}
          verseEn={props.verseEn}
          goldBright={props.sunriseGoldBright}
          gold={props.sunriseGold}
          goldDeep={props.sunriseGoldDeep}
          sapphireDeep={props.sapphireDeep}
          isVertical={isVertical}
        />
      </div>

      {/* YouTube Subscribe Nudge Card */}
      <Sequence from={72} durationInFrames={76}>
        <div
          style={{
            position: 'absolute',
            left: '5%',
            right: '5%',
            top: isVertical ? height * 0.56 : height * 0.54,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
          }}
        >
          <YouTubeSubscribeNudge
            avatarSrc={staticFile(props.logoPath)}
            channelName={props.channelName}
            channelNameAm={props.channelNameAm}
            channelHandle={props.channelHandle}
            speed={props.speed}
            sound={props.sound}
            navyDeep={props.sapphireDeep}
            gold={props.sunriseGold}
          />
        </div>
      </Sequence>

      {/* Channel Bio Tagline (uses global frame 88-126) */}
      <div
        style={{
          position: 'absolute',
          left: '6%',
          right: '6%',
          top: isVertical ? height * 0.78 : height * 0.80,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Tagline
          taglineEn={props.taglineEn}
          taglineAm={props.taglineAm}
          goldBright={props.sunriseGoldBright}
          gold={props.sunriseGold}
          goldDeep={props.sunriseGoldDeep}
          compact={isVertical}
        />
      </div>

      <LightSweep
        goldBright={props.sunriseGoldBright}
        gold={props.sunriseGold}
        goldDeep={props.sunriseGoldDeep}
      />

      {props.showSafeArea && (
        <div
          style={{
            position: 'absolute',
            left: '5%',
            top: '5%',
            width: '90%',
            height: '90%',
            border: `2px dashed ${props.sunriseGoldBright}88`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
