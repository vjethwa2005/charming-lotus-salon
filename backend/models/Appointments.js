const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema(
  {
    user:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    },
      services: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true
    }
  ],
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum:["pending","confirmed","completed","cancelled"],
      default:"pending",
    },
    paymentStatus:{
      type:String,
      enum:["pending","paid","failed"],
      default:"pending",
    },
    notes:{
      type:String,
    }
  },
  {
    timestamps: true,
  }
);

const Appointment = mongoose.model("Appointment", AppointmentSchema);

module.exports = Appointment;
