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
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  Flame,
  FolderKanban,
  Layers3,
  Leaf,
  PauseCircle,
  Plus,
  ShieldCheck,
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
          "radial-gradient(circle at 82% 12%, rgba(220,252,231,0.62), transparent 32%), radial-gradient(circle at 10% 92%, rgba(219,234,254,0.52), transparent 34%), #f8f9ff"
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
        transform: `translateY(${(1 - enter) * 26}px) scale(${0.965 + enter * 0.035})`,
        ...style
      }}
    >
      {children}
    </div>
  );
}

function MiniLabel({
  children,
  icon,
  color = tt.colors.primary
}: {
  children: ReactNode;
  icon?: ReactNode;
  color?: string;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        color,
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

function SoftButton({
  children,
  primary = false
}: {
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <div
      style={{
        height: 54,
        borderRadius: 999,
        padding: "0 24px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        background: primary ? tt.colors.primary : tt.colors.primarySoft,
        color: primary ? "#fff" : tt.colors.primary,
        fontSize: 17,
        fontWeight: 900,
        boxShadow: primary ? tt.shadow.green : "none"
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
  height = 10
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
          width: `${width}%`,
          height: "100%",
          borderRadius: 999,
          background: color
        }}
      />
    </div>
  );
}

function SmallMetric({
  label,
  value,
  tone,
  icon,
  delay
}: {
  label: string;
  value: string;
  tone: "green" | "blue" | "yellow" | "red";
  icon: ReactNode;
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
          height: 138,
          borderRadius: 26,
          background: "#fff",
          border: `1px solid rgba(188,202,187,0.52)`,
          boxShadow: "0 12px 28px rgba(15,23,42,0.05)",
          padding: 22,
          display: "grid",
          alignContent: "center",
          gap: 14
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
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
            fontSize: 13,
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: "uppercase"
          }}
        >
          {label}
        </div>

        <div
          style={{
            fontSize: 34,
            lineHeight: 1,
            fontWeight: 900,
            color
          }}
        >
          {value}
        </div>
      </div>
    </PopCard>
  );
}

