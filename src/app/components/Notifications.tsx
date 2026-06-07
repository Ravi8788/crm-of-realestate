import { Bell, Clock, Building2, Star, Settings, X, MoreVertical } from "lucide-react";

const notificationsToday = [
  { type: "lead", icon: Bell, iconBg: "#DBEAFE", iconColor: "#1E40AF", title: "New Lead from Meta Ads", desc: "Suresh Mehta enquired about 3BHK in Hinjewadi. Assign to a salesman.", time: "2 minutes ago", unread: true },
  { type: "followup", icon: Clock, iconBg: "#FEF3C7", iconColor: "#92400E", title: "Follow-up Overdue", desc: "You have 3 overdue follow-ups for today. Kavita Rao, Deepak Singh and 1 more.", time: "15 minutes ago", unread: true },
  { type: "visit", icon: Building2, iconBg: "#D1FAE5", iconColor: "#065F46", title: "Site Visit Completed", desc: "Avishkar completed site visit for Green Valley with Suresh Mehta.", time: "1 hour ago", unread: true },
  { type: "booking", icon: Star, iconBg: "#EDE9FE", iconColor: "#6D28D9", title: "Booking Confirmed", desc: "Kavita Rao has booked a unit at Sky Tower Apartments. Revenue: ₹85L.", time: "2 hours ago", unread: true },
  { type: "system", icon: Settings, iconBg: "#F1F5F9", iconColor: "#64748B", title: "System Update", desc: "ImpulseCRM has been updated to v2.4.1. New features added.", time: "3 hours ago", unread: false },
  { type: "lead", icon: Bell, iconBg: "#DBEAFE", iconColor: "#1E40AF", title: "Lead Status Changed", desc: "Deepak Singh moved from Contacted to Interested stage.", time: "4 hours ago", unread: false },
  { type: "followup", icon: Clock, iconBg: "#FEF3C7", iconColor: "#92400E", title: "Reminder: Call Tomorrow", desc: "You have 5 calls scheduled for tomorrow. Check your follow-up list.", time: "5 hours ago", unread: false },
  { type: "visit", icon: Building2, iconBg: "#D1FAE5", iconColor: "#065F46", title: "Visit Scheduled", desc: "Anita Patel's site visit at Lotus Heights confirmed for 11 Jun, 10 AM.", time: "6 hours ago", unread: false },
];

const notificationsYesterday = [
  { type: "booking", icon: Star, iconBg: "#EDE9FE", iconColor: "#6D28D9", title: "New Booking Alert", desc: "Rajan Thakur booked 4BHK at Lotus Heights. Revenue: ₹1.8 Cr.", time: "Yesterday 3:00 PM", unread: false },
  { type: "lead", icon: Bell, iconBg: "#DBEAFE", iconColor: "#1E40AF", title: "Bulk Lead Import", desc: "127 new leads imported from Meta Ads campaign — June Campaign.", time: "Yesterday 1:00 PM", unread: false },
  { type: "system", icon: Settings, iconBg: "#F1F5F9", iconColor: "#64748B", title: "Monthly Report Ready", desc: "May 2025 performance report is ready to download.", time: "Yesterday 10:00 AM", unread: false },
  { type: "visit", icon: Building2, iconBg: "#D1FAE5", iconColor: "#065F46", title: "Visit Verification Completed", desc: "Selfie and GPS verification received for Suresh Mehta's visit.", time: "Yesterday 9:00 AM", unread: false },
];

export function Notifications() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
        <div className="flex items-center gap-3">
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Notification Center</h2>
          <span style={{ background: "#3B82F6", color: "#fff", fontSize: 12, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>12 Unread</span>
        </div>
        <div className="flex items-center gap-3">
          <button style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 16px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>Mark All Read</button>
          <button style={{ background: "#fff", border: "1px solid #EF4444", borderRadius: 8, padding: "8px 16px", fontSize: 13, color: "#EF4444", cursor: "pointer" }}>Clear All</button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1" style={{ marginBottom: 20, background: "#fff", borderRadius: 10, padding: 4, display: "inline-flex" }}>
        {[["All", 47], ["Leads", 18], ["Visits", 12], ["Bookings", 8], ["System", 9]].map(([label, count], i) => (
          <button key={label} style={{ padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "#3B82F6" : "#64748B", background: i === 0 ? "#EFF6FF" : "transparent" }}>
            {label} ({count})
          </button>
        ))}
      </div>

      {/* Notifications */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        {/* Today */}
        <div style={{ padding: "10px 20px", background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "1px" }}>Today</span>
        </div>
        {notificationsToday.map((n, i) => {
          const Icon = n.icon;
          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 20px", borderBottom: "1px solid #F1F5F9", background: n.unread ? "#EFF6FF" : "#fff", borderLeft: n.unread ? "3px solid #3B82F6" : "3px solid transparent" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: n.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} color={n.iconColor} strokeWidth={1.5} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 2 }}>{n.title}</div>
                <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.5 }}>{n.desc}</div>
                <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>{n.time}</div>
              </div>
              <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
                {n.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3B82F6" }} />}
                <button style={{ background: "none", border: "none", cursor: "pointer" }}><MoreVertical size={14} color="#94A3B8" /></button>
              </div>
            </div>
          );
        })}

        {/* Yesterday */}
        <div style={{ padding: "10px 20px", background: "#F8FAFC", borderBottom: "1px solid #E2E8F0", borderTop: "1px solid #E2E8F0" }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "1px" }}>Yesterday</span>
        </div>
        {notificationsYesterday.map((n, i) => {
          const Icon = n.icon;
          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 20px", borderBottom: i < notificationsYesterday.length - 1 ? "1px solid #F1F5F9" : "none", background: "#fff" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: n.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} color={n.iconColor} strokeWidth={1.5} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 2 }}>{n.title}</div>
                <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.5 }}>{n.desc}</div>
                <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>{n.time}</div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer" }}><MoreVertical size={14} color="#94A3B8" /></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
