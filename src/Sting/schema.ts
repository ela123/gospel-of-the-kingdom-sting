import { z } from 'zod';

export const stingSchema = z.object({
  // Brand Palette
  navyDeep: z.string().default('#0A1330'),
  navyMid: z.string().default('#16224A'),
  goldBright: z.string().default('#FFE2A0'),
  gold: z.string().default('#F2C46B'),
  goldDeep: z.string().default('#B9812F'),
  amberBrown: z.string().default('#6B3F1A'),
  maroonDark: z.string().default('#2A0F10'),
  cream: z.string().default('#FFF6E0'),
  parchment: z.string().default('#F3E3BC'),
  ink: z.string().default('#15161A'),
  accentRed: z.string().default('#C8102E'),

  // Assets (relative to public/)
  logoPath: z.string().default('brand/logo.jpg'),
  bannerPath: z.string().default('brand/banner.jpg'),
  showBanner: z.boolean().default(true),

  // Bilingual Copy
  titleEn: z.string().default('GOSPEL OF KINGDOM'),
  titleAm: z.string().default('የመንግሥቱ ወንጌል'),
  useTheInEnglish: z.boolean().default(false),
  handle: z.string().default(''),
  subscriberCount: z.string().default(''),
  likeEn: z.string().default('LIKE'),
  likeAm: z.string().default('ላይክ'),
  subscribeEn: z.string().default('SUBSCRIBE'),
  subscribeAm: z.string().default('ሰብስክራይብ'),
  shareEn: z.string().default('SHARE'),
  shareAm: z.string().default('ሼር'),
  taglineEn: z.string().default('Preaching the Good News of Jesus Christ'),
  taglineAm: z.string().default(''),

  // Nudge & Audio
  channelName: z.string().default('Gospel of Kingdom'),
  channelNameAm: z.string().default('የመንግሥቱ ወንጌል'),
  channelHandle: z.string().default(''),
  avatarSrc: z.string().default('brand/logo.jpg'),
  speed: z.number().min(0.5).max(3).step(0.1).default(1.5),
  sound: z.boolean().default(true),
  audioSrc: z.string().default(''),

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

export type StingProps = z.infer<typeof stingSchema>;
export const defaultStingProps: StingProps = stingSchema.parse({});
