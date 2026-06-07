import { Download, FileText } from "lucide-react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const revenueData = months.map((m, i) => ({ month: m, actual: 25 + i * 2 + Math.sin(i) * 5, target: 28 + i * 2 }));
const convData = months.map((m, i) => ({ month: m, leadsIn: 60 + i * 3 + Math.random() * 10, closed: 3 + i * 0.4 }));

const salesmen = [
  { name: "Avishkar", leads: 42, calls: 187, visits: 28, bookings: 9, revenue: "₹48.2L", pct: "19.2%" },
  { name: "Priya Patel", leads: 36, calls: 154, visits: 21, bookings: 7, revenue: "₹41.5L", pct: "16.5%" },
  { name: "Amit Kumar", leads: 58, calls: 203, visits: 35, bookings: 12, revenue: "₹36.8L", pct: "14.6%" },
  { name: "Sneha Joshi", leads: 29, calls: 121, visits: 18, bookings: 6, revenue: "₹31.2L", pct: "12.4%" },
  { name: "Vikram Singh", leads: 22, calls: 98, visits: 8, bookings: 3, revenue: "₹26.5L", pct: "10.5%" },
  { name: "Neha Gupta", leads: 31, calls: 143, visits: 22, bookings: 8, revenue: "₹22.1L", pct: "8.8%" },
  { name: "Rohan Mehta", leads: 19, calls: 87, visits: 12, bookings: 4, revenue: "₹18.4L", pct: "7.3%" },
  { name: "Anjali Shah", leads: 24, calls: 110, visits: 15, bookings: 5, revenue: "₹16.2L", pct: "6.4%" },
  { name: "Deepak Jain", leads: 15, calls: 72, visits: 9, bookings: 2, revenue: "₹10.8L", pct: "4.3%" },
  { name: "Kavita Nair", leads: 18, calls: 89, visits: 11, bookings: 3, revenue: "₹8.4L", pct: "3.3%" },
];

const perfData = salesmen.slice(0, 6).map(s => ({ name: s.name.split(" ")[0], revenue: parseFloat(s.revenue.replace("₹", "").replace("L", "")) }));

const propertyData = [
  { name: "Green Valley", enquiries: 89, bookings: 12 },
  { name: "Sky Tower", enquiries: 67, bookings: 8 },
  { name: "Lotus Heights", enquiries: 54, bookings: 5 },
  { name: "Sun Shine Villa", enquiries: 43, bookings: 4 },
  { name: "Metro View", enquiries: 38, bookings: 3 },
  { name: "Orchid Bay", enquiries: 29, bookings: 2 },
];

export function Reports() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Reports & Analytics</h2>
        <div className="flex items-center gap-3">
          {["This Week", "This Month", "This Quarter", "This Year", "Custom"].map((t, i) => (
            <button key={t} style={{ padding: "6px 14px", borderRadius: 8, border: "none", background: i === 1 ? "#3B82F6" : "#fff", color: i === 1 ? "#fff" : "#64748B", fontSize: 12, cursor: "pointer", boxShadow: i === 1 ? "none" : "0 1px 3px rgba(0,0,0,0.1)" }}>{t}</button>
          ))}
          <button className="flex items-center gap-2" style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>
            <FileText size={14} /> Export PDF
          </button>
          <button className="flex items-center gap-2" style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>
            <Download size={14} /> Export Excel
          </button>
        </div>
      </div>

      {/* Charts 2x2 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Revenue Trend */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 16 }}>Revenue Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} tickFormatter={v => `₹${v}L`} />
              <Tooltip formatter={(v: number) => [`₹${v.toFixed(1)}L`, ""]} contentStyle={{ borderRadius: 8, border: "none" }} />
              <Area type="monotone" dataKey="actual" name="Actual" stroke="#3B82F6" strokeWidth={2} fill="url(#revGrad)" />
              <Area type="monotone" dataKey="target" name="Target" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" fill="none" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Rate */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 16 }}>Lead Conversion Rate</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={convData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="leadsIn" name="Leads In" stroke="#3B82F6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="closed" name="Closed" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Salesman Performance */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 16 }}>Salesman Performance</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={perfData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis type="number" tick={{ fontSize: 10, fill: "#94A3B8" }} tickFormatter={v => `₹${v}L`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} width={55} />
              <Tooltip formatter={(v: number) => [`₹${v}L`, "Revenue"]} contentStyle={{ borderRadius: 8, border: "none" }} />
              <Bar dataKey="revenue" fill="#3B82F6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Property Performance */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", marginBottom: 16 }}>Property Performance</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={propertyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94A3B8" }} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="enquiries" name="Enquiries" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="bookings" name="Bookings" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Table */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #E2E8F0" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A" }}>Monthly Summary — June 2025</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["#", "Salesman", "Leads", "Calls", "Visits", "Bookings", "Revenue", "Conversion%"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {salesmen.map((s, i) => (
              <tr key={s.name} style={{ background: i === 0 ? "#F0FDF4" : i === salesmen.length - 1 ? "#FFF1F2" : i % 2 === 1 ? "#F8FAFC" : "#fff" }}>
                <td style={{ padding: "12px 16px", color: "#94A3B8" }}>{i + 1}</td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{s.name}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{s.leads}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{s.calls}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{s.visits}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{s.bookings}</td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{s.revenue}</td>
                <td style={{ padding: "12px 16px", color: "#3B82F6", fontWeight: 600 }}>{s.pct}</td>
              </tr>
            ))}
            <tr style={{ background: "#EFF6FF", fontWeight: 700 }}>
              <td colSpan={2} style={{ padding: "12px 16px", fontWeight: 700, color: "#0F172A" }}>Grand Total</td>
              <td style={{ padding: "12px 16px", fontWeight: 700, color: "#0F172A" }}>294</td>
              <td style={{ padding: "12px 16px", fontWeight: 700, color: "#0F172A" }}>1,264</td>
              <td style={{ padding: "12px 16px", fontWeight: 700, color: "#0F172A" }}>179</td>
              <td style={{ padding: "12px 16px", fontWeight: 700, color: "#0F172A" }}>59</td>
              <td style={{ padding: "12px 16px", fontWeight: 700, color: "#0F172A" }}>₹2.60 Cr</td>
              <td style={{ padding: "12px 16px", fontWeight: 700, color: "#3B82F6" }}>100%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
