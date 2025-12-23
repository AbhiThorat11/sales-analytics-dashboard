const pool = require('../config/db');

exports.summary = async () => {
  const [[sales]] = await pool.query(`SELECT SUM(amount) total FROM sales`);
  const [[orders]] = await pool.query(`SELECT COUNT(*) count FROM sales`);
  const [[pending]] = await pool.query(
    `SELECT SUM(amount) total FROM sales WHERE payment_status='pending'`
  );

  return {
    totalSales: sales.total || 0,
    orders: orders.count,
    pendingPayments: pending.total || 0
  };
};