function DashboardHeroCard() {
  return (
    <PopCard
      delay={0}
      style={{
        borderRadius: 34,
        background: "#fff",
        border: `1px solid rgba(188,202,187,0.62)`,
        boxShadow: tt.shadow.cardLift,
        padding: 42,
        display: "grid",
        gridTemplateColumns: "1fr 610px",
        gap: 36,
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -120,
          width: 340,
          height: 340,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          filter: "blur(44px)",
          opacity: 0.7
        }}
      />

      <div style={{position: "relative"}}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            borderRadius: 999,
            border: `1px solid ${tt.colors.outline}`,
            background: "rgba(255,255,255,0.9)",
            boxShadow: tt.shadow.card,
            padding: "12px 18px",
            color: tt.colors.primary,
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: "uppercase"
          }}
        >
          <Leaf size={19} />
          Friday, July 18
        </div>

        <h1
          style={{
            margin: "34px 0 0",
            fontSize: 66,
            lineHeight: 0.98,
            letterSpacing: -3.4,
            fontWeight: 900
          }}
        >
          Good evening,
          <br />
          Maya
        </h1>

        <div
          style={{
            marginTop: 22,
            fontSize: 21,
            lineHeight: 1.4,
            fontWeight: 800,
            color: tt.colors.muted
          }}
        >
          4 projects · 2 routines · 8 done today
        </div>

        <div style={{marginTop: 34, display: "flex", gap: 18}}>
          <SoftButton primary>
            <Target size={22} />
            Start Focus
          </SoftButton>

          <SoftButton>
            <Plus size={22} />
            Create Task
          </SoftButton>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          borderRadius: 32,
          border: `1px solid ${tt.colors.outline}`,
          background: "rgba(255,255,255,0.92)",
          padding: 28,
          display: "grid",
          gridTemplateColumns: "250px 1fr",
          gap: 26,
          alignItems: "center"
        }}
      >
        <div>
          <MiniLabel icon={<Leaf size={18} />}>Progress Overview</MiniLabel>

          <div
            style={{
              marginTop: 24,
              width: 220,
              height: 220,
              borderRadius: "50%",
              padding: 13,
              background: `conic-gradient(${tt.colors.primary} 248deg, #dbeafe 0deg)`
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
                <div style={{fontSize: 56, fontWeight: 900, color: tt.colors.primary, lineHeight: 1}}>
                  69%
                </div>
                <div style={{fontSize: 13, fontWeight: 850, marginTop: 8}}>
                  Subtask progress
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderLeft: `1px solid ${tt.colors.outline}`,
            paddingLeft: 28,
            display: "grid",
            gap: 24
          }}
        >
          <div>
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: "50%",
                  background: tt.colors.tertiarySoft,
                  color: tt.colors.tertiary,
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <Flame size={27} />
              </div>

              <div>
                <div style={{fontSize: 13, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase"}}>
                  Streak
                </div>
                <div style={{fontSize: 34, fontWeight: 900, color: tt.colors.tertiary, marginTop: 4}}>
                  6 <span style={{fontSize: 18, color: tt.colors.text}}>days</span>
                </div>
              </div>
            </div>

            <div style={{marginTop: 14}}>
              <ProgressLine progress={86} delay={14} tone="yellow" height={9} />
            </div>
          </div>

          <div style={{borderTop: `1px dashed ${tt.colors.outline}`}} />

          <div>
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: "50%",
                  background: tt.colors.secondarySoft,
                  color: tt.colors.secondary,
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <Wallet size={27} />
              </div>

              <div>
                <div style={{fontSize: 13, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase"}}>
                  Budget
                </div>
                <div style={{fontSize: 34, fontWeight: 900, color: tt.colors.secondary, marginTop: 4}}>
                  48% <span style={{fontSize: 18, color: tt.colors.text}}>used</span>
                </div>
              </div>
            </div>

            <div style={{marginTop: 14}}>
              <ProgressLine progress={48} delay={22} tone="blue" height={9} />
            </div>
          </div>
        </div>
      </div>
    </PopCard>
  );
}

function DashboardActivityCard() {
  return (
    <PopCard
      delay={22}
      style={{
        borderRadius: 32,
        background: "#fff",
        border: `1px solid rgba(188,202,187,0.62)`,
        boxShadow: tt.shadow.cardLift,
        padding: 32
      }}
    >
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div>
          <MiniLabel icon={<CheckCircle2 size={18} />}>What changed</MiniLabel>
          <h2
            style={{
              margin: "10px 0 0",
              fontSize: 36,
              lineHeight: 1,
              fontWeight: 900,
              letterSpacing: -1.4
            }}
          >
            Today’s progress snapshot
          </h2>
        </div>

        <SoftButton>
          View history
          <ArrowRight size={18} />
        </SoftButton>
      </div>

      <div
        style={{
          marginTop: 30,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 18
        }}
      >
        <SmallMetric
          label="Finished"
          value="8"
          tone="green"
          icon={<CheckCircle2 size={24} />}
          delay={34}
        />
        <SmallMetric
          label="Changed"
          value="5"
          tone="blue"
          icon={<FileText size={24} />}
          delay={44}
        />
        <SmallMetric
          label="Growing"
          value="3"
          tone="yellow"
          icon={<Leaf size={24} />}
          delay={54}
        />
      </div>
    </PopCard>
  );
}

function DashboardFocusCard() {
  return (
    <PopCard
      delay={34}
      style={{
        borderRadius: 32,
        background: "#fff",
        border: `1px solid rgba(188,202,187,0.62)`,
        boxShadow: tt.shadow.cardLift,
        padding: 32
      }}
    >
      <MiniLabel icon={<Layers3 size={18} />}>Focus Stack</MiniLabel>

      <h2
        style={{
          margin: "12px 0 0",
          fontSize: 34,
          lineHeight: 1,
          fontWeight: 900,
          letterSpacing: -1.3
        }}
      >
        Now, next, later
      </h2>

      <div style={{marginTop: 28, display: "grid", gap: 14}}>
        {[
          ["Main Focus", "Client proposal draft", 72, "green"],
          ["Secondary", "Meal prep plan", 45, "blue"],
          ["Parked", "Travel checklist", 18, "yellow"]
        ].map(([label, title, progress, tone], index) => {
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
            <div
              key={String(label)}
              style={{
                borderRadius: 22,
                border: `1px solid ${tt.colors.outline}`,
                padding: 16,
                display: "grid",
                gridTemplateColumns: "56px 1fr",
                alignItems: "center",
                gap: 16
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: bg,
                  color,
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <Target size={23} />
              </div>

              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color
                  }}
                >
                  {label}
                </div>
                <div style={{fontSize: 20, fontWeight: 900, marginTop: 4}}>{title}</div>
                <div style={{marginTop: 10}}>
                  <ProgressLine
                    progress={Number(progress)}
                    delay={46 + index * 8}
                    tone={tone === "blue" ? "blue" : tone === "yellow" ? "yellow" : "green"}
                    height={8}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PopCard>
  );
}

export function DashboardReviewScene() {
  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 46,
          width: 1780,
          height: 988,
          display: "grid",
          gridTemplateRows: "440px 1fr",
          gap: 26
        }}
      >
        <DashboardHeroCard />

        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26}}>
          <DashboardActivityCard />
          <DashboardFocusCard />
        </div>
      </div>

      <Sfx src="sfx/ui-card-pop.wav" from={22} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={44} volume={0.1} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={190} volume={0.12} />
    </SceneShell>
  );
}

