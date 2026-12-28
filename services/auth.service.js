const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const customerService = require("./customer.service");
const customerRepository = require("../repositories/customer.repository");
const driverService = require("./driver.service");
const driverRepository = require("../repositories/driver.repository");
const { ApiError } = require("../utils/ApiError");

function generateAccessToken({ id, role }) {
  const SECRET = process.env.JWT_SECRET;
  if (!SECRET) {
    throw new ApiError("JWT_SECRET not configured.", 500);
  }

  const token = jwt.sign({ sub: id, role }, SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  return token;
}

async function registerCustomer({ fullName, email, phone, password }) {
  const passwordHash = await bcrypt.hash(password, 12);
  const customer = await customerService.createCustomer({
    fullName,
    email,
    phone,
    passwordHash,
  });
  const token = generateAccessToken({ id: customer.id, role: "CUSTOMER" });

  return { customer, token };
}

async function loginCustomer({ phone, password }) {
  const customer = await customerRepository.findCustomerByPhone(phone);
  if (!customer) {
    throw new ApiError("Invalid phone number or password.", 401);
  }
  const matchingPassword = await bcrypt.compare(
    password,
    customer.password_hash,
  );
  if (!matchingPassword) {
    throw new ApiError("Invalid phone number or password.", 401);
  }

  const { password_hash, ...safeCustomer } = customer;
  const token = generateAccessToken({ id: customer.id, role: "CUSTOMER" });
  return { customer: safeCustomer, token };
}

async function registerDriver({
  fullName,
  email,
  phone,
  password,
  state,
  city,
  licenseNumber,
  licenseDocUrl,
  hourlyRate,
}) {
  const passwordHash = await bcrypt.hash(password, 12);
  const driver = await driverService.createDriver({
    fullName,
    email,
    phone,
    passwordHash,
    state,
    city,
    licenseNumber,
    licenseDocUrl,
    hourlyRate,
  });

  const token = generateAccessToken({ id: driver.id, role: "DRIVER" });

  return { driver, token };
}

async function loginDriver({ phone, password }) {
  const driver = await driverRepository.findDriverByPhone(phone);
  if (!driver) {
    throw new ApiError("Invalid phone number or password.", 401);
  }
  const matchingPassword = await bcrypt.compare(password, driver.password_hash);
  if (!matchingPassword) {
    throw new ApiError("Invalid phone number or password.", 401);
  }

  const { password_hash, ...safeDriver } = driver;
  const token = generateAccessToken({ id: driver.id, role: "DRIVER" });
  return { driver: safeDriver, token };
}

async function getCurrentUser({ id, role }) {
  if (role === "CUSTOMER") {
    const user = await customerService.getCustomerById(id);
    return { ...user, role: "CUSTOMER" };
  }
  if (role === "DRIVER") {
    const user = await driverService.getDriverById(id);
    return { ...user, role: "DRIVER" };
  }
}

module.exports = {
  registerCustomer,
  loginCustomer,
  registerDriver,
  loginDriver,
  getCurrentUser,
};
