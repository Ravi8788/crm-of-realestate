import { ChevronLeft, ChevronRight } from "lucide-react";

const summaryCards = [
  { label: "Present Days", value: 22, icon: "✅", gradient: "linear-gradient(135deg, #059669, #10B981)" },
  { label: "Absent Days", value: 3, icon: "❌", gradient: "linear-gradient(135deg, #DC2626, #EF4444)" },
  { label: "Late Entries", value: 4, icon: "⏰", gradient: "linear-gradient(135deg, #D97706, #F59E0B)" },
  { label: "Avg Check-in", value: "9:14 AM", icon: "🕐", gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)" },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const attendanceData: Record<number, { status: "present" | "absent" | "late" | "weekend" | "holiday" | "today"; time?: string }> = {
  1: { status: "weekend" },
  2: { status: "present", time: "9:02 AM" },
  3: { status: "present", time: "8:58 AM" },
  4: { status: "late", time: "9:45 AM" },
  5: { status: "present", time: "9:05 AM" },
  6: { status: "present", time: "8:55 AM" },
  7: { status: "weekend" },
  8: { status: "weekend" },
  9: { status: "today" },
  10: { status: "present", time: "9:08 AM" },
  11: { status: "present", time: "9:01 AM" },
  12: { status: "absent" },
  13: { status: "present", time: "9:12 AM" },
  14: { status: "weekend" },
  15: { status: "weekend" },
  16: { status: "present", time: "8:52 AM" },
  17: { status: "holiday" },
  18: { status: "present", time: "9:20 AM" },
  19: { status: "late", time: "10:05 AM" },
  20: { status: "present", time: "9:03 AM" },
  21: { status: "weekend" },
  22: { status: "weekend" },
  23: { status: "absent" },
  24: { status: "present", time: "9:15 AM" },
  25: { status: "present", time: "8:48 AM" },
  26: { status: "late", time: "9:38 AM" },
  27: { status: "present", time: "9:06 AM" },
  28: { status: "weekend" },
  29: { status: "weekend" },
  30: { status: "absent" },
};

const tableRows = [
  { date: "9 Jun", day: "Mon", status: "Present", statusBg: "#D1FAE5", statusColor: "#065F46", checkIn: "9:02 AM", checkOut: "6:15 PM", hours: "9h 13m" },
  { date: "8 Jun", day: "Sun", status: "Weekend", statusBg: "#F1F5F9", statusColor: "#94A3B8", checkIn: "—", checkOut: "—", hours: "—" },
  { date: "7 Jun", day: "Sat", status: "Weekend", statusBg: "#F1F5F9", statusColor: "#94A3B8", checkIn: "—", checkOut: "—", hours: "—" },
  { date: "6 Jun", day: "Fri", status: "Late", statusBg: "#FEF3C7", statusColor: "#92400E", checkIn: "9:45 AM", checkOut: "6:30 PM", hours: "8h 45m" },
  { date: "5 Jun", day: "Thu", status: "Present", statusBg: "#D1FAE5", statusColor: "#065F46", checkIn: "9:05 AM", checkOut: "6:00 PM", hours: "8h 55m" },
];

export function Attendance() {
  const firstDayOfWeek = 2; // June 1 = Saturday, so offset for Mon start
  const totalDays = 30;
  const calendarCells = [];

  // Fill blank cells before June 1 (which was Saturday = index 5 in Mon-Sun grid)
  // June 1 2025 is a Sunday = index 6
  for (let i = 0; i < 6; i++) calendarCells.push(null);
  for (let d = 1; d <= totalDays; d++) calendarCells.push(d);

  const getStatusStyle = (s?: string) => {
    if (!s) return {};
    if (s === "present") return { dotColor: "#10B981" };
    if (s === "absent") return { dotColor: "#EF4444" };
    if (s === "late") return { dotColor: "#F59E0B" };
    if (s === "today") return { dotColor: "#3B82F6" };
    return { dotColor: "#E2E8F0" };
  };

  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Attendance Management</h2>
        <div className="flex items-center gap-3">
          <button style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>All Team Members ▼</button>
          <div className="flex items-center gap-2" style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "6px 12px" }}>
            <ChevronLeft size={16} color="#64748B" style={{ cursor: "pointer" }} />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#0F172A", padding: "0 8px" }}>June 2025</span>
            <ChevronRight size={16} color="#64748B" style={{ cursor: "pointer" }} />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {summaryCards.map((c) => (
          <div key={c.label} style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: c.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
            <div>
              <div style={{ fontSize: 11, color: "#64748B", fontWeight: 500, textTransform: "uppercase" }}>{c.label}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A" }}>{c.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", padding: 20, marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
          {days.map(d => (
            <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: "#64748B", padding: "8px 0", background: "#F8FAFC", borderRadius: 6 }}>{d}</div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
          {calendarCells.map((day, i) => {
            const data = day ? attendanceData[day] : null;
            const isWeekend = data?.status === "weekend";
            const isHoliday = data?.status === "holiday";
            const isToday = data?.status === "today";
            const { dotColor } = data ? getStatusStyle(data.status) : { dotColor: undefined };

            return (
              <div key={i} style={{
                minHeight: 52,
                borderRadius: 6,
                padding: "6px 8px",
                background: isWeekend ? "#F8FAFC" : isHoliday ? "#F3E8FF" : isToday ? "#EFF6FF" : "#fff",
                border: isToday ? "2px solid #3B82F6" : "1px solid #F1F5F9",
                cursor: day ? "pointer" : "default",
                position: "relative",
              }}>
                {day && (
                  <>
                    <div style={{ fontWeight: 700, fontSize: 12, color: isWeekend ? "#94A3B8" : "#0F172A" }}>{day}</div>
                    {isWeekend && <div style={{ fontSize: 9, color: "#94A3B8" }}>WK</div>}
                    {isHoliday && <div style={{ fontSize: 9, color: "#7C3AED" }}>Holiday</div>}
                    {data?.time && <div style={{ fontSize: 9, color: "#64748B", marginTop: 2 }}>{data.time}</div>}
                    {dotColor && !isWeekend && !isHoliday && (
                      <div style={{ position: "absolute", bottom: 6, right: 6, width: 8, height: 8, borderRadius: "50%", background: dotColor }} />
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Table */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["Date", "Day", "Status", "Check In", "Check Out", "Total Hours"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 1 ? "#F8FAFC" : "#fff" }}>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0F172A" }}>{row.date}</td>
                <td style={{ padding: "12px 16px", color: "#64748B" }}>{row.day}</td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ background: row.statusBg, color: row.statusColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{row.status}</span>
                </td>
                <td style={{ padding: "12px 16px", color: "#0F172A" }}>{row.checkIn}</td>
                <td style={{ padding: "12px 16px", color: "#0F172A" }}>{row.checkOut}</td>
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#1E3A8A" }}>{row.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
