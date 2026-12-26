const jwt = require("jsonwebtoken");
const { ApiError } = require("../utils/ApiError");

function authenticate(req, _res, next) {
  const bearerToken =
    req.headers?.authorization &&
    req.headers?.authorization?.startsWith("Bearer ")
      ? req.headers?.authorization?.split(" ")[1]
      : "";
  const token = req.cookies?.access_token || bearerToken;
  
  if (!token) {
    throw new ApiError("Authentication required.", 401);
  }

  if (!process.env.JWT_SECRET) {
    throw new ApiError("JWT_TOKEN not configured.", 500);
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.sub, role: decoded.role };
    next();
  } catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      throw new ApiError("Invalid or expired token", 401);
    }
    throw error;
  }
}

function authorizeRoles(...allowedRoles) {
  return function (req, res, next) {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      throw new ApiError("Access denied. Insufficient permissions.", 403);
    }
    next();
  };
}

module.exports = {
  authenticate,
  authorizeRoles,
};
