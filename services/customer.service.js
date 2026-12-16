const customerRepository = require("../repositories/customer.repository");
const { ApiError } = require("../utils/ApiError");

async function createCustomer({ fullName, email, phone, passwordHash }) {
  const existingCustomer = await customerRepository.findCustomerByPhoneOrEmail(
    phone,
    email,
  );

  if (existingCustomer?.phone === phone) {
    throw new ApiError("Phone number is already registered.", 409);
  }

  if (email && existingCustomer?.email === email) {
    throw new ApiError("Email is already registered.", 409);
  }

  const customer = await customerRepository.createCustomer({
    fullName,
    email,
    phone,
    passwordHash,
  });

  return customer;
}

async function getCustomerById(id) {
  const customer = await customerRepository.findCustomerById(id);

  if (!customer) {
    throw new ApiError("Customer not found.", 404);
  }

  return customer;
}

module.exports = {
  createCustomer,
  getCustomerById,
};
