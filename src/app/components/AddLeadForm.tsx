import { useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate?: (lead: any) => void;
  createdBy?: string;
}

export function AddLeadForm({ open, onClose, onCreate, createdBy }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [property, setProperty] = useState("");
  const [source, setSource] = useState("Meta Ads");
  const [salesman, setSalesman] = useState("Avishkar");
  const [status, setStatus] = useState("New");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = { name, phone, budget, property, source, salesman, status };
    payload.createdBy = createdBy || salesman || "Admin";
    payload.createdAt = new Date().toISOString();
    onCreate?.(payload);
    // eslint-disable-next-line no-console
    console.log("New lead:", payload);
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 60 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(2,6,23,0.5)" }} onClick={onClose} />
      <form onSubmit={handleSubmit} style={{ position: "relative", width: 720, margin: "6vh auto", background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 10px 40px rgba(2,6,23,0.4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Add Lead</div>
          <button type="button" onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748B" }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Name</div>
            <input value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }} />
          </label>

          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Phone</div>
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91-" required style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }} />
          </label>

          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Budget</div>
            <input value={budget} onChange={e => setBudget(e.target.value)} placeholder="₹" style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }} />
          </label>

          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Property</div>
            <input value={property} onChange={e => setProperty(e.target.value)} style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }} />
          </label>

          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Source</div>
            <select value={source} onChange={e => setSource(e.target.value)} style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }}>
              <option>Meta Ads</option>
              <option>Website</option>
              <option>Reference</option>
              <option>IVR</option>
              <option>Walk-in</option>
            </select>
          </label>

          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Salesman</div>
            <input value={salesman} onChange={e => setSalesman(e.target.value)} style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }} />
          </label>

          <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>Status</div>
            <select value={status} onChange={e => setStatus(e.target.value)} style={{ width: "100%", height: 38, padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0" }}>
              <option>New</option>
              <option>Contacted</option>
              <option>Interested</option>
              <option>Site Visit</option>
              <option>Negotiation</option>
              <option>Closed</option>
            </select>
          </label>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
          <button type="button" onClick={onClose} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, padding: "8px 14px", cursor: "pointer" }}>Cancel</button>
          <button type="submit" style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer" }}>Save Lead</button>
        </div>
      </form>
    </div>
  );
}

export default AddLeadForm;
