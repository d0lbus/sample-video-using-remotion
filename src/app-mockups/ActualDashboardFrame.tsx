import type {ReactNode} from "react";
import {
  BarChart3,
  CheckSquare,
  CreditCard,
  Flame,
  FolderKanban,
  LayoutDashboard,
  Leaf,
  LogOut,
  Plus,
  Settings,
  Sparkles,
  Target,
  Wallet,
  Layers3
} from "lucide-react";
import {AnimatedProgressBar} from "../components/Motion";
import {demoBudget, demoProject, demoStats} from "../data/demoData";
import {tt} from "../styles/trackerTreeTheme";

function SidebarItem({
  icon,
  label,
  active = false
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      style={{
        height: 50,
        borderRadius: 16,
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        gap: 13,
        fontSize: 15,
        fontWeight: 750,
        color: active ? tt.colors.onPrimaryContainer : tt.colors.muted,
        background: active ? tt.colors.primaryBright : "transparent",
        transform: active ? "translateX(4px)" : "none"
      }}
    >
      {icon}
      {label}
    </div>
  );
}

function Sidebar() {
  return (
    <aside
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 288,
        height: "100%",
        background: tt.colors.surfaceLow,
        borderRight: `1px solid ${tt.colors.outline}`,
        padding: 24,
        display: "flex",
        flexDirection: "column"
      }}
    >
      <div style={{display: "flex", alignItems: "center", gap: 12, marginBottom: 34}}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: tt.colors.primarySoft,
            color: tt.colors.primary
          }}
        >
          <Leaf size={27} />
        </div>

        <div>
          <div style={{fontSize: 22, fontWeight: 900, color: tt.colors.primary}}>
            Tracker Tree
          </div>
          <div
            style={{
              marginTop: 3,
              fontSize: 12,
              fontWeight: 850,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: tt.colors.text
            }}
          >
            Digital Garden
          </div>
        </div>
      </div>

      <div
        style={{
          borderRadius: 28,
          border: `1px solid ${tt.colors.outline}`,
          background: "rgba(255,255,255,0.72)",
          padding: 16,
          marginBottom: 28
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 13}}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              background: tt.colors.primary,
              color: "#fff",
              fontWeight: 900
            }}
          >
            A
          </div>

          <div style={{minWidth: 0}}>
            <div style={{fontSize: 15, fontWeight: 850, color: tt.colors.text}}>Alex</div>
            <div
              style={{
                marginTop: 4,
                fontSize: 12,
                fontWeight: 600,
                color: tt.colors.muted,
                width: 150,
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis"
              }}
            >
              alex@example.com
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            borderRadius: 18,
            background: tt.colors.primarySoft,
            color: tt.colors.primary,
            padding: "10px 14px",
            fontSize: 13,
            fontWeight: 850
          }}
        >
          Currency: PHP
        </div>
      </div>

      <nav style={{display: "grid", gap: 9}}>
        <SidebarItem icon={<LayoutDashboard size={21} />} label="Dashboard" active />
        <SidebarItem icon={<CheckSquare size={21} />} label="Tasks" />
        <SidebarItem icon={<Target size={21} />} label="Deep Focus Mode" />
        <SidebarItem icon={<CreditCard size={21} />} label="Budget" />
        <SidebarItem icon={<BarChart3 size={21} />} label="Stats" />
        <SidebarItem icon={<Settings size={21} />} label="Settings" />
      </nav>

      <div style={{marginTop: "auto"}}>
        <div
          style={{
            borderRadius: 24,
            background: "#fff",
            border: `1px solid rgba(188,202,187,0.55)`,
            boxShadow: tt.shadow.card,
            padding: 18
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              background: tt.colors.tertiarySoft,
              color: tt.colors.tertiary,
              marginBottom: 14
            }}
          >
            <Sparkles size={22} />
          </div>

          <div style={{fontSize: 17, fontWeight: 900}}>Grow faster</div>
          <div style={{marginTop: 8, fontSize: 14, lineHeight: 1.55, color: tt.colors.muted, fontWeight: 550}}>
            Unlock deeper stats, more tasks, and better reminders.
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            display: "flex",
            alignItems: "center",
            gap: 12,
            height: 46,
            padding: "0 14px",
            fontSize: 14,
            fontWeight: 700,
            color: tt.colors.muted
          }}
        >
          <LogOut size={20} />
          Logout
        </div>
      </div>
    </aside>
  );
}

