import React, { useState } from "react";

function AddLead({ onAddLead, onLeadsUpdate }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    
    // Validate phone input (only numbers, spaces, dashes, parentheses)
    if (name === "phone") {
      const sanitized = value.replace(/[^0-9\-\s()]/g, "");
      setForm((prev) => ({ ...prev, [name]: sanitized }));
      return;
    }
    
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    // Validation checks
    if (!form.name.trim()) {
      setError("Name is required");
      return;
    }

    if (!form.email.trim()) {
      setError("Email is required");
      return;
    }

    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (form.phone && !isValidPhone(form.phone)) {
      setError("Phone number should contain only numbers");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:5000/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("✓ Lead added successfully!");
        onAddLead(form); // Update local state for immediate UI feedback
        if (onLeadsUpdate) {
          // Trigger refresh of leads data in ViewLeads
          onLeadsUpdate();
        }
        setForm({ name: "", email: "", phone: "", company: "", status: "New", description: "" });
        
        // Clear messages after 3 seconds
        setTimeout(() => {
          setSuccess("");
        }, 3000);
      } else {
        setError(data.message || "Failed to add lead");
      }
    } catch (err) {
      setError("Network error. Please check if the backend server is running.");
      console.error("Error adding lead:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2>Add New Lead</h2>
        <p className="form-subtitle">Create a new lead entry in your CRM</p>
      </div>
      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="input-field"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="input-field"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Company</label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Company Inc."
              className="input-field"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="input-field">
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Lost">Lost</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add any notes or additional information about the lead..."
              className="input-field textarea-field"
              rows="4"
            />
          </div>
        </div>

        <div className="form-actions">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "✓ Add Lead"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddLead;

