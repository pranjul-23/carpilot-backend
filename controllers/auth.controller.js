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

async function getMe(req, res) {
  const user = await authService.getCurrentUser(req.user);
  return res.status(200).json({
    success: true,
    data: user,
  });
}

function logout(req, res) {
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
  getMe,
  logout,
};
