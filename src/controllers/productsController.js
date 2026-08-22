const pool = require("../config/database");

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isBlank(value) {
  return typeof value !== "string" || value.trim() === "";
}

async function getProducts(req, res) {
  try {
    const result = await pool.query(`
      SELECT id, category_id, name, description, price, stock_quantity, sku, is_active, created_at, updated_at
      FROM products
      ORDER BY id DESC
    `);

    return res.status(200).json({ success: true, count: result.rows.length, data: result.rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to retrieve products" });
  }
}

async function getProductById(req, res) {
  const productId = parseId(req.params.id);
  if (!productId) return res.status(400).json({ success: false, message: "Invalid product ID" });

  try {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [productId]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Product not found" });
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to retrieve product" });
  }
}

async function createProduct(req, res) {
  const { category_id, name, description, price, stock_quantity = 0, sku } = req.body || {};

  if (!category_id || isBlank(name) || price === undefined || isBlank(sku)) {
    return res.status(400).json({ success: false, message: "category_id, name, price and sku are required" });
  }

  const categoryId = Number(category_id);
  const numericPrice = Number(price);
  const numericStock = Number(stock_quantity);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return res.status(400).json({ success: false, message: "category_id must be a positive integer" });
  }
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ success: false, message: "Price must be positive" });
  }
  if (!Number.isInteger(numericStock) || numericStock < 0) {
    return res.status(400).json({ success: false, message: "Stock cannot be negative and must be an integer" });
  }

  try {
    const category = await pool.query("SELECT id FROM categories WHERE id = $1", [categoryId]);
    if (category.rows.length === 0) {
      return res.status(400).json({ success: false, message: "Category not found" });
    }

    const result = await pool.query(`
      INSERT INTO products (category_id, name, description, price, stock_quantity, sku)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `, [categoryId, name.trim(), description?.trim() || null, numericPrice, numericStock, sku.trim()]);

    return res.status(201).json({ success: true, message: "Product created successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({ success: false, message: "SKU already exists" });
    }
    return res.status(500).json({ success: false, message: "Failed to create product" });
  }
}

async function updateProduct(req, res) {
  const productId = parseId(req.params.id);
  if (!productId) return res.status(400).json({ success: false, message: "Invalid product ID" });

  const { category_id, name, description, price, stock_quantity, sku, is_active } = req.body || {};
  if (!category_id || isBlank(name) || price === undefined || stock_quantity === undefined || isBlank(sku) || is_active === undefined) {
    return res.status(400).json({
      success: false,
      message: "category_id, name, price, stock_quantity, sku and is_active are required"
    });
  }

  const categoryId = Number(category_id);
  const numericPrice = Number(price);
  const numericStock = Number(stock_quantity);

  if (!Number.isInteger(categoryId) || categoryId <= 0) return res.status(400).json({ success: false, message: "category_id must be a positive integer" });
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) return res.status(400).json({ success: false, message: "Price must be positive" });
  if (!Number.isInteger(numericStock) || numericStock < 0) return res.status(400).json({ success: false, message: "Stock cannot be negative and must be an integer" });
  if (typeof is_active !== "boolean") return res.status(400).json({ success: false, message: "is_active must be boolean" });

  try {
    const category = await pool.query("SELECT id FROM categories WHERE id = $1", [categoryId]);
    if (category.rows.length === 0) return res.status(400).json({ success: false, message: "Category not found" });

    const result = await pool.query(`
      UPDATE products
      SET category_id = $1, name = $2, description = $3, price = $4,
          stock_quantity = $5, sku = $6, is_active = $7, updated_at = NOW()
      WHERE id = $8
      RETURNING *
    `, [categoryId, name.trim(), description?.trim() || null, numericPrice, numericStock, sku.trim(), is_active, productId]);

    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Product not found" });
    return res.status(200).json({ success: true, message: "Product updated successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23505") return res.status(409).json({ success: false, message: "SKU already exists" });
    return res.status(500).json({ success: false, message: "Failed to update product" });
  }
}

async function deactivateProduct(req, res) {
  const productId = parseId(req.params.id);
  if (!productId) return res.status(400).json({ success: false, message: "Invalid product ID" });

  try {
    const result = await pool.query(`
      UPDATE products SET is_active = false, updated_at = NOW()
      WHERE id = $1 RETURNING *
    `, [productId]);

    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Product not found" });
    return res.status(200).json({ success: true, message: "Product deactivated successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to deactivate product" });
  }
}

async function deleteProduct(req, res) {
  const productId = parseId(req.params.id);
  if (!productId) return res.status(400).json({ success: false, message: "Invalid product ID" });

  try {
    const result = await pool.query("DELETE FROM products WHERE id = $1 RETURNING *", [productId]);
    if (result.rows.length === 0) return res.status(404).json({ success: false, message: "Product not found" });
    return res.status(200).json({ success: true, message: "Product deleted successfully", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "23503") {
      return res.status(409).json({ success: false, message: "Product cannot be deleted because it is referenced by existing orders; deactivate it instead" });
    }
    return res.status(500).json({ success: false, message: "Failed to delete product" });
  }
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deactivateProduct, deleteProduct };