function TrackerButton({
  children,
  variant = "primary",
  width
}: {
  children: ReactNode;
  variant?: "primary" | "soft";
  width?: number;
}) {
  return (
    <div
      style={{
        height: 58,
        minWidth: width ?? 175,
        borderRadius: 999,
        padding: "0 24px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 11,
        background: variant === "primary" ? tt.colors.primary : tt.colors.primarySoft,
        color: variant === "primary" ? "#fff" : tt.colors.primary,
        fontSize: 18,
        fontWeight: 900,
        boxShadow: variant === "primary" ? tt.shadow.green : "none"
      }}
    >
      {children}
    </div>
  );
}

function Badge({
  children,
  tone = "green"
}: {
  children: ReactNode;
  tone?: "green" | "gray";
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        height: 33,
        borderRadius: 999,
        padding: "0 14px",
        background: tone === "gray" ? tt.colors.surfaceLow : tt.colors.primarySoft,
        color: tone === "gray" ? tt.colors.muted : tt.colors.primary,
        fontSize: 12,
        fontWeight: 900,
        whiteSpace: "nowrap"
      }}
    >
      {children}
    </div>
  );
}

function ProgressOverviewCard() {
  return (
    <section
      style={{
        position: "relative",
        borderRadius: 32,
        border: `1px solid ${tt.colors.outline}`,
        background: "rgba(255,255,255,0.9)",
        boxShadow: "0 14px 40px rgba(15,23,42,0.06)",
        padding: 24,
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -62,
          bottom: -62,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          opacity: 0.7,
          filter: "blur(26px)"
        }}
      />

      <div
        style={{
          position: "absolute",
          right: -62,
          top: -62,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: tt.colors.secondarySoft,
          opacity: 0.45,
          filter: "blur(26px)"
        }}
      />

      <div style={{position: "relative"}}>
        <div style={{display: "flex", alignItems: "center", gap: 14, marginBottom: 20}}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              background: tt.colors.primarySoft,
              color: tt.colors.primary
            }}
          >
            <Leaf size={22} />
          </div>

          <div
            style={{
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: tt.colors.primary
            }}
          >
            Progress Overview
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "220px 1fr",
            gap: 22,
            alignItems: "center"
          }}
        >
          <div
            style={{
              borderRadius: 28,
              background: "linear-gradient(135deg, rgba(220,252,231,0.45), rgba(255,255,255,0.84))",
              padding: "20px 16px",
              textAlign: "center"
            }}
          >
            <div
              style={{
                width: 176,
                height: 176,
                borderRadius: "50%",
                padding: 9,
                margin: "0 auto",
                background: `conic-gradient(${tt.colors.primary} 216deg, rgba(22,101,52,0.12) 0deg)`
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.96)",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "inset 0 0 24px rgba(22,101,52,0.06)"
                }}
              >
                <div style={{textAlign: "center"}}>
                  <div
                    style={{
                      fontSize: 50,
                      lineHeight: 1,
                      fontWeight: 900,
                      color: tt.colors.primary
                    }}
                  >
                    60%
                  </div>

                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 12,
                      fontWeight: 850,
                      color: tt.colors.muted
                    }}
                  >
                    Subtask progress
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "inline-block",
                marginTop: 16,
                borderRadius: 999,
                background: "#fff",
                color: tt.colors.primary,
                padding: "8px 16px",
                fontSize: 12,
                fontWeight: 850,
                border: `1px solid ${tt.colors.outline}`
              }}
            >
              Keep growing
            </div>
          </div>

          <div style={{borderLeft: `1px solid ${tt.colors.outline}`, paddingLeft: 24}}>
            <div style={{paddingBottom: 20}}>
              <div style={{display: "flex", alignItems: "center", gap: 16}}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    background: tt.colors.tertiarySoft,
                    color: tt.colors.tertiary
                  }}
                >
                  <Flame size={26} />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 900,
                      letterSpacing: 3.4,
                      textTransform: "uppercase",
                      color: tt.colors.text
                    }}
                  >
                    Streak
                  </div>

                  <div style={{display: "flex", alignItems: "baseline", gap: 12, marginTop: 4}}>
                    <div style={{fontSize: 38, fontWeight: 900, lineHeight: 1, color: tt.colors.tertiary}}>
                      {demoStats.streak}
                    </div>
                    <div style={{fontSize: 16, fontWeight: 900}}>Building</div>
                  </div>
                </div>
              </div>

              <div style={{marginTop: 12}}>
                <AnimatedProgressBar progress={57} startFrame={12} height={8} tone="yellow" />
              </div>

              <div style={{marginTop: 8, fontSize: 12, fontWeight: 700, color: tt.colors.muted}}>
                4 of 7 days.
              </div>
            </div>

            <div style={{borderTop: `1px dashed ${tt.colors.outline}`}} />

            <div style={{paddingTop: 20}}>
              <div style={{display: "flex", alignItems: "center", gap: 16}}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    background: tt.colors.secondarySoft,
                    color: tt.colors.secondary
                  }}
                >
                  <Wallet size={26} />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 900,
                      letterSpacing: 3.4,
                      textTransform: "uppercase",
                      color: tt.colors.text
                    }}
                  >
                    Budget
                  </div>

                  <div style={{display: "flex", alignItems: "baseline", gap: 12, marginTop: 4}}>
                    <div style={{fontSize: 38, fontWeight: 900, lineHeight: 1, color: tt.colors.secondary}}>
                      {demoBudget.usedPercent}%
                    </div>
                    <div style={{fontSize: 16, fontWeight: 900}}>Used</div>
                  </div>
                </div>
              </div>

              <div style={{marginTop: 12}}>
                <AnimatedProgressBar progress={demoBudget.usedPercent} startFrame={18} height={8} tone="blue" />
              </div>

              <div style={{marginTop: 8, fontSize: 12, fontWeight: 700, color: tt.colors.muted}}>
                {demoBudget.usedPercent}% of planned budget used.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardHero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 28,
        background: "#fff",
        border: `1px solid rgba(188,202,187,0.55)`,
        boxShadow: tt.shadow.card,
        padding: 28
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -96,
          top: -96,
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: tt.colors.primarySoft,
          opacity: 0.7,
          filter: "blur(45px)"
        }}
      />

      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "minmax(0, 0.9fr) minmax(420px, 0.85fr)",
          gap: 22,
          alignItems: "center"
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              borderRadius: 999,
              border: `1px solid ${tt.colors.outline}`,
              background: "rgba(255,255,255,0.9)",
              padding: "10px 16px",
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: 2.8,
              textTransform: "uppercase",
              color: tt.colors.primary,
              boxShadow: tt.shadow.card
            }}
          >
            <Leaf size={16} />
            Tuesday, June 9
          </div>

          <h1
            style={{
              margin: "26px 0 0",
              maxWidth: 650,
              fontSize: 52,
              lineHeight: 1.03,
              letterSpacing: -2.4,
              fontWeight: 900
            }}
          >
            Good morning,
            <br />
            Alex
          </h1>

          <div
            style={{
              marginTop: 18,
              fontSize: 16,
              fontWeight: 800,
              color: tt.colors.muted
            }}
          >
            3 projects · 1 routine · 0 done today
          </div>

          <div style={{marginTop: 26, display: "flex", gap: 14}}>
            <TrackerButton width={175}>
              <Target size={20} />
              Start Focus
            </TrackerButton>

            <TrackerButton variant="soft" width={178}>
              <Plus size={20} />
              Create Task
            </TrackerButton>
          </div>
        </div>

        <ProgressOverviewCard />
      </div>
    </section>
  );
}

