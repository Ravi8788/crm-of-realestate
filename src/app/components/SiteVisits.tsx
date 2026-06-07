import { useState } from "react";
import { Plus, Eye, MoreVertical, X, MapPin } from "lucide-react";

const visits = [
  { id: "#SV-001", customer: "Suresh Mehta", property: "Green Valley", salesman: "Avishkar", date: "10 Jun", time: "11:00 AM", status: "Completed", statusBg: "#D1FAE5", statusColor: "#065F46" },
  { id: "#SV-002", customer: "Kavita Rao", property: "Sky Tower", salesman: "Priya P.", date: "10 Jun", time: "2:30 PM", status: "Scheduled", statusBg: "#DBEAFE", statusColor: "#1E40AF" },
  { id: "#SV-003", customer: "Deepak Singh", property: "Lotus Heights", salesman: "Amit K.", date: "11 Jun", time: "10:00 AM", status: "Scheduled", statusBg: "#DBEAFE", statusColor: "#1E40AF" },
  { id: "#SV-004", customer: "Anita Patel", property: "Sun Shine Villa", salesman: "Sneha J.", date: "11 Jun", time: "12:00 PM", status: "Completed", statusBg: "#D1FAE5", statusColor: "#065F46" },
  { id: "#SV-005", customer: "Rajan Thakur", property: "Metro View", salesman: "Vikram S.", date: "12 Jun", time: "3:00 PM", status: "Cancelled", statusBg: "#FEE2E2", statusColor: "#991B1B" },
  { id: "#SV-006", customer: "Meera Kapoor", property: "Orchid Bay", salesman: "Neha G.", date: "12 Jun", time: "4:30 PM", status: "Scheduled", statusBg: "#DBEAFE", statusColor: "#1E40AF" },
  { id: "#SV-007", customer: "Sunil Verma", property: "Palm Springs", salesman: "Avishkar", date: "13 Jun", time: "11:00 AM", status: "Completed", statusBg: "#D1FAE5", statusColor: "#065F46" },
  { id: "#SV-008", customer: "Pooja Sharma", property: "Emerald Park", salesman: "Priya P.", date: "13 Jun", time: "2:00 PM", status: "Scheduled", statusBg: "#DBEAFE", statusColor: "#1E40AF" },
];

