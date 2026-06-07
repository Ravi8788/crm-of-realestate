import { Building2, Users, Shield, Link, Bell, CreditCard, CheckCircle, Plus } from "lucide-react";

const settingsNav = [
  { id: "company", label: "Company Profile", icon: Building2 },
  { id: "users", label: "User Management", icon: Users },
  { id: "roles", label: "Roles & Permissions", icon: Shield },
  { id: "integrations", label: "Integrations", icon: Link },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
];

const integrations = [
  { name: "Meta / Facebook", desc: "Import leads from Facebook & Instagram ads", icon: "f", iconBg: "#1877F2", connected: true },
  { name: "WhatsApp Business", desc: "Send automated messages to leads", icon: "💬", iconBg: "#25D366", connected: true },
  { name: "Google Maps", desc: "Enable GPS tracking and location services", icon: "📍", iconBg: "#EA4335", connected: false },
  { name: "Twilio IVR", desc: "Record and manage inbound/outbound calls", icon: "📞", iconBg: "#F22F46", connected: false },
];

export function SettingsPage() {
  return (
    <div style={{ display: "flex", height: "100%", minHeight: "calc(100vh - 64px)", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Settings Sidebar */}
      <div style={{ width: 220, background: "#F8FAFC", borderRight: "1px solid #E2E8F0", padding: "20px 12px" }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12, padding: "0 8px" }}>Settings</div>
        {settingsNav.map((item, i) => {
          const Icon = item.icon;
          return (
            <button key={item.id} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: i === 0 ? "#EFF6FF" : "transparent", color: i === 0 ? "#3B82F6" : "#64748B", fontWeight: i === 0 ? 600 : 400, fontSize: 14, textAlign: "left", marginBottom: 2 }}>
              <Icon size={16} strokeWidth={1.5} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main Settings Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: 32, background: "#EFF6FF" }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 20, color: "#0F172A", margin: "0 0 24px" }}>Company Profile</h2>

        {/* Logo Upload */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", marginBottom: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#0F172A", marginBottom: 16 }}>Company Logo</div>
          <div className="flex items-center gap-6">
            <div style={{ width: 200, height: 80, border: "2px dashed #CBD5E1", borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#F8FAFC" }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>🖼</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#3B82F6" }}>Upload Logo</div>
              <div style={{ fontSize: 10, color: "#94A3B8" }}>PNG, JPG max 2MB</div>
            </div>
            <div style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", borderRadius: 10, padding: "12px 20px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, background: "rgba(255,255,255,0.2)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>⚡</span>
              </div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>ImpulseCRM</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>ImpulseMacro Innovation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Details Form */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", marginBottom: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#0F172A", marginBottom: 20 }}>Company Details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              { label: "Company Name", value: "ImpulseMacro Innovation Private Limited" },
              { label: "Address", value: "4th Floor, Tech Park, Hinjewadi, Pune" },
              { label: "Phone", value: "+91-20-1234-5678" },
              { label: "Email", value: "contact@impulsemacro.com" },
              { label: "Website", value: "www.impulsemacro.com" },
              { label: "GSTIN", value: "27AAAAA0000A1Z5" },
            ].map((field) => (
              <div key={field.label}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#64748B", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{field.label}</label>
                <input defaultValue={field.value} style={{ width: "100%", height: 40, borderRadius: 8, border: "1px solid #E2E8F0", padding: "0 12px", fontSize: 14, color: "#0F172A", outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" }} />
              </div>
            ))}
          </div>
          <button style={{ marginTop: 20, background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 40, padding: "0 24px", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Save Changes</button>
        </div>

        {/* Integrations */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#0F172A", marginBottom: 20 }}>Integrations</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {integrations.map((intg) => (
              <div key={intg.name} style={{ border: "1px solid #E2E8F0", borderRadius: 10, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: intg.iconBg, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{intg.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A" }}>{intg.name}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>{intg.desc}</div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  {intg.connected ? (
                    <button style={{ display: "flex", alignItems: "center", gap: 4, background: "#D1FAE5", border: "none", borderRadius: 8, padding: "6px 12px", color: "#065F46", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                      <CheckCircle size={12} /> Connected
                    </button>
                  ) : (
                    <button style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", border: "none", borderRadius: 8, padding: "6px 14px", color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Connect</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