export function MoreThanOrganizeScene() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pathProgress = clamp(frame, [12, 48], [0, 1]);

  const headlineEnter = spring({
    frame: frame - 42,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.82
    }
  });

  const savedEnter = spring({
    frame: frame - 36,
    fps,
    config: {
      damping: 18,
      stiffness: 125,
      mass: 0.82
    }
  });

  const sourceItems = [
    {
      title: "Apartment Move",
      icon: <FolderKanban size={31} />,
      x: 105,
      y: 135,
      nodeX: 260,
      nodeY: 395,
      tone: tt.colors.primary,
      bg: tt.colors.primarySoft,
      delay: 4
    },
    {
      title: "Morning Walk",
      icon: <Flame size={31} />,
      x: 505,
      y: 52,
      nodeX: 610,
      nodeY: 270,
      tone: tt.colors.tertiary,
      bg: tt.colors.tertiarySoft,
      delay: 10
    },
    {
      title: "Setup Fund",
      icon: <Wallet size={31} />,
      x: 875,
      y: 145,
      nodeX: 950,
      nodeY: 438,
      tone: tt.colors.secondary,
      bg: tt.colors.secondarySoft,
      delay: 16
    },
    {
      title: "Weekly Growth",
      icon: <Leaf size={31} />,
      x: 1280,
      y: 58,
      nodeX: 1305,
      nodeY: 275,
      tone: tt.colors.primary,
      bg: tt.colors.primarySoft,
      delay: 22
    }
  ];

  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          right: -180,
          top: -170,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          filter: "blur(62px)",
          opacity: 0.78
        }}
      />

      <div
        style={{
          position: "absolute",
          left: -220,
          bottom: -220,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: tt.colors.secondarySoft,
          filter: "blur(66px)",
          opacity: 0.56
        }}
      />

      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none"
        }}
      >
        <path
          d="M 260 395 C 390 190, 535 160, 675 290 S 910 570, 1080 430 S 1290 145, 1515 260 S 1660 382, 1745 405"
          fill="none"
          stroke="rgba(0,109,54,0.12)"
          strokeWidth="13"
          strokeLinecap="round"
        />

        <path
          d="M 260 395 C 390 190, 535 160, 675 290 S 910 570, 1080 430 S 1290 145, 1515 260 S 1660 382, 1745 405"
          fill="none"
          stroke={tt.colors.primary}
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray="1780"
          strokeDashoffset={1780 - pathProgress * 1780}
        />
      </svg>

      {sourceItems.map((item) => {
        const appear = clamp(frame, [item.delay, item.delay + 12], [0, 1]);
        const nodePop = spring({
          frame: frame - item.delay,
          fps,
          config: {
            damping: 16,
            stiffness: 150,
            mass: 0.75
          }
        });

        return (
          <div key={item.title}>
            <div
              style={{
                position: "absolute",
                left: item.x,
                top: item.y,
                width: 290,
                height: 128,
                borderRadius: 31,
                background: "rgba(255,255,255,0.97)",
                border: `1px solid ${tt.colors.outline}`,
                boxShadow: "0 24px 62px rgba(15,23,42,0.12)",
                padding: 24,
                opacity: appear,
                transform: `translateY(${(1 - appear) * 24}px) scale(${0.94 + nodePop * 0.06})`
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 17, height: "100%"}}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: "50%",
                    background: item.bg,
                    color: item.tone,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0
                  }}
                >
                  {item.icon}
                </div>

                <div
                  style={{
                    fontSize: 25,
                    lineHeight: 1.02,
                    fontWeight: 900,
                    color: tt.colors.text,
                    letterSpacing: -1
                  }}
                >
                  {item.title}
                </div>
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                left: item.nodeX,
                top: item.nodeY,
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: tt.colors.primary,
                border: "8px solid rgba(255,255,255,0.98)",
                boxShadow: "0 14px 28px rgba(0,109,54,0.22)",
                opacity: appear,
                transform: `translate(-50%, -50%) scale(${0.55 + nodePop * 0.45})`
              }}
            />
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 1125,
          top: 520,
          width: 610,
          borderRadius: 40,
          background: "#ffffff",
          border: `1px solid rgba(0,109,54,0.28)`,
          boxShadow: "0 34px 90px rgba(0,109,54,0.15)",
          padding: 34,
          opacity: clamp(frame, [36, 52], [0, 1]),
          transform: `translateY(${(1 - savedEnter) * 34}px) scale(${0.94 + savedEnter * 0.06})`
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 22}}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: "50%",
              background: tt.colors.primarySoft,
              color: tt.colors.primary,
              display: "grid",
              placeItems: "center",
              flexShrink: 0
            }}
          >
            <ShieldCheck size={40} />
          </div>

          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 3.2,
                textTransform: "uppercase",
                color: tt.colors.primary
              }}
            >
              Current step saved
            </div>

            <div
              style={{
                marginTop: 10,
                fontSize: 42,
                lineHeight: 1,
                fontWeight: 900,
                letterSpacing: -1.8,
                color: tt.colors.text
              }}
            >
              Continue from the
              <br />
              right step.
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            borderRadius: 25,
            background: tt.colors.surfaceLow,
            padding: "20px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: 2.6,
                textTransform: "uppercase",
                color: tt.colors.muted
              }}
            >
              Next action
            </div>

            <div
              style={{
                marginTop: 7,
                fontSize: 23,
                fontWeight: 900,
                color: tt.colors.text
              }}
            >
              Review saved measurements
            </div>
          </div>

          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: tt.colors.primary,
              color: "#fff",
              display: "grid",
              placeItems: "center",
              flexShrink: 0
            }}
          >
            <ArrowRight size={26} />
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 150,
          top: 640,
          width: 790,
          opacity: clamp(frame, [42, 62], [0, 1]),
          transform: `translateY(${(1 - headlineEnter) * 30}px)`
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 112,
            lineHeight: 0.88,
            letterSpacing: -6.4,
            fontWeight: 900,
            color: tt.colors.text
          }}
        >
          Keep your
          <br />
          momentum.
        </h1>

        <p
          style={{
            margin: "24px 0 0",
            fontSize: 32,
            lineHeight: 1.25,
            fontWeight: 850,
            color: tt.colors.muted,
            opacity: clamp(frame, [56, 76], [0, 1])
          }}
        >
          Even when your day changes.
        </p>
      </div>

      <Sfx src="sfx/ui-route-whoosh.wav" from={8} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={36} volume={0.11} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={82} volume={0.12} />
    </SceneShell>
  );
}

