// controllers/dashboardController.js
const {
  Customer,
  Vehicle,
  Appointment,
  Inventory,
  Invoice,
  Service,
} = require("../models");
const { Op } = require("sequelize");

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  console.log("📊 Getting dashboard stats...");
  try {
    const today = new Date().toISOString().split("T")[0];
    const monthStart = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1,
    );

    const [
      totalCustomers,
      totalVehicles,
      todayAppointments,
      totalServices,
      totalInventory,
    ] = await Promise.all([
      Customer.count(),
      Vehicle.count(),
      Appointment.count({ where: { appointment_date: today } }),
      Service.count({ where: { is_active: true } }),
      Inventory.count(),
    ]);

    // Get monthly revenue
    const monthlyInvoices = await Invoice.findAll({
      where: {
        created_at: { [Op.gte]: monthStart },
        status: "paid",
      },
    });

    const monthlyRevenue = monthlyInvoices.reduce(
      (sum, inv) => sum + parseFloat(inv.total || 0),
      0,
    );

    // Get low stock items
    const lowStockItems = await Inventory.findAll({
      where: { quantity: { [Op.lt]: 5 } },
      limit: 5,
    });

    // Get recent appointments
    const recentAppointments = await Appointment.findAll({
      limit: 5,
      order: [["created_at", "DESC"]],
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        { model: Vehicle, attributes: ["id", "make", "model"] },
      ],
    });

    res.json({
      success: true,
      data: {
        stats: {
          totalCustomers,
          totalVehicles,
          todayAppointments,
          totalServices,
          totalInventory,
          monthlyRevenue,
        },
        lowStockItems,
        recentAppointments,
      },
    });
  } catch (error) {
    console.error("❌ Get dashboard stats error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getDashboardStats };
