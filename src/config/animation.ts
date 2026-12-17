import { Easing, SpringConfig } from 'remotion';

export const FPS = 30;

export const SPRING_CONFIGS = {
  emblem: {
    damping: 16,
    stiffness: 110,
    mass: 0.9,
  },
  wordmark: {
    damping: 18,
    stiffness: 120,
    mass: 0.8,
  },
  divider: {
    damping: 20,
    stiffness: 95,
    mass: 1,
  },
  gentle: {
    damping: 24,
    stiffness: 80,
    mass: 1.1,
  },
} satisfies Record<string, Partial<SpringConfig>>;

export const EASINGS = {
  cinematic: Easing.bezier(0.22, 1, 0.36, 1),
  smoothOut: Easing.out(Easing.cubic),
  smoothInOut: Easing.inOut(Easing.cubic),
  linear: Easing.linear,
} as const;

export const TIMING = {
  intro: {
    durationInFrames: 240,
    fadeInFrames: 30,
    crestStart: 15,
    taglineStart: 105,
    fadeOutStart: 205,
  },
} as const;
