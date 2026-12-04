import React from 'react';
import { Audio, Sequence, getStaticFiles, staticFile } from 'remotion';
import { StingProps } from './schema';

const hasPublicFile = (path: string): boolean => {
  try {
    return getStaticFiles().some((f) => f.name === path);
  } catch {
    return false;
  }
};

export const StingAudio: React.FC<{ props: StingProps }> = ({ props }) => {
  if (!props.enableSfx) {
    return null;
  }

  const master = props.sfxMasterVolume;
  const cues: Array<{ name: string; file: string; from: number; volume: number }> = [
    { name: 'whoosh-in', file: 'sfx/whoosh-in.mp3', from: 0, volume: props.sfxWhooshInVolume * master },
    { name: 'logo-hit', file: 'sfx/logo-hit.mp3', from: 12, volume: props.sfxLogoHitVolume * master },
    { name: 'pop-1', file: 'sfx/pop.mp3', from: 75, volume: props.sfxPopVolume * master },
    { name: 'pop-2', file: 'sfx/pop.mp3', from: 81, volume: props.sfxPopVolume * master },
    { name: 'pop-3', file: 'sfx/pop.mp3', from: 87, volume: props.sfxPopVolume * master },
    { name: 'click', file: 'sfx/click.mp3', from: 92, volume: props.sfxClickVolume * master },
    { name: 'bell-ding', file: 'sfx/bell-ding.mp3', from: 95, volume: props.sfxBellDingVolume * master },
    { name: 'whoosh-out', file: 'sfx/whoosh-out.mp3', from: 114, volume: props.sfxWhooshOutVolume * master },
  ];

  return (
    <>
      {cues.map((cue) => {
        if (!hasPublicFile(cue.file) || cue.volume <= 0) {
          return null;
        }
        return (
          <Sequence key={cue.name} from={cue.from}>
            <Audio src={staticFile(cue.file)} volume={cue.volume} />
          </Sequence>
        );
      })}
    </>
  );
};
