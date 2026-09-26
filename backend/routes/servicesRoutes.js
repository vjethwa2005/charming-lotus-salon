const express = require("express");
const router = express.Router();

const {
  getAllServices,
  getOneService,
  createService,
  updateService,
  deleteService,
} = require("../controllers/servicesController");

router.get("/", getAllServices);
router.get("/:id", getOneService);
router.post("/", createService);
router.patch("/:id", updateService);
router.delete("/:id", deleteService);

module.exports = router;
