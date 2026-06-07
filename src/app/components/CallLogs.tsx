import { useState } from "react";
import { X, Download } from "lucide-react";

const calls = [
  { id: 1, customer: "Suresh Mehta", phone: "+91-98765-43210", salesman: "Avishkar", duration: "4m 32s", datetime: "10 Jun, 2:15 PM", sentiment: "Interested", sentimentBg: "#D1FAE5", sentimentColor: "#065F46" },
  { id: 2, customer: "Kavita Rao", phone: "+91-87654-32109", salesman: "Priya P.", duration: "2m 18s", datetime: "10 Jun, 12:45 PM", sentiment: "Neutral", sentimentBg: "#F1F5F9", sentimentColor: "#64748B" },
  { id: 3, customer: "Deepak Singh", phone: "+91-76543-21098", salesman: "Amit K.", duration: "6m 05s", datetime: "10 Jun, 11:00 AM", sentiment: "Not Interested", sentimentBg: "#FEE2E2", sentimentColor: "#991B1B" },
  { id: 4, customer: "Anita Patel", phone: "+91-65432-10987", salesman: "Sneha J.", duration: "3m 47s", datetime: "10 Jun, 10:20 AM", sentiment: "Interested", sentimentBg: "#D1FAE5", sentimentColor: "#065F46" },
  { id: 5, customer: "Rajan Thakur", phone: "+91-54321-09876", salesman: "Vikram S.", duration: "1m 52s", datetime: "9 Jun, 4:00 PM", sentiment: "Neutral", sentimentBg: "#F1F5F9", sentimentColor: "#64748B" },
  { id: 6, customer: "Meera Kapoor", phone: "+91-43210-98765", salesman: "Avishkar", duration: "8m 12s", datetime: "9 Jun, 2:30 PM", sentiment: "Interested", sentimentBg: "#D1FAE5", sentimentColor: "#065F46" },
  { id: 7, customer: "Sunil Verma", phone: "+91-32109-87654", salesman: "Priya P.", duration: "0m 45s", datetime: "9 Jun, 11:15 AM", sentiment: "Not Interested", sentimentBg: "#FEE2E2", sentimentColor: "#991B1B" },
  { id: 8, customer: "Pooja Sharma", phone: "+91-21098-76543", salesman: "Amit K.", duration: "5m 20s", datetime: "8 Jun, 3:45 PM", sentiment: "Interested", sentimentBg: "#D1FAE5", sentimentColor: "#065F46" },
];

