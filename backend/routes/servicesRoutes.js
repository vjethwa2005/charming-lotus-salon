const express = require("express");
const router = express.Router();

const {
  getAllServices,
  getOneService,
  createService,
  updateService,
  deleteService,
} = require("../controllers/servicesController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddlware");

router.get("/", getAllServices);
router.get("/:id", getOneService);
router.post("/", authMiddleware,adminMiddleware,createService);
router.patch("/:id", authMiddleware,adminMiddleware,updateService);
router.delete("/:id",authMiddleware,adminMiddleware, deleteService);

module.exports = router;
