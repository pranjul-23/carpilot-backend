const { z } = require("zod");

const updateDriverAvailabilitySchema = z.object({
  isAvailability: z.boolean("isAvailable must be a boolean."),
});

module.exports = {
  updateDriverAvailabilitySchema,
};
