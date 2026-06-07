import { Users, Activity, Building2, TrendingUp, CheckCircle, UserPlus, Phone, Clock } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const revenueData = [
  { month: "Jan", actual: 28, target: 35 },
  { month: "Feb", actual: 32, target: 35 },
  { month: "Mar", actual: 42, target: 38 },
  { month: "Apr", actual: 38, target: 40 },
  { month: "May", actual: 45, target: 42 },
  { month: "Jun", actual: 41, target: 44 },
  { month: "Jul", actual: 48, target: 45 },
  { month: "Aug", actual: 44, target: 46 },
  { month: "Sep", actual: 50, target: 48 },
  { month: "Oct", actual: 46, target: 49 },
  { month: "Nov", actual: 52, target: 50 },
  { month: "Dec", actual: 49, target: 50 },
];

const leadSources = [
  { name: "Meta Ads", value: 35, count: 297, color: "#3B82F6" },
  { name: "Reference", value: 20, count: 169, color: "#8B5CF6" },
  { name: "IVR", value: 15, count: 127, color: "#10B981" },
  { name: "Website", value: 12, count: 102, color: "#F59E0B" },
  { name: "Walk-in", value: 10, count: 85, color: "#EF4444" },
  { name: "Others", value: 8, count: 67, color: "#64748B" },
];

const kpiCards = [
  { label: "Total Leads", value: "847", trend: "+12.5%", up: true, icon: Users, gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)" },
  { label: "New Today", value: "24", trend: "+8.3%", up: true, icon: UserPlus, gradient: "linear-gradient(135deg, #6D28D9, #8B5CF6)" },
  { label: "Active Leads", value: "312", trend: "+5.1%", up: true, icon: Activity, gradient: "linear-gradient(135deg, #0E7490, #06B6D4)" },
  { label: "Site Visits", value: "38", trend: "-2.4%", up: false, icon: Building2, gradient: "linear-gradient(135deg, #D97706, #F59E0B)" },
  { label: "Bookings", value: "14", trend: "+22%", up: true, icon: CheckCircle, gradient: "linear-gradient(135deg, #059669, #10B981)" },
  { label: "Revenue", value: "₹2.4 Cr", trend: "+18.7%", up: true, icon: TrendingUp, gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)" },
];

const funnelStages = [
  { label: "Total Leads", count: 847, pct: "100%", width: "100%" },
  { label: "Contacted", count: 623, pct: "73.6%", width: "80%" },
  { label: "Interested", count: 412, pct: "48.6%", width: "62%" },
  { label: "Site Visit", count: 156, pct: "18.4%", width: "44%" },
  { label: "Negotiation", count: 89, pct: "10.5%", width: "30%" },
  { label: "Closed", count: 47, pct: "5.5%", width: "18%" },
];

const performers = [
  { rank: "🥇", name: "Avishkar", initials: "A", pct: 82, revenue: "₹48.2L" },
  { rank: "🥈", name: "Priya Patel", initials: "PP", pct: 71, revenue: "₹41.5L" },
  { rank: "🥉", name: "Amit Kumar", initials: "AK", pct: 63, revenue: "₹36.8L" },
  { rank: "4", name: "Sneha Joshi", initials: "SJ", pct: 54, revenue: "₹31.2L" },
  { rank: "5", name: "Vikram Singh", initials: "VS", pct: 45, revenue: "₹26.5L" },
];

const followups = [
  { name: "Suresh M.", phone: "+91-98765-43210", time: "10:00 AM", overdue: true },
  { name: "Kavita R.", phone: "+91-87654-32109", time: "11:30 AM", overdue: false },
  { name: "Deepak S.", phone: "+91-76543-21098", time: "12:00 PM", overdue: false },
  { name: "Anita P.", phone: "+91-65432-10987", time: "2:00 PM", overdue: false },
  { name: "Rajan T.", phone: "+91-54321-09876", time: "3:30 PM", overdue: false },
  { name: "Meera K.", phone: "+91-43210-98765", time: "4:00 PM", overdue: false },
];

