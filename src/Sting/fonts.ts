import { loadFont as loadCinzel } from '@remotion/google-fonts/Cinzel';
import { loadFont as loadNotoSerifEthiopic } from '@remotion/google-fonts/NotoSerifEthiopic';

const cinzel = loadCinzel('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const notoEthiopic = loadNotoSerifEthiopic('normal', {
  weights: ['500', '700'],
  subsets: ['ethiopic'],
});

export const fontEn = cinzel.fontFamily;
export const fontAm = notoEthiopic.fontFamily;

export const waitForStingFonts = async (): Promise<void> => {
  await Promise.all([cinzel.waitUntilDone(), notoEthiopic.waitUntilDone()]);
};
