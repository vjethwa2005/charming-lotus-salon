require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());
const serviceRoutes = require("./routes/servicesRoutes");
app.use("/api/services", serviceRoutes);

const PORT = 5000;

app.get("/", async (req,res)=>{
  res.json({
    message: "Love from backdoor"
  })
})

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} =>`);
  });
});