
const Appointment = require("../models/Appointments");
const Service = require("../models/Services");

// --------------------------------------
// LOTUS BUSINESS HOURS
// --------------------------------------

const OPENING_TIME = 9 * 60;  // 9:00 AM
const CLOSING_TIME = 18 * 60; // 6:00 PM
const SLOT_INTERVAL = 30;

// --------------------------------------
// HELPER FUNCTIONS
// --------------------------------------

// Get current date and time in India
const getCurrentLotusDateTime = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type).value;

  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
};

// Validate YYYY-MM-DD and ensure it is a real date
const isValidDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
};

// Convert HH:mm into minutes after midnight
const convertTimeToMinutes = (time) => {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return null;
  }

  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
};

// Calculate total duration of selected services
const calculateDuration = (services) => {
  return services.reduce(
    (total, service) => total + service.duration,
    0
  );
};

// Check whether an appointment overlaps with another appointment
const hasAppointmentConflict = async (
  date,
  startMinutes,
  endMinutes,
  excludeAppointmentId = null
) => {
  const filter = {
    date,
    status: { $ne: "cancelled" },
  };

  if (excludeAppointmentId) {
    filter._id = { $ne: excludeAppointmentId };
  }

  const appointments = await Appointment.find(filter).populate("services");

  return appointments.some((appointment) => {
    const existingStart = convertTimeToMinutes(appointment.time);

    if (existingStart === null) {
      return true;
    }

    const existingDuration = calculateDuration(appointment.services);
    const existingEnd = existingStart + existingDuration;

    return (
      startMinutes < existingEnd &&
      endMinutes > existingStart
    );
  });
};

// --------------------------------------
// GET ALL APPOINTMENTS
// --------------------------------------

const getAllAppointments = async (req, res) => {
  try {
    const filter =
      req.user.role === "admin"
        ? {}
        : { user: req.user.userId };

    const appointments = await Appointment.find(filter)
      .sort({ _id: -1 })
      .populate("user", "-password")
      .populate("services");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch appointments",
      error: error.message,
    });
  }
};

// --------------------------------------
// GET ONE APPOINTMENT
// --------------------------------------

const getOneAppointment = async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
    };

    if (req.user.role !== "admin") {
      filter.user = req.user.userId;
    }

    const appointment = await Appointment.findOne(filter)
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
      message: "Failed to fetch appointment",
      error: error.message,
    });
  }
};

// --------------------------------------
// GET AVAILABLE TIME SLOTS
// --------------------------------------

