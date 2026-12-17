function errorHandler(err, req, res, next) {
  if (res.headerSent) {
    return next(err);
  }
  let statusCode = 500;
  let message = "Internal server error.";

  if (err.isOperational) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.code === "23505") {
    statusCode = 409;
    message = "Phone number or email already exist";
  } else {
    console.error("Unhandled Error: ", err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = { errorHandler };
