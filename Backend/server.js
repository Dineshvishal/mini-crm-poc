const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "crm_gc",
});

db.connect((err) => {
  if (err) {
    console.error("Failed to connect to MySQL database 'crm_gc':", err.message);
    process.exit(1);
  }
  console.log("Connected to MySQL database 'crm_gc'.");
});

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.post("/leads", (req, res) => {
  const { name, email, phone, company, status, description } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const query = "INSERT INTO leads (name, email, phone, company, status, description) VALUES (?, ?, ?, ?, ?)";
  const values = [name, email, phone || null, company || null, status || "New"];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Error inserting lead:", err.message);
      return res.status(500).json({ message: "Error inserting lead", error: err.message });
    }
    res.status(201).json({ message: "Lead inserted successfully", leadId: result.insertId });
  });
});

app.get("/leads", (req, res) => {
  const query = "SELECT * FROM leads";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching leads:", err.message);
      return res.status(500).json({ message: "Error fetching leads", error: err.message });
    }
    res.status(200).json(results);
  });
});

app.put("/leads/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone, company, status, description } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const query = "UPDATE leads SET name = ?, email = ?, phone = ?, company = ?, status = ?, description = ? WHERE id = ?";
  const values = [name, email, phone || null, company || null, status || "New", description || null, id];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Error updating lead:", err.message);
      return res.status(500).json({ message: "Error updating lead", error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }
    res.status(200).json({ message: "Lead updated successfully" });
  });
});

app.delete("/leads/:id", (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM leads WHERE id = ?";

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error deleting lead:", err.message);
      return res.status(500).json({ message: "Error deleting lead", error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }
    res.status(200).json({ message: "Lead deleted successfully" });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
