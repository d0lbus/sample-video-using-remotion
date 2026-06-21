import type {CSSProperties, ReactNode} from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import {
  CheckCircle2,
  CheckSquare,
  CreditCard,
  Flame,
  FolderKanban,
  Leaf,
  Plus,
  Repeat2,
  Target,
  Wallet
} from "lucide-react";
import {Sfx} from "../components/Sfx";
import {tt} from "../styles/trackerTreeTheme";

function clamp(
  frame: number,
  input: [number, number],
  output: [number, number],
  easing = Easing.out(Easing.cubic)
) {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing
  });
}

function SceneShell({children}: {children: ReactNode}) {
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: tt.font,
        color: tt.colors.text,
        background:
          "radial-gradient(circle at 82% 12%, rgba(220,252,231,0.62), transparent 32%), radial-gradient(circle at 12% 88%, rgba(219,234,254,0.5), transparent 32%), #f8f9ff"
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.18,
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)",
          backgroundSize: "46px 46px"
        }}
      />

      {children}
    </AbsoluteFill>
  );
}

function PopCard({
  children,
  delay = 0,
  style
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.82
    }
  });

  return (
    <div
      style={{
        opacity: clamp(frame, [delay, delay + 14], [0, 1]),
        transform: `translateY(${(1 - enter) * 28}px) scale(${0.96 + enter * 0.04})`,
        ...style
      }}
    >
      {children}
    </div>
  );
}

function MiniLabel({
  children,
  icon
}: {
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        color: tt.colors.primary,
        fontSize: 14,
        fontWeight: 900,
        letterSpacing: 3,
        textTransform: "uppercase"
      }}
    >
      {icon}
      {children}
    </div>
  );
}

function TrackerButton({
  children,
  variant = "primary"
}: {
  children: ReactNode;
  variant?: "primary" | "soft";
}) {
  return (
    <div
      style={{
        height: 54,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        padding: "0 24px",
        background: variant === "primary" ? tt.colors.primary : tt.colors.primarySoft,
        color: variant === "primary" ? "#fff" : tt.colors.primary,
        fontSize: 17,
        fontWeight: 900,
        boxShadow: variant === "primary" ? tt.shadow.green : "none"
      }}
    >
      {children}
    </div>
  );
}

function ProgressLine({
  progress,
  delay = 0,
  tone = "green",
  height = 12
}: {
  progress: number;
  delay?: number;
  tone?: "green" | "blue" | "yellow" | "red";
  height?: number;
}) {
  const frame = useCurrentFrame();

  const color =
    tone === "blue"
      ? tt.colors.secondary
      : tone === "yellow"
        ? tt.colors.tertiary
        : tone === "red"
          ? tt.colors.danger
          : tt.colors.primary;

  const width = clamp(frame, [delay, delay + 34], [0, progress]);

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
          height: "100%",
          width: `${width}%`,
          borderRadius: 999,
          background: color
        }}
      />
    </div>
  );
}

function SubtaskRow({
  title,
  cost,
  delay,
  done = false
}: {
  title: string;
  cost?: string;
  delay: number;
  done?: boolean;
}) {
  return (
    <PopCard delay={delay}>
      <div
        style={{
          height: 58,
          borderRadius: 17,
          background: tt.colors.surfaceLow,
          display: "grid",
          gridTemplateColumns: "42px 1fr auto",
          alignItems: "center",
          gap: 12,
          padding: "0 16px",
          marginTop: 10
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: done ? tt.colors.primarySoft : "#fff",
            color: done ? tt.colors.primary : tt.colors.muted,
            border: `1px solid ${done ? "rgba(0,109,54,0.22)" : "rgba(188,202,187,0.65)"}`
          }}
        >
          {done ? <CheckCircle2 size={18} /> : <CheckSquare size={17} />}
        </div>

        <div style={{fontSize: 17, fontWeight: 850}}>{title}</div>

        {cost ? (
          <div
            style={{
              borderRadius: 999,
              background: "#fff",
              padding: "8px 12px",
              fontSize: 14,
              fontWeight: 900,
              color: tt.colors.primary
            }}
          >
            {cost}
          </div>
        ) : null}
      </div>
    </PopCard>
  );
}

