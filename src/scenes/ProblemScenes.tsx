import type {ReactNode} from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import {
  CheckSquare,
  CreditCard,
  FileText,
  MousePointer2,
  NotebookText,
  Repeat2,
  StickyNote
} from "lucide-react";
import {Sfx} from "../components/Sfx";
import {tt} from "../styles/trackerTreeTheme";

type Tone = "task" | "habit" | "note" | "money";

const W = 1920;
const H = 1080;
const CENTER_X = W / 2;
const CENTER_Y = H / 2;

const toneMap: Record<
  Tone,
  {
    bg: string;
    fg: string;
    soft: string;
    border: string;
  }
> = {
  task: {
    bg: "#eef7ff",
    fg: "#0b63b6",
    soft: "#dbeafe",
    border: "rgba(96,165,250,0.55)"
  },
  habit: {
    bg: "#fff7d6",
    fg: "#8a6400",
    soft: "#fef3c7",
    border: "rgba(245,158,11,0.48)"
  },
  note: {
    bg: "#f4f1ff",
    fg: "#5b3bc4",
    soft: "#ede9fe",
    border: "rgba(139,92,246,0.42)"
  },
  money: {
    bg: "#fff0f0",
    fg: "#b42318",
    soft: "#fee2e2",
    border: "rgba(248,113,113,0.5)"
  }
};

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

function ProblemSceneWrapper({children}: {children: ReactNode}) {
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: tt.font,
        color: tt.colors.text,
        background:
          "radial-gradient(circle at 76% 18%, rgba(220,252,231,0.54), transparent 34%), radial-gradient(circle at 12% 88%, rgba(219,234,254,0.5), transparent 34%), #f8f9ff"
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.22,
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)",
          backgroundSize: "46px 46px"
        }}
      />

      {children}
    </AbsoluteFill>
  );
}

function BigProblemCard({
  title,
  icon,
  tone,
  x,
  y,
  rotate,
  delay,
  width = 470,
  height = 168
}: {
  title: string;
  icon: ReactNode;
  tone: Tone;
  x: number;
  y: number;
  rotate: number;
  delay: number;
  width?: number;
  height?: number;
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const colors = toneMap[tone];

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.82
    }
  });

  const float = Math.sin((frame + delay) / 20) * 4;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + float,
        width,
        height,
        borderRadius: 32,
        background: "rgba(255,255,255,0.95)",
        border: `1px solid ${colors.border}`,
        boxShadow: "0 22px 56px rgba(15,23,42,0.13)",
        padding: 28,
        opacity: clamp(frame, [delay, delay + 14], [0, 1]),
        transform: `scale(${0.94 + enter * 0.06}) rotate(${rotate}deg)`
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: 10,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          background: colors.fg
        }}
      />

      <div style={{display: "flex", alignItems: "center", gap: 22, height: "100%"}}>
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 24,
            display: "grid",
            placeItems: "center",
            background: colors.soft,
            color: colors.fg,
            flexShrink: 0
          }}
        >
          {icon}
        </div>

        <div
          style={{
            fontSize: 44,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: -1.8,
            color: tt.colors.text
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
}

function LeftProblemCopy() {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        left: 150,
        top: 170,
        width: 720,
        opacity: clamp(frame, [6, 24], [0, 1]),
        transform: `translateY(${clamp(frame, [6, 24], [26, 0])}px)`
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          color: tt.colors.primary,
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: -0.3
        }}
      >
        <FileText size={24} />
        Before TrackerTree
      </div>

      <h1
        style={{
          margin: "34px 0 0",
          fontSize: 104,
          lineHeight: 0.88,
          letterSpacing: -5.5,
          fontWeight: 900,
          color: tt.colors.text
        }}
      >
        Your goals
        <br />
        are not
        <br />
        the problem.
      </h1>
    </div>
  );
}

