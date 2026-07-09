// controllers/inventoryController.js
const { Inventory } = require("../models");

const getInventory = async (req, res) => {
  try {
    const items = await Inventory.findAll({ order: [["created_at", "DESC"]] });
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByPk(req.params.id);
    if (!item)
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createInventoryItem = async (req, res) => {
  console.log("📝 Creating inventory item:", req.body);
  try {
    const {
      part_name,
      part_number,
      category,
      quantity,
      min_quantity,
      max_quantity,
      unit_price,
      supplier,
      location,
    } = req.body;

    if (!part_name || !part_number || !unit_price) {
      return res.status(400).json({
        success: false,
        message: "Part name, part number, and unit price are required",
      });
    }

    const item = await Inventory.create({
      part_name,
      part_number,
      category: category || null,
      quantity: parseInt(quantity) || 0,
      min_quantity: parseInt(min_quantity) || 5,
      max_quantity: parseInt(max_quantity) || 100,
      unit_price: parseFloat(unit_price),
      supplier: supplier || null,
      location: location || null,
    });

    res
      .status(201)
      .json({ success: true, message: "Item created", data: item });
  } catch (error) {
    console.error("❌ Create inventory error:", error);
    res
      .status(500)
      .json({ success: false, message: error.message || "Server error" });
  }
};

const updateInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByPk(req.params.id);
    if (!item)
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    await item.update(req.body);
    res.json({ success: true, message: "Item updated", data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByPk(req.params.id);
    if (!item)
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    await item.destroy();
    res.json({ success: true, message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
};
