import { useState } from "react";
import { Plus, Upload, Download, Search, Filter, Eye, MoreVertical, Phone, MessageSquare, X } from "lucide-react";
import AddLeadForm from "./AddLeadForm";

const statusTabs = ["All (847)", "New (20)", "Contacted (18)", "Interested (22)", "Site Visit (15)", "Negotiation (12)", "Closed (8)", "Lost (5)"];

const initialLeads = [
  { id: "#LD-001", name: "Suresh Mehta", initials: "SM", phone: "+91-98765-43210", budget: "₹85L", property: "3BHK Apartment", source: "Meta Ads", sourceColor: "#3B82F6", salesman: "Avishkar", salesmanInit: "A", status: "Interested", statusBg: "#CFFAFE", statusColor: "#0E7490", activity: "2 hrs ago" },
  { id: "#LD-002", name: "Kavita Rao", initials: "KR", phone: "+91-87654-32109", budget: "₹1.2Cr", property: "Villa", source: "Reference", sourceColor: "#8B5CF6", salesman: "Priya P.", salesmanInit: "PP", status: "Site Visit", statusBg: "#FEF3C7", statusColor: "#92400E", activity: "1 day ago" },
  { id: "#LD-003", name: "Deepak Singh", initials: "DS", phone: "+91-76543-21098", budget: "₹45L", property: "2BHK", source: "IVR", sourceColor: "#8B5CF6", salesman: "Amit K.", salesmanInit: "AK", status: "New", statusBg: "#DBEAFE", statusColor: "#1E40AF", activity: "3 hrs ago" },
  { id: "#LD-004", name: "Anita Patel", initials: "AP", phone: "+91-65432-10987", budget: "₹72L", property: "3BHK Flat", source: "Walk-in", sourceColor: "#10B981", salesman: "Sneha J.", salesmanInit: "SJ", status: "Contacted", statusBg: "#E0E7FF", statusColor: "#4338CA", activity: "5 hrs ago" },
  { id: "#LD-005", name: "Rajan Thakur", initials: "RT", phone: "+91-54321-09876", budget: "₹1.8Cr", property: "4BHK Penthouse", source: "Website", sourceColor: "#6366F1", salesman: "Avishkar", salesmanInit: "A", status: "Negotiation", statusBg: "#FFEDD5", statusColor: "#9A3412", activity: "2 days ago" },
  { id: "#LD-006", name: "Meera Kapoor", initials: "MK", phone: "+91-43210-98765", budget: "₹55L", property: "2BHK", source: "Meta Ads", sourceColor: "#3B82F6", salesman: "Vikram S.", salesmanInit: "VS", status: "Closed", statusBg: "#D1FAE5", statusColor: "#065F46", activity: "3 days ago" },
  { id: "#LD-007", name: "Sunil Verma", initials: "SV", phone: "+91-32109-87654", budget: "₹2.4Cr", property: "Villa", source: "Reference", sourceColor: "#8B5CF6", salesman: "Priya P.", salesmanInit: "PP", status: "Lost", statusBg: "#FEE2E2", statusColor: "#991B1B", activity: "4 days ago" },
  { id: "#LD-008", name: "Pooja Sharma", initials: "PS", phone: "+91-21098-76543", budget: "₹95L", property: "3BHK", source: "IVR", sourceColor: "#8B5CF6", salesman: "Amit K.", salesmanInit: "AK", status: "Interested", statusBg: "#CFFAFE", statusColor: "#0E7490", activity: "6 hrs ago" },
];

const card = { background: "#fff", borderRadius: 12, boxShadow: "0px 4px 24px rgba(30,58,138,0.08)" };

