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
    (email && existingDriver?.email === email) ||
    (phone && existingDriver?.phone === phone) ||
    (licenseNumber && existingDriver?.licenseNumber === licenseNumber)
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

async function updateAvailablity(id, isAvailable) {
  const driver = await driverRepository.updateDriverAvailability(
    id,
    isAvailable,
  );
  if (!driver) {
    throw new ApiError("Driver not found", 404);
  }

  return driver;
}

async function listAvailableDrivers({ city, state, page = 1, limit = 10 }) {
  const offset = (page - 1) * limit;
  return await driverRepository.findAvailableDrivers({
    city,
    state,
    limit,
    offset,
  });
}

module.exports = {
  createDriver,
  getDriverById,
  updateAvailablity,
  listAvailableDrivers,
};
