const salesService = require("../services/sales.service");
const redis = require("../config/redis");
const { Parser } = require("json2csv");

exports.addSale = async (req, res) => {
  await salesService.createSale(req.body);

  await redis.del("dashboard_summary");
  await redis.del("monthly_sales");
  await redis.del("category_sales");

  res.status(201).json({ message: "Sale added" });
};

exports.getRecentSales = async (req, res) => {
  const data = await salesService.getRecentSales();
  res.json({ data });
};

exports.getSales = async (req, res) => {
  try {
    const sales = await salesService.getFilteredSales(req.query);
    res.json({ success: true, data: sales });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch sales" });
  }
};

exports.exportSalesCSV = async (req, res) => {
  try {
    // ✅ REUSE SAME FILTER LOGIC
    const sales = await salesService.getFilteredSales(req.query);

    if (!sales || sales.length === 0) {
      return res.status(200).send("No data available");
    }

    const fields = [
      { label: "Category", value: "category" },
      { label: "Amount", value: "amount" },
      { label: "Status", value: "payment_status" },
      { label: "Date", value: "created_at" }
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(sales);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      "inline; filename=sales-report.csv"
    );

    return res.status(200).send(csv);
  } catch (err) {
    console.error("CSV EXPORT ERROR:", err);
    res.status(500).json({ success: false, message: "CSV export failed" });
  }
};
