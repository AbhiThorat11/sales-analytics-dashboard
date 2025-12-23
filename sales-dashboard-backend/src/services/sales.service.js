const db = require("../config/db");

exports.createSale = async (sale) => {
  const { amount, category, payment_status, created_at } = sale;

  await db.query(
    `INSERT INTO sales (amount, category, payment_status, created_at)
     VALUES (?, ?, ?, ?)`,
    [amount, category, payment_status, created_at]
  );
};

exports.getRecentSales = async () => {
  const [rows] = await db.query(
    `SELECT category, amount, payment_status
     FROM sales
     ORDER BY created_at DESC
     LIMIT 5`
  );
  return rows;
};

exports.getFilteredSales = async (filters) => {
  let sql = `SELECT * FROM sales WHERE 1=1`;
  const params = [];

  if (filters.category) {
    sql += ` AND category = ?`;
    params.push(filters.category);
  }

  if (filters.payment_status) {
    sql += ` AND payment_status = ?`;
    params.push(filters.payment_status);
  }

  if (filters.from && filters.to) {
    sql += ` AND created_at BETWEEN ? AND ?`;
    params.push(filters.from, filters.to);
  }

  if (filters.minAmount) {
    sql += ` AND amount >= ?`;
    params.push(filters.minAmount);
  }

  if (filters.maxAmount) {
    sql += ` AND amount <= ?`;
    params.push(filters.maxAmount);
  }

  sql += ` ORDER BY created_at DESC`;

  const [rows] = await db.query(sql, params);
  return rows;
};