export function GoalCreationScene() {
  const frame = useCurrentFrame();
  const progress = clamp(frame, [48, 130], [0, 60]);

  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 86,
          width: 1680,
          height: 900,
          display: "grid",
          gridTemplateColumns: "780px 1fr",
          gap: 34,
          alignItems: "stretch"
        }}
      >
        <PopCard
          delay={0}
          style={{
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 36
          }}
        >
          <MiniLabel icon={<Plus size={18} />}>Create branch</MiniLabel>

          <h1
            style={{
              margin: "24px 0 10px",
              fontSize: 54,
              lineHeight: 1,
              letterSpacing: -2.4,
              fontWeight: 900
            }}
          >
            Move to a New Apartment
          </h1>

          <div
            style={{
              fontSize: 18,
              lineHeight: 1.5,
              fontWeight: 700,
              color: tt.colors.muted,
              maxWidth: 650
            }}
          >
            A big life goal becomes easier when every step has a clear place.
          </div>

          <div
            style={{
              marginTop: 30,
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 14
            }}
          >
            {[
              {title: "Project", active: true, icon: <FolderKanban size={22} />},
              {title: "Routine", active: false, icon: <Repeat2 size={22} />},
              {title: "One-time", active: false, icon: <CheckSquare size={22} />}
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  height: 110,
                  borderRadius: 28,
                  border: `1px solid ${item.active ? tt.colors.primaryBright : tt.colors.outline}`,
                  background: item.active ? tt.colors.primarySoft : "#fff",
                  display: "grid",
                  placeItems: "center",
                  color: item.active ? tt.colors.primary : tt.colors.muted,
                  fontSize: 17,
                  fontWeight: 900
                }}
              >
                <div style={{display: "grid", justifyItems: "center", gap: 10}}>
                  {item.icon}
                  {item.title}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 30,
              borderRadius: 28,
              border: `1px solid ${tt.colors.outline}`,
              padding: 22
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <div>
                <div style={{fontSize: 15, fontWeight: 900, letterSpacing: 2.5, color: tt.colors.primary}}>
                  SUBTASKS
                </div>
                <div style={{fontSize: 18, fontWeight: 700, color: tt.colors.muted, marginTop: 5}}>
                  Five clear actions. Three already done.
                </div>
              </div>

              <TrackerButton variant="soft">
                <Plus size={18} />
                Add
              </TrackerButton>
            </div>

            <SubtaskRow title="Shortlist rental options" delay={20} done />
            <SubtaskRow title="Schedule room viewing" delay={32} done />
            <SubtaskRow title="Prepare requirements" delay={44} done />
            <SubtaskRow title="Pay reservation fee" delay={56} />
            <SubtaskRow title="Book moving day" delay={68} />
          </div>
        </PopCard>

        <PopCard
          delay={18}
          style={{
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 36,
            display: "grid",
            gridTemplateRows: "auto 1fr auto",
            overflow: "hidden"
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 22}}>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: tt.colors.primarySoft,
                color: tt.colors.primary
              }}
            >
              <Leaf size={34} />
            </div>

            <div>
              <MiniLabel>Progress grows</MiniLabel>
              <div style={{fontSize: 32, fontWeight: 900, marginTop: 6}}>
                New Apartment Move
              </div>
            </div>
          </div>

          <div style={{display: "grid", placeItems: "center"}}>
            <div
              style={{
                width: 360,
                height: 360,
                borderRadius: "50%",
                padding: 24,
                background: `conic-gradient(${tt.colors.primary} ${progress * 3.6}deg, rgba(0,109,54,0.12) 0deg)`,
                boxShadow: "0 28px 80px rgba(15,23,42,0.08)"
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "#fff",
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <div style={{textAlign: "center"}}>
                  <div
                    style={{
                      fontSize: 88,
                      lineHeight: 1,
                      fontWeight: 900,
                      color: tt.colors.primary,
                      letterSpacing: -4
                    }}
                  >
                    {Math.round(progress)}%
                  </div>
                  <div style={{marginTop: 12, fontSize: 20, fontWeight: 850}}>
                    3 of 5 subtasks
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 3,
                textTransform: "uppercase"
              }}
            >
              <span>Project progress</span>
              <span>60%</span>
            </div>

            <div style={{marginTop: 14}}>
              <ProgressLine progress={60} delay={42} height={15} />
            </div>
          </div>
        </PopCard>
      </div>

      <Sfx src="sfx/ui-card-pop.wav" from={20} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={32} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={44} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={56} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={68} volume={0.1} />
    </SceneShell>
  );
}

