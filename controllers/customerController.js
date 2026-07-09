const { Customer, User } = require("../models");
const { logger } = require("../middleware/logger");
const { Op } = require("sequelize");

const getCustomers = async (req, res) => {
  console.log("📋 Getting all customers...");
  try {
    const customers = await Customer.findAll({
      order: [["created_at", "DESC"]],
    });
    res.json({ success: true, count: customers.length, data: customers });
  } catch (error) {
    console.error("❌ Get customers error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getCustomer = async (req, res) => {
  console.log(`📋 Getting customer ${req.params.id}...`);
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    res.json({ success: true, data: customer });
  } catch (error) {
    console.error("❌ Get customer error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createCustomer = async (req, res) => {
  console.log("📝 Creating customer:", req.body);
  try {
    const customerData = { ...req.body, created_by: req.user.id };
    const customer = await Customer.create(customerData);
    console.log("✅ Customer created:", customer.id);
    res
      .status(201)
      .json({
        success: true,
        message: "Customer created successfully",
        data: customer,
      });
  } catch (error) {
    console.error("❌ Create customer error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error creating customer" });
  }
};

const updateCustomer = async (req, res) => {
  console.log(`📝 Updating customer ${req.params.id}:`, req.body);
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    await customer.update(req.body);
    console.log("✅ Customer updated:", customer.id);
    res.json({
      success: true,
      message: "Customer updated successfully",
      data: customer,
    });
  } catch (error) {
    console.error("❌ Update customer error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error updating customer" });
  }
};

const deleteCustomer = async (req, res) => {
  console.log(`🗑️ Deleting customer ${req.params.id}...`);
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    await customer.destroy();
    console.log("✅ Customer deleted:", req.params.id);
    res.json({ success: true, message: "Customer deleted successfully" });
  } catch (error) {
    console.error("❌ Delete customer error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error deleting customer" });
  }
};

module.exports = {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
