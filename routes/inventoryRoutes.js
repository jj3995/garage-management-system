const express = require("express");
const router = express.Router();
const {
  getInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
} = require("../controllers/inventoryController");
const { protect } = require("../middleware/auth");

router.route("/").get(protect, getInventory).post(protect, createInventoryItem);

router
  .route("/:id")
  .get(protect, getInventoryItem)
  .put(protect, updateInventoryItem)
  .delete(protect, deleteInventoryItem);

module.exports = router;
