import {Html5Audio, Sequence, staticFile} from "remotion";

const ENABLE_AUDIO = false;

type SfxProps = {
  src: string;
  from: number;
  volume?: number;
  trimBefore?: number;
  trimAfter?: number;
};

export function Sfx({
  src,
  from,
  volume = 0.18,
  trimBefore,
  trimAfter
}: SfxProps) {
  if (!ENABLE_AUDIO) {
    return null;
  }

  return (
    <Sequence from={from}>
      <Html5Audio
        src={staticFile(src)}
        volume={volume}
        trimBefore={trimBefore}
        trimAfter={trimAfter}
      />
    </Sequence>
  );
}
