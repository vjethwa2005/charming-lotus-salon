const express = require("express");
const router = express.Router();

const {
  getAllAppointments,
  getOneAppointment,
  createAppointment,
  updateAppointment,
  updateAppointmentByAdmin,
  deleteAppointment,
} = require("../controllers/AppointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddlware");

router.get("/", authMiddleware, getAllAppointments);

router.get("/:id", authMiddleware, getOneAppointment);

router.post("/book", authMiddleware, createAppointment);

router.patch("/:id",authMiddleware, updateAppointment);
router.patch("/admin/:id",authMiddleware, adminMiddleware, updateAppointmentByAdmin);

router.delete("/:id", authMiddleware,adminMiddleware,deleteAppointment);

module.exports = router;