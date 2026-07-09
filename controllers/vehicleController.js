const { Vehicle, Customer } = require("../models");
const { logger } = require("../middleware/logger");
const { Op } = require("sequelize");

const getVehicles = async (req, res) => {
  console.log("📋 Getting all vehicles...");
  try {
    const vehicles = await Vehicle.findAll({
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
      ],
      order: [["created_at", "DESC"]],
    });
    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (error) {
    console.error("❌ Get vehicles error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getVehicle = async (req, res) => {
  console.log(`📋 Getting vehicle ${req.params.id}...`);
  try {
    const vehicle = await Vehicle.findByPk(req.params.id, {
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
      ],
    });
    if (!vehicle) {
      return res
        .status(404)
        .json({ success: false, message: "Vehicle not found" });
    }
    res.json({ success: true, data: vehicle });
  } catch (error) {
    console.error("❌ Get vehicle error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createVehicle = async (req, res) => {
  console.log("📝 Creating vehicle:", req.body);
  try {
    const vehicle = await Vehicle.create(req.body);
    console.log("✅ Vehicle created:", vehicle.id);
    res
      .status(201)
      .json({
        success: true,
        message: "Vehicle created successfully",
        data: vehicle,
      });
  } catch (error) {
    console.error("❌ Create vehicle error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error creating vehicle" });
  }
};

const updateVehicle = async (req, res) => {
  console.log(`📝 Updating vehicle ${req.params.id}:`, req.body);
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) {
      return res
        .status(404)
        .json({ success: false, message: "Vehicle not found" });
    }
    await vehicle.update(req.body);
    console.log("✅ Vehicle updated:", vehicle.id);
    res.json({
      success: true,
      message: "Vehicle updated successfully",
      data: vehicle,
    });
  } catch (error) {
    console.error("❌ Update vehicle error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error updating vehicle" });
  }
};

const deleteVehicle = async (req, res) => {
  console.log(`🗑️ Deleting vehicle ${req.params.id}...`);
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) {
      return res
        .status(404)
        .json({ success: false, message: "Vehicle not found" });
    }
    await vehicle.destroy();
    console.log("✅ Vehicle deleted:", req.params.id);
    res.json({ success: true, message: "Vehicle deleted successfully" });
  } catch (error) {
    console.error("❌ Delete vehicle error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error deleting vehicle" });
  }
};

module.exports = {
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
};
