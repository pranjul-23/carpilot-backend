const { z } = require("zod");

const registerCustomerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name cannot exceed 100 characters."),
  email: z
    .email("Invalid email address.")
    .trim()
    .toLowerCase()
    .max(150, "Email cannot exceed 150 characters.")
    .optional(),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Phone must be a valid 10-digit mobile number."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(72, "Password cannot exceed 72 characters."),
});

const loginCustomerSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(
      /^[6-9]\d{9}$/,
      "Phone must be a valid 10-digit mobile number.",
    ),
  password: z.string().min(1, "Password is required."),
});

module.exports = {
  registerCustomerSchema,
  loginCustomerSchema,
};