function GrowthStatBox({
  icon,
  label,
  value,
  tone,
  delay
}: {
  icon: ReactNode;
  label: string;
  value: string;
  tone: "green" | "blue" | "yellow";
  delay: number;
}) {
  const color =
    tone === "blue"
      ? tt.colors.secondary
      : tone === "yellow"
        ? tt.colors.tertiary
        : tt.colors.primary;

  const bg =
    tone === "blue"
      ? tt.colors.secondarySoft
      : tone === "yellow"
        ? tt.colors.tertiarySoft
        : tt.colors.primarySoft;

  return (
    <PopCard delay={delay}>
      <div
        style={{
          height: 176,
          borderRadius: 28,
          background: "#fff",
          border: `1px solid rgba(188,202,187,0.48)`,
          boxShadow: "0 10px 24px rgba(15,23,42,0.045)",
          padding: 24,
          display: "grid",
          alignContent: "center",
          gap: 10
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            background: bg,
            color,
            display: "grid",
            placeItems: "center"
          }}
        >
          {icon}
        </div>

        <div
          style={{
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: tt.colors.text
          }}
        >
          {label}
        </div>

        <div style={{fontSize: 40, lineHeight: 1, fontWeight: 900, color: tt.colors.text}}>
          {value}
        </div>
      </div>
    </PopCard>
  );
}

function GrowthDay({
  day,
  count,
  active,
  large = false,
  delay
}: {
  day: string;
  count: number;
  active: boolean;
  large?: boolean;
  delay: number;
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 130,
      mass: 0.82
    }
  });

  const size = active ? (large ? 126 : 76) : 66;

  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        display: "grid",
        justifyItems: "center",
        gap: 9,
        transform: `scale(${0.9 + enter * 0.1})`,
        opacity: clamp(frame, [delay, delay + 12], [0, 1])
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: active ? tt.colors.primary : "#fff",
          color: active ? "#fff" : "#cbd5e1",
          display: "grid",
          placeItems: "center",
          border: active ? `1px solid ${tt.colors.primary}` : "1px solid rgba(203,213,225,0.7)",
          boxShadow: active ? "0 18px 34px rgba(0,109,54,0.22)" : "0 8px 20px rgba(15,23,42,0.055)"
        }}
      >
        {active ? (
          <Leaf size={large ? 34 : 24} />
        ) : (
          <div style={{width: 9, height: 9, borderRadius: "50%", background: "#cbd5e1"}} />
        )}
      </div>

      <div style={{fontSize: 15, fontWeight: 900, color: tt.colors.text}}>{day}</div>

      <div style={{fontSize: 14, fontWeight: 850, color: active ? tt.colors.primary : tt.colors.muted}}>
        {count}
      </div>
    </div>
  );
}

