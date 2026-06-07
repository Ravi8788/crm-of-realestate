import { Plus } from "lucide-react";

const teamMembers = [
  { name: "Avishkar", title: "Sr. Sales Executive", status: "Online", statusColor: "#10B981", statusBg: "#D1FAE5", initials: "A", gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)", leads: 42, calls: 187, visits: 28, bookings: 9, revenue: 18.4, target: 25 },
  { name: "Priya Patel", title: "Sales Executive", status: "On Visit", statusColor: "#3B82F6", statusBg: "#DBEAFE", initials: "PP", gradient: "linear-gradient(135deg, #6D28D9, #8B5CF6)", leads: 36, calls: 154, visits: 21, bookings: 7, revenue: 14.2, target: 20 },
  { name: "Amit Kumar", title: "Team Lead", status: "In Meeting", statusColor: "#F59E0B", statusBg: "#FEF3C7", initials: "AK", gradient: "linear-gradient(135deg, #059669, #10B981)", leads: 58, calls: 203, visits: 35, bookings: 12, revenue: 22.6, target: 30 },
  { name: "Sneha Joshi", title: "Sales Executive", status: "Online", statusColor: "#10B981", statusBg: "#D1FAE5", initials: "SJ", gradient: "linear-gradient(135deg, #3730A3, #6366F1)", leads: 29, calls: 121, visits: 18, bookings: 6, revenue: 11.8, target: 18 },
  { name: "Vikram Singh", title: "Telecaller", status: "Offline", statusColor: "#94A3B8", statusBg: "#F1F5F9", initials: "VS", gradient: "linear-gradient(135deg, #D97706, #F59E0B)", leads: 22, calls: 98, visits: 8, bookings: 3, revenue: 7.5, target: 15 },
  { name: "Neha Gupta", title: "Sales Executive", status: "Online", statusColor: "#10B981", statusBg: "#D1FAE5", initials: "NG", gradient: "linear-gradient(135deg, #BE123C, #F43F5E)", leads: 31, calls: 143, visits: 22, bookings: 8, revenue: 13.1, target: 20 },
];

export function SalesTeam() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Sales Team</h2>
        <div className="flex items-center gap-3">
          {["Role", "Status", "Sort by"].map(f => (
            <button key={f} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>{f} ▼</button>
          ))}
          <button className="flex items-center gap-2" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            <Plus size={14} /> Add Member
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {teamMembers.map((m) => (
          <div key={m.name} style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
            {/* Banner */}
            <div style={{ height: 80, background: m.gradient, position: "relative" }}>
              <div style={{ position: "absolute", bottom: -24, left: "50%", transform: "translateX(-50%)" }}>
                <div style={{ position: "relative" }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, #0F172A, #1E3A8A)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16, border: "3px solid #fff" }}>{m.initials}</div>
                  <div style={{ position: "absolute", bottom: 2, right: 2, width: 12, height: 12, borderRadius: "50%", background: m.statusColor, border: "2px solid #fff" }} />
                </div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "32px 20px 16px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#0F172A" }}>{m.name}</div>
              <div style={{ fontSize: 12, color: "#64748B", marginBottom: 8 }}>{m.title}</div>
              <span style={{ background: m.statusBg, color: m.statusColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{m.status}</span>

              {/* Metrics */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16, marginBottom: 12 }}>
                {[
                  { label: "Leads", value: m.leads },
                  { label: "Calls", value: m.calls },
                  { label: "Visits", value: m.visits },
                  { label: "Bookings", value: m.bookings },
                ].map((stat) => (
                  <div key={stat.label} style={{ background: "#F8FAFC", borderRadius: 8, padding: "8px", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: "#0F172A" }}>{stat.value}</div>
                    <div style={{ fontSize: 11, color: "#64748B" }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Revenue Bar */}
              <div style={{ textAlign: "left", marginBottom: 12 }}>
                <div className="flex justify-between" style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "#64748B" }}>₹{m.revenue}L / ₹{m.target}L Target</span>
                  <span style={{ fontSize: 12, color: "#3B82F6", fontWeight: 600 }}>{Math.round((m.revenue / m.target) * 100)}%</span>
                </div>
                <div style={{ background: "#EFF6FF", borderRadius: 4, height: 6 }}>
                  <div style={{ width: `${(m.revenue / m.target) * 100}%`, height: "100%", background: "linear-gradient(90deg, #1E3A8A, #3B82F6)", borderRadius: 4 }} />
                </div>
              </div>

              <button style={{ width: "100%", background: "#fff", border: "1px solid #3B82F6", borderRadius: 8, padding: "8px", color: "#3B82F6", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>View Profile</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
