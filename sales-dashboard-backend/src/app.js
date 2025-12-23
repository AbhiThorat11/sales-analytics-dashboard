require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const salesRoutes = require("./routes/sales.routes");
const analyticsRoutes = require("./routes/analytics.routes");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get('/health', (_, res) => res.json({ status: 'OK' }));

module.exports = app;
