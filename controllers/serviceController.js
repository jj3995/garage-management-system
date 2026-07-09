// controllers/serviceController.js
const { Service } = require("../models");

const getServices = async (req, res) => {
  try {
    const services = await Service.findAll({ order: [["created_at", "DESC"]] });
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createService = async (req, res) => {
  console.log("📝 Creating service:", req.body);
  try {
    const {
      name,
      description,
      base_price,
      estimated_hours,
      service_type,
      category,
    } = req.body;

    if (!name || !base_price) {
      return res.status(400).json({
        success: false,
        message: "Name and base price are required",
      });
    }

    const service = await Service.create({
      name,
      description: description || null,
      base_price: parseFloat(base_price),
      estimated_hours: estimated_hours ? parseFloat(estimated_hours) : null,
      service_type: service_type || null,
      category: category || null,
    });

    res
      .status(201)
      .json({ success: true, message: "Service created", data: service });
  } catch (error) {
    console.error("❌ Create service error:", error);
    res
      .status(500)
      .json({ success: false, message: error.message || "Server error" });
  }
};

const updateService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    await service.update(req.body);
    res.json({ success: true, message: "Service updated", data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    await service.destroy();
    res.json({ success: true, message: "Service deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
};
