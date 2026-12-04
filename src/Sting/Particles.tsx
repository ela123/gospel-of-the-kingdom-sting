import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';

interface ParticlesProps {
  goldBright: string;
  gold: string;
  width: number;
  height: number;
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
  baseOpacity: number;
  isBright: boolean;
}

export const Particles: React.FC<ParticlesProps> = ({
  goldBright,
  gold,
  width,
  height,
  count = 60,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: random(`px-${i}`) * width,
      y: random(`py-${i}`) * height,
      size: 2 + random(`ps-${i}`) * 4.5,
      speedY: 0.6 + random(`psy-${i}`) * 1.6,
      driftX: (random(`pdx-${i}`) - 0.5) * 28,
      phase: random(`pp-${i}`) * Math.PI * 2,
      baseOpacity: 0.25 + random(`po-${i}`) * 0.55,
      isBright: random(`pb-${i}`) > 0.5,
    }));
  }, [count, width, height]);

  const globalOpacity = interpolate(
    frame,
    [10, 24, 114, 132],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  if (globalOpacity <= 0) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: globalOpacity }}>
      {particles.map((p) => {
        const y = ((p.y - frame * p.speedY) % height + height) % height;
        const x = p.x + Math.sin(frame * 0.04 + p.phase) * p.driftX;
        const twinkle = 0.6 + 0.4 * Math.sin(frame * 0.09 + p.phase);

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
              backgroundColor: p.isBright ? goldBright : gold,
              opacity: p.baseOpacity * twinkle,
              boxShadow: `0 0 ${p.size * 2.2}px ${p.isBright ? goldBright : gold}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
