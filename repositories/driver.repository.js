const { query } = require("../config/db");

const SAFE_DRIVER_COLUMNS =
  "id, full_name, email, phone, state, city, license_number, license_doc_url, hourly_rate, is_verified, is_available, created_at";

async function findDriverByUniqueFields(email, phone, licenseNumber) {
  const sql = `
    SELECT email, phone, license_number
    FROM drivers
    WHERE email = $1 OR phone = $2 OR license_number = $3 LIMIT 1;
  `;
  const result = await query(sql, [email, phone, licenseNumber]);
  return result.rows[0] || null;
}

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
  const sql = `
  INSERT INTO drivers (full_name, email, phone, password_hash, state, city, license_number, license_doc_url, hourly_rate) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${SAFE_DRIVER_COLUMNS}`;

  const result = await query(sql, [
    fullName,
    email,
    phone,
    passwordHash,
    state,
    city,
    licenseNumber,
    licenseDocUrl,
    hourlyRate,
  ]);

  return result.rows[0];
}

async function findDriverByPhone(phone) {
  const sql = `
  SELECT ${SAFE_DRIVER_COLUMNS}, password_hash FROM drivers WHERE phone = $1 LIMIT 1
  `;

  const result = await query(sql, [phone]);
  return result.rows[0] || null;
}

async function findDriverById(id) {
  const sql = `
  SELECT ${SAFE_DRIVER_COLUMNS} FROM drivers WHERE id = $1 LIMIT 1
  `;

  const result = await query(sql, [id]);
  return result.rows[0] || null;
}

module.exports = {
  findDriverByUniqueFields,
  createDriver,
  findDriverByPhone,
  findDriverById,
};
