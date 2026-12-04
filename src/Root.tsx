import React from 'react';
import { Composition } from 'remotion';
import { LowerThird } from './Sting/LowerThird';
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
        id="StingVertical"
        component={Sting}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        schema={stingSchema}
        defaultProps={{
          ...defaultStingProps,
          isOverlay: false,
        }}
      />
      <Composition
        id="StingOverlay"
        component={Sting}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={stingSchema}
        defaultProps={{
          ...defaultStingProps,
          isOverlay: true,
        }}
      />
      <Composition
        id="LowerThird"
        component={LowerThird}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        schema={stingSchema}
        defaultProps={defaultStingProps}
      />
    </>
  );
};
