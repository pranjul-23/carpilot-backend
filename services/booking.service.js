const { pool } = require("../config/db");
const bookingRepository = require("../repositories/booking.repository");
const { ApiError } = require("../utils/ApiError");

async function createBooking(bookingPayload) {
  const { driverId, scheduledAt, durationHours } = bookingPayload;
  if (Number.isNaN(new Date(scheduledAt)) || scheduledAt <= new Date()) {
    throw new ApiError("Scheduled time is not a valid time.", 400);
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const driver = await bookingRepository.lockDriverForBooking(
      client,
      driverId,
    );

    if (!driver) {
      throw new ApiError("Driver not found.", 404);
    }

    if (!driver.is_available) {
      throw new ApiError("Driver is currently unavailable.", 409);
    }

    const totalPrice = Number(durationHours) * Number(driver.hourly_rate);
    const booking = await bookingRepository.insertBooking(client, {
      ...bookingPayload,
      totalPrice,
      status: "pending",
    });
    await bookingRepository.updateDriverAvailability(client, driverId, false);
    await client.query("COMMIT");
    return booking;
  } catch (error) {
    await client.query("ROLLBACK");
    if (error.code === "23505") {
      throw new ApiError("Selected driver already has an active booking.", 409);
    }
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  createBooking,
};
