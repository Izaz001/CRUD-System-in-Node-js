const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all employees
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new employee
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, position, salary } = req.body;
    const sql = "INSERT INTO employees (name, email, phone, position, salary) VALUES (?, ?, ?, ?, ?)";
    const [result] = await db.query(sql, [name, email, phone, position, salary]);
    res.status(201).json({ id: result.insertId, name, email, phone, position, salary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update employee by ID
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, position, salary } = req.body;

    const sql = `
      UPDATE employees 
      SET name = ?, email = ?, phone = ?, position = ?, salary = ?
      WHERE id = ?
    `;

    const [result] = await db.query(sql, [name, email, phone, position, salary, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee updated successfully", id, name, email, phone, position, salary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete employee by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const sql = "DELETE FROM employees WHERE id = ?";
    const [result] = await db.query(sql, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully", id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



module.exports = router;
