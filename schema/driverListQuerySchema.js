const { z, trim } = require("zod");

const driverListQuerySchema = z.object({
  city: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters.")
    .max(100, "City must be at least 2 characters.")
    .optional(),
  state: z
    .string()
    .trim()
    .min(2, "State must be at least 2 characters.")
    .max(100, "State must be at least 2 characters.")
    .optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

module.exports = {
  driverListQuerySchema,
};
