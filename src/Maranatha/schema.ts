import { z } from 'zod';

export const maranathaSchema = z.object({
  // Sunrise Horizon Palette (Sapphire Navy + Radiant Sunrise Gold + Warm Amber)
  sapphireDeep: z.string().default('#071A33'),
  sapphireMid: z.string().default('#0E294B'),
  sunriseGoldBright: z.string().default('#FFF1C1'),
  sunriseGold: z.string().default('#F4CA64'),
  sunriseGoldDeep: z.string().default('#C98E2B'),
  horizonAmber: z.string().default('#D97B29'),
  cream: z.string().default('#FFF8E7'),
  parchment: z.string().default('#F3E3BC'),

  // Assets (relative to public/)
  logoPath: z.string().default('maranatha/profile.jpeg'),
  bannerPath: z.string().default('maranatha/banner.jpeg'),
  showBanner: z.boolean().default(true),

  // Channel Identity & Bio
  channelName: z.string().default('Maranatha Gospel'),
  channelNameAm: z.string().default('ማራናታ ወንጌል'),
  channelHandle: z.string().default('@MaranathaGospel'),
  verseAm: z.string().default('ጌታ ኢየሱስ ሆይ ና! (ራእይ 22:20)'),
  verseEn: z.string().default('COME, LORD JESUS! • REVELATION 22:20'),
  taglineEn: z.string().default('Proclaiming the True Gospel • Preparing Hearts for His Return'),
  taglineAm: z.string().default('የእግዚአብሔርን ቃል በእውነትና በመንፈስ የምንካፈልበት መንፈሳዊ መድረክ'),

  // Nudge & Audio
  speed: z.number().min(0.5).max(3).step(0.1).default(1.5),
  sound: z.boolean().default(true),

  // Sound Effects (optional, default off)
  enableSfx: z.boolean().default(false),
  sfxMasterVolume: z.number().min(0).max(1).step(0.05).default(0.5),
  sfxWhooshInVolume: z.number().min(0).max(1).step(0.05).default(0.6),
  sfxLogoHitVolume: z.number().min(0).max(1).step(0.05).default(0.7),
  sfxPopVolume: z.number().min(0).max(1).step(0.05).default(0.5),
  sfxClickVolume: z.number().min(0).max(1).step(0.05).default(0.5),
  sfxBellDingVolume: z.number().min(0).max(1).step(0.05).default(0.55),
  sfxWhooshOutVolume: z.number().min(0).max(1).step(0.05).default(0.6),

  // Layout & Debug
  showSafeArea: z.boolean().default(false),
  isOverlay: z.boolean().default(false),
});

export type MaranathaProps = z.infer<typeof maranathaSchema>;
export const defaultMaranathaProps: MaranathaProps = maranathaSchema.parse({});
