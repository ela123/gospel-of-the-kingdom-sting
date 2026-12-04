import React from 'react';
import { Composition } from 'remotion';
import { Sting } from './Sting/Sting';
import { defaultStingProps, stingSchema } from './Sting/schema';

export const RemotionRoot: React.FC = () => {
  return (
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
  );
};
