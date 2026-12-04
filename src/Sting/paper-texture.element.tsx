import {paper} from '@remotion/effects/paper';
import React from 'react';
import {
	Interactive,
	interpolate,
	Solid,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const PaperTextureInner: React.FC<{
	readonly colorFront?: string;
	readonly colorBack?: string;
	readonly opacity?: number;
}> = ({colorFront = '#FFF6E0', colorBack = '#F3E3BC', opacity = 1}) => {
	const frame = useCurrentFrame();
	const {durationInFrames, height, width} = useVideoConfig();

	return (
		<Solid
			color={colorBack}
			width={width}
			height={height}
			style={{opacity}}
			effects={[
				paper({
					colorFront,
					colorBack,
					seed: interpolate(frame, [0, durationInFrames], [0, 1000], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						posterize: 30,
					}),
				}),
			]}
		/>
	);
};

export const PaperTexture = Interactive.create({
	Component: PaperTextureInner,
	layout: 'absolute-fill',
});