const Appointment = require("../models/Appointments");

const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
    .populate("user","-password")
    .populate("service");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Appointments",
      error: error.message,
    });
  }
};

const getOneAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
    .populate("user","-password")
    .populate("service");

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Appointment",
      error: error.message,
    });
  }
};

const createAppointment = async (req, res) => {
  try {
    const { service, date, time, notes } = req.body;

    const appointment = await Appointment.create({
      user: req.user.userId,
      service,
      date,
      time,
      notes,
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create Appointment",
      error: error.message,
    });
  }
};

const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    // 1. Appointment doesn't exist
    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    // 2. Appointment doesn't belong to logged-in user
    if (appointment.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You can only modify your own appointment",
      });
    }

    // 3. Customer cannot modify after payment
    if (appointment.paymentStatus === "paid") {
      return res.status(400).json({
        message: "Appointment cannot be modified after payment",
      });
    }

    // 4. Only allow these fields to be changed
    const { date, time, notes, status } = req.body;

    if (date !== undefined) appointment.date = date;
    if (time !== undefined) appointment.time = time;
    if (notes !== undefined) appointment.notes = notes;

    // Customer can cancel
    if (status === "cancelled") {
      appointment.status = "cancelled";
    }

    await appointment.save();

    res.status(200).json({
      message: "Appointment updated successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update Appointment",
      error: error.message,
    });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete Appointment",
      error: error.message,
    });
  }
};

module.exports = {
  getAllAppointments,
  getOneAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};
