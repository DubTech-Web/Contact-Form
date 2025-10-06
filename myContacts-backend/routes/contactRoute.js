const expres = require("express");
const router = expres.Router();
const {
  getContacts,
  createContacts,
  getContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const validateToken = require("../middleware/validateToken");

router.use(validateToken);

router.route("/").get(getContacts).post(createContacts);

router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);

module.exports = router;
