import { Search, Plus, MoreVertical } from "lucide-react";

const customers = [
  { name: "Suresh Mehta", initials: "SM", email: "suresh@email.com", phone: "+91-98765-43210", property: "Green Valley — 3BHK", value: "₹1.2 Cr", date: "12 Mar 2025", status: "Booked" },
  { name: "Kavita Rao", initials: "KR", email: "kavita@email.com", phone: "+91-87654-32109", property: "Sky Tower — 2BHK", value: "₹85L", date: "28 Feb 2025", status: "Registered" },
  { name: "Anita Patel", initials: "AP", email: "anita@email.com", phone: "+91-65432-10987", property: "Lotus Heights — 4BHK", value: "₹1.8 Cr", date: "15 Jan 2025", status: "Possession" },
  { name: "Rajan Thakur", initials: "RT", email: "rajan@email.com", phone: "+91-54321-09876", property: "Sun Shine Villa — 5BHK", value: "₹2.4 Cr", date: "5 Apr 2025", status: "Booked" },
  { name: "Meera Kapoor", initials: "MK", email: "meera@email.com", phone: "+91-43210-98765", property: "Metro View — 2BHK", value: "₹65L", date: "20 Apr 2025", status: "Registered" },
  { name: "Sunil Verma", initials: "SV", email: "sunil@email.com", phone: "+91-32109-87654", property: "Orchid Bay — 3BHK", value: "₹1.5 Cr", date: "8 May 2025", status: "Booked" },
  { name: "Pooja Sharma", initials: "PS", email: "pooja@email.com", phone: "+91-21098-76543", property: "Green Valley — 2BHK", value: "₹95L", date: "18 May 2025", status: "Registered" },
];

const statusMap: Record<string, { bg: string; color: string }> = {
  Booked: { bg: "#DBEAFE", color: "#1E40AF" },
  Registered: { bg: "#FEF3C7", color: "#92400E" },
  Possession: { bg: "#D1FAE5", color: "#065F46" },
};

export function Customers() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <div className="flex items-center gap-3">
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Customers</h2>
          <span style={{ background: "#DBEAFE", color: "#1E40AF", fontSize: 12, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>59 Total</span>
        </div>
        <div className="flex items-center gap-3">
          <div style={{ position: "relative" }}>
            <Search size={14} color="#94A3B8" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
            <input placeholder="Search customers..." style={{ height: 36, borderRadius: 8, border: "1px solid #E2E8F0", background: "#fff", paddingLeft: 32, paddingRight: 12, fontSize: 13, outline: "none", width: 240 }} />
          </div>
          <button style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer" }}>Status ▼</button>
          <button className="flex items-center gap-2" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            <Plus size={14} /> Add Customer
          </button>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["Customer", "Email", "Phone", "Property", "Deal Value", "Date", "Status", ""].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={c.name} style={{ background: i % 2 === 1 ? "#F8FAFC" : "#fff", cursor: "pointer" }}>
                <td style={{ padding: "14px 16px" }}>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>{c.initials}</div>
                    <span style={{ fontWeight: 600, color: "#0F172A" }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 16px", color: "#64748B" }}>{c.email}</td>
                <td style={{ padding: "14px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#64748B" }}>{c.phone}</td>
                <td style={{ padding: "14px 16px", color: "#64748B" }}>{c.property}</td>
                <td style={{ padding: "14px 16px", fontWeight: 600, color: "#0F172A" }}>{c.value}</td>
                <td style={{ padding: "14px 16px", color: "#64748B" }}>{c.date}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ background: statusMap[c.status]?.bg, color: statusMap[c.status]?.color, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{c.status}</span>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer" }}><MoreVertical size={14} color="#94A3B8" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
