const pool = require("../config/database");

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isBlank(value) {
  return typeof value !== "string" || value.trim() === "";
}

async function getCategories(req, res) {
  try {
    const result = await pool.query(`SELECT id, name, description, is_active, created_at FROM categories ORDER BY id DESC`);
    return res.status(200).json({ success: true, count: result.rows.length, data: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to retrieve categories" });
  }
}

async function getCategoryById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid category ID" });

  try {
    const result = await pool.query("SELECT * FROM categories WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Category not found" });
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to retrieve category" });
  }
}

async function createCategory(req, res) {
  const { name, description } = req.body || {};
  if (isBlank(name)) return res.status(400).json({ success: false, message: "Category name is required" });

  try {
    const result = await pool.query(`
      INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *
    `, [name.trim(), description?.trim() || null]);
    return res.status(201).json({ success: true, message: "Category created successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") return res.status(409).json({ success: false, message: "Category name already exists" });
    return res.status(500).json({ success: false, message: "Failed to create category" });
  }
}

async function updateCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid category ID" });

  const { name, description, is_active } = req.body || {};
  if (isBlank(name) || is_active === undefined) {
    return res.status(400).json({ success: false, message: "name and is_active are required" });
  }
  if (typeof is_active !== "boolean") return res.status(400).json({ success: false, message: "is_active must be boolean" });

  try {
    const result = await pool.query(`
      UPDATE categories SET name = $1, description = $2, is_active = $3
      WHERE id = $4 RETURNING *
    `, [name.trim(), description?.trim() || null, is_active, id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Category not found" });
    return res.status(200).json({ success: true, message: "Category updated successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") return res.status(409).json({ success: false, message: "Category name already exists" });
    return res.status(500).json({ success: false, message: "Failed to update category" });
  }
}

async function deleteCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid category ID" });

  try {
    const result = await pool.query("DELETE FROM categories WHERE id = $1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Category not found" });
    return res.status(200).json({ success: true, message: "Category deleted successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23503") return res.status(409).json({ success: false, message: "Category cannot be deleted because products reference it" });
    return res.status(500).json({ success: false, message: "Failed to delete category" });
  }
}

module.exports = { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
