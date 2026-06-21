import {Composition} from "remotion";
import {TrackerTreeLaunchPart1} from "./compositions/TrackerTreeLaunchPart1";

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="tracker-tree-launch-part-1"
        component={TrackerTreeLaunchPart1}
        durationInFrames={1680}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
}
