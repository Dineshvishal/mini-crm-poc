#!/usr/bin/env node

/**
 * Mini CRM - Database Setup & Schema
 * 
 * This file contains the SQL queries to properly set up your MySQL database
 * with the description field for leads.
 */

// ============================================
// IMPORTANT: Read Before Running
// ============================================
// 1. Make sure MySQL is running
// 2. Update the connection details in Backend/server.js if needed
// 3. Execute these SQL queries in your MySQL client or database manager
// 4. Default credentials: root / 1234 (change in production!)

// ============================================
// CREATE DATABASE (if not exists)
// ============================================
// CREATE DATABASE crm_gc;

// ============================================
// USE DATABASE
// ============================================
// USE crm_gc;

// ============================================
// CREATE LEADS TABLE (with description field)
// ============================================
// Run this if you don't have the leads table yet:

/*
CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  company VARCHAR(255),
  status ENUM('New', 'Contacted', 'Qualified', 'Closed', 'Lost') DEFAULT 'New',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
*/

// ============================================
// ALTER EXISTING TABLE (if you already have leads table)
// ============================================
// If you already have the leads table without description, run this:

/*
ALTER TABLE leads ADD COLUMN description TEXT;
*/

// ============================================
// SAMPLE DATA (Optional - for testing)
// ============================================
/*
INSERT INTO leads (name, email, phone, company, status, description) VALUES
('John Doe', 'john@example.com', '5551234567', 'Tech Corp', 'New', 'Interested in enterprise plan'),
('Jane Smith', 'jane@example.com', '5559876543', 'Innovation Inc', 'Contacted', 'Follow up next week'),
('Bob Johnson', 'bob@example.com', '5555555555', 'Global Solutions', 'Qualified', 'Ready to demo');
*/

// ============================================
// BACKUP YOUR DATABASE
// ============================================
// Before making changes, back up your database:
// mysqldump -u root -p crm_gc > backup_crm_gc.sql

console.log("📋 Database Setup Instructions:");
console.log("1. Open your MySQL client (phpMyAdmin, MySQL Workbench, or terminal)");
console.log("2. Create database: CREATE DATABASE crm_gc;");
console.log("3. Create table with the SQL above");
console.log("4. Ensure backend/server.js has correct credentials");
console.log("5. Start backend: npm start (from Backend folder)");
console.log("6. Start frontend: npm start (from frontend folder)");
