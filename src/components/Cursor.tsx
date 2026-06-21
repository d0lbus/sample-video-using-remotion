import {MousePointer2} from "lucide-react";
import {interpolate, useCurrentFrame} from "remotion";
import {tt} from "../styles/trackerTreeTheme";

export function Cursor({
  from = 0,
  startX,
  startY,
  endX,
  endY,
  clickAt
}: {
  from?: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  clickAt?: number;
}) {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [from, from + 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const x = startX + (endX - startX) * progress;
  const y = startY + (endY - startY) * progress;

  const clickPulse =
    typeof clickAt === "number"
      ? interpolate(frame, [clickAt, clickAt + 8], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        })
      : 0;

  return (
    <>
      {clickPulse > 0 ? (
        <div
          style={{
            position: "absolute",
            left: x - 20,
            top: y - 20,
            width: 46,
            height: 46,
            borderRadius: "50%",
            background: "rgba(74,222,128,0.28)",
            border: `2px solid rgba(0,109,54,${clickPulse})`,
            transform: `scale(${1 + (1 - clickPulse) * 0.75})`,
            opacity: clickPulse
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          color: tt.colors.text,
          filter: "drop-shadow(0 10px 16px rgba(15,23,42,0.22))"
        }}
      >
        <MousePointer2 size={34} fill="white" strokeWidth={2.2} />
      </div>
    </>
  );
}
