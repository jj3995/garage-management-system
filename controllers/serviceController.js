// controllers/serviceController.js
const { Service } = require("../models");

// Get all services
const getServices = async (req, res) => {
  console.log("📋 Getting all services...");
  try {
    const services = await Service.findAll({
      order: [["created_at", "DESC"]],
    });
    res.json({ success: true, count: services.length, data: services });
  } catch (error) {
    console.error("❌ Get services error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get single service
const getService = async (req, res) => {
  console.log(`📋 Getting service ${req.params.id}...`);
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  } catch (error) {
    console.error("❌ Get service error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Create service
const createService = async (req, res) => {
  console.log("📝 Creating service with data:", req.body);
  try {
    const {
      name,
      description,
      base_price,
      estimated_hours,
      service_type,
      category,
    } = req.body;

    // Validate
    if (!name || !base_price) {
      return res.status(400).json({
        success: false,
        message: "Name and base price are required",
      });
    }

    const service = await Service.create({
      name: name,
      description: description || null,
      base_price: parseFloat(base_price),
      estimated_hours: estimated_hours ? parseFloat(estimated_hours) : null,
      service_type: service_type || null,
      category: category || null,
      is_active: true,
    });

    console.log("✅ Service created:", service.id);
    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    console.error("❌ Create service error:", error);
    console.error("❌ Error stack:", error.stack);
    res.status(500).json({
      success: false,
      message: "Server error creating service",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Update service
const updateService = async (req, res) => {
  console.log(`📝 Updating service ${req.params.id}:`, req.body);
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }
    await service.update(req.body);
    res.json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    console.error("❌ Update service error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error updating service" });
  }
};

// Delete service
const deleteService = async (req, res) => {
  console.log(`🗑️ Deleting service ${req.params.id}...`);
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }
    await service.destroy();
    res.json({ success: true, message: "Service deleted successfully" });
  } catch (error) {
    console.error("❌ Delete service error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error deleting service" });
  }
};

module.exports = {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
};
