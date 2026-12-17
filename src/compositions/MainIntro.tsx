import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  getStaticFiles,
  interpolate,
  staticFile,
} from 'remotion';
import { whoosh as remotionWhoosh } from '@remotion/sfx';
import { z } from 'zod';
import { TIMING } from '../config/animation';
import { BRAND, BRANDS, BrandId } from '../config/brand';
import { ChannelLogo } from '../components/branding/ChannelLogo';
import { AudioReactiveGlow } from '../components/effects/AudioReactiveGlow';
import { FilmGrain } from '../components/effects/FilmGrain';
import { LightSweep } from '../components/effects/LightSweep';
import { ParticleField } from '../components/effects/ParticleField';
import { SlowZoomBackdrop } from '../components/effects/SlowZoomBackdrop';
import { TextReveal } from '../components/effects/TextReveal';
import { Vignette } from '../components/effects/Vignette';
import { BlackFadeTransition } from '../components/transitions/BlackFadeTransition';

export const mainIntroSchema = z.object({
  brandId: z.enum(['maranatha', 'gospel']).default('maranatha'),
  enableAudio: z.boolean().default(true),
});

export type MainIntroProps = z.infer<typeof mainIntroSchema>;

const hasPublicFile = (path: string): boolean => {
  try {
    return getStaticFiles().some((f) => f.name === path);
  } catch {
    return false;
  }
};

export const MainIntro: React.FC<MainIntroProps> = ({
  brandId = 'maranatha',
  enableAudio = true,
}) => {
  const brand = BRANDS[brandId as BrandId] ?? BRAND;
  const whooshSrc = hasPublicFile(brand.assets.whoosh)
    ? staticFile(brand.assets.whoosh)
    : remotionWhoosh;

  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.bgPrimary }}>
      {/* 1. Slow-zooming subtle backdrop */}
      <SlowZoomBackdrop brand={brand} />

      {/* 2. Atmospheric floating particles */}
      <ParticleField brand={brand} count={30} />

      {/* 3. Audio-reactive radial glow behind crest */}
      <AudioReactiveGlow brand={brand} />

      {/* 4. Center Hero: Custom SVG Emblem + Two-Tone Wordmark + Divider + Tagline */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 120px',
        }}
      >
        <ChannelLogo brand={brand} startFrame={TIMING.intro.crestStart} />
        <TextReveal brand={brand} startFrame={TIMING.intro.taglineStart} />
      </AbsoluteFill>

      {/* 5. Specular light sweep */}
      <LightSweep brand={brand} startFrame={65} durationFrames={65} />

      {/* 6. Cinematic vignette & subtle film grain */}
      <Vignette />
      <FilmGrain />

      {/* 7. Black fade-in & fade-out */}
      <BlackFadeTransition
        fadeInFrames={TIMING.intro.fadeInFrames}
        fadeOutStart={TIMING.intro.fadeOutStart}
      />

      {/* 8. Subtle whoosh SFX at crestStart with volume envelope */}
      {enableAudio && (
        <Sequence from={TIMING.intro.crestStart} durationInFrames={60}>
          <Audio
            src={whooshSrc}
            volume={(f) =>
              interpolate(f, [0, 8, 28, 55], [0, 0.45, 0.3, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
