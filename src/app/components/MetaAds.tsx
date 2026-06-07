import { RefreshCw } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const kpiCards = [
  { label: "Total Spend", value: "₹1,24,500", gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)" },
  { label: "Leads Generated", value: "847", gradient: "linear-gradient(135deg, #6D28D9, #8B5CF6)" },
  { label: "Avg CPL", value: "₹147", gradient: "linear-gradient(135deg, #059669, #10B981)" },
  { label: "Conversion Rate", value: "4.2%", gradient: "linear-gradient(135deg, #D97706, #F59E0B)" },
];

const campaigns = [
  { platform: "FB", name: "Hinjewadi 3BHK June", spend: "₹28,400", leads: 194, cpl: "₹146", ctr: "3.8%", status: "Active", statusBg: "#D1FAE5", statusColor: "#065F46" },
  { platform: "IG", name: "Luxury Villa Pune", spend: "₹35,200", leads: 212, cpl: "₹166", ctr: "4.2%", status: "Active", statusBg: "#D1FAE5", statusColor: "#065F46" },
  { platform: "FB", name: "First Home Buyers", spend: "₹18,900", leads: 156, cpl: "₹121", ctr: "5.1%", status: "Active", statusBg: "#D1FAE5", statusColor: "#065F46" },
  { platform: "IG", name: "Weekend Property Fair", spend: "₹22,000", leads: 143, cpl: "₹154", ctr: "3.4%", status: "Paused", statusBg: "#FEF3C7", statusColor: "#92400E" },
  { platform: "FB", name: "Investor Special", spend: "₹20,000", leads: 142, cpl: "₹141", ctr: "4.8%", status: "Completed", statusBg: "#F1F5F9", statusColor: "#64748B" },
];

const leadsPerDay = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  leads: Math.floor(20 + Math.sin(i * 0.4) * 12 + Math.random() * 8),
}));

const platformData = campaigns.map(c => ({
  name: c.name.split(" ").slice(0, 2).join(" "),
  Facebook: c.platform === "FB" ? c.leads : 0,
  Instagram: c.platform === "IG" ? c.leads : 0,
}));

const recentLeads = [
  { name: "Suresh Mehta", phone: "+91-98765-43210", campaign: "Hinjewadi 3BHK June", adSet: "Interest Based", date: "10 Jun", status: "Assigned" },
  { name: "Kavita Rao", phone: "+91-87654-32109", campaign: "Luxury Villa Pune", adSet: "Lookalike 2%", date: "10 Jun", status: "New" },
  { name: "Deepak Singh", phone: "+91-76543-21098", campaign: "First Home Buyers", adSet: "Retargeting", date: "10 Jun", status: "Assigned" },
  { name: "Anita Patel", phone: "+91-65432-10987", campaign: "Hinjewadi 3BHK June", adSet: "Interest Based", date: "9 Jun", status: "New" },
  { name: "Rajan Thakur", phone: "+91-54321-09876", campaign: "Investor Special", adSet: "HNI Targeting", date: "9 Jun", status: "Assigned" },
];

export function MetaAds() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#1877F2", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>f</div>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #833AB4, #FD1D1D, #FCAF45)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16 }}>📷</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Meta Ads Lead Integration</h2>
        </div>
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 12, color: "#64748B" }}>Last synced: 5 mins ago</span>
          <button className="flex items-center gap-2" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            <RefreshCw size={14} /> Sync Leads
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {kpiCards.map((k) => (
          <div key={k.label} style={{ background: k.gradient, borderRadius: 12, padding: 20, color: "#fff", boxShadow: "0px 4px 24px rgba(30,58,138,0.2)" }}>
            <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 500, textTransform: "uppercase", marginBottom: 8 }}>{k.label}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 26 }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Campaign Table */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden", marginBottom: 24 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["Platform", "Campaign Name", "Spend", "Leads", "CPL", "CTR", "Status"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c, i) => (
              <tr key={c.name} style={{ background: i % 2 === 1 ? "#F8FAFC" : "#fff" }}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: c.platform === "FB" ? "#1877F2" : "linear-gradient(135deg, #833AB4, #FD1D1D)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>{c.platform}</div>
                </td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{c.name}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{c.spend}</td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{c.leads}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{c.cpl}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{c.ctr}</td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ background: c.statusBg, color: c.statusColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{c.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 16 }}>Leads Per Day (30 Days)</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={leadsPerDay}>
              <defs>
                <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Area type="monotone" dataKey="leads" stroke="#3B82F6" strokeWidth={2} fill="url(#leadGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 16 }}>FB vs Instagram Performance</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94A3B8" }} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Facebook" fill="#1877F2" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Instagram" fill="#E1306C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Leads */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #E2E8F0" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A" }}>Recent Leads from Meta Ads</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["Name", "Phone", "Campaign", "Ad Set", "Date", "Status", "Action"].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentLeads.map((l, i) => (
              <tr key={l.name} style={{ background: i % 2 === 1 ? "#F8FAFC" : "#fff" }}>
                <td style={{ padding: "10px 16px", fontWeight: 600, color: "#0F172A" }}>{l.name}</td>
                <td style={{ padding: "10px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#64748B" }}>{l.phone}</td>
                <td style={{ padding: "10px 16px", color: "#64748B" }}>{l.campaign}</td>
                <td style={{ padding: "10px 16px", color: "#64748B" }}>{l.adSet}</td>
                <td style={{ padding: "10px 16px", color: "#64748B" }}>{l.date}</td>
                <td style={{ padding: "10px 16px" }}>
                  <span style={{ background: l.status === "Assigned" ? "#D1FAE5" : "#DBEAFE", color: l.status === "Assigned" ? "#065F46" : "#1E40AF", fontSize: 11, padding: "2px 8px", borderRadius: 100, fontWeight: 600 }}>{l.status}</span>
                </td>
                <td style={{ padding: "10px 16px" }}>
                  <button style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 6, padding: "4px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Assign</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
