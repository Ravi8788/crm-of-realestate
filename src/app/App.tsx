import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { LeadManagement } from "./components/LeadManagement";
import { Customers } from "./components/Customers";
import { SalesTeam } from "./components/SalesTeam";
import { LiveTracking } from "./components/LiveTracking";
import { Attendance } from "./components/Attendance";
import { SiteVisits } from "./components/SiteVisits";
import { CallLogs } from "./components/CallLogs";
import { WhatsApp } from "./components/WhatsApp";
import { MetaAds } from "./components/MetaAds";
import { Properties } from "./components/Properties";
import { Reports } from "./components/Reports";
import { Notifications } from "./components/Notifications";
import { SettingsPage } from "./components/SettingsPage";

const fullHeightPages = ["tracking", "whatsapp", "settings"];

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const isAdmin = true; // Admin portal — toggle as needed
  const adminName = "Avishkar";

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard />;
      case "leads": return <LeadManagement />;
      case "customers": return <Customers />;
      case "salesteam": return <SalesTeam />;
      case "tracking": return <LiveTracking />;
      case "attendance": return <Attendance />;
      case "sitevisits": return <SiteVisits />;
      case "calllogs": return <CallLogs />;
      case "whatsapp": return <WhatsApp />;
      case "metaads": return <MetaAds />;
      case "properties": return <Properties />;
      case "reports": return <Reports />;
      case "notifications": return <Notifications />;
      case "settings": return <SettingsPage />;
      default: return <Dashboard />;
    }
  };

  const isFullHeight = fullHeightPages.includes(activePage);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Sidebar */}
      <div style={{ flexShrink: 0, width: 260, height: "100vh", overflowY: "auto" }}>
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Navbar activePage={activePage} onNavigate={setActivePage} isAdmin={isAdmin} createdBy={adminName} />
        <div style={{ flex: 1, overflowY: isFullHeight ? "hidden" : "auto" }}>
          {/* pass admin props into pages that need them */}
          {activePage === "leads" ? <LeadManagement isAdmin={isAdmin} createdBy={adminName} /> : renderPage()}
        </div>
      </div>
    </div>
  );
}