function CurrentFocusCard() {
  return (
    <section
      style={{
        borderRadius: 28,
        background: "#fff",
        border: `1px solid rgba(188,202,187,0.55)`,
        boxShadow: tt.shadow.card,
        padding: 28,
        display: "grid",
        gridTemplateColumns: "1fr 168px",
        gap: 24,
        alignItems: "center"
      }}
    >
      <div>
        <div style={{display: "flex", gap: 10, marginBottom: 18}}>
          <Badge>Current Focus</Badge>
          <Badge tone="gray">Paused focus</Badge>
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 32,
            lineHeight: 1.1,
            letterSpacing: -1.2,
            fontWeight: 900
          }}
        >
          {demoProject.title}
        </h2>

        <div
          style={{
            marginTop: 12,
            fontSize: 15,
            fontWeight: 800,
            color: tt.colors.text
          }}
        >
          Next: {demoProject.nextStep}
        </div>

        <div
          style={{
            marginTop: 22,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: "uppercase"
          }}
        >
          <span>Project · Career</span>
          <span>{demoProject.completedSubtasks}/{demoProject.totalSubtasks}</span>
        </div>

        <div style={{marginTop: 10}}>
          <AnimatedProgressBar progress={demoProject.progress} startFrame={10} height={12} />
        </div>
      </div>

      <div style={{display: "grid", gap: 12}}>
        <TrackerButton width={150}>
          <Target size={18} />
          Resume
        </TrackerButton>

        <TrackerButton variant="soft" width={150}>
          <FolderKanban size={18} />
          Open Task
        </TrackerButton>
      </div>
    </section>
  );
}