export function ResumeMemoryScene() {
  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 84,
          width: 1620,
          height: 912,
          display: "grid",
          gridTemplateColumns: "1fr 420px",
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
            padding: 42,
            overflow: "hidden"
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 14}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: tt.colors.primarySoft,
                color: tt.colors.primary,
                display: "grid",
                placeItems: "center"
              }}
            >
              <Target size={27} />
            </div>

            <div>
              <MiniLabel>Focus Mode</MiniLabel>
              <div style={{fontSize: 18, fontWeight: 800, color: tt.colors.muted, marginTop: 4}}>
                Project · Home
              </div>
            </div>
          </div>

          <h1
            style={{
              margin: "44px 0 0",
              fontSize: 76,
              lineHeight: 0.98,
              letterSpacing: -4,
              fontWeight: 900,
              maxWidth: 850
            }}
          >
            Kitchen Refresh Plan
          </h1>

          <div
            style={{
              marginTop: 34,
              borderRadius: 30,
              background: tt.colors.surfaceLow,
              padding: 34
            }}
          >
            <MiniLabel icon={<CheckCircle2 size={18} />}>Next step</MiniLabel>

            <h2
              style={{
                margin: "14px 0 0",
                fontSize: 48,
                lineHeight: 1.05,
                letterSpacing: -2,
                fontWeight: 900
              }}
            >
              Compare cabinet samples
            </h2>

            <div
              style={{
                marginTop: 22,
                fontSize: 18,
                lineHeight: 1.5,
                fontWeight: 700,
                color: tt.colors.muted
              }}
            >
              Last action: Saved measurements before the interruption.
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              borderRadius: 24,
              background: "#fff7d6",
              border: `1px solid rgba(245,158,11,0.32)`,
              padding: 24,
              display: "flex",
              alignItems: "center",
              gap: 16
            }}
          >
            <PauseCircle size={28} color={tt.colors.tertiary} />
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: tt.colors.tertiary
                }}
              >
                Resume note
              </div>
              <div style={{marginTop: 7, fontSize: 19, fontWeight: 850}}>
                Paused from Focus Mode. Your place is saved.
              </div>
            </div>
          </div>

          <div style={{marginTop: 34}}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 3,
                textTransform: "uppercase"
              }}
            >
              <span>Branch progress</span>
              <span>4 / 7 subtasks</span>
            </div>

            <div style={{marginTop: 14}}>
              <ProgressLine progress={57} delay={38} height={14} />
            </div>
          </div>
        </PopCard>

        <PopCard
          delay={20}
          style={{
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 34,
            alignSelf: "center"
          }}
        >
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: "50%",
              background: tt.colors.primarySoft,
              color: tt.colors.primary,
              display: "grid",
              placeItems: "center"
            }}
          >
            <ShieldCheck size={38} />
          </div>

          <MiniLabel icon={<Clock3 size={18} />}>Session memory</MiniLabel>

          <h2
            style={{
              margin: "18px 0 0",
              fontSize: 38,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              fontWeight: 900
            }}
          >
            Keep your place before switching.
          </h2>

          <div
            style={{
              marginTop: 26,
              borderRadius: 24,
              background: tt.colors.surfaceLow,
              padding: 24
            }}
          >
            <div style={{fontSize: 14, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase"}}>
              Focused time
            </div>
            <div style={{fontSize: 38, fontWeight: 900, marginTop: 10}}>18:42</div>
            <div style={{fontSize: 15, fontWeight: 750, color: tt.colors.muted, marginTop: 4}}>
              Paused safely
            </div>
          </div>

          <div style={{marginTop: 24}}>
            <SoftButton primary>
              <Target size={20} />
              Resume
            </SoftButton>
          </div>
        </PopCard>
      </div>

      <Sfx src="sfx/ui-card-pop.wav" from={20} volume={0.1} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={106} volume={0.12} />
    </SceneShell>
  );
}

