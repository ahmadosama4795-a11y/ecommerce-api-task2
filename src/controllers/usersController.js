const pool = require("../config/database");

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isBlank(value) {
  return typeof value !== "string" || value.trim() === "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function getUsers(req, res) {
  try {
    const result = await pool.query(`
      SELECT id, full_name, email, phone, role, is_active, created_at
      FROM users ORDER BY id DESC
    `);
    return res.status(200).json({ success: true, count: result.rows.length, data: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to retrieve users" });
  }
}

async function getUserById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid user ID" });

  try {
    const result = await pool.query(`
      SELECT id, full_name, email, phone, role, is_active, created_at
      FROM users WHERE id = $1
    `, [id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to retrieve user" });
  }
}

async function createUser(req, res) {
  const { full_name, email, phone, hash_password, role = "customer" } = req.body || {};

  if (isBlank(full_name) || isBlank(email) || isBlank(hash_password)) {
    return res.status(400).json({ success: false, message: "full_name, email and hash_password are required" });
  }
  if (!isValidEmail(email.trim())) return res.status(400).json({ success: false, message: "Invalid email format" });
  if (!['customer', 'admin'].includes(role)) return res.status(400).json({ success: false, message: "role must be customer or admin" });

  try {
    const result = await pool.query(`
      INSERT INTO users (full_name, email, phone, hash_password, role)
      VALUES ($1, $2, $3, $4, $5) RETURNING id, full_name, email, phone, role, is_active, created_at
    `, [full_name.trim(), email.trim().toLowerCase(), phone?.trim() || null, hash_password, role]);

    return res.status(201).json({ success: true, message: "User created successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") return res.status(409).json({ success: false, message: "Email already exists" });
    return res.status(500).json({ success: false, message: "Failed to create user" });
  }
}

async function updateUserStatus(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid user ID" });

  const { is_active } = req.body || {};
  if (typeof is_active !== "boolean") {
    return res.status(400).json({ success: false, message: "is_active must be boolean" });
  }

  try {
    const result = await pool.query(`
      UPDATE users SET is_active = $1 WHERE id = $2
      RETURNING id, full_name, email, phone, role, is_active, created_at
    `, [is_active, id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, message: `User ${is_active ? "activated" : "deactivated"} successfully`, data: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to update user status" });
  }
}

module.exports = { getUsers, getUserById, createUser, updateUserStatus };
