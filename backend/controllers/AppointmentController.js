const Appointment = require("../models/Appointments");
const Service = require("../models/Services");

const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      user: req.user.userId
    })
      .populate("user", "-password")
      .populate("services");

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
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      user: req.user.userId,
    })
      .populate("user", "-password")
      .populate("services");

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
    const { services, date, time, notes } = req.body;

    // 1. Validate required fields
    if (
      !Array.isArray(services) ||
      services.length === 0 ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        message: "At least one service, date and time are required",
      });
    }

    // 2. Prevent duplicate service IDs
    if (new Set(services).size !== services.length) {
      return res.status(400).json({
        message: "Duplicate services are not allowed",
      });
    }

    // 3. Find and validate all services
    const existingServices = await Service.find({
      _id: { $in: services },
      isActive: true,
    });

    if (
      existingServices.length !== services.length
    ) {
      return res.status(400).json({
        message: "One or more services are invalid or inactive",
      });
    }

    // 4. Calculate combined duration in minutes
    const totalDuration = existingServices.reduce(
      (total, service) => total + service.duration,
      0
    );

    // 5. Convert appointment time to minutes
    const [hours, minutes] = time.split(":").map(Number);
    const startMinutes = hours * 60 + minutes;
    const endMinutes = startMinutes + totalDuration;

    // 6. Find appointments on the same date
    const appointments = await Appointment.find({
      date,
      status: { $nin: ["cancelled"] },
    }).populate("services");

    // 7. Check whether the beautician is already busy
    const overlaps = appointments.some((appointment) => {
      const [existingHours, existingMinutes] =
        appointment.time.split(":").map(Number);

      const existingStart =
        existingHours * 60 + existingMinutes;

      const existingDuration = appointment.services.reduce(
        (total, service) => total + service.duration,
        0
      );

      const existingEnd = existingStart + existingDuration;

      return (
        startMinutes < existingEnd &&
        endMinutes > existingStart
      );
    });

    if (overlaps) {
      return res.status(400).json({
        message: "This time overlaps with an existing appointment",
      });
    }

    // 8. Save the appointment
    const appointment = await Appointment.create({
      user: req.user.userId,
      services,
      date,
      time,
      notes,
    });

    return res.status(201).json({
      message: "Appointment created successfully",
      appointment,
      totalDuration,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create appointment",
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

const updateAppointmentByAdmin = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    const { status } = req.body;

    if (!["confirmed", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status",
      });
    }

    appointment.status = status;

    await appointment.save();

    res.status(200).json({
      message: "Appointment status updated successfully",
      appointment,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update appointment",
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
  updateAppointmentByAdmin,
  deleteAppointment,
};