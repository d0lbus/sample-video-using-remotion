import type {ReactNode} from "react";
import {Leaf} from "lucide-react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {tt} from "../styles/trackerTreeTheme";

type Accent = "green" | "blue" | "yellow" | "red";

const accentMap: Record<Accent, {bg: string; fg: string}> = {
  green: {
    bg: tt.colors.primarySoft,
    fg: tt.colors.primary
  },
  blue: {
    bg: tt.colors.secondarySoft,
    fg: tt.colors.secondary
  },
  yellow: {
    bg: tt.colors.tertiarySoft,
    fg: tt.colors.tertiary
  },
  red: {
    bg: tt.colors.dangerSoft,
    fg: tt.colors.danger
  }
};

export function FloatingTrackerCard({
  title,
  subtitle,
  accent = "green",
  icon,
  x,
  y,
  delay = 0,
  scatterX = 0,
  scatterY = 0,
  rotate = 0,
  mode = "enter",
  width = 320
}: {
  title: string;
  subtitle: string;
  accent?: Accent;
  icon?: ReactNode;
  x: number;
  y: number;
  delay?: number;
  scatterX?: number;
  scatterY?: number;
  rotate?: number;
  mode?: "enter" | "scatter";
  width?: number;
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 17,
      stiffness: 130,
      mass: 0.75
    }
  });

  const drift = interpolate(frame, [0, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const scatter = mode === "scatter" ? drift : 0;
  const colors = accentMap[accent];

  return (
    <div
      style={{
        position: "absolute",
        left: x + scatterX * scatter,
        top: y + scatterY * scatter,
        width,
        minHeight: 112,
        borderRadius: 28,
        background: "rgba(255,255,255,0.94)",
        border: `1px solid rgba(188,202,187,0.72)`,
        boxShadow: tt.shadow.card,
        padding: "22px 24px",
        opacity: enter,
        transform: `translateY(${(1 - enter) * 22}px) scale(${0.96 + enter * 0.04}) rotate(${rotate * scatter}deg)`
      }}
    >
      <div style={{display: "flex", alignItems: "center", gap: 14}}>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: colors.bg,
            color: colors.fg,
            flex: "0 0 auto"
          }}
        >
          {icon || <Leaf size={22} strokeWidth={2.5} />}
        </div>

        <div style={{minWidth: 0}}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: -0.4,
              color: tt.colors.text,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {title}
          </div>

          <div
            style={{
              marginTop: 5,
              fontSize: 13,
              fontWeight: 650,
              color: tt.colors.muted,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  );
}
