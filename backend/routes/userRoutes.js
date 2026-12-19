const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddlware");

const {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  getAllCustomers,
} = require("../controllers/userController");

router.post("/login", loginUser);
router.post("/register", registerUser);
router.post("/logout", logoutUser);

router.get("/profile", authMiddleware, getProfile);

// Admin route
router.get(
  "/admin/customers",
  authMiddleware,
  adminMiddleware,
  getAllCustomers
);

module.exports = router;