import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface LightSweepProps {
  goldBright: string;
  gold: string;
  goldDeep: string;
}

export const LightSweep: React.FC<LightSweepProps> = ({
  goldBright,
  gold,
  goldDeep,
}) => {
  const frame = useCurrentFrame();

  // Intro sweep: 0 -> 14
  const introProgress = interpolate(frame, [0, 14], [-0.35, 1.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const introFlashOpacity = interpolate(frame, [0, 8, 15], [0, 0.72, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const introSweepOpacity = interpolate(frame, [0, 4, 12, 16], [0, 0.95, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit sweep: 114 -> 134 (same diagonal direction)
  const exitProgress = interpolate(frame, [114, 134], [-0.35, 1.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitFlashOpacity = interpolate(frame, [114, 124, 133, 134], [0, 0.65, 0.15, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitSweepOpacity = interpolate(frame, [114, 120, 131, 134], [0, 0.95, 0.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const renderSweep = (progress: number, sweepOpacity: number, flashOpacity: number) => {
    if (sweepOpacity <= 0 && flashOpacity <= 0) return null;
    const translateX = (progress - 0.5) * 180;

    return (
      <>
        {flashOpacity > 0 && (
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 50% 50%, ${goldBright} 0%, ${gold}88 45%, transparent 85%)`,
              opacity: flashOpacity,
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}
          />
        )}
        {sweepOpacity > 0 && (
          <AbsoluteFill
            style={{
              overflow: 'hidden',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-35%',
                left: '-25%',
                width: '150%',
                height: '170%',
                transform: `translateX(${translateX}%) rotate(-22deg)`,
                background: `linear-gradient(90deg, transparent 0%, ${goldDeep}00 22%, ${gold}AA 42%, ${goldBright}FF 50%, ${gold}AA 58%, ${goldDeep}00 78%, transparent 100%)`,
                opacity: sweepOpacity,
                filter: 'blur(18px)',
                mixBlendMode: 'screen',
              }}
            />
          </AbsoluteFill>
        )}
      </>
    );
  };

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {renderSweep(introProgress, introSweepOpacity, introFlashOpacity)}
      {renderSweep(exitProgress, exitSweepOpacity, exitFlashOpacity)}
    </AbsoluteFill>
  );
};
