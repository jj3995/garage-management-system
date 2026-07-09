// routes/invoiceRoutes.js
const express = require("express");
const router = express.Router();
const {
  getInvoices,
  getInvoice,
  createInvoice,
  updateInvoice,
  updateInvoiceStatus,
  deleteInvoice,
} = require("../controllers/invoiceController");
const { protect } = require("../middleware/auth");

router.use((req, res, next) => {
  console.log(`📡 Invoice route: ${req.method} ${req.url}`);
  next();
});

router.route("/").get(protect, getInvoices).post(protect, createInvoice);

router
  .route("/:id")
  .get(protect, getInvoice)
  .put(protect, updateInvoice)
  .delete(protect, deleteInvoice);

router.patch("/:id/status", protect, updateInvoiceStatus);

module.exports = router;
