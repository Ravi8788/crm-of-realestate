import { Bell, Plus, Search, Sun, ChevronDown } from "lucide-react";
import { useState } from "react";
import AddLeadForm from "./AddLeadForm";

const pageTitles: Record<string, string> = {
  dashboard: "Dashboard",
  leads: "Lead Management",
  customers: "Customers",
  salesteam: "Sales Team",
  tracking: "Live Tracking",
  attendance: "Attendance",
  sitevisits: "Site Visits",
  calllogs: "Call Logs",
  whatsapp: "WhatsApp Automation",
  metaads: "Meta Ads",
  properties: "Property Management",
  reports: "Reports & Analytics",
  notifications: "Notification Center",
  settings: "Settings",
};

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isAdmin?: boolean;
  createdBy?: string;
}

export function Navbar({ activePage, onNavigate, isAdmin, createdBy }: NavbarProps) {
  const title = pageTitles[activePage] || "Dashboard";

  return (
    <div
      className="flex items-center px-6 gap-4"
      style={{ height: 64, background: "#fff", borderBottom: "1px solid #E2E8F0", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Left */}
      <div style={{ minWidth: 0, flex: "0 0 auto" }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 18, color: "#0F172A", whiteSpace: "nowrap" }}>{title}</div>
        <div style={{ fontSize: 12, color: "#64748B" }}>ImpulseCRM / {title}</div>
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 400, position: "relative", marginLeft: 16 }}>
        <Search size={14} color="#94A3B8" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
        <input
          placeholder="Search leads, properties, customers..."
          style={{ width: "100%", height: 36, borderRadius: 8, border: "1px solid #E2E8F0", background: "#F8FAFC", paddingLeft: 32, paddingRight: 40, fontSize: 13, color: "#0F172A", outline: "none", fontFamily: "'DM Sans', sans-serif" }}
        />
        <span style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", background: "#E2E8F0", borderRadius: 6, padding: "2px 6px", fontSize: 11, color: "#64748B" }}>⌘K</span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {isAdmin && <NewLeadButton onNavigate={onNavigate} createdBy={createdBy} />}

        <div style={{ position: "relative" }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }} onClick={() => onNavigate("notifications") }>
            <Bell size={20} color="#64748B" />
            <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: "#EF4444", border: "2px solid #fff" }} />
          </button>
        </div>

        <button style={{ background: "none", border: "none", cursor: "pointer", width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F8FAFC" }}>
          <Sun size={16} color="#64748B" />
        </button>

        <div style={{ width: 1, height: 24, background: "#E2E8F0" }} />

        <div className="flex items-center gap-2" style={{ cursor: "pointer" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>A</div>
          <ChevronDown size={14} color="#64748B" />
        </div>
      </div>
    </div>
  );
}

function NewLeadButton({ onNavigate, createdBy }: { onNavigate: (p: string) => void; createdBy?: string }) {
  const [open, setOpen] = useState(false);
  const handleCreate = (lead: any) => {
    // dispatch a global event so LeadManagement can pick it up and prepend
    try {
      window.dispatchEvent(new CustomEvent("lead-created", { detail: lead }));
    } catch (e) {
      // ignore for non-browser environments
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2"
        style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 100, height: 36, padding: "0 16px", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}
      >
        <Plus size={14} /> New Lead
      </button>
      <AddLeadForm open={open} onClose={() => setOpen(false)} onCreate={lead => { handleCreate({ ...lead, createdBy: createdBy ?? "Avishkar" }); setOpen(false); }} createdBy={createdBy} />
    </>
  );
}