function SectionShell({
  title,
  eyebrow,
  icon,
  action,
  children
}: {
  title: string;
  eyebrow?: string;
  icon: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      style={{
        borderRadius: 28,
        background: "#fff",
        border: `1px solid rgba(188,202,187,0.55)`,
        boxShadow: tt.shadow.card,
        padding: 24
      }}
    >
      <div
        style={{
          marginBottom: 22,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 16
        }}
      >
        <div style={{display: "flex", alignItems: "flex-start", gap: 14}}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: tt.colors.surfaceLow,
              color: tt.colors.primary,
              display: "grid",
              placeItems: "center"
            }}
          >
            {icon}
          </div>

          <div>
            {eyebrow ? (
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 900,
                  letterSpacing: 2.8,
                  textTransform: "uppercase",
                  color: tt.colors.primary
                }}
              >
                {eyebrow}
              </div>
            ) : null}

            <h2 style={{margin: 0, fontSize: 22, fontWeight: 900}}>
              {title}
            </h2>
          </div>
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

function NextActionsCard() {
  return (
    <SectionShell
      title="Today Board"
      eyebrow="Next Actions"
      icon={<Target size={22} />}
      action={<Badge>Open Focus</Badge>}
    >
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10}}>
        <Badge tone="gray">Projects 0</Badge>
        <Badge>Quick Tasks 1</Badge>
        <Badge tone="gray">Routines 1</Badge>
      </div>

      <div
        style={{
          marginTop: 18,
          borderRadius: 22,
          border: `1px solid ${tt.colors.outline}`,
          padding: 16
        }}
      >
        <div style={{fontSize: 18, fontWeight: 900}}>Research How to Build a Portfolio</div>
        <div style={{fontSize: 13, fontWeight: 650, color: tt.colors.muted, marginTop: 6}}>Personal</div>

        <div style={{marginTop: 18, display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 900, letterSpacing: 2}}>
          <span>PROGRESS</span>
          <span>100%</span>
        </div>

        <div style={{marginTop: 9}}>
          <AnimatedProgressBar progress={100} startFrame={16} height={10} />
        </div>
      </div>
    </SectionShell>
  );
}

function FocusStackCard() {
  const items = [
    {label: "Main Focus", title: "Launch Portfolio", progress: 60, tone: "green"},
    {label: "Secondary", title: "Study Finals", progress: 35, tone: "blue"},
    {label: "Parked", title: "Camera Fund", progress: 20, tone: "yellow"}
  ] as const;

  return (
    <SectionShell
      title="Focus Stack"
      icon={<Layers3 size={22} />}
      action={<Badge>Manage</Badge>}
    >
      <div style={{fontSize: 15, fontWeight: 800, marginBottom: 16}}>
        3 / 3 active · 0 open · Limit: 3
      </div>

      <div style={{display: "grid", gap: 12}}>
        {items.map((item, index) => {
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
                borderRadius: 18,
                border: `1px solid ${tt.colors.outline}`,
                padding: 12,
                display: "grid",
                gridTemplateColumns: "44px 1fr",
                gap: 12,
                alignItems: "center"
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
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
                <div style={{fontSize: 11, fontWeight: 900, letterSpacing: 1.6, textTransform: "uppercase", color}}>
                  {item.label}
                </div>
                <div style={{fontSize: 14, fontWeight: 900, marginTop: 2}}>
                  {item.title}
                </div>
                <div style={{marginTop: 8}}>
                  <AnimatedProgressBar
                    progress={item.progress}
                    startFrame={16 + index * 5}
                    height={7}
                    tone={item.tone === "blue" ? "blue" : item.tone === "yellow" ? "yellow" : "green"}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}

function ActualDashboardContent() {
  return (
    <main
      style={{
        position: "absolute",
        left: 288,
        top: 0,
        right: 0,
        minHeight: "100%",
        padding: "32px 32px 40px"
      }}
    >
      <div
        style={{
          width: 1152,
          margin: "0 auto",
          display: "grid",
          gap: 24
        }}
      >
        <DashboardHero />
        <CurrentFocusCard />

        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24}}>
          <NextActionsCard />
          <FocusStackCard />
        </div>
      </div>
    </main>
  );
}

export function ActualDashboardFrame({
  scale = 1,
  y = 0,
  opacity = 1
}: {
  scale?: number;
  y?: number;
  opacity?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 1920,
        height: 1080,
        transform: `translate(-50%, -50%) translateY(${y}px) scale(${scale})`,
        transformOrigin: "center",
        overflow: "hidden",
        background: tt.colors.background,
        opacity
      }}
    >
      <Sidebar />
      <ActualDashboardContent />
    </div>
  );
}