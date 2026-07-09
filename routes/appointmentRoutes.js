const express = require("express");
const router = express.Router();
const {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
} = require("../controllers/appointmentController");
const { protect } = require("../middleware/auth");

router
  .route("/")
  .get(protect, getAppointments)
  .post(protect, createAppointment);

router
  .route("/:id")
  .get(protect, getAppointment)
  .put(protect, updateAppointment)
  .delete(protect, deleteAppointment);

router.patch("/:id/status", protect, updateAppointmentStatus);

module.exports = router;
