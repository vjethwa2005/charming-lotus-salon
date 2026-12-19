require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./db");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173",
    "https://charming-lotus-salon.vercel.app"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

const serviceRoutes = require("./routes/servicesRoutes");
const userRoutes = require("./routes/userRoutes");
const appointmentsRoutes = require("./routes/appointmentsRoutes");

app.use("/api/services", serviceRoutes);
app.use("/api/user", userRoutes);
app.use("/api/appointments", appointmentsRoutes);

const PORT = 5000;

app.get("/", async (req, res) => {
  res.json({
    message: "Love from backdoor",
  });
});

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
});