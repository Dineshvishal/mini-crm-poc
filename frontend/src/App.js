import React, { useState, useCallback } from "react";
import { MdDashboard, MdPeople, MdSettings } from "react-icons/md";
import AddLead from "./components/AddLead";
import ViewLeads from "./components/ViewLeads";
import "./components/style.css";

function App() {
  const [leads, setLeads] = useState([]);
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // Update leads when ViewLeads fetches them
  const handleLeadsUpdate = useCallback((updatedLeads) => {
    setLeads(updatedLeads || []);
  }, []);

  // Calculate statistics
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "New").length;
  const contactedLeads = leads.filter((l) => l.status === "Contacted").length;
  const closedLeads = leads.filter((l) => l.status === "Closed").length;

  const handleAddLead = (lead) => {
    setLeads((prevLeads) => [lead, ...prevLeads]);
  };

  return (
    <div className="crm-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-title">Mini CRM</h1>
        </div>
      </nav>

      <div className="main-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-menu">
            <button
              className={`menu-item ${activeMenu === "Dashboard" ? "active" : ""}`}
              onClick={() => setActiveMenu("Dashboard")}
            >
              <MdDashboard className="menu-icon" />
              Dashboard
            </button>
            <button
              className={`menu-item ${activeMenu === "Leads" ? "active" : ""}`}
              onClick={() => setActiveMenu("Leads")}
            >
              <MdPeople className="menu-icon" />
              Leads
            </button>
            <button
              className={`menu-item ${activeMenu === "Settings" ? "active" : ""}`}
              onClick={() => setActiveMenu("Settings")}
            >
              <MdSettings className="menu-icon" />
              Settings
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="content">
          {activeMenu === "Dashboard" && (
            <div>
              <h2>Dashboard</h2>
              <div className="dashboard-stats">
                <div className="stat-card">
                  <h3>Total Leads</h3>
                  <p className="stat-value">{totalLeads}</p>
                </div>
                <div className="stat-card">
                  <h3>New</h3>
                  <p className="stat-value" style={{ color: "#3b82f6" }}>{newLeads}</p>
                </div>
                <div className="stat-card">
                  <h3>Contacted</h3>
                  <p className="stat-value" style={{ color: "#f59e0b" }}>{contactedLeads}</p>
                </div>
                <div className="stat-card">
                  <h3>Closed</h3>
                  <p className="stat-value" style={{ color: "#10b981" }}>{closedLeads}</p>
                </div>
              </div>
            </div>
          )}

          {activeMenu === "Leads" && (
            <div>
              <AddLead onAddLead={handleAddLead} onLeadsUpdate={handleLeadsUpdate} />
              <ViewLeads onLeadsUpdate={handleLeadsUpdate} />
            </div>
          )}

          {activeMenu === "Settings" && (
            <div>
              <h2>Settings</h2>
              <p>Settings page coming soon...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
