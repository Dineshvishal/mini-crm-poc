# ⚡ Quick Start Guide

## 1️⃣ Database Setup (One-time)

```sql
-- Copy & paste into MySQL client

CREATE DATABASE crm_gc;
USE crm_gc;

CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  status ENUM('New', 'Contacted', 'Qualified', 'Closed', 'Lost') DEFAULT 'New',
  description TEXT
);
```

## 2️⃣ Start Backend

```bash
cd Backend
npm install
npm start
```

✓ Should see: `Server running on port 5000`

## 3️⃣ Start Frontend (new terminal)

```bash
cd frontend
npm install
npm start
```

✓ Opens: `http://localhost:3000`

## 4️⃣ Start Using!

- **Dashboard**: View lead statistics
- **Add Lead**: Create new leads with description
- **Edit Lead**: Click ✎ button to edit any lead
- **Delete Lead**: Click 🗑 button to remove lead

---

## 📋 What Works

✅ Add leads with all fields  
✅ Edit leads inline  
✅ Delete leads instantly  
✅ View leads in table  
✅ Dashboard stats update real-time  
✅ Email validation  
✅ Phone validation  
✅ Mobile responsive  
✅ Loading states  
✅ Empty states  

---

## 🆘 Issues?

| Issue | Solution |
|-------|----------|
| `Connection refused` | Start MySQL server |
| `Network error` | Start backend on port 5000 |
| `Port already in use` | Kill process or use different port |
| `Table doesn't exist` | Run CREATE TABLE query |

---

**Need help? Check SETUP_GUIDE.md for detailed documentation**
