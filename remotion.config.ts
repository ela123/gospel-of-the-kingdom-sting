import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setTimeoutInMilliseconds(120000);
Config.setCodec('h264');
Config.setOutputLocation('out/sting.mp4');