export function RoutineConsistencyScene() {
  const frame = useCurrentFrame();

  const growth = clamp(frame, [18, 110], [0, 58]);
  const goalProgress = clamp(frame, [24, 94], [0, 43]);

  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 0,
          width: 1864,
          height: 1080,
          display: "grid",
          gridTemplateRows: "590px 1fr",
          gap: 24
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 470px",
            gap: 24,
            minHeight: 0
          }}
        >
          <PopCard
            delay={0}
            style={{
              position: "relative",
              height: "100%",
              borderRadius: 34,
              background: "#fff",
              border: `1px solid ${tt.colors.outline}`,
              boxShadow: tt.shadow.cardLift,
              padding: 52,
              overflow: "hidden"
            }}
          >
            <div
              style={{
                position: "absolute",
                right: -76,
                top: -86,
                width: 300,
                height: 300,
                borderRadius: "50%",
                background: tt.colors.primarySoft,
                opacity: 0.7,
                filter: "blur(44px)"
              }}
            />

            <div
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "1fr 340px",
                gap: 36,
                alignItems: "center",
                height: "100%"
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    height: 58,
                    borderRadius: 999,
                    background: tt.colors.primarySoft,
                    color: tt.colors.primary,
                    padding: "0 18px",
                    fontSize: 22,
                    fontWeight: 900
                  }}
                >
                  <Leaf size={21} />
                  Steady Sprout
                </div>

                <h1
                  style={{
                    margin: "36px 0 0",
                    fontSize: 72,
                    lineHeight: 0.98,
                    letterSpacing: -2.4,
                    fontWeight: 900,
                    maxWidth: 650
                  }}
                >
                  Your tree is currently at<br />58% growth.
                </h1>

                <div
                  style={{
                    marginTop: 24,
                    display: "grid",
                    gridTemplateColumns: "250px 250px 250px",
                    gap: 22
                  }}
                >
                  <GrowthStatBox icon={<CheckCircle2 size={23} />} label="Today" value="3" tone="green" delay={12} />
                  <GrowthStatBox icon={<Target size={23} />} label="7 Days" value="12" tone="blue" delay={22} />
                  <GrowthStatBox icon={<span style={{fontSize: 24, fontWeight: 900}}>→</span>} label="Change" value="+58%" tone="yellow" delay={32} />
                </div>
              </div>

              <div
                style={{
                  width: 360,
                  height: 360,
                  borderRadius: "50%",
                  padding: 16,
                  background: `conic-gradient(${tt.colors.primary} ${growth * 3.6}deg, #dbeafe 0deg)`,
                  boxShadow: "0 24px 70px rgba(15,23,42,0.08)",
                  justifySelf: "center"
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    background: "#fff",
                    display: "grid",
                    placeItems: "center"
                  }}
                >
                  <div style={{textAlign: "center"}}>
                    <Leaf size={34} color={tt.colors.primary} />
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 82,
                        lineHeight: 1,
                        fontWeight: 900,
                        letterSpacing: -3,
                        color: tt.colors.text
                      }}
                    >
                      {Math.round(growth)}%
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 13,
                        fontWeight: 900,
                        letterSpacing: 4,
                        textTransform: "uppercase"
                      }}
                    >
                      Growth
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PopCard>

          <PopCard
            delay={14}
            style={{
              height: "100%",
              borderRadius: 34,
              background: "linear-gradient(135deg, #fffbe7, #fff7d6)",
              border: `1px solid rgba(245,158,11,0.35)`,
              boxShadow: tt.shadow.cardLift,
              padding: 52,
              display: "grid",
              gridTemplateRows: "auto 1fr auto",
              overflow: "hidden"
            }}
          >
            <div style={{display: "grid", justifyItems: "center"}}>
              <div
                style={{
                  width: 122,
                  height: 122,
                  borderRadius: "50%",
                  background: "#fff",
                  color: tt.colors.tertiary,
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 12px 26px rgba(15,23,42,0.08)"
                }}
              >
                <Flame size={44} />
              </div>

              <div
                style={{
                  marginTop: 16,
                  display: "inline-flex",
                  alignItems: "center",
                  height: 30,
                  borderRadius: 999,
                  background: tt.colors.tertiary,
                  color: "#fff",
                  padding: "0 16px",
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: 3,
                  textTransform: "uppercase"
                }}
              >
                Started
              </div>
            </div>

            <div style={{display: "grid", placeItems: "center", textAlign: "center"}}>
              <div style={{fontSize: 78, lineHeight: 1, fontWeight: 900, color: tt.colors.text}}>
                3
              </div>

              <div style={{marginTop: 10, fontSize: 26, fontWeight: 900}}>Days</div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 15,
                  fontWeight: 900,
                  letterSpacing: 3.4,
                  textTransform: "uppercase",
                  color: tt.colors.text
                }}
              >
                <span>7-day goal</span>
                <span>4 left</span>
              </div>

              <div
                style={{
                  marginTop: 12,
                  height: 11,
                  width: "100%",
                  borderRadius: 999,
                  background: "#e5efe4",
                  overflow: "hidden"
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${goalProgress}%`,
                    borderRadius: 999,
                    background: tt.colors.primary
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: 24,
                  borderRadius: 28,
                  background: "rgba(255,255,255,0.72)",
                  padding: 22
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: 3.4,
                    textTransform: "uppercase",
                    color: tt.colors.tertiary
                  }}
                >
                  Longest run
                </div>

                <div style={{marginTop: 10, fontSize: 28, fontWeight: 900}}>5 days</div>
              </div>
            </div>
          </PopCard>
        </div>

        <PopCard
          delay={26}
          style={{
            height: "100%",
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 34
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 24
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 42,
                  lineHeight: 1,
                  fontWeight: 900,
                  letterSpacing: -1.4
                }}
              >
                Weekly Growth Path
              </h2>

              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: 22,
                  fontWeight: 700,
                  color: tt.colors.muted
                }}
              >
                Your recent completed actions, shown as a weekly trail.
              </p>
            </div>

            <div
              style={{
                height: 48,
                borderRadius: 999,
                background: "#fff",
                border: `1px solid ${tt.colors.outline}`,
                boxShadow: tt.shadow.card,
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "0 22px",
                color: tt.colors.primary,
                fontSize: 22,
                fontWeight: 900
              }}
            >
              Add progress
              <Plus size={19} />
            </div>
          </div>

          <div
            style={{
              marginTop: 42,
              height: 310,
              borderRadius: 32,
              background: tt.colors.surfaceLow,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              alignItems: "center",
              padding: "0 58px"
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 136,
                height: 6,
                borderRadius: 999,
                background: "#d8e3f4"
              }}
            />

            <GrowthDay day="Mon" count={2} active delay={34} />
            <GrowthDay day="Tue" count={1} active delay={44} />
            <GrowthDay day="Wed" count={0} active={false} delay={54} />
            <GrowthDay day="Thu" count={3} active delay={64} />
            <GrowthDay day="Fri" count={1} active delay={74} />
            <GrowthDay day="Sat" count={5} active large delay={84} />
            <GrowthDay day="Sun" count={0} active={false} delay={94} />
          </div>
        </PopCard>
      </div>

      <Sfx src="sfx/ui-card-pop.wav" from={14} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={26} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={64} volume={0.1} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={140} volume={0.12} />
    </SceneShell>
  );
}

function BudgetMetric({
  label,
  value,
  tone,
  delay
}: {
  label: string;
  value: string;
  tone: "green" | "blue" | "yellow" | "red";
  delay: number;
}) {
  const color =
    tone === "blue"
      ? tt.colors.secondary
      : tone === "yellow"
        ? tt.colors.tertiary
        : tone === "red"
          ? tt.colors.danger
          : tt.colors.primary;

  const bg =
    tone === "blue"
      ? tt.colors.secondarySoft
      : tone === "yellow"
        ? tt.colors.tertiarySoft
        : tone === "red"
          ? tt.colors.dangerSoft
          : tt.colors.primarySoft;

  return (
    <PopCard delay={delay}>
      <div
        style={{
          borderRadius: 26,
          background: bg,
          padding: 24,
          minHeight: 126
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: "uppercase",
            color
          }}
        >
          {label}
        </div>

        <div
          style={{
            marginTop: 16,
            fontSize: 46,
            lineHeight: 1,
            fontWeight: 900,
            color,
            letterSpacing: -1.8
          }}
        >
          {value}
        </div>
      </div>
    </PopCard>
  );
}

export function BudgetGoalScene() {
  const frame = useCurrentFrame();
  const used = clamp(frame, [40, 120], [0, 62]);

  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 88,
          width: 1680,
          height: 904,
          display: "grid",
          gridTemplateColumns: "1fr 620px",
          gap: 34
        }}
      >
        <PopCard
          delay={0}
          style={{
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 38,
            overflow: "hidden"
          }}
        >
          <MiniLabel icon={<Wallet size={18} />}>Budget goal</MiniLabel>

          <h1
            style={{
              margin: "24px 0 0",
              fontSize: 68,
              lineHeight: 0.95,
              letterSpacing: -3.4,
              fontWeight: 900
            }}
          >
            Camera Setup Fund
          </h1>

          <div
            style={{
              marginTop: 18,
              fontSize: 26,
              lineHeight: 1.45,
              fontWeight: 750,
              color: tt.colors.muted,
              maxWidth: 820
            }}
          >
            Goals that cost money keep the plan, spending, and remaining amount in one place.
          </div>

          <div
            style={{
              marginTop: 42,
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 22
            }}
          >
            <BudgetMetric label="Planned" value="₱8,000" tone="blue" delay={18} />
            <BudgetMetric label="Spent" value="₱3,200" tone="red" delay={34} />
            <BudgetMetric label="Remaining" value="₱3,400" tone="green" delay={50} />
          </div>

          <div
            style={{
              marginTop: 42,
              borderRadius: 30,
              background: tt.colors.surfaceLow,
              padding: 26
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <div>
                <MiniLabel icon={<CreditCard size={18} />}>Costed actions</MiniLabel>
                <div style={{fontSize: 20, fontWeight: 750, color: tt.colors.muted, marginTop: 8}}>
                  Subtasks can carry cost, status, and due date.
                </div>
              </div>

              <TrackerButton variant="soft">
                <Plus size={18} />
                Add cost
              </TrackerButton>
            </div>

            <SubtaskRow title="Buy tripod" cost="₱1,200" delay={72} done />
            <SubtaskRow title="Lighting kit" cost="₱2,000" delay={88} done />
            <SubtaskRow title="Microphone upgrade" cost="₱1,400" delay={104} />
          </div>
        </PopCard>

        <PopCard
          delay={24}
          style={{
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 38,
            display: "grid",
            gridTemplateRows: "auto 1fr auto"
          }}
        >
          <div>
            <MiniLabel icon={<Leaf size={18} />}>Budget used</MiniLabel>
            <div
              style={{
                marginTop: 18,
                fontSize: 42,
                fontWeight: 900,
                letterSpacing: -1.4
              }}
            >
              Know what is still needed.
            </div>
          </div>

          <div style={{display: "grid", placeItems: "center"}}>
            <div
              style={{
                width: 350,
                height: 350,
                borderRadius: "50%",
                padding: 24,
                background: `conic-gradient(${tt.colors.primary} ${used * 3.6}deg, rgba(0,109,54,0.12) 0deg)`
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "#fff",
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <div style={{textAlign: "center"}}>
                  <div
                    style={{
                      fontSize: 90,
                      lineHeight: 1,
                      fontWeight: 900,
                      color: tt.colors.primary,
                      letterSpacing: -4
                    }}
                  >
                    {Math.round(used)}%
                  </div>
                  <div style={{marginTop: 12, fontSize: 20, fontWeight: 850}}>
                    of planned budget
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{display: "grid", gap: 16}}>
            <div style={{display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 900}}>
              <span>Pending</span>
              <span style={{color: tt.colors.tertiary}}>₱1,400</span>
            </div>
            <ProgressLine progress={32} delay={122} tone="yellow" height={12} />

            <div style={{display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 900}}>
              <span>Left</span>
              <span style={{color: tt.colors.primary}}>₱3,400</span>
            </div>
            <ProgressLine progress={42} delay={136} height={12} />
          </div>
        </PopCard>
      </div>

      <Sfx src="sfx/ui-card-pop.wav" from={18} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={34} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={50} volume={0.1} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={218} volume={0.12} />
    </SceneShell>
  );
}