function StackSlot({
  title,
  slot,
  description,
  nextStep,
  progress,
  tone,
  delay
}: {
  title: string;
  slot: string;
  description: string;
  nextStep: string;
  progress: number;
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
    <PopCard
      delay={delay}
      style={{
        borderRadius: 34,
        background: "#fff",
        border: `1px solid ${tt.colors.outline}`,
        boxShadow: tt.shadow.cardLift,
        padding: 30,
        display: "grid",
        gridTemplateRows: "auto 1fr auto",
        minHeight: 660
      }}
    >
      <div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: "50%",
              background: bg,
              color,
              display: "grid",
              placeItems: "center"
            }}
          >
            <Target size={29} />
          </div>

          <div
            style={{
              borderRadius: 999,
              background: bg,
              color,
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 900
            }}
          >
            {slot}
          </div>
        </div>

        <h2
          style={{
            margin: "24px 0 0",
            fontSize: 38,
            lineHeight: 1.04,
            letterSpacing: -1.7,
            fontWeight: 900,
            color
          }}
        >
          {title}
        </h2>

        <div
          style={{
            marginTop: 10,
            fontSize: 18,
            lineHeight: 1.4,
            fontWeight: 800,
            color: tt.colors.muted
          }}
        >
          {description}
        </div>
      </div>

      <div style={{marginTop: 28, display: "grid", gap: 18}}>
        <div
          style={{
            borderRadius: 24,
            background: tt.colors.surfaceLow,
            padding: 22
          }}
        >
          <div style={{fontSize: 13, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase"}}>
            Next step
          </div>
          <div style={{fontSize: 22, lineHeight: 1.25, fontWeight: 900, marginTop: 12}}>
            {nextStep}
          </div>
        </div>

        <div
          style={{
            borderRadius: 24,
            background: tt.colors.surfaceLow,
            padding: 22
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 900}}>
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div style={{marginTop: 12}}>
            <ProgressLine
              progress={progress}
              delay={delay + 22}
              tone={tone}
              height={12}
            />
          </div>
        </div>
      </div>

      <div style={{display: "flex", gap: 14}}>
        <SoftButton primary>
          <Target size={19} />
          Start
        </SoftButton>

        <SoftButton>
          Open Task
        </SoftButton>
      </div>
    </PopCard>
  );
}

