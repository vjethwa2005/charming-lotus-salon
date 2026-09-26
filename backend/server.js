const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.json({
    message: "Lotus Beauty Parlour API is running 🌸",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});