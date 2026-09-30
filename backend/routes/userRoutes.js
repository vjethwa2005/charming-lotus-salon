const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/userController");


router.post("/login", loginUser);
router.post("/register", registerUser);
router.get("/profile", authMiddleware, getProfile);

module.exports = router;
