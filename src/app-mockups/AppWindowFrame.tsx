import type {ReactNode} from "react";
import {
  BarChart3,
  CheckSquare,
  CreditCard,
  LayoutDashboard,
  Leaf,
  LogOut,
  Settings,
  Sparkles,
  Target
} from "lucide-react";
import {tt} from "../styles/trackerTreeTheme";
import {demoUser} from "../data/demoData";

const navItems = [
  {label: "Dashboard", icon: LayoutDashboard, active: true},
  {label: "Tasks", icon: CheckSquare, active: false},
  {label: "Deep Focus Mode", icon: Target, active: false},
  {label: "Budget", icon: CreditCard, active: false},
  {label: "Stats", icon: BarChart3, active: false},
  {label: "Settings", icon: Settings, active: false}
];

export function AppWindowFrame({
  children,
  scale = 1,
  y = 0,
  opacity = 1
}: {
  children: ReactNode;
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
        width: 1600,
        height: 900,
        transform: `translate(-50%, -50%) translateY(${y}px) scale(${scale})`,
        transformOrigin: "center",
        borderRadius: 34,
        overflow: "hidden",
        background: tt.colors.background,
        boxShadow: tt.shadow.app,
        border: `1px solid rgba(188,202,187,0.8)`,
        opacity
      }}
    >
      <aside
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 288,
          height: "100%",
          background: tt.colors.surfaceLow,
          borderRight: `1px solid ${tt.colors.outline}`,
          padding: 24
        }}
      >
        <div style={{display: "flex", gap: 12, alignItems: "center", marginBottom: 30}}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              background: tt.colors.primarySoft,
              color: tt.colors.primary
            }}
          >
            <Leaf size={25} />
          </div>

          <div>
            <div style={{fontSize: 20, fontWeight: 850, color: tt.colors.primary}}>
              Tracker Tree
            </div>
            <div
              style={{
                marginTop: 2,
                fontSize: 11,
                letterSpacing: 2.2,
                textTransform: "uppercase",
                fontWeight: 800,
                color: tt.colors.muted
              }}
            >
              Digital Garden
            </div>
          </div>
        </div>

        <div
          style={{
            borderRadius: 24,
            border: `1px solid ${tt.colors.outline}`,
            background: "rgba(255,255,255,0.7)",
            padding: 16,
            marginBottom: 24
          }}
        >
          <div style={{display: "flex", gap: 12, alignItems: "center"}}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: tt.colors.primary,
                color: "#fff",
                fontSize: 14,
                fontWeight: 850
              }}
            >
              A
            </div>

            <div style={{minWidth: 0}}>
              <div style={{fontSize: 14, fontWeight: 850, color: tt.colors.text}}>
                {demoUser.name}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 11,
                  fontWeight: 650,
                  color: tt.colors.muted,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 160
                }}
              >
                {demoUser.email}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              borderRadius: 16,
              background: tt.colors.primarySoft,
              color: tt.colors.primary,
              padding: "9px 12px",
              fontSize: 12,
              fontWeight: 850
            }}
          >
            Currency: PHP
          </div>
        </div>

        <nav style={{display: "flex", flexDirection: "column", gap: 8}}>
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                style={{
                  height: 48,
                  borderRadius: 16,
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontSize: 14,
                  fontWeight: 800,
                  color: item.active ? tt.colors.onPrimaryContainer : tt.colors.muted,
                  background: item.active ? tt.colors.primaryBright : "transparent",
                  transform: item.active ? "translateX(4px)" : "none"
                }}
              >
                <Icon size={20} />
                {item.label}
              </div>
            );
          })}
        </nav>

        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 24
          }}
        >
          <div
            style={{
              background: "#fff",
              border: `1px solid rgba(188,202,187,0.6)`,
              boxShadow: tt.shadow.card,
              borderRadius: 24,
              padding: 16
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: tt.colors.tertiarySoft,
                color: tt.colors.tertiary,
                marginBottom: 12
              }}
            >
              <Sparkles size={20} />
            </div>

            <div style={{fontWeight: 850, fontSize: 15}}>Grow faster</div>
            <div style={{fontWeight: 600, fontSize: 12, color: tt.colors.muted, lineHeight: 1.55, marginTop: 6}}>
              Unlock deeper stats, more tasks, and better reminders.
            </div>
          </div>

          <div
            style={{
              marginTop: 12,
              height: 42,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: tt.colors.muted,
              fontSize: 13,
              fontWeight: 800,
              padding: "0 14px"
            }}
          >
            <LogOut size={18} />
            Logout
          </div>
        </div>
      </aside>

      <main
        style={{
          position: "absolute",
          left: 288,
          top: 0,
          right: 0,
          bottom: 0,
          padding: "32px 32px 38px",
          overflow: "hidden"
        }}
      >
        {children}
      </main>
    </div>
  );
}
