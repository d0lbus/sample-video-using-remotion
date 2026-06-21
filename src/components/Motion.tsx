import type {CSSProperties, ReactNode} from "react";
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {tt} from "../styles/trackerTreeTheme";

export function clampInterpolate(
  frame: number,
  input: [number, number],
  output: [number, number]
) {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic)
  });
}

export function useSoftEnter(delay = 0) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const value = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.8
    }
  });

  return {
    opacity: clampInterpolate(frame, [delay, delay + 12], [0, 1]),
    transform: `translateY(${(1 - value) * 18}px) scale(${0.985 + value * 0.015})`
  } satisfies CSSProperties;
}

export function SceneBase({children}: {children: ReactNode}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: tt.colors.background,
        fontFamily: tt.font,
        color: tt.colors.text
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -160,
          top: -180,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          filter: "blur(85px)",
          opacity: 0.7
        }}
      />

      <div
        style={{
          position: "absolute",
          left: -190,
          bottom: -210,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: tt.colors.secondarySoft,
          filter: "blur(95px)",
          opacity: 0.55
        }}
      />

      {children}
    </div>
  );
}

export function CaptionText({
  children,
  from = 0,
  top = 820
}: {
  children: ReactNode;
  from?: number;
  top?: number;
}) {
  const frame = useCurrentFrame();
  const opacity = clampInterpolate(frame, [from, from + 14], [0, 1]);
  const y = clampInterpolate(frame, [from, from + 14], [16, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        transform: `translateX(-50%) translateY(${y}px)`,
        opacity,
        padding: "18px 30px",
        borderRadius: tt.radius.pill,
        background: "rgba(255,255,255,0.9)",
        border: `1px solid rgba(188,202,187,0.72)`,
        boxShadow: tt.shadow.card,
        fontSize: 30,
        fontWeight: 850,
        color: tt.colors.text,
        letterSpacing: -0.5,
        whiteSpace: "nowrap"
      }}
    >
      {children}
    </div>
  );
}

export function AnimatedProgressBar({
  progress,
  startFrame = 0,
  duration = 32,
  height = 12,
  tone = "green"
}: {
  progress: number;
  startFrame?: number;
  duration?: number;
  height?: number;
  tone?: "green" | "blue" | "yellow";
}) {
  const frame = useCurrentFrame();

  const fill = clampInterpolate(frame, [startFrame, startFrame + duration], [0, progress]);

  const background =
    tone === "blue"
      ? tt.colors.secondary
      : tone === "yellow"
        ? tt.colors.tertiary
        : `linear-gradient(90deg, ${tt.colors.primary}, ${tt.colors.primaryBright})`;

  return (
    <div
      style={{
        height,
        width: "100%",
        borderRadius: 999,
        background: "#e5efe4",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          width: `${fill}%`,
          height: "100%",
          borderRadius: 999,
          background
        }}
      />
    </div>
  );
}
