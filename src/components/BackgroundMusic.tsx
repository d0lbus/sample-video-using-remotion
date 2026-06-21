import {Html5Audio, interpolate, staticFile, useVideoConfig} from "remotion";

const MUSIC_START_SECONDS = 0.40;
const MUSIC_VOLUME = 0.4;

export function BackgroundMusic() {
  const {fps, durationInFrames} = useVideoConfig();

  const musicTrimStartFrame = Math.round(MUSIC_START_SECONDS * fps);

  const fadeInFrames = 1;
  const fadeOutFrames = 90;

  return (
    <Html5Audio
      src={staticFile("music/background-music.wav")}
      trimBefore={musicTrimStartFrame}
      trimAfter={musicTrimStartFrame + durationInFrames}
      volume={(frame) => {
        const fadeIn = interpolate(frame, [0, fadeInFrames], [0, MUSIC_VOLUME], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const fadeOut = interpolate(
          frame,
          [durationInFrames - fadeOutFrames, durationInFrames],
          [MUSIC_VOLUME, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        return Math.min(fadeIn, fadeOut);
      }}
    />
  );
}