import {
  CalendarDays,
  Flame,
  FolderKanban,
  Leaf,
  Layers3,
  Plus,
  Target,
  Wallet
} from "lucide-react";
import {AnimatedProgressBar} from "../components/Motion";
import {demoBudget, demoProject, demoStats} from "../data/demoData";
import {tt} from "../styles/trackerTreeTheme";

function Pill({
  children,
  tone = "green"
}: {
  children: React.ReactNode;
  tone?: "green" | "blue" | "gray";
}) {
  const bg =
    tone === "blue"
      ? tt.colors.secondarySoft
      : tone === "gray"
        ? tt.colors.surfaceLow
        : tt.colors.primarySoft;

  const color =
    tone === "blue"
      ? tt.colors.secondary
      : tone === "gray"
        ? tt.colors.muted
        : tt.colors.primary;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        height: 36,
        borderRadius: 999,
        padding: "0 16px",
        background: bg,
        color,
        fontSize: 14,
        fontWeight: 900,
        whiteSpace: "nowrap"
      }}
    >
      {children}
    </div>
  );
}

function ActionButton({
  children,
  variant = "primary"
}: {
  children: React.ReactNode;
  variant?: "primary" | "soft";
}) {
  return (
    <button
      style={{
        height: 70,
        minWidth: 230,
        border: 0,
        borderRadius: 999,
        padding: "0 32px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        background: variant === "primary" ? tt.colors.primary : tt.colors.primarySoft,
        color: variant === "primary" ? "#fff" : tt.colors.primary,
        fontSize: 23,
        fontWeight: 900,
        boxShadow: variant === "primary" ? tt.shadow.green : "none"
      }}
    >
      {children}
    </button>
  );
}

function ProgressOverview() {
  return (
    <section
      style={{
        borderRadius: 42,
        border: `1px solid ${tt.colors.outline}`,
        background: "rgba(255,255,255,0.92)",
        boxShadow: tt.shadow.cardLift,
        padding: 34,
        minHeight: 410,
        display: "grid",
        gridTemplateColumns: "360px 1fr",
        gap: 34,
        alignItems: "center",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -80,
          top: -90,
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          opacity: 0.45
        }}
      />

      <div style={{position: "relative"}}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 30
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: tt.colors.primarySoft,
              color: tt.colors.primary,
              display: "grid",
              placeItems: "center"
            }}
          >
            <Leaf size={34} />
          </div>

          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: tt.colors.primary
            }}
          >
            Progress Overview
          </div>
        </div>

        <div
          style={{
            width: 270,
            height: 270,
            borderRadius: "50%",
            marginLeft: 8,
            padding: 16,
            background: `conic-gradient(${tt.colors.primary} 216deg, rgba(0,109,54,0.12) 0deg)`
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "#fff",
              display: "grid",
              placeItems: "center",
              boxShadow: "inset 0 0 30px rgba(15,23,42,0.04)"
            }}
          >
            <div style={{textAlign: "center"}}>
              <div
                style={{
                  fontSize: 74,
                  lineHeight: 1,
                  fontWeight: 900,
                  color: tt.colors.primary,
                  letterSpacing: -3
                }}
              >
                60%
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 18,
                  fontWeight: 800,
                  color: tt.colors.text
                }}
              >
                Subtask progress
              </div>
            </div>
          </div>
        </div>

        <div style={{marginLeft: 56, marginTop: 22}}>
          <Pill>Keep growing</Pill>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          borderLeft: `1px solid ${tt.colors.outline}`,
          paddingLeft: 46,
          display: "grid",
          gap: 38
        }}
      >
        <div>
          <div style={{display: "flex", alignItems: "center", gap: 22}}>
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: tt.colors.tertiarySoft,
                color: tt.colors.tertiary,
                display: "grid",
                placeItems: "center"
              }}
            >
              <Flame size={34} />
            </div>

            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: 5,
                  textTransform: "uppercase",
                  color: tt.colors.text
                }}
              >
                Streak
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 20,
                  marginTop: 8
                }}
              >
                <span
                  style={{
                    fontSize: 58,
                    lineHeight: 1,
                    fontWeight: 900,
                    color: tt.colors.tertiary
                  }}
                >
                  {demoStats.streak}
                </span>
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 900
                  }}
                >
                  Building
                </span>
              </div>
            </div>
          </div>

          <div style={{marginTop: 22, maxWidth: 340}}>
            <AnimatedProgressBar progress={57} startFrame={16} height={11} tone="yellow" />
          </div>
        </div>

        <div
          style={{
            borderTop: `1px dashed ${tt.colors.outline}`,
            width: "100%"
          }}
        />

        <div>
          <div style={{display: "flex", alignItems: "center", gap: 22}}>
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: tt.colors.secondarySoft,
                color: tt.colors.secondary,
                display: "grid",
                placeItems: "center"
              }}
            >
              <Wallet size={34} />
            </div>

            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: 5,
                  textTransform: "uppercase",
                  color: tt.colors.text
                }}
              >
                Budget
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 20,
                  marginTop: 8
                }}
              >
                <span
                  style={{
                    fontSize: 58,
                    lineHeight: 1,
                    fontWeight: 900,
                    color: tt.colors.secondary
                  }}
                >
                  {demoBudget.usedPercent}%
                </span>
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 900
                  }}
                >
                  Used
                </span>
              </div>
            </div>
          </div>

          <div style={{marginTop: 22, maxWidth: 340}}>
            <AnimatedProgressBar progress={demoBudget.usedPercent} startFrame={22} height={11} tone="blue" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: 470,
        borderRadius: 38,
        border: `1px solid rgba(188,202,187,0.62)`,
        background: "rgba(255,255,255,0.92)",
        boxShadow: tt.shadow.cardLift,
        padding: 42,
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) 670px",
        gap: 48,
        alignItems: "center"
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -120,
          width: 360,
          height: 360,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          filter: "blur(40px)",
          opacity: 0.7
        }}
      />

      <div style={{position: "relative", zIndex: 2}}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            borderRadius: 999,
            border: `1px solid ${tt.colors.outline}`,
            background: "rgba(255,255,255,0.92)",
            boxShadow: tt.shadow.card,
            padding: "13px 20px",
            color: tt.colors.primary,
            fontSize: 17,
            fontWeight: 900,
            letterSpacing: 4,
            textTransform: "uppercase"
          }}
        >
          <Leaf size={22} />
          Tuesday, June 9
        </div>

        <h1
          style={{
            margin: "38px 0 0",
            maxWidth: 760,
            fontSize: 76,
            lineHeight: 0.95,
            letterSpacing: -4,
            fontWeight: 900,
            color: tt.colors.text
          }}
        >
          Good morning,
          <br />
          Alex
        </h1>

        <p
          style={{
            margin: "30px 0 0",
            fontSize: 24,
            lineHeight: 1.4,
            fontWeight: 800,
            color: tt.colors.muted
          }}
        >
          3 projects · 1 routine · 0 done today
        </p>

        <div style={{display: "flex", gap: 24, marginTop: 44}}>
          <ActionButton>
            <Target size={28} />
            Start Focus
          </ActionButton>

          <ActionButton variant="soft">
            <Plus size={28} />
            Create Task
          </ActionButton>
        </div>
      </div>

      <div style={{position: "relative", zIndex: 2}}>
        <ProgressOverview />
      </div>
    </section>
  );
}

