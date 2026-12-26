const { z } = require("zod");

const OBJECT_KEY_REGEX =
  /^(licenses?|documents)\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|pdf)$/i;

const registerDriverSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must at least 2 characters.")
    .max(100, "Full can not execeed 100 characters."),
  email: z
    .email("Invalid email address.")
    .trim()
    .toLowerCase()
    .max(150, "Email can not exceed 150 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Phone must be a valid 10-digit mobile number."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(72, "Password cannot exceed 72 characters."),
  licenseNumber: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, "License number must be at least 5 characters.")
    .max(50, "License can not exceed 50 characters."),
  licenseDocUrl: z
    .string()
    .trim()
    .min(1, "Please upload your driving license document.")
    .regex(OBJECT_KEY_REGEX, "Invalid driving license document reference."),
  state: z
    .string()
    .trim()
    .min(2, "State must be at least 2 characters.")
    .max(100, "State can not execeed 100 characters."),
  city: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters.")
    .max(100, "City can not execeed 100 characters."),
  hourlyRate: z.coerce.number().positive("Hourly rate must be greater than 0"),
});

const loginDriverSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Phone must be a valid 10-digit mobile number."),
  password: z.string().min(1, "Password is required."),
});

module.exports = {
  registerDriverSchema,
  loginDriverSchema,
};
