const express = require("express");
const router = express.Router();

const {
  getAllAppointments,
  getOneAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/AppointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddlware");

router.get("/", authMiddleware, getAllAppointments);

router.get("/:id", authMiddleware, getOneAppointment);

router.post("/", authMiddleware, createAppointment);

router.patch("/:id",authMiddleware,adminMiddleware ,updateAppointment);

router.delete("/:id", authMiddleware, deleteAppointment);

module.exports = router;