export function FocusStackDecisionScene() {
  return (
    <SceneShell>
      <div
        style={{
          position: "absolute",
          left: 78,
          top: 58,
          width: 1764,
          height: 964,
          display: "grid",
          gridTemplateRows: "230px 1fr",
          gap: 28
        }}
      >
        <PopCard
          delay={0}
          style={{
            borderRadius: 34,
            background: "#fff",
            border: `1px solid ${tt.colors.outline}`,
            boxShadow: tt.shadow.cardLift,
            padding: 40,
            display: "grid",
            gridTemplateColumns: "1fr 540px",
            gap: 32,
            alignItems: "center"
          }}
        >
          <div>
            <MiniLabel icon={<Layers3 size={18} />}>Focus Stack</MiniLabel>

            <h1
              style={{
                margin: "20px 0 0",
                fontSize: 72,
                lineHeight: 0.95,
                letterSpacing: -4,
                fontWeight: 900
              }}
            >
              Choose what matters now.
            </h1>
          </div>

          <div
            style={{
              borderRadius: 30,
              background: tt.colors.surfaceLow,
              padding: 26
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 16
              }}
            >
              <SmallMetric
                label="Filled"
                value="3/3"
                tone="green"
                icon={<Layers3 size={22} />}
                delay={12}
              />
              <SmallMetric
                label="Switches"
                value="1"
                tone="blue"
                icon={<ArrowRight size={22} />}
                delay={20}
              />
              <SmallMetric
                label="Limit"
                value="3"
                tone="yellow"
                icon={<ShieldCheck size={22} />}
                delay={28}
              />
            </div>
          </div>
        </PopCard>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 28
          }}
        >
          <StackSlot
            title="Main Focus"
            slot="Now"
            description="Return here first."
            nextStep="Finish client proposal outline"
            progress={72}
            tone="green"
            delay={32}
          />

          <StackSlot
            title="Secondary Focus"
            slot="Next"
            description="Important, but not first."
            nextStep="Review weekly grocery plan"
            progress={45}
            tone="blue"
            delay={48}
          />

          <StackSlot
            title="Parked Focus"
            slot="Later"
            description="Saved without stealing attention."
            nextStep="Update travel packing list"
            progress={18}
            tone="yellow"
            delay={64}
          />
        </div>
      </div>

      <Sfx src="sfx/ui-card-pop.wav" from={32} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={48} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={64} volume={0.1} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={224} volume={0.12} />
    </SceneShell>
  );
}