const driverService = require("../services/driver.service");

async function updateAvailability(req, res) {
  const id = req.user.id;
  const { isAvailable } = req.body;

  const driver = await driverService.updateAvailablity(id, isAvailable);

  return res.status(200).json({
    success: true,
    message: "Availability updated successfully.",
    data: driver,
  });
}

async function listAvailableDrivers(req, res) {
  const { city, state, page, limit } = req.query;
  const driverList = await driverService.listAvailableDrivers({
    city,
    state,
    page,
    limit,
  });

  return res.status(200).json({
    success: true,
    message: "",
    data: driverList,
  });
}

module.exports = {
  updateAvailability,
  listAvailableDrivers,
};