export function CallLogs() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [playing, setPlaying] = useState(false);

  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Call Log Management</h2>
        <div className="flex items-center gap-3">
          {["Date Range", "Salesman", "Sentiment", "Duration"].map(f => (
            <button key={f} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>{f} ▼</button>
          ))}
        </div>
      </div>

      {/* KPI */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Calls", value: "1,247", color: "#1E3A8A", bg: "#EFF6FF" },
          { label: "Avg Duration", value: "4m 32s", color: "#7C3AED", bg: "#F5F3FF" },
          { label: "Interested", value: "312", color: "#065F46", bg: "#D1FAE5" },
          { label: "Not Interested", value: "189", color: "#991B1B", bg: "#FEE2E2" },
        ].map((k) => (
          <div key={k.label} style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" }}>
            <div style={{ fontSize: 11, color: "#64748B", fontWeight: 500, textTransform: "uppercase", marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 24, color: k.color }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["#", "Customer", "Phone", "Salesman", "Duration", "Date & Time", "Sentiment", "Actions"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {calls.map((c, i) => (
              <tr key={c.id} style={{ background: i % 2 === 1 ? "#F8FAFC" : "#fff", cursor: "pointer" }} onClick={() => setShowDrawer(true)}>
                <td style={{ padding: "12px 16px", color: "#94A3B8" }}>{c.id}</td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{c.customer}</td>
                <td style={{ padding: "12px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#64748B" }}>{c.phone}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{c.salesman}</td>
                <td style={{ padding: "12px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#0F172A" }}>{c.duration}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{c.datetime}</td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ background: c.sentimentBg, color: c.sentimentColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>
                    {c.sentiment === "Interested" ? "😊 " : c.sentiment === "Neutral" ? "😐 " : "😞 "}{c.sentiment}
                  </span>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <button style={{ background: "#EFF6FF", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 12, color: "#3B82F6", cursor: "pointer" }}>View</button>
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
              <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: "#0F172A" }}>Suresh Mehta</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#64748B" }}>+91-98765-43210 · 10 Jun 2025, 2:15 PM</div>
                </div>
                <button onClick={() => setShowDrawer(false)} style={{ background: "#F8FAFC", border: "none", borderRadius: 8, padding: 8, cursor: "pointer" }}>
                  <X size={16} color="#64748B" />
                </button>
              </div>

              {/* Audio Player */}
              <div style={{ background: "#F8FAFC", borderRadius: 12, padding: 20, marginBottom: 20 }}>
                {/* Waveform */}
                <div style={{ display: "flex", alignItems: "center", gap: 1, height: 40, marginBottom: 12 }}>
                  {Array.from({ length: 60 }).map((_, i) => (
                    <div key={i} style={{ width: 3, borderRadius: 2, background: i < 36 ? "#3B82F6" : "#CBD5E1", height: `${20 + Math.sin(i * 0.5) * 15 + Math.random() * 10}%`, flexShrink: 0 }} />
                  ))}
                </div>
                {/* Progress */}
                <div style={{ background: "#E2E8F0", borderRadius: 4, height: 4, marginBottom: 8 }}>
                  <div style={{ width: "60%", height: "100%", background: "#3B82F6", borderRadius: 4 }} />
                </div>
                <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#64748B" }}>2:45 / 4:32</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Download size={14} color="#64748B" style={{ cursor: "pointer" }} />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  {["⏮", "← 10s", playing ? "⏸" : "▶", "→ 10s", "⏭"].map((ctrl) => (
                    <button key={ctrl} onClick={() => ctrl === (playing ? "⏸" : "▶") && setPlaying(!playing)} style={{ background: ctrl === (playing ? "⏸" : "▶") ? "#3B82F6" : "#fff", color: ctrl === (playing ? "⏸" : "▶") ? "#fff" : "#64748B", border: "1px solid #E2E8F0", borderRadius: "50%", width: ctrl === (playing ? "⏸" : "▶") ? 44 : 36, height: ctrl === (playing ? "⏸" : "▶") ? 44 : 36, cursor: "pointer", fontSize: ctrl === (playing ? "⏸" : "▶") ? 18 : 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{ctrl}</button>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1" style={{ borderBottom: "1px solid #E2E8F0", marginBottom: 20 }}>
                {["AI Summary", "Sentiment Analysis", "Call Notes", "Next Action"].map((t, i) => (
                  <button key={t} style={{ padding: "8px 16px", border: "none", borderBottom: i === 0 ? "2px solid #3B82F6" : "2px solid transparent", color: i === 0 ? "#3B82F6" : "#64748B", background: "none", cursor: "pointer", fontSize: 13, fontWeight: i === 0 ? 600 : 400 }}>{t}</button>
                ))}
              </div>

              {/* AI Summary */}
              <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16, marginBottom: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 8 }}>🤖 AI Call Summary</div>
                <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.7, margin: 0 }}>The customer expressed strong interest in a 3BHK apartment under ₹85 lakhs in Hinjewadi. He mentioned he has already visited 2 other projects but found this location more convenient. Primary concern was about the possession timeline and parking availability. Recommended follow-up in 2 days with floor plan PDF.</p>
              </div>

              {/* Sentiment Bars */}
              <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 12 }}>Sentiment Analysis</div>
                {[
                  { label: "Interested", pct: 68, color: "#3B82F6" },
                  { label: "Neutral", pct: 22, color: "#94A3B8" },
                  { label: "Not Interested", pct: 10, color: "#EF4444" },
                ].map((s) => (
                  <div key={s.label} style={{ marginBottom: 10 }}>
                    <div className="flex justify-between" style={{ marginBottom: 4 }}>
                      <span style={{ fontSize: 13, color: "#64748B" }}>{s.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: s.color }}>{s.pct}%</span>
                    </div>
                    <div style={{ background: "#E2E8F0", borderRadius: 4, height: 6 }}>
                      <div style={{ width: `${s.pct}%`, height: "100%", background: s.color, borderRadius: 4 }} />
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: 12 }}>
                  <span style={{ background: "#D1FAE5", color: "#065F46", fontSize: 13, padding: "4px 12px", borderRadius: 8, fontWeight: 600 }}>😊 Likely Interested</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
