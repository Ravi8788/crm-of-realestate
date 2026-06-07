import {
  LayoutDashboard, Users, UserCheck, Briefcase, MapPin, CalendarCheck,
  Building2, Phone, MessageSquare, BarChart3, TrendingUp, Bell, Settings,
  Home, LogOut, ChevronRight, Zap
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navSections = [
  {
    label: "OVERVIEW",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    ]
  },
  {
    label: "SALES",
    items: [
      { id: "leads", label: "Lead Management", icon: Users },
      { id: "customers", label: "Customers", icon: UserCheck },
      { id: "salesteam", label: "Sales Team", icon: Briefcase },
    ]
  },
  {
    label: "OPERATIONS",
    items: [
      { id: "tracking", label: "Live Tracking", icon: MapPin, badge: "LIVE" },
      { id: "attendance", label: "Attendance", icon: CalendarCheck },
      { id: "sitevisits", label: "Site Visits", icon: Building2 },
      { id: "calllogs", label: "Call Logs", icon: Phone },
    ]
  },
  {
    label: "MARKETING",
    items: [
      { id: "whatsapp", label: "WhatsApp", icon: MessageSquare, badge: "3" },
      { id: "metaads", label: "Meta Ads", icon: BarChart3 },
    ]
  },
  {
    label: "MANAGEMENT",
    items: [
      { id: "properties", label: "Properties", icon: Home },
      { id: "reports", label: "Reports & Analytics", icon: TrendingUp },
      { id: "notifications", label: "Notifications", icon: Bell, badge: "12" },
      { id: "settings", label: "Settings", icon: Settings },
    ]
  }
];

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ width: 260, background: "#0F1F4B", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Logo */}
      <div style={{ padding: "28px 24px 20px" }}>
        <div className="flex items-center gap-2">
          <div style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", borderRadius: 8, padding: 6 }}>
            <Zap size={18} color="#fff" />
          </div>
          <div>
            <div style={{ color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 17 }}>ImpulseCRM</div>
            <div style={{ color: "#64748B", fontSize: 10, marginTop: 1 }}>Manage Leads. Track Sales.</div>
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: "rgba(255,255,255,0.1)", margin: "0 24px 16px" }} />

      {/* Nav */}
      <div style={{ flex: 1, padding: "0 12px" }}>
        {navSections.map((section) => (
          <div key={section.label} style={{ marginBottom: 8 }}>
            <div style={{ color: "#475569", fontSize: 10, fontWeight: 500, letterSpacing: "1px", padding: "8px 12px 4px", textTransform: "uppercase" }}>
              {section.label}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="flex items-center gap-3 w-full text-left transition-all"
                  style={{
                    height: 40,
                    padding: "0 12px",
                    borderRadius: 8,
                    marginBottom: 2,
                    border: "none",
                    cursor: "pointer",
                    background: isActive ? "rgba(59,130,246,0.15)" : "transparent",
                    borderLeft: isActive ? "3px solid #3B82F6" : "3px solid transparent",
                    color: isActive ? "#fff" : "#94A3B8",
                  }}
                >
                  <Icon size={18} color={isActive ? "#3B82F6" : "#64748B"} strokeWidth={1.5} />
                  <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>{item.label}</span>
                  {item.badge === "LIVE" && (
                    <span style={{ background: "#EF4444", color: "#fff", fontSize: 9, padding: "2px 6px", borderRadius: 10, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff", display: "inline-block" }} />
                      LIVE
                    </span>
                  )}
                  {item.badge && item.badge !== "LIVE" && (
                    <span style={{ background: item.id === "notifications" ? "#EF4444" : "#10B981", color: "#fff", fontSize: 10, padding: "1px 6px", borderRadius: 10, fontWeight: 600, minWidth: 20, textAlign: "center" }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* User */}
      <div style={{ padding: "16px 16px 24px" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: 16 }} />
          <div className="flex items-center gap-3">
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>A</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: "#fff", fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Avishkar</div>
            <span style={{ background: "#3B82F6", color: "#fff", fontSize: 9, padding: "2px 8px", borderRadius: 10, fontWeight: 600 }}>Super Admin</span>
          </div>
          <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <LogOut size={16} color="#64748B" />
          </button>
        </div>
      </div>
    </div>
  );
}
