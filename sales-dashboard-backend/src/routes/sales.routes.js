const router = require("express").Router();
const { body, query } = require("express-validator");
const auth = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const controller = require("../controllers/sales.controller");

/**
 * ADD SALE
 */
router.post(
  "/",
  auth,
  [
    body("amount").isFloat({ gt: 0 }).withMessage("Amount must be > 0"),
    body("category").notEmpty().withMessage("Category required"),
    body("payment_status")
      .isIn(["paid", "pending"])
      .withMessage("Payment status must be paid or pending"),
    body("created_at")
      .isISO8601()
      .withMessage("Date must be YYYY-MM-DD")
  ],
  validate,
  controller.addSale
);

/**
 * GET SALES (ADVANCED FILTERS)
 * /api/sales?category=&payment_status=&from=&to=&minAmount=&maxAmount=
 */
router.get(
  "/",
  auth,
  [
    query("from").optional().isISO8601(),
    query("to").optional().isISO8601(),
    query("minAmount").optional().isFloat({ gt: 0 }),
    query("maxAmount").optional().isFloat({ gt: 0 })
  ],
  validate,
  controller.getSales
);

/**
 * RECENT SALES
 */
router.get("/recent", auth, controller.getRecentSales);

/**
 * EXPORT CSV
 */
router.get("/export", auth, controller.exportSalesCSV);

module.exports = router;
