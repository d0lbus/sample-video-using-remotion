import {MousePointer2} from "lucide-react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import {CaptionText, SceneBase, clampInterpolate} from "../components/Motion";
import {Sfx} from "../components/Sfx";
import {ActualDashboardFrame} from "../app-mockups/ActualDashboardFrame";
import {tt} from "../styles/trackerTreeTheme";

const LOGO_PHASE_END = 35;

function LogoClickIntro() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoEnter = spring({
    frame,
    fps,
    config: {
      damping: 17,
      stiffness: 130,
      mass: 0.75
    }
  });

  const logoExit = interpolate(frame, [30, LOGO_PHASE_END], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic)
  });

  const logoOpacity =
    interpolate(frame, [0, 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    }) * logoExit;

  const clickBoost = interpolate(frame, [27, 32], [0, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const logoScale = (0.82 + logoEnter * 0.18) * (1 + clickBoost);

  const cursorProgress = interpolate(frame, [12, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic)
  });

  const cursorX = 1160 + (1010 - 1160) * cursorProgress;
  const cursorY = 720 + (610 - 720) * cursorProgress;

  const clickPulse = interpolate(frame, [28, 34], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: logoOpacity,
        pointerEvents: "none"
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 400,
          height: 400,
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          background: "#ffffff",
          border: `3px solid ${tt.colors.primary}`,
          boxShadow: "0 28px 80px rgba(15,23,42,0.14)",
          overflow: "hidden"
        }}
      >
        <Img
          src={staticFile("logo/logo.jpg")}
          style={{
            width: 300,
            height: 300,
            objectFit: "contain",
            display: "block"
          }}
        />
      </div>

      {clickPulse > 0 ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 430,
            height: 430,
            borderRadius: "50%",
            transform: `translate(-50%, -50%) scale(${1 + (1 - clickPulse) * 0.18})`,
            border: `3px solid rgba(0,109,54,${clickPulse * 0.4})`,
            opacity: clickPulse
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          opacity: interpolate(frame, [10, 16, 34, 38], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          }),
          filter: "drop-shadow(0 14px 18px rgba(15,23,42,0.24))"
        }}
      >
        <MousePointer2 size={54} fill="white" color={tt.colors.text} strokeWidth={2.2} />
      </div>
    </div>
  );
}

function DashboardReveal() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const localFrame = frame - LOGO_PHASE_END;

  const enter = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 20,
      stiffness: 110,
      mass: 0.8
    }
  });

  const scale = 0.96 + enter * 0.04;
  const y = clampInterpolate(frame, [LOGO_PHASE_END, LOGO_PHASE_END + 28], [24, 0]);
  const opacity = clampInterpolate(frame, [LOGO_PHASE_END, LOGO_PHASE_END + 16], [0, 1]);

  return <ActualDashboardFrame scale={scale} y={y} opacity={opacity} />;
}

export function ProductRevealScene() {
  return (
    <SceneBase>
      <LogoClickIntro />
      <DashboardReveal />

      <CaptionText from={58} top={965}>
        One personal dashboard.
      </CaptionText>

      <Sfx src="sfx/ui-click-soft.wav" from={28} volume={0.16} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={35} volume={0.16} />
      <Sfx src="sfx/ui-final-logo-resolve.wav" from={48} volume={0.16} />
    </SceneBase>
  );
}