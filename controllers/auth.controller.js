const authService = require("../services/auth.service");

async function registerCustomer(req, res) {
  const { fullName, email, phone, password } = req.body;
  const { customer, token } = await authService.registerCustomer({
    fullName,
    email,
    phone,
    password,
  });

  res.cookie("access_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    success: true,
    message: "Customer is registered successfully.",
    data: customer,
  });
}

async function loginCustomer(req, res) {
  const { phone, password } = req.body;
  const { customer, token } = await authService.loginCustomer({
    phone,
    password,
  });

  res.cookie("access_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    success: true,
    message: "Logged in successfully.",
    data: customer,
  });
}

async function registDriver(req, res) {
  const {
    fullName,
    email,
    phone,
    password,
    state,
    city,
    licenseNumber,
    licenseDocUrl,
    hourlyRate,
  } = req.body;

  const { driver, token } = await authService.registerDriver({
    fullName,
    email,
    phone,
    password,
    state,
    city,
    licenseNumber,
    licenseDocUrl,
    hourlyRate,
  });

  res.cookie("access_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    success: true,
    message: "Driver is registered successfully.",
    data: driver,
  });
}

async function loginDriver(req, res) {
  const { phone, password } = req.body;
  const { driver, token } = await authService.loginDriver({ phone, password });

  res.cookie("access_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    success: true,
    message: "Driver logged in successfully.",
    data: driver,
  });
}

async function getMe(req, res) {
  const user = await authService.getCurrentUser(req.user);
  return res.status(200).json({
    success: true,
    data: user,
  });
}

function logout(_req, res) {
  res.clearCookie("access_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
}

module.exports = {
  registerCustomer,
  loginCustomer,
  registDriver,
  loginDriver,
  getMe,
  logout,
};
