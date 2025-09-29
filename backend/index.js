require('dotenv').config();
const express = require('express');
const app = express();

const db = require('./db');
const employeeRoutes = require('./controllers/employee_controller');

// Middleware for JSON
app.use(express.json());

// Routes
app.use('/api/employee', employeeRoutes);

// Test DB Connection
db.query("SELECT 1")
  .then(() => console.log("✅ DB connected"))
  .catch(err => console.error("❌ DB connection error\n" + err));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