export function LeadManagement({ isAdmin, createdBy }: { isAdmin?: boolean; createdBy?: string }) {
  const [activeTab, setActiveTab] = useState(0);
  const [leads, setLeads] = useState(initialLeads);
  const [selectedLead, setSelectedLead] = useState<typeof initialLeads[0] | null>(null);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [openAdd, setOpenAdd] = useState(false);

  const toggleSelect = (i: number) => {
    const s = new Set(selected);
    s.has(i) ? s.delete(i) : s.add(i);
    setSelected(s);
  };

  const handleCreateLead = (lead: any) => {
    setLeads((prev) => {
      const id = `#LD-${String(prev.length + 1).padStart(3, "0")}`;
      const salesmanInit = lead.salesman ? lead.salesman.split(" ").map((w: string) => w[0]).join("") : "A";
      const newLead = {
        id,
        name: lead.name,
        initials: lead.name.split(" ").map((w: string) => w[0]).join("").slice(0, 2),
        phone: lead.phone,
        budget: lead.budget || "",
        property: lead.property || "",
        source: lead.source || "Meta Ads",
        sourceColor: "#3B82F6",
        salesman: lead.salesman || (createdBy ?? "Avishkar"),
        salesmanInit,
        status: lead.status || "New",
        statusBg: "#DBEAFE",
        statusColor: "#1E40AF",
        activity: "Just now",
      };
      return [newLead, ...prev];
    });
  };

  // listen for global 'lead-created' events (dispatched by Navbar New Lead) and prepend
  useState(() => {
    const listener = (e: any) => {
      if (!e || !e.detail) return;
      handleCreateLead(e.detail);
    };
    try {
      window.addEventListener("lead-created", listener);
    } catch (e) {}
    return () => {
      try {
        window.removeEventListener("lead-created", listener);
      } catch (e) {}
    };
  });

  return (
    <div style={{ padding: 32, background: "#EFF6FF", minHeight: "100%", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <div className="flex items-center gap-3">
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: "#0F172A", margin: 0 }}>Lead Management</h2>
          <span style={{ background: "#DBEAFE", color: "#1E40AF", fontSize: 12, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>847 Total Leads</span>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin && (
            <>
              <button className="flex items-center gap-2" onClick={() => setOpenAdd(true)} style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                <Plus size={14} /> Add Lead
              </button>
              <AddLeadForm open={openAdd} onClose={() => setOpenAdd(false)} onCreate={handleCreateLead} createdBy={createdBy} />
            </>
          )}
              {isAdmin && (
                <>
                  <button className="flex items-center gap-2" style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, height: 36, padding: "0 14px", cursor: "pointer", fontSize: 13, color: "#64748B" }}>
                    <Upload size={14} /> Import CSV
                  </button>
                  <button className="flex items-center gap-2" style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, height: 36, padding: "0 14px", cursor: "pointer", fontSize: 13, color: "#64748B" }}>
                    <Download size={14} /> Export
                  </button>
                </>
              )}
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-1" style={{ marginBottom: 16, background: "#fff", borderRadius: 10, padding: 4, display: "inline-flex" }}>
        {statusTabs.map((t, i) => (
          <button key={t} onClick={() => setActiveTab(i)} style={{ padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: i === activeTab ? 600 : 400, color: i === activeTab ? "#3B82F6" : "#64748B", background: i === activeTab ? "#EFF6FF" : "transparent", borderBottom: i === activeTab ? "2px solid #3B82F6" : "2px solid transparent" }}>
            {t}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3" style={{ background: "#F8FAFC", borderRadius: 10, padding: "10px 16px", marginBottom: 16, border: "1px solid #E2E8F0" }}>
        <Search size={14} color="#94A3B8" />
        <input placeholder="Search leads..." style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: "#0F172A", flex: 1 }} />
        {["Source", "Salesman", "Budget Range", "Date"].map(f => (
          <button key={f} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "4px 12px", fontSize: 12, color: "#64748B", cursor: "pointer" }}>{f} ▼</button>
        ))}
        <button className="flex items-center gap-1" style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "4px 12px", fontSize: 12, color: "#64748B", cursor: "pointer" }}>
          <Filter size={12} /> More Filters
        </button>
      </div>

      {/* Table */}
      <div style={{ ...card, overflow: "hidden", marginBottom: 16 }}>
        {selected.size > 0 && (
          <div className="flex items-center gap-3" style={{ background: "#EFF6FF", padding: "10px 16px", borderBottom: "1px solid #E2E8F0" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1E3A8A" }}>{selected.size} leads selected</span>
            {["Assign", "Export", "Delete"].map(a => (
              <button key={a} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 6, padding: "4px 12px", fontSize: 12, color: a === "Delete" ? "#EF4444" : "#64748B", cursor: "pointer" }}>{a}</button>
            ))}
            <button onClick={() => setSelected(new Set())} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer" }}>
              <X size={14} color="#64748B" />
            </button>
          </div>
        )}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              {["", "Lead ID", "Name", "Phone", "Budget", "Property", "Source", "Salesman", "Status", "Last Activity", ""].map((h, i) => (
                <th key={i} style={{ padding: "12px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #E2E8F0", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr key={lead.id} style={{ background: selected.has(i) ? "#EFF6FF" : i % 2 === 1 ? "#F8FAFC" : "#fff", borderLeft: selected.has(i) ? "3px solid #3B82F6" : "3px solid transparent", cursor: "pointer" }}
                onClick={() => setSelectedLead(lead)}>
                <td style={{ padding: "12px 14px" }} onClick={e => { e.stopPropagation(); toggleSelect(i); }}>
                  <input type="checkbox" checked={selected.has(i)} readOnly style={{ cursor: "pointer" }} />
                </td>
                <td style={{ padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#3B82F6", fontWeight: 600 }}>{lead.id}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700 }}>{lead.initials}</div>
                    <span style={{ fontWeight: 600, color: "#0F172A" }}>{lead.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#64748B" }}>{lead.phone}</td>
                <td style={{ padding: "12px 14px", fontWeight: 600, color: "#0F172A" }}>{lead.budget}</td>
                <td style={{ padding: "12px 14px", color: "#64748B" }}>{lead.property}</td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ background: lead.sourceColor + "22", color: lead.sourceColor, fontSize: 11, padding: "3px 8px", borderRadius: 6, fontWeight: 600 }}>{lead.source}</span>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 700 }}>{lead.salesmanInit}</div>
                    <span style={{ color: "#64748B", fontSize: 12 }}>{lead.salesman}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ background: lead.statusBg, color: lead.statusColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{lead.status}</span>
                </td>
                <td style={{ padding: "12px 14px", color: "#64748B", fontSize: 12 }}>{lead.activity}</td>
                <td style={{ padding: "12px 14px" }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer" }}><MoreVertical size={14} color="#94A3B8" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 13, color: "#64748B" }}>Showing 1–8 of 847 leads</span>
        <div className="flex items-center gap-1">
          {["← Prev", "1", "2", "3", "...", "50", "Next →"].map((p, i) => (
            <button key={i} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid", borderColor: p === "2" ? "#3B82F6" : "#E2E8F0", background: p === "2" ? "#3B82F6" : "#fff", color: p === "2" ? "#fff" : "#64748B", fontSize: 13, cursor: "pointer" }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <>
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 40 }} onClick={() => setSelectedLead(null)} />
          <div style={{ position: "fixed", right: 0, top: 0, bottom: 0, width: 680, background: "#fff", zIndex: 50, overflowY: "auto", boxShadow: "-8px 0 32px rgba(0,0,0,0.15)" }}>
            <div style={{ padding: 24 }}>
              {/* Drawer Header */}
              <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
                <div className="flex items-center gap-3">
                  <span style={{ background: "#DBEAFE", color: "#1E40AF", fontSize: 12, padding: "3px 10px", borderRadius: 6, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{selectedLead.id}</span>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 20, color: "#0F172A", margin: 0 }}>{selectedLead.name}</h3>
                  <span style={{ background: selectedLead.statusBg, color: selectedLead.statusColor, fontSize: 11, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{selectedLead.status}</span>
                </div>
                <button onClick={() => setSelectedLead(null)} style={{ background: "#F8FAFC", border: "none", borderRadius: 8, padding: 8, cursor: "pointer" }}>
                  <X size={16} color="#64748B" />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2" style={{ marginBottom: 20 }}>
                {[
                  { label: "Call", icon: Phone },
                  { label: "WhatsApp", icon: MessageSquare },
                  { label: "Schedule Visit", icon: null },
                  { label: "Assign", icon: null },
                  { label: "Add Note", icon: null },
                ].map((a) => (
                  <button key={a.label} style={{ border: "1px solid #3B82F6", borderRadius: 8, padding: "8px 14px", color: "#3B82F6", background: "#EFF6FF", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>{a.label}</button>
                ))}
              </div>

              {/* Tabs */}
              <div className="flex gap-1" style={{ borderBottom: "1px solid #E2E8F0", marginBottom: 20 }}>
                {["Overview", "Activity", "Notes", "Call History", "Site Visits"].map((t, i) => (
                  <button key={t} style={{ padding: "8px 16px", border: "none", borderBottom: i === 0 ? "2px solid #3B82F6" : "2px solid transparent", color: i === 0 ? "#3B82F6" : "#64748B", background: "none", cursor: "pointer", fontSize: 14, fontWeight: i === 0 ? 600 : 400 }}>{t}</button>
                ))}
              </div>

              {/* Overview */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                {[
                  { label: "Phone", value: selectedLead.phone, mono: true },
                  { label: "Assigned To", value: selectedLead.salesman },
                  { label: "Email", value: "suresh@email.com" },
                  { label: "Created", value: "3 June 2025" },
                  { label: "Budget", value: selectedLead.budget },
                  { label: "Last Contact", value: "Today 2:15 PM" },
                  { label: "Source", value: selectedLead.source },
                  { label: "Next Follow-up", value: "Tomorrow 11 AM" },
                ].map((field) => (
                  <div key={field.label}>
                    <div style={{ fontSize: 11, color: "#64748B", fontWeight: 500, textTransform: "uppercase", marginBottom: 4 }}>{field.label}</div>
                    <div style={{ fontSize: 14, color: "#0F172A", fontWeight: 500, fontFamily: field.mono ? "'JetBrains Mono', monospace" : "inherit" }}>{field.value}</div>
                  </div>
                ))}
              </div>

              {/* Activity Timeline */}
              <div style={{ background: "#F8FAFC", borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#0F172A", marginBottom: 12 }}>Recent Activity</div>
                {[
                  { dot: "#3B82F6", text: "Status changed to Interested", time: "Today" },
                  { dot: "#10B981", text: "Call made (4m 23s)", time: "Yesterday" },
                  { dot: "#8B5CF6", text: "Lead assigned to Avishkar", time: "3 days ago" },
                ].map((a, i) => (
                  <div key={i} className="flex items-start gap-3" style={{ marginBottom: 12 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: a.dot, marginTop: 4, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, color: "#0F172A" }}>{a.text}</div>
                      <div style={{ fontSize: 11, color: "#64748B" }}>{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
