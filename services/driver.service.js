const driverRepository = require("../repositories/driver.repository");
const { ApiError } = require("../utils/ApiError");

async function createDriver({
  fullName,
  email,
  phone,
  passwordHash,
  state,
  city,
  licenseNumber,
  licenseDocUrl,
  hourlyRate,
}) {
  const existingDriver = await driverRepository.findDriverByUniqueFields(
    email,
    phone,
    licenseNumber,
  );

  if (
    existingDriver.email === email ||
    existingDriver.phone === phone ||
    existingDriver.licenseNumber === licenseNumber
  ) {
    throw new ApiError("Email or phone or license already exists.", 409);
  }

  const driver = await driverRepository.createDriver({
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

  return driver;
}

async function getDriverById(id) {
  const driver = await driverRepository.findDriverById(id);
  if (!driver) {
    throw new ApiError("Driver not found.", 404);
  }

  return driver;
}

module.exports = {
  createDriver,
  getDriverById,
};
