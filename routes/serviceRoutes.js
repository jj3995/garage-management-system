// routes/serviceRoutes.js
const express = require("express");
const router = express.Router();
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} = require("../controllers/serviceController");
const { protect } = require("../middleware/auth");

router.use((req, res, next) => {
  console.log(`📡 Service route: ${req.method} ${req.url}`);
  next();
});

router.route("/").get(protect, getServices).post(protect, createService);

router
  .route("/:id")
  .get(protect, getService)
  .put(protect, updateService)
  .delete(protect, deleteService);

module.exports = router;