function CurrentFocusSection() {
  return (
    <section
      style={{
        minHeight: 310,
        borderRadius: 34,
        background: "#fff",
        border: `1px solid ${tt.colors.outline}`,
        boxShadow: tt.shadow.cardLift,
        padding: 38,
        display: "grid",
        gridTemplateColumns: "1fr 260px",
        gap: 36,
        alignItems: "center"
      }}
    >
      <div>
        <div style={{display: "flex", gap: 14, marginBottom: 22}}>
          <Pill>Current Focus</Pill>
          <Pill tone="gray">Paused focus</Pill>
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 52,
            lineHeight: 1,
            letterSpacing: -2.4,
            fontWeight: 900
          }}
        >
          {demoProject.title}
        </h2>

        <p
          style={{
            margin: "22px 0 0",
            fontSize: 24,
            fontWeight: 800,
            color: tt.colors.text
          }}
        >
          Next: {demoProject.nextStep}
        </p>

        <div
          style={{
            marginTop: 34,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 17,
            fontWeight: 900,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: tt.colors.text
          }}
        >
          <span>Project · Career</span>
          <span>{demoProject.completedSubtasks}/{demoProject.totalSubtasks}</span>
        </div>

        <div style={{marginTop: 18}}>
          <AnimatedProgressBar progress={demoProject.progress} startFrame={8} height={16} />
        </div>
      </div>

      <div style={{display: "grid", gap: 22}}>
        <ActionButton>
          <Target size={28} />
          Resume
        </ActionButton>

        <ActionButton variant="soft">
          <FolderKanban size={28} />
          Open Task
        </ActionButton>
      </div>
    </section>
  );
}

