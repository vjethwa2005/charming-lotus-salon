const Contact = require("../models/Contact");
const router = express.Router();

const {
  getAllContacts,
  getOneContact,
  createContact,
} = require("../controllers/contactController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddlware");

router.post("/contact",createContact);
router.get("/",authMiddleware,adminMiddleware,getAllContacts);
router.get("/id",authMiddleware,adminMiddleware,getOneContact);

module.exports = router;