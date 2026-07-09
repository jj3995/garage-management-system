const { Inventory } = require("../models");

const getInventory = async (req, res) => {
  console.log("📋 Getting all inventory...");
  try {
    const items = await Inventory.findAll({ order: [["created_at", "DESC"]] });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    console.error("❌ Get inventory error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getInventoryItem = async (req, res) => {
  console.log(`📋 Getting inventory item ${req.params.id}...`);
  try {
    const item = await Inventory.findByPk(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Inventory item not found" });
    }
    res.json({ success: true, data: item });
  } catch (error) {
    console.error("❌ Get inventory error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createInventoryItem = async (req, res) => {
  console.log("📝 Creating inventory item:", req.body);
  try {
    const item = await Inventory.create(req.body);
    console.log("✅ Inventory item created:", item.id);
    res
      .status(201)
      .json({
        success: true,
        message: "Inventory item created successfully",
        data: item,
      });
  } catch (error) {
    console.error("❌ Create inventory error:", error);
    res
      .status(500)
      .json({
        success: false,
        message: "Server error creating inventory item",
      });
  }
};

const updateInventoryItem = async (req, res) => {
  console.log(`📝 Updating inventory item ${req.params.id}:`, req.body);
  try {
    const item = await Inventory.findByPk(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Inventory item not found" });
    }
    await item.update(req.body);
    console.log("✅ Inventory item updated:", item.id);
    res.json({
      success: true,
      message: "Inventory item updated successfully",
      data: item,
    });
  } catch (error) {
    console.error("❌ Update inventory error:", error);
    res
      .status(500)
      .json({
        success: false,
        message: "Server error updating inventory item",
      });
  }
};

const deleteInventoryItem = async (req, res) => {
  console.log(`🗑️ Deleting inventory item ${req.params.id}...`);
  try {
    const item = await Inventory.findByPk(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Inventory item not found" });
    }
    await item.destroy();
    console.log("✅ Inventory item deleted:", req.params.id);
    res.json({ success: true, message: "Inventory item deleted successfully" });
  } catch (error) {
    console.error("❌ Delete inventory error:", error);
    res
      .status(500)
      .json({
        success: false,
        message: "Server error deleting inventory item",
      });
  }
};

module.exports = {
  getInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
};
