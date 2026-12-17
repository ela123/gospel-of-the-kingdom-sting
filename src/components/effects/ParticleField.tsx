import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { BRAND, BrandConfig } from '../../config/brand';

export interface ParticleFieldProps {
  brand?: BrandConfig;
  count?: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  maxOpacity: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  brand = BRAND,
  count = 28,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: random(`px-${brand.id}-${i}`) * 1920,
      y: random(`py-${brand.id}-${i}`) * 1080,
      size: 1.8 + random(`ps-${brand.id}-${i}`) * 3.2,
      speedY: 0.25 + random(`pyv-${brand.id}-${i}`) * 0.55,
      driftX: (random(`pxv-${brand.id}-${i}`) - 0.5) * 0.35,
      phase: random(`pph-${brand.id}-${i}`) * Math.PI * 2,
      maxOpacity: 0.18 + random(`pop-${brand.id}-${i}`) * 0.38,
    }));
  }, [brand.id, count]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map((p) => {
        const y = ((p.y - frame * p.speedY) % 1080 + 1080) % 1080;
        const x = p.x + Math.sin(frame * 0.025 + p.phase) * 18 + frame * p.driftX;
        const twinkle = 0.55 + 0.45 * Math.sin(frame * 0.05 + p.phase);
        const fadeIn = interpolate(frame, [0, 30], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.id % 3 === 0 ? brand.colors.accentBright : brand.colors.accent,
              opacity: p.maxOpacity * twinkle * fadeIn,
              boxShadow: `0 0 ${p.size * 3}px ${brand.colors.accent}88`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
