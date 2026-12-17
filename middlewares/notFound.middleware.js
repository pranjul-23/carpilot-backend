const { ApiError } = require("../utils/ApiError");

function notFoundHandler(req, _res, next) {
  next(new ApiError(`Route not found ${req.method} ${req.originalUrl}`, 404));
}

module.exports = { notFoundHandler };
