import React from 'react';
import { Composition } from 'remotion';
import { MaranathaSting } from './Maranatha/MaranathaSting';
import { defaultMaranathaProps, maranathaSchema } from './Maranatha/schema';
import { Sting } from './Sting/Sting';
import { defaultStingProps, stingSchema } from './Sting/schema';

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
