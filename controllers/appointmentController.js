const { Appointment, Customer, Vehicle, Service, User } = require("../models");

const getAppointments = async (req, res) => {
  console.log("📋 Getting all appointments...");
  try {
    const appointments = await Appointment.findAll({
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        {
          model: Vehicle,
          attributes: ["id", "make", "model", "license_plate"],
        },
        { model: Service, attributes: ["id", "name"] },
      ],
      order: [["appointment_date", "DESC"]],
    });
    res.json({ success: true, count: appointments.length, data: appointments });
  } catch (error) {
    console.error("❌ Get appointments error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getAppointment = async (req, res) => {
  console.log(`📋 Getting appointment ${req.params.id}...`);
  try {
    const appointment = await Appointment.findByPk(req.params.id, {
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        {
          model: Vehicle,
          attributes: ["id", "make", "model", "license_plate"],
        },
        { model: Service, attributes: ["id", "name"] },
      ],
    });
    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    }
    res.json({ success: true, data: appointment });
  } catch (error) {
    console.error("❌ Get appointment error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createAppointment = async (req, res) => {
  console.log("📝 Creating appointment:", req.body);
  try {
    const appointmentData = { ...req.body, created_by: req.user.id };
    const appointment = await Appointment.create(appointmentData);
    console.log("✅ Appointment created:", appointment.id);
    res
      .status(201)
      .json({
        success: true,
        message: "Appointment created successfully",
        data: appointment,
      });
  } catch (error) {
    console.error("❌ Create appointment error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error creating appointment" });
  }
};

const updateAppointment = async (req, res) => {
  console.log(`📝 Updating appointment ${req.params.id}:`, req.body);
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    }
    await appointment.update(req.body);
    console.log("✅ Appointment updated:", appointment.id);
    res.json({
      success: true,
      message: "Appointment updated successfully",
      data: appointment,
    });
  } catch (error) {
    console.error("❌ Update appointment error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error updating appointment" });
  }
};

const updateAppointmentStatus = async (req, res) => {
  console.log(`📝 Updating appointment status ${req.params.id}:`, req.body);
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    }
    await appointment.update({ status });
    console.log("✅ Appointment status updated:", appointment.id);
    res.json({
      success: true,
      message: "Appointment status updated",
      data: appointment,
    });
  } catch (error) {
    console.error("❌ Update status error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error updating status" });
  }
};

const deleteAppointment = async (req, res) => {
  console.log(`🗑️ Deleting appointment ${req.params.id}...`);
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    }
    await appointment.destroy();
    console.log("✅ Appointment deleted:", req.params.id);
    res.json({ success: true, message: "Appointment deleted successfully" });
  } catch (error) {
    console.error("❌ Delete appointment error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error deleting appointment" });
  }
};

module.exports = {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
};