function IntroProblemCards() {
  return (
    <>
      <BigProblemCard
        title="Tasks"
        icon={<CheckSquare size={38} />}
        tone="task"
        x={930}
        y={120}
        rotate={-4}
        delay={10}
      />

      <BigProblemCard
        title="Habits"
        icon={<Repeat2 size={39} />}
        tone="habit"
        x={1300}
        y={292}
        rotate={5}
        delay={20}
      />

      <BigProblemCard
        title="Notes"
        icon={<StickyNote size={39} />}
        tone="note"
        x={895}
        y={535}
        rotate={3}
        delay={30}
      />

      <BigProblemCard
        title="Spending"
        icon={<CreditCard size={39} />}
        tone="money"
        x={1298}
        y={675}
        rotate={-4}
        delay={40}
      />
    </>
  );
}

function ScatteredGoalCard({
  title,
  label,
  icon,
  tone,
  cx,
  cy,
  rotate,
  delay,
  width = 430
}: {
  title: string;
  label: string;
  icon: ReactNode;
  tone: Tone;
  cx: number;
  cy: number;
  rotate: number;
  delay: number;
  width?: number;
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const colors = toneMap[tone];

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.82
    }
  });

  const height = 132;
  const drift = Math.sin((frame + delay) / 22) * 5;

  return (
    <div
      style={{
        position: "absolute",
        left: cx - width / 2,
        top: cy - height / 2 + drift,
        width,
        height,
        borderRadius: 30,
        background: "rgba(255,255,255,0.96)",
        border: `1px solid ${colors.border}`,
        boxShadow: "0 24px 64px rgba(15,23,42,0.13)",
        padding: "22px 24px",
        opacity: clamp(frame, [delay, delay + 16], [0, 1]),
        transform: `scale(${0.92 + enter * 0.08}) rotate(${rotate}deg)`,
        zIndex: 2,
        display: "grid",
        gridTemplateColumns: "62px 1fr",
        gap: 18,
        alignItems: "center",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: 9,
          background: colors.fg,
          opacity: 0.9
        }}
      />

      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: 20,
          display: "grid",
          placeItems: "center",
          background: colors.soft,
          color: colors.fg,
          flexShrink: 0
        }}
      >
        {icon}
      </div>

      <div style={{minWidth: 0}}>
        <div
          style={{
            fontSize: 12,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: colors.fg,
            marginBottom: 9
          }}
        >
          {label}
        </div>

        <div
          style={{
            fontSize: 30,
            lineHeight: 1.02,
            fontWeight: 900,
            letterSpacing: -1.2,
            color: tt.colors.text,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
}

function CenterScatteredCopy() {
  const frame = useCurrentFrame();

  const enter = spring({
    frame,
    fps: 30,
    config: {
      damping: 18,
      stiffness: 105,
      mass: 0.8
    }
  });

  return (
    <div
      style={{
        position: "absolute",
        left: CENTER_X,
        top: CENTER_Y,
        width: 1040,
        height: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        opacity: clamp(frame, [4, 20], [0, 1]),
        transform: `translate(-50%, -50%) scale(${0.92 + enter * 0.08})`,
        zIndex: 10
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: 132,
          lineHeight: 0.84,
          letterSpacing: -7,
          fontWeight: 900,
          color: tt.colors.text
        }}
      >
        They get
        <br />
        scattered.
      </h1>
    </div>
  );
}

function ChaosCursor() {
  const frame = useCurrentFrame();

  const x = interpolate(frame, [0, 22, 48, 72, 90], [450, 1440, 620, 1420, 1120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic)
  });

  const y = interpolate(frame, [0, 22, 48, 72, 90], [190, 230, 850, 835, 660], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic)
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 12,
        filter: "drop-shadow(0 14px 18px rgba(15,23,42,0.24))"
      }}
    >
      <MousePointer2 size={48} fill="white" color={tt.colors.text} strokeWidth={2.2} />
    </div>
  );
}