const activities = [
  { color: "#3B82F6", text: "Amit assigned Lead #234", time: "2 mins ago" },
  { color: "#10B981", text: "Raj completed Site Visit", time: "15 mins ago" },
  { color: "#F59E0B", text: "Booking confirmed — Green Valley", time: "1 hr ago" },
  { color: "#3B82F6", text: "Priya called Suresh Mehta", time: "2 hrs ago" },
  { color: "#8B5CF6", text: "New Meta lead received", time: "3 hrs ago" },
  { color: "#EF4444", text: "Lead lost — Budget mismatch", time: "4 hrs ago" },
];

const card = {
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0px 4px 24px rgba(30,58,138,0.08)",
  padding: 20,
};

export function Dashboard() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 24, color: "#0F172A" }}>Good Morning, Avishkar 👋</div>
        <div style={{ color: "#64748B", fontSize: 14, marginTop: 4 }}>Monday, 9 June 2025 · Here's what's happening with your sales today.</div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16, marginBottom: 24 }}>
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={card}>
              <div className="flex items-center gap-3">
                <div style={{ width: 40, height: 40, borderRadius: 8, background: kpi.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={18} color="#fff" strokeWidth={1.5} />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#64748B", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>{kpi.label}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", lineHeight: 1.2 }}>{kpi.value}</div>
                  <span style={{ fontSize: 11, color: kpi.up ? "#10B981" : "#EF4444", background: kpi.up ? "#D1FAE5" : "#FEE2E2", borderRadius: 10, padding: "2px 6px", fontWeight: 600 }}>
                    {kpi.trend}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Revenue Chart */}
        <div style={card}>
          <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 16, color: "#0F172A" }}>Revenue Overview</div>
            <div className="flex gap-2">
              {["Monthly", "Quarterly", "Yearly"].map((t, i) => (
                <button key={t} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 20, border: "none", cursor: "pointer", background: i === 0 ? "#3B82F6" : "#F1F5F9", color: i === 0 ? "#fff" : "#64748B", fontFamily: "'DM Sans', sans-serif" }}>{t}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} />
              <YAxis tick={{ fontSize: 11, fill: "#64748B" }} tickFormatter={v => `₹${v}L`} />
              <Tooltip formatter={(v: number) => [`₹${v}L`, ""]} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Area type="monotone" dataKey="actual" name="Actual" stroke="#3B82F6" strokeWidth={2} fill="url(#blueGrad)" />
              <Area type="monotone" dataKey="target" name="Target" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" fill="none" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Sources */}
        <div style={card}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 16, color: "#0F172A", marginBottom: 12 }}>Lead Sources</div>
          <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
            <PieChart width={160} height={160}>
              <Pie data={leadSources} cx={75} cy={75} innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={2}>
                {leadSources.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
            </PieChart>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 20, color: "#0F172A" }}>847</div>
              <div style={{ fontSize: 10, color: "#64748B" }}>Total Leads</div>
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            {leadSources.map((s) => (
              <div key={s.name} className="flex items-center justify-between" style={{ marginBottom: 6 }}>
                <div className="flex items-center gap-2">
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                  <span style={{ fontSize: 12, color: "#64748B" }}>{s.name}</span>
                </div>
                <div style={{ fontSize: 12, color: "#0F172A", fontWeight: 500 }}>{s.value}% · {s.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Funnel + Top Performers */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Funnel */}
        <div style={card}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 16, color: "#0F172A", marginBottom: 16 }}>Lead Conversion Funnel</div>
          {funnelStages.map((stage, i) => (
            <div key={stage.label} style={{ marginBottom: 8 }}>
              <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: "#0F172A", fontWeight: 500 }}>{stage.label}</span>
                <span style={{ fontSize: 12, color: "#64748B" }}>{stage.count} · {stage.pct}</span>
              </div>
              <div style={{ background: "#EFF6FF", borderRadius: 4, height: 20, position: "relative", overflow: "hidden" }}>
                <div style={{ width: stage.width, height: "100%", background: `rgba(30,58,138,${1 - i * 0.12})`, borderRadius: 4, transition: "width 0.3s" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Top Performers */}
        <div style={card}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 16, color: "#0F172A", marginBottom: 16 }}>Top Performers</div>
          {performers.map((p) => (
            <div key={p.name} className="flex items-center gap-3" style={{ marginBottom: 14 }}>
              <span style={{ fontSize: 16, minWidth: 24 }}>{p.rank.length > 1 ? p.rank : `#${p.rank}`}</span>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{p.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A", marginBottom: 4 }}>{p.name}</div>
                <div style={{ background: "#EFF6FF", borderRadius: 4, height: 6 }}>
                  <div style={{ width: `${p.pct}%`, height: "100%", background: "#3B82F6", borderRadius: 4 }} />
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A", minWidth: 52, textAlign: "right" }}>{p.revenue}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {/* Follow-ups */}
        <div style={card}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 12 }}>Today's Follow-ups</div>
          {followups.map((f) => (
            <div key={f.name} className="flex items-center gap-3" style={{ padding: "10px 0", borderBottom: "1px solid #F1F5F9", borderLeft: f.overdue ? "3px solid #EF4444" : "3px solid transparent", paddingLeft: f.overdue ? 8 : 0 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#1E3A8A", flexShrink: 0 }}>
                {f.name.split(" ").map(w => w[0]).join("")}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{f.name}</div>
                <div style={{ fontSize: 11, color: "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>{f.phone}</div>
              </div>
              <div style={{ fontSize: 11, color: f.overdue ? "#EF4444" : "#64748B" }}>{f.time}</div>
              <button style={{ background: "#EFF6FF", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer" }}>
                <Phone size={12} color="#3B82F6" />
              </button>
            </div>
          ))}
        </div>

        {/* Site Visits */}
        <div style={card}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 12 }}>Upcoming Site Visits</div>
          {[
            { property: "Green Valley", customer: "Suresh M.", time: "11:00 AM", salesman: "RS", status: "Confirmed" },
            { property: "Sky Tower", customer: "Kavita R.", time: "2:30 PM", salesman: "PP", status: "Confirmed" },
            { property: "Lotus Heights", customer: "Deepak S.", time: "4:00 PM", salesman: "AK", status: "Pending" },
            { property: "Sun Shine Villa", customer: "Anita P.", time: "5:00 PM", salesman: "SJ", status: "Pending" },
          ].map((v) => (
            <div key={v.property} style={{ padding: "10px 0", borderBottom: "1px solid #F1F5F9" }}>
              <div className="flex items-center justify-between">
                <div style={{ fontWeight: 600, fontSize: 13, color: "#0F172A" }}>{v.property}</div>
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: v.status === "Confirmed" ? "#D1FAE5" : "#FEF3C7", color: v.status === "Confirmed" ? "#065F46" : "#92400E", fontWeight: 600 }}>{v.status}</span>
              </div>
              <div className="flex items-center gap-2" style={{ marginTop: 4 }}>
                <span style={{ fontSize: 12, color: "#64748B" }}>{v.customer}</span>
                <span style={{ color: "#E2E8F0" }}>·</span>
                <span style={{ fontSize: 12, color: "#64748B" }}>{v.time}</span>
                <div style={{ marginLeft: "auto", width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 700 }}>{v.salesman}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Activity */}
        <div style={card}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 12 }}>Recent Activity</div>
          <div style={{ position: "relative", paddingLeft: 20 }}>
            <div style={{ position: "absolute", left: 7, top: 0, bottom: 0, width: 1, background: "#E2E8F0", borderStyle: "dashed" }} />
            {activities.map((a, i) => (
              <div key={i} style={{ position: "relative", marginBottom: 14 }}>
                <div style={{ position: "absolute", left: -20, top: 3, width: 10, height: 10, borderRadius: "50%", background: a.color, border: "2px solid #fff" }} />
                <div style={{ fontSize: 13, color: "#0F172A", fontWeight: 500, lineHeight: 1.4 }}>{a.text}</div>
                <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
