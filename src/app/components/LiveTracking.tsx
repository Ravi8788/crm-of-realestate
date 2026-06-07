import { MapPin, Battery, RefreshCw } from "lucide-react";

const salesmen = [
  { name: "Avishkar", initials: "A", status: "Online", statusColor: "#10B981", task: "Site Visit — Green Valley", location: "Hinjewadi Phase 2", battery: 72, lastCheckIn: "2:45 PM", x: 30, y: 35 },
  { name: "Priya Patel", initials: "PP", status: "On Visit", statusColor: "#3B82F6", task: "Client Meeting", location: "Baner", battery: 58, lastCheckIn: "2:20 PM", x: 55, y: 25 },
  { name: "Amit Kumar", initials: "AK", status: "In Meeting", statusColor: "#F59E0B", task: "Negotiation — Sky Tower", location: "Wakad", battery: 84, lastCheckIn: "1:50 PM", x: 42, y: 55 },
  { name: "Sneha Joshi", initials: "SJ", status: "Online", statusColor: "#10B981", task: "Lead Follow-up", location: "Kharadi", battery: 91, lastCheckIn: "3:00 PM", x: 70, y: 40 },
  { name: "Vikram Singh", initials: "VS", status: "Offline", statusColor: "#94A3B8", task: "—", location: "Hadapsar", battery: 34, lastCheckIn: "11:00 AM", x: 65, y: 65 },
  { name: "Neha Gupta", initials: "NG", status: "Online", statusColor: "#10B981", task: "Site Showing — Lotus", location: "Viman Nagar", battery: 67, lastCheckIn: "2:55 PM", x: 80, y: 50 },
  { name: "Rohan Mehta", initials: "RM", status: "Online", statusColor: "#10B981", task: "Cold Call", location: "Bavdhan", battery: 45, lastCheckIn: "2:40 PM", x: 20, y: 60 },
  { name: "Anjali Shah", initials: "AS", status: "In Meeting", statusColor: "#F59E0B", task: "Investor Meeting", location: "Kalyani Nagar", battery: 78, lastCheckIn: "2:00 PM", x: 85, y: 30 },
  { name: "Deepak Jain", initials: "DJ", status: "On Visit", statusColor: "#3B82F6", task: "Site Visit — Orchid", location: "Punawale", battery: 62, lastCheckIn: "2:30 PM", x: 25, y: 45 },
  { name: "Kavita Nair", initials: "KN", status: "Online", statusColor: "#10B981", task: "Lead Qualification", location: "Yerawada", battery: 88, lastCheckIn: "3:05 PM", x: 72, y: 72 },
];

const routeStops = [
  { place: "Office", time: "9:00 AM" },
  { place: "Baner Site", time: "10:30 AM" },
  { place: "Client Meeting", time: "12:00 PM" },
  { place: "Hinjewadi", time: "2:30 PM" },
  { place: "Current Location", time: "Now" },
];

