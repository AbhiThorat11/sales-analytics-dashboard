const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const controller = require("../controllers/analytics.controller");

router.get("/summary", auth, controller.getDashboardSummary);
router.get("/monthly", auth, controller.getMonthlySales);
router.get("/category", auth, controller.getCategorySales);

module.exports = router;
