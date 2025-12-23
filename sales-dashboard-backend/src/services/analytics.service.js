const db = require("../config/db");

exports.dashboardSummary = async () => {
  const [[row]] = await db.query(`
    SELECT
      SUM(amount) totalSales,
      COUNT(*) orders,
      SUM(CASE WHEN payment_status='pending' THEN amount ELSE 0 END) pendingPayments
    FROM sales
  `);
  return row;
};

exports.monthlySales = async () => {
  const [rows] = await db.query(`
    SELECT MONTH(created_at) month, SUM(amount) total
    FROM sales
    GROUP BY MONTH(created_at)
    ORDER BY month
  `);
  return rows;
};

exports.categorySales = async () => {
  const [rows] = await db.query(`
    SELECT category, SUM(amount) total
    FROM sales
    GROUP BY category
  `);
  return rows;
};
