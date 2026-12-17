import React from 'react';
import { Composition } from 'remotion';
import { MainIntro, mainIntroSchema } from './compositions/MainIntro';
import { FPS, TIMING } from './config/animation';
import { MaranathaSting } from './Maranatha/MaranathaSting';
import { defaultMaranathaProps, maranathaSchema } from './Maranatha/schema';
import { Sting } from './Sting/Sting';
import { defaultStingProps, stingSchema } from './Sting/schema';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainIntro"
        component={MainIntro}
        durationInFrames={TIMING.intro.durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
        schema={mainIntroSchema}
        defaultProps={{
          brandId: 'maranatha',
          enableAudio: true,
        }}
      />
      <Composition
        id="MaranathaIntro"
        component={MainIntro}
        durationInFrames={TIMING.intro.durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
        schema={mainIntroSchema}
        defaultProps={{
          brandId: 'maranatha',
          enableAudio: true,
        }}
      />
      <Composition
        id="GospelIntro"
        component={MainIntro}
        durationInFrames={TIMING.intro.durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
        schema={mainIntroSchema}
        defaultProps={{
          brandId: 'gospel',
          enableAudio: true,
        }}
      />
      <Composition
        id="Sting"
        component={Sting}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={stingSchema}
        defaultProps={{
          ...defaultStingProps,
          isOverlay: false,
        }}
      />
      <Composition
        id="MaranathaSting"
        component={MaranathaSting}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={maranathaSchema}
        defaultProps={{
          ...defaultMaranathaProps,
          isOverlay: false,
        }}
      />
    </>
  );
};