function NextActionsSection() {
  return (
    <section
      style={{
        borderRadius: 34,
        background: "#fff",
        border: `1px solid ${tt.colors.outline}`,
        boxShadow: tt.shadow.cardLift,
        padding: 36,
        minHeight: 330
      }}
    >
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div style={{display: "flex", alignItems: "center", gap: 20}}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: tt.colors.surfaceLow,
              color: tt.colors.primary,
              display: "grid",
              placeItems: "center"
            }}
          >
            <Target size={32} />
          </div>

          <div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 5,
                color: tt.colors.primary,
                textTransform: "uppercase"
              }}
            >
              Next Actions
            </div>
            <div style={{fontSize: 36, fontWeight: 900, marginTop: 4}}>Today Board</div>
          </div>
        </div>

        <Pill>Open Focus</Pill>
      </div>

      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 32}}>
        <Pill tone="gray">Projects 0</Pill>
        <Pill>Quick Tasks 1</Pill>
        <Pill tone="gray">Routines 1</Pill>
      </div>

      <div
        style={{
          marginTop: 32,
          borderRadius: 28,
          border: `1px solid ${tt.colors.outline}`,
          padding: 24
        }}
      >
        <div style={{fontSize: 26, fontWeight: 900}}>Clean Apartment</div>
        <div style={{marginTop: 8, fontSize: 18, fontWeight: 700, color: tt.colors.muted}}>Personal</div>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            fontWeight: 900,
            letterSpacing: 2,
            textTransform: "uppercase"
          }}
        >
          <span>Progress</span>
          <span>100%</span>
        </div>

        <div style={{marginTop: 14}}>
          <AnimatedProgressBar progress={100} startFrame={16} height={16} />
        </div>
      </div>
    </section>
  );
}

function FocusStackSection() {
  const stack = [
    {
      label: "Main Focus",
      title: "Launch Portfolio",
      tone: "green",
      progress: 60
    },
    {
      label: "Secondary",
      title: "Study Finals",
      tone: "blue",
      progress: 35
    },
    {
      label: "Parked",
      title: "Camera Fund",
      tone: "yellow",
      progress: 20
    }
  ] as const;

  return (
    <section
      style={{
        borderRadius: 34,
        background: "#fff",
        border: `1px solid ${tt.colors.outline}`,
        boxShadow: tt.shadow.cardLift,
        padding: 36,
        minHeight: 330
      }}
    >
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div style={{display: "flex", alignItems: "center", gap: 20}}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: tt.colors.surfaceLow,
              color: tt.colors.primary,
              display: "grid",
              placeItems: "center"
            }}
          >
            <Layers3 size={32} />
          </div>

          <div>
            <div style={{fontSize: 36, fontWeight: 900}}>Focus Stack</div>
            <div style={{marginTop: 10, fontSize: 18, fontWeight: 800, color: tt.colors.muted}}>
              3 / 3 active · 0 open · Limit: 3
            </div>
          </div>
        </div>

        <Pill>Manage</Pill>
      </div>

      <div style={{marginTop: 30, display: "grid", gap: 18}}>
        {stack.map((item, index) => {
          const color =
            item.tone === "blue"
              ? tt.colors.secondary
              : item.tone === "yellow"
                ? tt.colors.tertiary
                : tt.colors.primary;

          const bg =
            item.tone === "blue"
              ? tt.colors.secondarySoft
              : item.tone === "yellow"
                ? tt.colors.tertiarySoft
                : tt.colors.primarySoft;

          return (
            <div
              key={item.label}
              style={{
                borderRadius: 24,
                border: `1px solid ${tt.colors.outline}`,
                padding: 18,
                display: "grid",
                gridTemplateColumns: "64px 1fr",
                gap: 18,
                alignItems: "center"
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
                  placeItems: "center",
                  fontWeight: 900
                }}
              >
                {index + 1}
              </div>

              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 900,
                    color,
                    textTransform: "uppercase",
                    letterSpacing: 2
                  }}
                >
                  {item.label}
                </div>
                <div style={{fontSize: 22, fontWeight: 900, marginTop: 4}}>{item.title}</div>
                <div style={{marginTop: 12}}>
                  <AnimatedProgressBar
                    progress={item.progress}
                    startFrame={16 + index * 5}
                    height={10}
                    tone={item.tone === "blue" ? "blue" : item.tone === "yellow" ? "yellow" : "green"}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function DashboardMockup() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: tt.colors.background,
        padding: 34,
        boxSizing: "border-box"
      }}
    >
      <div style={{display: "grid", gap: 34}}>
        <HeroSection />

        <CurrentFocusSection />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 34
          }}
        >
          <NextActionsSection />
          <FocusStackSection />
        </div>
      </div>
    </div>
  );
}