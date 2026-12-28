async function lockDriverForBooking(client, driverId) {
  const sql = `
    SELECT id, is_available, hourly_rate
    FROM drivers WHERE id=$1 FOR UPDATE
  `;
  const result = await client.query(sql, [driverId]);
  return result.rows[0] || null;
}

async function insertBooking(
  client,
  {
    customerId,
    driverId,
    pickupAddress,
    dropAddress,
    scheduledAt,
    durationHours,
    totalPrice,
    status,
  },
) {
  const sql = `
    INSERT INTO bookings(customer_id, driver_id, pickup_address, drop_address, scheduled_at, duration_hours, total_price, status)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
  `;

  const result = await client.query(sql, [
    customerId,
    driverId,
    pickupAddress,
    dropAddress,
    scheduledAt,
    durationHours,
    totalPrice,
    status,
  ]);
  return result.rows[0];
}

async function updateDriverAvailability(client, driverId, isAvailable) {
  const sql = `
  UPDATE drivers SET is_available = $2 WHERE id = $1
  RETURNING id, is_available
  `;
  const result = await client.query(sql, [driverId, isAvailable]);
  return result.rows[0] || null;
}

module.exports = {
  lockDriverForBooking,
  insertBooking,
  updateDriverAvailability,
};
