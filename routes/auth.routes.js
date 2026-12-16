const { Router } = require("express");
const { validate } = require("../middlewares/validate.middleware");
const {
  registerCustomerSchema,
  loginCustomerSchema,
} = require("../schema/customer.schema");

const {
  registerCustomer,
  loginCustomer,
  getMe,
  logout,
} = require("../controllers/auth.controller");

const { authenticate } = require("../middlewares/auth.middleware");
const router = Router();

router.post(
  "/customer/register",
  validate(registerCustomerSchema),
  registerCustomer,
);

router.post("/customer/login", validate(loginCustomerSchema), loginCustomer);
router.get("/me", authenticate, getMe);
router.post("/logout", authenticate, logout);

module.exports = router;
