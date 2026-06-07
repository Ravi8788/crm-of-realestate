import { Plus, Grid3X3, List, Map, Eye, Search } from "lucide-react";

const properties = [
  { name: "Green Valley Residency", location: "Hinjewadi Phase 2, Pune", price: "₹1.2 Cr", status: "Ready to Move", statusColor: "#065F46", statusBg: "#D1FAE5", beds: 3, baths: 2, sqft: "1,250", amenities: ["Pool", "Gym", "Parking"], views: 234, enquiries: 45, bookings: 8, img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80", soldOut: false },
  { name: "Sky Tower Apartments", location: "Baner, Pune", price: "₹85L", status: "Under Construction", statusColor: "#92400E", statusBg: "#FEF3C7", beds: 2, baths: 2, sqft: "980", amenities: ["Gym", "Parking", "Club"], views: 189, enquiries: 32, bookings: 3, img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80", soldOut: false },
  { name: "Lotus Heights", location: "Wakad, Pune", price: "₹1.8 Cr", status: "New Launch", statusColor: "#1E40AF", statusBg: "#DBEAFE", beds: 4, baths: 3, sqft: "1,800", amenities: ["Pool", "Spa", "Gym"], views: 312, enquiries: 67, bookings: 12, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80", soldOut: false },
  { name: "Sun Shine Villa", location: "Kharadi, Pune", price: "₹2.4 Cr", status: "Ready to Move", statusColor: "#065F46", statusBg: "#D1FAE5", beds: 5, baths: 4, sqft: "3,200", amenities: ["Pool", "Garden", "Gym"], views: 156, enquiries: 28, bookings: 5, img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=80", soldOut: false },
  { name: "Metro View Residency", location: "Hadapsar, Pune", price: "₹65L", status: "Ready to Move", statusColor: "#065F46", statusBg: "#D1FAE5", beds: 2, baths: 1, sqft: "820", amenities: ["Parking", "Security"], views: 98, enquiries: 19, bookings: 2, img: "https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?w=400&q=80", soldOut: false },
  { name: "Orchid Bay", location: "Viman Nagar, Pune", price: "₹1.5 Cr", status: "Under Construction", statusColor: "#92400E", statusBg: "#FEF3C7", beds: 3, baths: 2, sqft: "1,400", amenities: ["Pool", "Gym", "Parking"], views: 201, enquiries: 41, bookings: 7, img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80", soldOut: false },
  { name: "Palm Springs", location: "Bavdhan, Pune", price: "₹95L", status: "Sold Out", statusColor: "#991B1B", statusBg: "#FEE2E2", beds: 3, baths: 2, sqft: "1,100", amenities: ["Gym", "Parking"], views: 445, enquiries: 89, bookings: 48, img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", soldOut: true },
  { name: "Emerald Park", location: "Punawale, Pune", price: "₹72L", status: "Coming Soon", statusColor: "#4338CA", statusBg: "#E0E7FF", beds: 2, baths: 2, sqft: "950", amenities: ["Pool", "Club", "Gym"], views: 67, enquiries: 12, bookings: 0, img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80", soldOut: false },
];

export function Properties() {
  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Property Management</h2>
        <div className="flex items-center gap-3">
          <div className="flex" style={{ background: "#fff", borderRadius: 8, border: "1px solid #E2E8F0", overflow: "hidden" }}>
            {[{ icon: Grid3X3, active: true }, { icon: List, active: false }, { icon: Map, active: false }].map((b, i) => {
              const Icon = b.icon;
              return <button key={i} style={{ padding: "8px 12px", border: "none", background: b.active ? "#EFF6FF" : "#fff", cursor: "pointer" }}><Icon size={16} color={b.active ? "#3B82F6" : "#94A3B8"} /></button>;
            })}
          </div>
          <button className="flex items-center gap-2" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            <Plus size={14} /> Add Property
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3" style={{ marginBottom: 20 }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={14} color="#94A3B8" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          <input placeholder="Search properties..." style={{ width: "100%", height: 36, borderRadius: 8, border: "1px solid #E2E8F0", background: "#fff", paddingLeft: 32, fontSize: 13, outline: "none" }} />
        </div>
        {["Type", "Location", "Price Range", "Status", "Bedrooms"].map(f => (
          <button key={f} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#64748B", cursor: "pointer", whiteSpace: "nowrap" }}>{f} ▼</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {properties.map((p) => (
          <div key={p.name} style={{ background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)", overflow: "hidden", cursor: "pointer", transition: "box-shadow 0.2s" }}>
            {/* Image */}
            <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
              <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.background = "#E2E8F0"; }} />
              {p.soldOut && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ background: "#EF4444", color: "#fff", fontWeight: 700, fontSize: 16, padding: "8px 20px", borderRadius: 8 }}>Sold Out</span>
                </div>
              )}
              {p.status === "Coming Soon" && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(30,58,138,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ background: "#1E3A8A", color: "#fff", fontWeight: 700, fontSize: 14, padding: "6px 16px", borderRadius: 8 }}>Coming Soon</span>
                </div>
              )}
              <span style={{ position: "absolute", top: 10, left: 10, background: p.statusBg, color: p.statusColor, fontSize: 10, padding: "3px 8px", borderRadius: 10, fontWeight: 600 }}>{p.status}</span>
              <span style={{ position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,0.75)", color: "#fff", fontSize: 12, padding: "4px 10px", borderRadius: 8, fontWeight: 700 }}>{p.price}</span>
            </div>

            {/* Body */}
            <div style={{ padding: 14 }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 12, color: "#64748B", marginBottom: 10 }}>📍 {p.location}</div>
              <div className="flex items-center gap-3" style={{ fontSize: 12, color: "#64748B", marginBottom: 10 }}>
                <span>🛏 {p.beds} BHK</span>
                <span>🛁 {p.baths} Bath</span>
                <span>📐 {p.sqft} sqft</span>
              </div>
              <div className="flex flex-wrap gap-1" style={{ marginBottom: 12 }}>
                {p.amenities.slice(0, 3).map(a => (
                  <span key={a} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 4, fontSize: 10, padding: "2px 6px", color: "#64748B" }}>{a}</span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between" style={{ padding: "10px 14px", borderTop: "1px solid #F1F5F9" }}>
              <span style={{ fontSize: 11, color: "#94A3B8" }}>👁 {p.views} · 🔍 {p.enquiries} · 🏠 {p.bookings}</span>
              <button style={{ background: "none", border: "none", color: "#3B82F6", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>View Details →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
