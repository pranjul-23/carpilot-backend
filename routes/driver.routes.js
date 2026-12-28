const { Router } = require("express");
const {
  authenticate,
  authorizeRoles,
} = require("../middlewares/auth.middleware");
const {
  updateAvailability,
  listAvailableDrivers,
} = require("../controllers/driver.controller");

const router = Router();

router.patch(
  "/me/availability",
  authenticate,
  authorizeRoles("DRIVER"),
  updateAvailability,
);

router.get("/", authenticate, authorizeRoles("CUSTOMER"), listAvailableDrivers);

module.exports = router;
