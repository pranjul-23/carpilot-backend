const { query } = require("../config/db");

async function findCustomerByPhoneOrEmail(phone, email = null) {
  const sql = `
    SELECT id, full_name, email, phone, created_at
    FROM customers WHERE phone = $1 OR ($2::VARCHAR IS NOT NULL AND email = $2) LIMIT 1;
  `;
  const result = await query(sql, [phone, email || null]);
  return result.rows[0] || null;
}

async function findCustomerByPhone(phone) {
  const sql = `
    SELECT id, full_name, email, phone, password_hash, created_at
    FROM customers WHERE phone = $1 LIMIT 1;
  `;

  const result = await query(sql, [phone]);
  return result.rows[0] || null;
}

async function findCustomerById(id) {
  const sql = `
    SELECT id, full_name, email, phone, created_at
    FROM customers WHERE id = $1 LIMIT 1;
  `;

  const result = await query(sql, [id]);
  return result.rows[0] || null;
}

async function createCustomer({ fullName, email = null, phone, passwordHash }) {
  const result = await query(
    `
    INSERT INTO customers (full_name, email, phone, password_hash)
    VALUES($1, $2, $3, $4)
    RETURNING id, full_name, email, phone, created_at
  `,
    [fullName, email || null, phone, passwordHash],
  );
  return result.rows[0];
}

module.exports = {
  findCustomerByPhoneOrEmail,
  findCustomerByPhone,
  findCustomerById,
  createCustomer,
};