export function SiteVisits() {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Site Visit Verification</h2>
        <button className="flex items-center gap-2" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          <Plus size={14} /> Schedule Visit
        </button>
      </div>

      {/* KPI Strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
        {[
          { label: "Total", value: 156, bg: "#EFF6FF", color: "#1E3A8A" },
          { label: "Completed", value: 128, bg: "#D1FAE5", color: "#065F46" },
          { label: "Scheduled", value: 22, bg: "#DBEAFE", color: "#1E40AF" },
          { label: "Cancelled", value: 6, bg: "#FEE2E2", color: "#991B1B" },
        ].map((k) => (
          <div key={k.label} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: k.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: k.color }}>{k.value}</span>
            </div>
            <span style={{ fontSize: 14, color: "#64748B", fontWeight: 500 }}>{k.label}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3" style={{ marginBottom: 16 }}>
        {["Status", "Property", "Salesman", "Date Range"].map(f => (
          <button key={f} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>{f} ▼</button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["Visit ID", "Customer", "Property", "Salesman", "Date", "Time", "Status", "Actions"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visits.map((v, i) => (
              <tr key={v.id} style={{ background: i % 2 === 1 ? "#F8FAFC" : "#fff" }}>
                <td style={{ padding: "12px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#3B82F6", fontWeight: 600 }}>{v.id}</td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{v.customer}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{v.property}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{v.salesman}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{v.date}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{v.time}</td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ background: v.statusBg, color: v.statusColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{v.status}</span>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setShowDrawer(true)} style={{ background: "none", border: "none", cursor: "pointer" }}><Eye size={14} color="#64748B" /></button>
                    <button style={{ background: "none", border: "none", cursor: "pointer" }}><MoreVertical size={14} color="#64748B" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Drawer */}
      {showDrawer && (
        <>
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 40 }} onClick={() => setShowDrawer(false)} />
          <div style={{ position: "fixed", right: 0, top: 0, bottom: 0, width: 640, background: "#fff", zIndex: 50, overflowY: "auto", boxShadow: "-8px 0 32px rgba(0,0,0,0.15)" }}>
            <div style={{ padding: 24 }}>
              <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#3B82F6", fontWeight: 600, marginBottom: 4 }}>#SV-001</div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: "#0F172A", margin: 0 }}>Suresh Mehta — Green Valley</h3>
                </div>
                <button onClick={() => setShowDrawer(false)} style={{ background: "#F8FAFC", border: "none", borderRadius: 8, padding: 8, cursor: "pointer" }}>
                  <X size={16} color="#64748B" />
                </button>
              </div>

              {/* Visit Info */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, background: "#F8FAFC", borderRadius: 10, padding: 16, marginBottom: 20 }}>
                {[
                  { label: "Customer", value: "Suresh Mehta" },
                  { label: "Property", value: "Green Valley" },
                  { label: "Salesman", value: "Avishkar" },
                  { label: "Scheduled", value: "10 Jun, 11:00 AM" },
                  { label: "Check-in", value: "10:58 AM" },
                  { label: "Check-out", value: "12:30 PM" },
                  { label: "Duration", value: "1h 32m" },
                  { label: "Status", value: "Completed" },
                ].map(f => (
                  <div key={f.label}>
                    <div style={{ fontSize: 10, color: "#64748B", fontWeight: 500, textTransform: "uppercase", marginBottom: 2 }}>{f.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{f.value}</div>
                  </div>
                ))}
              </div>

              {/* GPS + Selfie */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 12 }}>GPS Location</div>
                  <div style={{ background: "#1A2035", borderRadius: 8, height: 100, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
                    <MapPin size={24} color="#3B82F6" />
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#64748B", marginBottom: 4 }}>18.5562° N, 73.7769° E</div>
                  <div style={{ fontSize: 12, color: "#0F172A" }}>Green Valley, Hinjewadi Phase 2</div>
                </div>
                <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 12 }}>Selfie Verification</div>
                  <div style={{ background: "#E2E8F0", borderRadius: 8, height: 100, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, fontSize: 32 }}>👤</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <span style={{ background: "#D1FAE5", color: "#065F46", fontSize: 11, padding: "2px 8px", borderRadius: 6, fontWeight: 600 }}>✓ Identity Verified</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#64748B" }}>10:58 AM, 10 Jun 2025</div>
                </div>
              </div>

              {/* Customer Interest */}
              <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16, marginBottom: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 12 }}>Customer Interest Level</div>
                <div className="flex items-center gap-3" style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: "#64748B" }}>🔵 Cold</span>
                  <div style={{ flex: 1, background: "#E2E8F0", borderRadius: 4, height: 6, position: "relative" }}>
                    <div style={{ width: "65%", height: "100%", background: "linear-gradient(90deg, #3B82F6, #F59E0B)", borderRadius: 4 }} />
                    <div style={{ position: "absolute", left: "65%", top: "50%", transform: "translate(-50%, -50%)", width: 12, height: 12, borderRadius: "50%", background: "#F59E0B", border: "2px solid #fff" }} />
                  </div>
                  <span style={{ fontSize: 12, color: "#64748B" }}>🔴 Hot</span>
                </div>
                <div style={{ fontSize: 12, color: "#64748B" }}>Currently: <strong style={{ color: "#F59E0B" }}>Warm</strong> (65%)</div>
              </div>

              {/* Notes */}
              <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 8 }}>Visit Notes</div>
                <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>Customer liked the 3BHK unit on 7th floor. Concerned about parking availability and possession timeline. Has compared 2 other projects. Interested in booking if possession confirmed before Dec 2025.</div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
