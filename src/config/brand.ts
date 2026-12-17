import { loadFont as loadCinzel } from '@remotion/google-fonts/Cinzel';
import { loadFont as loadPlusJakartaSans } from '@remotion/google-fonts/PlusJakartaSans';

const cinzel = loadCinzel('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const plusJakartaSans = loadPlusJakartaSans('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

export type BrandId = 'maranatha' | 'gospel';

export interface BrandConfig {
  id: BrandId;
  name: string;
  nameFirst: string;
  nameSecond: string;
  tagline: string;
  handle: string;
  niche: string;
  emblemVariant: 'sunrise-cross' | 'crown-cross';
  colors: {
    accent: string;
    accentBright: string;
    accentDeep: string;
    accentSecondary: string;
    bgPrimary: string;
    bgSecondary: string;
    textPrimary: string;
    textMuted: string;
  };
  gradients: {
    background: string;
    accentLine: string;
    glow: string;
  };
  fonts: {
    display: string;
    body: string;
  };
  assets: {
    banner: string;
    profile: string;
    whoosh: string;
  };
}

const SHARED_FONTS = {
  display: cinzel.fontFamily,
  body: plusJakartaSans.fontFamily,
};

export const BRAND_MARANATHA: BrandConfig = {
  id: 'maranatha',
  name: 'Maranatha Gospel',
  nameFirst: 'MARANATHA',
  nameSecond: 'GOSPEL',
  tagline: 'Proclaiming the True Gospel • Preparing Hearts for His Return',
  handle: '@MaranathaGospel',
  niche: 'Sacred Cinematic Ministry',
  emblemVariant: 'sunrise-cross',
  colors: {
    accent: '#F4CA64',
    accentBright: '#FFF1C1',
    accentDeep: '#C98E2B',
    accentSecondary: '#D97B29',
    bgPrimary: '#071A33',
    bgSecondary: '#0E294B',
    textPrimary: '#FFF8E7',
    textMuted: '#F3E3BC',
  },
  gradients: {
    background: 'radial-gradient(ellipse at 50% 42%, #0E294B 0%, #071A33 65%, #040E1C 100%)',
    accentLine: 'linear-gradient(90deg, transparent 0%, #C98E2B 20%, #FFF1C1 50%, #C98E2B 80%, transparent 100%)',
    glow: 'radial-gradient(circle, rgba(244, 202, 100, 0.34) 0%, rgba(217, 123, 41, 0.14) 45%, transparent 72%)',
  },
  fonts: SHARED_FONTS,
  assets: {
    banner: 'maranatha/banner.jpeg',
    profile: 'maranatha/profile.jpeg',
    whoosh: 'assets/whoosh.wav',
  },
};

export const BRAND_GOSPEL: BrandConfig = {
  id: 'gospel',
  name: 'Gospel of Kingdom',
  nameFirst: 'GOSPEL OF',
  nameSecond: 'KINGDOM',
  tagline: 'Preaching the Good News of Jesus Christ',
  handle: '@GospelOfKingdom',
  niche: 'Royal Sacred Ministry',
  emblemVariant: 'crown-cross',
  colors: {
    accent: '#F2C46B',
    accentBright: '#FFE2A0',
    accentDeep: '#B9812F',
    accentSecondary: '#C8102E',
    bgPrimary: '#0A1330',
    bgSecondary: '#16224A',
    textPrimary: '#FFF6E0',
    textMuted: '#F3E3BC',
  },
  gradients: {
    background: 'radial-gradient(ellipse at 50% 42%, #16224A 0%, #0A1330 65%, #050918 100%)',
    accentLine: 'linear-gradient(90deg, transparent 0%, #B9812F 20%, #FFE2A0 50%, #B9812F 80%, transparent 100%)',
    glow: 'radial-gradient(circle, rgba(242, 196, 107, 0.32) 0%, rgba(185, 129, 47, 0.14) 45%, transparent 72%)',
  },
  fonts: SHARED_FONTS,
  assets: {
    banner: 'brand/banner.jpg',
    profile: 'brand/logo.jpg',
    whoosh: 'assets/whoosh.wav',
  },
};

export const BRANDS: Record<BrandId, BrandConfig> = {
  maranatha: BRAND_MARANATHA,
  gospel: BRAND_GOSPEL,
};

/** Default brand used by MainIntro when no override is supplied. */
export const BRAND: BrandConfig = BRAND_MARANATHA;
