import React, { useState, useEffect } from "react";

function ViewLeads({ onLeadsUpdate }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editError, setEditError] = useState("");
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
    description: "",
  });

  // Email validation regex
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone validation (numeric only)
  const isValidPhone = (phone) => {
    if (!phone) return true; // Phone is optional
    const phoneRegex = /^\d+$/;
    return phoneRegex.test(phone.replace(/[-\s()]/g, ""));
  };

  // ✅ FETCH LEADS
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/leads");

      if (!response.ok) {
        throw new Error("Failed to fetch leads");
      }

      const data = await response.json();
      setLeads(data);

      if (onLeadsUpdate) {
        onLeadsUpdate(data);
      }
    } catch (err) {
      setError("Failed to load leads. Please check backend.");
      console.error("Error fetching leads:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ RUN ONLY ONCE
  useEffect(() => {
    fetchLeads();
  }, []);

  // STATUS BADGE CONFIG
  const statusBadgeConfig = {
    New: "#3b82f6",
    Contacted: "#f59e0b",
    Qualified: "#10b981",
    Closed: "#10b981",
    Lost: "#ef4444",
  };

  const renderStatusBadge = (status) => {
    const color = statusBadgeConfig[status] || "#000";
    return (
      <span className="status-badge" style={{ backgroundColor: color + "20", color: color }}>
        {status}
      </span>
    );
  };

  // ✏️ EDIT HANDLER - SHOW EDIT FORM
  const handleEditClick = (lead) => {
    setEditForm({
      name: lead.name,
      email: lead.email,
      phone: lead.phone || "",
      company: lead.company || "",
      status: lead.status,
      description: lead.description || "",
    });
    setEditingId(lead.id);
    setEditError("");
  };

  // ✏️ SAVE EDIT
  const handleSaveEdit = async (leadId) => {
    setEditError("");

    // Validation
    if (!editForm.name.trim()) {
      setEditError("Name is required");
      return;
    }

    if (!editForm.email.trim()) {
      setEditError("Email is required");
      return;
    }

    if (!isValidEmail(editForm.email)) {
      setEditError("Please enter a valid email address");
      return;
    }

    if (editForm.phone && !isValidPhone(editForm.phone)) {
      setEditError("Phone number should contain only numbers");
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/leads/${leadId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        await fetchLeads();
        setEditingId(null);
      } else {
        setEditError("Failed to update lead");
      }
    } catch (err) {
      setEditError("Network error");
      console.error("Error updating lead:", err);
    }
  };

  // ❌ CANCEL EDIT
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditError("");
  };

  // 🗑 DELETE HANDLER
  const handleDelete = async (leadId) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      try {
        const response = await fetch(`http://localhost:5000/leads/${leadId}`, {
          method: "DELETE",
        });

        if (response.ok) {
          // Remove from UI immediately
          setLeads(leads.filter((lead) => lead.id !== leadId));
        } else {
          setError("Failed to delete lead");
        }
      } catch (err) {
        setError("Delete failed. Network error.");
        console.error("Error deleting lead:", err);
      }
    }
  };

  // EDIT FORM CHANGE HANDLER
  const handleEditChange = (field, value) => {
    if (field === "phone") {
      const sanitized = value.replace(/[^0-9\-\s()]/g, "");
      setEditForm((prev) => ({
        ...prev,
        [field]: sanitized,
      }));
      return;
    }

    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // RENDER LOADING STATE
  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-state">
          <div style={{ fontSize: "1.5rem", marginBottom: "10px" }}>⏳</div>
          Loading leads...
        </div>
      </div>
    );
  }

  // RENDER EMPTY STATE
  if (leads.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3 className="empty-state-title">No Leads Yet</h3>
          <p className="empty-state-text">Start by adding your first lead using the form above. Leads will appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Leads Management</h2>
        <span className="lead-count">{leads.length} Leads</span>
      </div>

      {error && <div className="error-message" style={{ margin: "16px" }}>{error}</div>}

      <div className="lead-table-wrapper">
        <table className="lead-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className={editingId === lead.id ? "lead-row editing" : "lead-row"}>
                {editingId === lead.id ? (
                  // EDIT MODE
                  <>
                    <td>
                      <input
                        type="text"
                        className="edit-input"
                        value={editForm.name}
                        onChange={(e) => handleEditChange("name", e.target.value)}
                        placeholder="Name"
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        className="edit-input"
                        value={editForm.email}
                        onChange={(e) => handleEditChange("email", e.target.value)}
                        placeholder="Email"
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        className="edit-input"
                        value={editForm.phone}
                        onChange={(e) => handleEditChange("phone", e.target.value)}
                        placeholder="Phone"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="edit-input"
                        value={editForm.company}
                        onChange={(e) => handleEditChange("company", e.target.value)}
                        placeholder="Company"
                      />
                    </td>
                    <td>
                      <select className="edit-select" value={editForm.status} onChange={(e) => handleEditChange("status", e.target.value)}>
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Qualified">Qualified</option>
                        <option value="Closed">Closed</option>
                        <option value="Lost">Lost</option>
                      </select>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn save-btn" onClick={() => handleSaveEdit(lead.id)} title="Save">
                          ✓
                        </button>
                        <button className="action-btn cancel-btn" onClick={handleCancelEdit} title="Cancel">
                          ✕
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  // VIEW MODE
                  <>
                    <td className="col-name">{lead.name}</td>
                    <td className="col-email">{lead.email}</td>
                    <td className="col-phone">{lead.phone || "—"}</td>
                    <td className="col-company">{lead.company || "—"}</td>
                    <td className="col-status">{renderStatusBadge(lead.status)}</td>
                    <td className="col-actions">
                      <div className="action-buttons">
                        <button className="action-btn edit-btn" onClick={() => handleEditClick(lead)} title="Edit">
                          ✎
                        </button>
                        <button className="action-btn delete-btn" onClick={() => handleDelete(lead.id)} title="Delete">
                          🗑
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingId && editError && <div className="error-message" style={{ margin: "16px" }}>{editError}</div>}

      {editingId && (
        <div className="edit-description-section">
          <label className="form-label">Description</label>
          <textarea
            className="input-field textarea-field"
            value={editForm.description}
            onChange={(e) => handleEditChange("description", e.target.value)}
            placeholder="Add any notes or additional information about the lead..."
            rows="3"
          />
        </div>
      )}
    </div>
  );
}

export default ViewLeads;