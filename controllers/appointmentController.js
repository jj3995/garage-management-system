// controllers/appointmentController.js
const { Appointment, Customer, Vehicle, Service } = require("../models");

const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        { model: Vehicle, attributes: ["id", "make", "model"] },
        { model: Service, attributes: ["id", "name"] },
      ],
      order: [["appointment_date", "DESC"]],
    });
    res.json({ success: true, data: appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id, {
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        { model: Vehicle, attributes: ["id", "make", "model"] },
        { model: Service, attributes: ["id", "name"] },
      ],
    });
    if (!appointment)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    res.json({ success: true, data: appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createAppointment = async (req, res) => {
  console.log("📝 Creating appointment:", req.body);
  try {
    const {
      customer_id,
      vehicle_id,
      service_id,
      appointment_date,
      appointment_time,
      status,
      notes,
    } = req.body;

    if (!customer_id || !vehicle_id || !appointment_date || !appointment_time) {
      return res.status(400).json({
        success: false,
        message: "Customer, Vehicle, Date, and Time are required",
      });
    }

    const appointment = await Appointment.create({
      customer_id: parseInt(customer_id),
      vehicle_id: parseInt(vehicle_id),
      service_id: service_id ? parseInt(service_id) : null,
      appointment_date,
      appointment_time,
      status: status || "scheduled",
      notes: notes || null,
      created_by: req.user.id,
    });

    res
      .status(201)
      .json({
        success: true,
        message: "Appointment created",
        data: appointment,
      });
  } catch (error) {
    console.error("❌ Create appointment error:", error);
    res
      .status(500)
      .json({ success: false, message: error.message || "Server error" });
  }
};

const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    await appointment.update(req.body);
    res.json({
      success: true,
      message: "Appointment updated",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    await appointment.update({ status });
    res.json({ success: true, message: "Status updated", data: appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    await appointment.destroy();
    res.json({ success: true, message: "Appointment deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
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
