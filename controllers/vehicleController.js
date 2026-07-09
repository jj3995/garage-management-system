// controllers/vehicleController.js
const { Vehicle, Customer } = require("../models");

const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.findAll({
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
      ],
      order: [["created_at", "DESC"]],
    });
    res.json({ success: true, data: vehicles });
  } catch (error) {
    console.error("❌ Get vehicles error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id, {
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
      ],
    });
    if (!vehicle)
      return res
        .status(404)
        .json({ success: false, message: "Vehicle not found" });
    res.json({ success: true, data: vehicle });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createVehicle = async (req, res) => {
  console.log("📝 Creating vehicle:", req.body);
  try {
    const {
      customer_id,
      make,
      model,
      year,
      license_plate,
      vin,
      color,
      mileage,
      engine_type,
      transmission,
    } = req.body;

    if (!customer_id || !make || !model || !year || !license_plate) {
      return res.status(400).json({
        success: false,
        message: "Customer, Make, Model, Year, and License Plate are required",
      });
    }

    const vehicle = await Vehicle.create({
      customer_id: parseInt(customer_id),
      make,
      model,
      year: parseInt(year),
      license_plate,
      vin: vin || null,
      color: color || null,
      mileage: parseInt(mileage) || 0,
      engine_type: engine_type || null,
      transmission: transmission || null,
    });

    res
      .status(201)
      .json({ success: true, message: "Vehicle created", data: vehicle });
  } catch (error) {
    console.error("❌ Create vehicle error:", error);
    res
      .status(500)
      .json({ success: false, message: error.message || "Server error" });
  }
};

const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle)
      return res
        .status(404)
        .json({ success: false, message: "Vehicle not found" });
    await vehicle.update(req.body);
    res.json({ success: true, message: "Vehicle updated", data: vehicle });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle)
      return res
        .status(404)
        .json({ success: false, message: "Vehicle not found" });
    await vehicle.destroy();
    res.json({ success: true, message: "Vehicle deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
};