function VisualAppCard({
  title,
  icon,
  tone,
  delay,
  kind
}: {
  title: string;
  icon: ReactNode;
  tone: Tone;
  delay: number;
  kind: "tasks" | "habits" | "notes" | "spending";
}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const colors = toneMap[tone];

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.82
    }
  });

  const opacity = clamp(frame, [delay, delay + 14], [0, 1]);
  const y = (1 - enter) * 28;
  const scale = 0.96 + enter * 0.04;

  return (
    <div
      style={{
        position: "relative",
        width: 900,
        height: 132,
        borderRadius: 34,
        background: "rgba(255,255,255,0.96)",
        border: `1px solid ${colors.border}`,
        boxShadow: "0 18px 50px rgba(15,23,42,0.1)",
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "104px 1fr 230px",
        alignItems: "center",
        padding: "0 34px",
        boxSizing: "border-box"
      }}
    >
      {kind === "tasks" ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 14,
              background: colors.fg
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 42,
              top: 36,
              width: 150,
              height: 16,
              borderRadius: 999,
              background: colors.soft
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 42,
              top: 66,
              width: 105,
              height: 16,
              borderRadius: 999,
              background: "rgba(219,234,254,0.52)"
            }}
          />
        </>
      ) : null}

      {kind === "habits" ? (
        <>
          <div
            style={{
              position: "absolute",
              right: -42,
              top: -42,
              width: 150,
              height: 150,
              borderRadius: "50%",
              background: colors.soft,
              opacity: 0.95
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 74,
              top: 42,
              display: "flex",
              gap: 10
            }}
          >
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                style={{
                  width: 22,
                  height: 52,
                  borderRadius: 999,
                  background: colors.fg,
                  opacity: 0.92
                }}
              />
            ))}
          </div>
        </>
      ) : null}

      {kind === "notes" ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 18,
              top: 0,
              bottom: 0,
              width: 2,
              background: colors.border
            }}
          />
          {[20, 48, 76, 104].map((top) => (
            <div
              key={top}
              style={{
                position: "absolute",
                left: 6,
                top,
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: colors.soft,
                border: `1px solid ${colors.border}`
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              right: 86,
              top: 38,
              width: 175,
              height: 10,
              borderRadius: 999,
              background: colors.soft
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 112,
              top: 64,
              width: 132,
              height: 10,
              borderRadius: 999,
              background: colors.soft,
              opacity: 0.75
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 98,
              top: 90,
              width: 158,
              height: 10,
              borderRadius: 999,
              background: colors.soft,
              opacity: 0.6
            }}
          />
        </>
      ) : null}

      {kind === "spending" ? (
        <>
          <div
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              width: 120,
              height: 120,
              background: colors.soft,
              clipPath: "polygon(100% 0, 0 100%, 100% 100%)",
              opacity: 0.9
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 72,
              top: 36,
              width: 90,
              height: 14,
              borderRadius: 999,
              background: colors.soft
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 72,
              top: 64,
              width: 142,
              height: 14,
              borderRadius: 999,
              background: "rgba(254,226,226,0.78)"
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 72,
              top: 92,
              width: 112,
              height: 14,
              borderRadius: 999,
              background: "rgba(254,226,226,0.62)"
            }}
          />
        </>
      ) : null}

      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: kind === "habits" ? "50%" : 22,
          display: "grid",
          placeItems: "center",
          background: colors.soft,
          color: colors.fg,
          border: kind === "habits" ? `2px solid ${colors.border}` : "none",
          justifySelf: "start",
          zIndex: 2
        }}
      >
        {icon}
      </div>

      <div
        style={{
          fontSize: 56,
          lineHeight: 1,
          fontWeight: 900,
          letterSpacing: -2.2,
          color: tt.colors.text,
          zIndex: 2
        }}
      >
        {title}
      </div>

      <div style={{zIndex: 2}} />
    </div>
  );
}