const getAvailableSlots = async (req, res) => {
  try {
    const { date, services } = req.query;

    if (!date || !services) {
      return res.status(400).json({
        message: "Date and services are required",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    const serviceIds = services.split(",");

    if (
      serviceIds.length === 0 ||
      serviceIds.some((id) => !/^[a-f\d]{24}$/i.test(id)) ||
      new Set(serviceIds).size !== serviceIds.length
    ) {
      return res.status(400).json({
        message: "Invalid or duplicate services",
      });
    }

    // Find selected active services
    const selectedServices = await Service.find({
      _id: { $in: serviceIds },
      isActive: true,
    });

    if (selectedServices.length !== serviceIds.length) {
      return res.status(400).json({
        message: "One or more services are invalid or inactive",
      });
    }

    // Calculate combined service duration
    const totalDuration = calculateDuration(selectedServices);

    if (
      !Number.isFinite(totalDuration) ||
      totalDuration <= 0
    ) {
      return res.status(400).json({
        message: "Invalid service duration",
      });
    }

    const current = getCurrentLotusDateTime();

    // Past dates have no availability
    if (date < current.date) {
      return res.status(200).json({
        availableSlots: [],
        totalDuration,
      });
    }

    // Fetch existing appointments for the selected date
    const appointments = await Appointment.find({
      date,
      status: { $ne: "cancelled" },
    }).populate("services");

    // Convert existing appointments into time ranges
    const bookedTimes = appointments.map((appointment) => {
      const start = convertTimeToMinutes(appointment.time);

      if (start === null) {
        return {
          start: 0,
          end: CLOSING_TIME,
        };
      }

      const duration = calculateDuration(appointment.services);

      return {
        start,
        end: start + duration,
      };
    });

    const availableSlots = [];

    // Generate slots every 30 minutes
    for (
      let start = OPENING_TIME;
      start + totalDuration <= CLOSING_TIME;
      start += SLOT_INTERVAL
    ) {
      const end = start + totalDuration;

      const isBooked = bookedTimes.some((booking) => {
        return start < booking.end && end > booking.start;
      });

      // Remove past times when booking for today
      const isPastTime =
        date === current.date && start <= current.minutes;

      if (!isBooked && !isPastTime) {
        const hours = Math.floor(start / 60);
        const minutes = start % 60;

        const formattedTime =
          `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

        availableSlots.push(formattedTime);
      }
    }

    res.status(200).json({
      availableSlots,
      totalDuration,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch available slots",
      error: error.message,
    });
  }
};

// --------------------------------------
// CREATE APPOINTMENT
// --------------------------------------

const createAppointment = async (req, res) => {
  try {
    const { services, date, time, notes } = req.body;

    // Validate required fields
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

    // Validate date
    if (!isValidDate(date)) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    // Prevent past dates
    const current = getCurrentLotusDateTime();

    if (date < current.date) {
      return res.status(400).json({
        message: "You cannot book an appointment in the past",
      });
    }

    // Validate time format
    const startMinutes = convertTimeToMinutes(time);

    if (startMinutes === null) {
      return res.status(400).json({
        message: "Invalid appointment time",
      });
    }

    // Prevent duplicate service IDs
    if (
      services.some((id) => !/^[a-f\d]{24}$/i.test(id)) ||
      new Set(services).size !== services.length
    ) {
      return res.status(400).json({
        message: "Invalid or duplicate services",
      });
    }

    // Find and validate active services
    const existingServices = await Service.find({
      _id: { $in: services },
      isActive: true,
    });

    if (existingServices.length !== services.length) {
      return res.status(400).json({
        message: "One or more services are invalid or inactive",
      });
    }

    // Calculate combined duration
    const totalDuration = calculateDuration(existingServices);

    if (
      !Number.isFinite(totalDuration) ||
      totalDuration <= 0
    ) {
      return res.status(400).json({
        message: "Invalid service duration",
      });
    }

    const endMinutes = startMinutes + totalDuration;

    // Check working hours and 30-minute intervals
    if (
      startMinutes < OPENING_TIME ||
      startMinutes % SLOT_INTERVAL !== 0 ||
      endMinutes > CLOSING_TIME
    ) {
      return res.status(400).json({
        message: "Appointment must be within working hours (9 AM - 6 PM)",
      });
    }

    // Prevent past times today
    if (
      date === current.date &&
      startMinutes <= current.minutes
    ) {
      return res.status(400).json({
        message: "Please select a future appointment time",
      });
    }

    // Recheck availability before saving
    const isBooked = await hasAppointmentConflict(
      date,
      startMinutes,
      endMinutes
    );

    if (isBooked) {
      return res.status(400).json({
        message: "This time is no longer available. Please select another time",
      });
    }

    // Save appointment
    const appointment = await Appointment.create({
      user: req.user.userId,
      services,
      date,
      time,
      notes,
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
      totalDuration,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create appointment",
      error: error.message,
    });
  }
};

// --------------------------------------
// UPDATE APPOINTMENT
// --------------------------------------

const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    // Customers can only modify their own appointments
    if (appointment.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You can only modify your own appointment",
      });
    }

    if (appointment.paymentStatus === "paid") {
      return res.status(400).json({
        message: "Appointment cannot be modified after payment",
      });
    }

    const { date, time, notes, status } = req.body;

    // Customers can cancel their appointments
    if (status === "cancelled") {
      appointment.status = "cancelled";
    }

    // Allow date/time changes only after checking availability
    if (date !== undefined || time !== undefined) {
      const newDate = date !== undefined ? date : appointment.date;
      const newTime = time !== undefined ? time : appointment.time;

      if (!isValidDate(newDate)) {
        return res.status(400).json({
          message: "Invalid appointment date",
        });
      }

      const current = getCurrentLotusDateTime();

      if (newDate < current.date) {
        return res.status(400).json({
          message: "You cannot select a past date",
        });
      }

      const startMinutes = convertTimeToMinutes(newTime);

      if (startMinutes === null) {
        return res.status(400).json({
          message: "Invalid appointment time",
        });
      }

      const existingServices = await Service.find({
        _id: { $in: appointment.services },
        isActive: true,
      });

      if (existingServices.length !== appointment.services.length) {
        return res.status(400).json({
          message: "One or more appointment services are no longer active",
        });
      }

      const totalDuration = calculateDuration(existingServices);
      const endMinutes = startMinutes + totalDuration;

      if (
        startMinutes < OPENING_TIME ||
        startMinutes % SLOT_INTERVAL !== 0 ||
        endMinutes > CLOSING_TIME
      ) {
        return res.status(400).json({
          message: "Appointment must be within working hours (9 AM - 6 PM)",
        });
      }

      if (
        newDate === current.date &&
        startMinutes <= current.minutes
      ) {
        return res.status(400).json({
          message: "Please select a future appointment time",
        });
      }

      if (appointment.status !== "cancelled") {
        const isBooked = await hasAppointmentConflict(
          newDate,
          startMinutes,
          endMinutes,
          appointment._id
        );

        if (isBooked) {
          return res.status(400).json({
            message: "This time is no longer available",
          });
        }
      }

      appointment.date = newDate;
      appointment.time = newTime;
    }

    if (notes !== undefined) {
      appointment.notes = notes;
    }

    await appointment.save();

    res.status(200).json({
      message: "Appointment updated successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update appointment",
      error: error.message,
    });
  }
};

// --------------------------------------
// UPDATE APPOINTMENT STATUS (ADMIN)
// --------------------------------------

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

// --------------------------------------
// DELETE APPOINTMENT (ADMIN)
// --------------------------------------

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
      message: "Failed to delete appointment",
      error: error.message,
    });
  }
};

// --------------------------------------
// EXPORT CONTROLLERS
// --------------------------------------

module.exports = {
  getAllAppointments,
  getOneAppointment,
  getAvailableSlots,
  createAppointment,
  updateAppointment,
  updateAppointmentByAdmin,
  deleteAppointment,
};
