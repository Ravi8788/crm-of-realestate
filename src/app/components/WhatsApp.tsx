import { MessageSquare, Plus, CheckCircle } from "lucide-react";

const templates = [
  { name: "Welcome Message", category: "Welcome", categoryColor: "#3B82F6", categoryBg: "#DBEAFE", preview: "Hi {{name}}, Welcome to ImpulseCRM! We received your enquiry for {{property}}. Our team will contact you shortly.", active: true },
  { name: "Follow-up Reminder", category: "Follow-up", categoryColor: "#D97706", categoryBg: "#FEF3C7", preview: "Hi {{name}}, Just checking in about your interest in {{property}}. Shall we schedule a site visit this week?", active: true },
  { name: "Site Visit Confirmation", category: "Booking", categoryColor: "#065F46", categoryBg: "#D1FAE5", preview: "Your site visit for {{property}} is confirmed for {{date}} at {{time}}. Our executive will meet you at the project site.", active: true },
  { name: "Price Drop Alert", category: "Offer", categoryColor: "#7C3AED", categoryBg: "#EDE9FE", preview: "Great news {{name}}! The price for {{property}} has been revised. Limited units available. Reply to know more.", active: false },
];

const conversations = [
  { name: "Suresh Mehta", preview: "Thanks for the brochure!", time: "2m", unread: true },
  { name: "Kavita Rao", preview: "When is the site visit?", time: "1h", unread: false },
  { name: "3 Leads Campaign", preview: "Delivered ✓", time: "3h", unread: false },
];

export function WhatsApp() {
  return (
    <div style={{ display: "flex", height: "100%", minHeight: "calc(100vh - 64px)", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Left Sidebar */}
      <div style={{ width: 280, background: "#F8FAFC", borderRight: "1px solid #E2E8F0", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ padding: "20px 16px", borderBottom: "1px solid #E2E8F0" }}>
          <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
            <MessageSquare size={20} color="#25D366" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#0F172A" }}>WhatsApp Business</span>
          </div>
          <div className="flex items-center gap-2">
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981" }} />
            <span style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}>Connected ✓</span>
          </div>
        </div>

        {/* Nav */}
        {["Templates", "Campaigns", "Scheduled", "Automations", "Analytics"].map((item, i) => (
          <button key={item} style={{ padding: "12px 16px", textAlign: "left", border: "none", background: i === 0 ? "#EFF6FF" : "none", color: i === 0 ? "#3B82F6" : "#64748B", fontSize: 14, fontWeight: i === 0 ? 600 : 400, cursor: "pointer", borderLeft: i === 0 ? "3px solid #3B82F6" : "3px solid transparent" }}>{item}</button>
        ))}

        <div style={{ height: 1, background: "#E2E8F0", margin: "8px 0" }} />

        {/* Conversations */}
        {conversations.map((c) => (
          <div key={c.name} style={{ padding: "12px 16px", cursor: "pointer", background: c.unread ? "#EFF6FF" : "none" }}>
            <div className="flex items-center gap-3">
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                {c.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{c.name}</span>
                  <span style={{ fontSize: 10, color: "#94A3B8" }}>{c.time}</span>
                </div>
                <div style={{ fontSize: 12, color: "#64748B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.preview}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflowY: "auto", background: "#EFF6FF" }}>
        {/* Stats Bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, background: "#fff", borderBottom: "1px solid #E2E8F0" }}>
          {[
            { label: "Sent", value: "8,421" },
            { label: "Delivered", value: "8,109" },
            { label: "Read", value: "6,234" },
            { label: "Responses", value: "1,847" },
          ].map((s, i) => (
            <div key={s.label} style={{ padding: "16px 24px", borderRight: i < 3 ? "1px solid #E2E8F0" : "none", textAlign: "center" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 20, color: "#0F172A" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#64748B" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ padding: 24 }}>
          {/* Templates Header */}
          <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: "#0F172A", margin: 0 }}>Message Templates</h3>
            <button className="flex items-center gap-2" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
              <Plus size={14} /> Create Template
            </button>
          </div>

          {/* Templates Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {templates.map((t) => (
              <div key={t.name} style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                  <span style={{ background: t.categoryBg, color: t.categoryColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{t.category}</span>
                  {t.active && <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#10B981" }}><CheckCircle size={12} /> Active</span>}
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 8 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "#64748B", background: "#F8FAFC", borderRadius: 8, padding: 10, marginBottom: 12, lineHeight: 1.6 }}>{t.preview}</div>
                <div className="flex gap-2">
                  {["Edit", "Duplicate", "Delete"].map((a) => (
                    <button key={a} style={{ flex: 1, padding: "6px 0", border: "1px solid", borderColor: a === "Delete" ? "#FEE2E2" : "#E2E8F0", borderRadius: 6, background: "none", color: a === "Delete" ? "#EF4444" : "#64748B", fontSize: 12, cursor: "pointer" }}>{a}</button>
                  ))}
                </div>
              </div>
            ))}

            {/* Create Card */}
            <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", border: "2px dashed #E2E8F0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", minHeight: 160 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
                <Plus size={20} color="#3B82F6" />
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#3B82F6" }}>Create New Template</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