export function LiveTracking() {
  return (
    <div style={{ display: "flex", height: "100%", minHeight: "calc(100vh - 64px)", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Map Area */}
      <div style={{ flex: "0 0 70%", position: "relative", background: "#1A2035", overflow: "hidden" }}>
        {/* Grid lines */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.15 }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={`${i * 5}%`} x2="100%" y2={`${i * 5}%`} stroke="#3B82F6" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <line key={`v${i}`} x1={`${i * 3.33}%`} y1="0" x2={`${i * 3.33}%`} y2="100%" stroke="#3B82F6" strokeWidth="0.5" />
          ))}
          {/* Roads (use 0-100 coordinate system via viewBox) */}
          <path d="M 10 50 Q 40 20 70 50 T 100 40" stroke="#60A5FA" strokeWidth="2" fill="none" />
          <path d="M 0 30 L 100 30" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          <path d="M 50 0 L 50 100" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          <path d="M 20 0 L 80 100" stroke="#93C5FD" strokeWidth="1" fill="none" />
        </svg>

        {/* Road labels */}
        <div style={{ position: "absolute", top: "28%", left: "10%", color: "#93C5FD", fontSize: 10, fontWeight: 500, opacity: 0.7 }}>Hinjewadi Rd</div>
        <div style={{ position: "absolute", top: "28%", left: "55%", color: "#93C5FD", fontSize: 10, fontWeight: 500, opacity: 0.7 }}>Baner Rd</div>
        <div style={{ position: "absolute", top: "65%", left: "35%", color: "#93C5FD", fontSize: 10, fontWeight: 500, opacity: 0.7 }}>NH-48</div>

        {/* Salesman Markers */}
        {salesmen.map((s, i) => (
          <div key={s.name} style={{ position: "absolute", left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)", zIndex: 10 }}>
            {s.status !== "Offline" && (
              <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: `2px solid ${s.statusColor}`, opacity: 0.4, animation: "pulse 2s infinite" }} />
            )}
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: s.status === "Offline" ? "#475569" : `linear-gradient(135deg, ${s.statusColor}88, ${s.statusColor})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, border: `2px solid ${s.status === "Offline" ? "#94A3B8" : s.statusColor}`, cursor: "pointer", position: "relative", zIndex: 2 }}>
              {s.initials}
            </div>
            {i === 0 && (
              <div style={{ position: "absolute", bottom: "120%", left: "50%", transform: "translateX(-50%)", background: "#fff", borderRadius: 8, padding: "8px 12px", boxShadow: "0 4px 16px rgba(0,0,0,0.2)", whiteSpace: "nowrap", minWidth: 160 }}>
                <div style={{ fontWeight: 600, fontSize: 12, color: "#0F172A" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: "#64748B" }}>{s.task}</div>
                <div style={{ fontSize: 10, color: "#94A3B8", marginTop: 2 }}>10 mins ago</div>
                <div style={{ position: "absolute", bottom: -5, left: "50%", transform: "translateX(-50%)", width: 10, height: 10, background: "#fff", rotate: "45deg", boxShadow: "2px 2px 4px rgba(0,0,0,0.1)" }} />
              </div>
            )}
          </div>
        ))}

        {/* Map Controls */}
        <div style={{ position: "absolute", top: 16, right: 16, display: "flex", flexDirection: "column", gap: 4 }}>
          {["+", "−", "⊕"].map((c) => (
            <button key={c} style={{ width: 32, height: 32, background: "#fff", border: "none", borderRadius: 6, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.2)", color: "#0F172A" }}>{c}</button>
          ))}
        </div>

        {/* Route History */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 90, background: "#fff", borderTop: "1px solid #E2E8F0", padding: "12px 20px", display: "flex", alignItems: "center", gap: 0, overflowX: "auto" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", marginRight: 16, whiteSpace: "nowrap" }}>Avishkar's Route</div>
          {routeStops.map((stop, i) => (
            <div key={stop.place} className="flex items-center">
              <div style={{ textAlign: "center", whiteSpace: "nowrap" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === routeStops.length - 1 ? "#EF4444" : "#3B82F6", margin: "0 auto 4px" }} />
                <div style={{ fontSize: 11, fontWeight: 600, color: "#0F172A" }}>{stop.place}</div>
                <div style={{ fontSize: 10, color: "#64748B" }}>{stop.time}</div>
              </div>
              {i < routeStops.length - 1 && <div style={{ width: 40, height: 1, background: "#CBD5E1", borderStyle: "dashed", margin: "0 8px", marginBottom: 14, flexShrink: 0 }} />}
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: "0 0 30%", background: "#fff", borderLeft: "1px solid #E2E8F0", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #E2E8F0" }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A" }}>Live Team Status</div>
            <div className="flex items-center gap-2">
              <span style={{ background: "#D1FAE5", color: "#065F46", fontSize: 10, padding: "3px 8px", borderRadius: 6, fontWeight: 600 }}>Auto Refresh ON</span>
            </div>
          </div>
          <div style={{ fontSize: 11, color: "#64748B" }}>Last updated 2 mins ago</div>

          {/* Filter Tabs */}
          <div className="flex gap-1" style={{ marginTop: 12 }}>
            {[["All", 10], ["Online", 6], ["Meeting", 2], ["Visit", 1], ["Offline", 1]].map(([label, count]) => (
              <button key={label} style={{ padding: "4px 10px", borderRadius: 6, border: "none", background: label === "All" ? "#EFF6FF" : "transparent", color: label === "All" ? "#3B82F6" : "#64748B", fontSize: 12, cursor: "pointer", fontWeight: label === "All" ? 600 : 400 }}>
                {label} ({count})
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {salesmen.map((s, i) => (
            <div key={s.name} style={{ padding: "12px 20px", borderBottom: "1px solid #F1F5F9", background: i % 2 === 1 ? "#F8FAFC" : "#fff" }}>
              <div className="flex items-center gap-3">
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>{s.initials}</div>
                  <div style={{ position: "absolute", bottom: 0, right: 0, width: 8, height: 8, borderRadius: "50%", background: s.statusColor, border: "2px solid #fff" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{s.name}</span>
                    <button style={{ background: "#EFF6FF", border: "none", borderRadius: 4, padding: "2px 8px", fontSize: 10, color: "#3B82F6", cursor: "pointer", fontWeight: 600 }}>Track</button>
                  </div>
                  <div style={{ fontSize: 11, color: "#64748B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.task}</div>
                  <div className="flex items-center gap-2" style={{ marginTop: 2 }}>
                    <MapPin size={10} color="#94A3B8" />
                    <span style={{ fontSize: 10, color: "#94A3B8" }}>{s.location}</span>
                    <Battery size={10} color="#94A3B8" />
                    <span style={{ fontSize: 10, color: "#94A3B8" }}>{s.battery}%</span>
                    <span style={{ fontSize: 10, color: "#94A3B8" }}>· {s.lastCheckIn}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes pulse { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.8; transform: scale(1.3); } }`}</style>
    </div>
  );
}