function VerticalStackGroup() {
  return (
    <div
      style={{
        position: "absolute",
        left: CENTER_X,
        top: CENTER_Y,
        width: 900,
        height: 690,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        gap: 26,
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <VisualAppCard
        title="Tasks"
        icon={<CheckSquare size={44} />}
        tone="task"
        delay={15}
        kind="tasks"
      />

      <VisualAppCard
        title="Habits"
        icon={<Repeat2 size={45} />}
        tone="habit"
        delay={55}
        kind="habits"
      />

      <VisualAppCard
        title="Notes"
        icon={<NotebookText size={45} />}
        tone="note"
        delay={95}
        kind="notes"
      />

      <VisualAppCard
        title="Spending"
        icon={<CreditCard size={45} />}
        tone="money"
        delay={135}
        kind="spending"
      />
    </div>
  );
}

export function ColdOpenGoalsScene() {
  return (
    <ProblemSceneWrapper>
      <LeftProblemCopy />
      <IntroProblemCards />

      <Sfx src="sfx/ui-card-pop.wav" from={12} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={22} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={32} volume={0.1} />
      <Sfx src="sfx/ui-card-pop.wav" from={42} volume={0.1} />
    </ProblemSceneWrapper>
  );
}

export function ScatteredProblemScene() {
  return (
    <ProblemSceneWrapper>
      <ScatteredGoalCard
        title="Portfolio Website"
        label="Project"
        icon={<FileText size={34} />}
        tone="task"
        cx={CENTER_X - 520}
        cy={CENTER_Y - 355}
        rotate={-6}
        delay={2}
        width={470}
      />

      <ScatteredGoalCard
        title="Morning Workout"
        label="Routine"
        icon={<Repeat2 size={34} />}
        tone="habit"
        cx={CENTER_X + 520}
        cy={CENTER_Y - 355}
        rotate={7}
        delay={10}
        width={470}
      />

      <ScatteredGoalCard
        title="Finals Review Plan"
        label="School"
        icon={<NotebookText size={34} />}
        tone="note"
        cx={CENTER_X - 600}
        cy={CENTER_Y + 10}
        rotate={3}
        delay={18}
        width={500}
      />

      <ScatteredGoalCard
        title="Clean Apartment"
        label="One-time"
        icon={<CheckSquare size={34} />}
        tone="task"
        cx={CENTER_X + 600}
        cy={CENTER_Y + 15}
        rotate={-4}
        delay={26}
        width={460}
      />

      <ScatteredGoalCard
        title="Camera Setup Fund"
        label="Budget Goal"
        icon={<CreditCard size={34} />}
        tone="money"
        cx={CENTER_X - 520}
        cy={CENTER_Y + 355}
        rotate={7}
        delay={34}
        width={500}
      />

      <ScatteredGoalCard
        title="Domain Renewal"
        label="Spending"
        icon={<CreditCard size={34} />}
        tone="money"
        cx={CENTER_X + 520}
        cy={CENTER_Y + 355}
        rotate={-7}
        delay={42}
        width={455}
      />

      <CenterScatteredCopy />
      <ChaosCursor />

      <Sfx src="sfx/ui-route-whoosh.wav" from={12} volume={0.12} />
    </ProblemSceneWrapper>
  );
}

export function TooManyAppsScene() {
  return (
    <ProblemSceneWrapper>
      <VerticalStackGroup />

      <Sfx src="sfx/ui-card-pop.wav" from={15} volume={0.11} />
      <Sfx src="sfx/ui-card-pop.wav" from={55} volume={0.11} />
      <Sfx src="sfx/ui-card-pop.wav" from={95} volume={0.11} />
      <Sfx src="sfx/ui-card-pop.wav" from={135} volume={0.11} />
      <Sfx src="sfx/ui-route-whoosh.wav" from={170} volume={0.13} />
    </ProblemSceneWrapper>
  );
}