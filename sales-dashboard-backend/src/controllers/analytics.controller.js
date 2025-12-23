const analytics = require("../services/analytics.service");
const redis = require("../config/redis");

exports.getDashboardSummary = async (req, res) => {
  const cached = await redis.get("dashboard_summary");
  if (cached) return res.json({ data: JSON.parse(cached) });

  const data = await analytics.dashboardSummary();
  await redis.set("dashboard_summary", JSON.stringify(data), { EX: 60 });

  res.json({ data });
};

exports.getMonthlySales = async (req, res) => {
  const cached = await redis.get("monthly_sales");
  if (cached) return res.json({ data: JSON.parse(cached) });

  const data = await analytics.monthlySales();
  await redis.set("monthly_sales", JSON.stringify(data), { EX: 60 });

  res.json({ data });
};

exports.getCategorySales = async (req, res) => {
  const cached = await redis.get("category_sales");
  if (cached) return res.json({ data: JSON.parse(cached) });

  const data = await analytics.categorySales();
  await redis.set("category_sales", JSON.stringify(data), { EX: 60 });

  res.json({ data });
};
