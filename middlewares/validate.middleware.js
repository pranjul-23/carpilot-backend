const { z } = require("zod");

function validate(schema) {
  return function (req, res, next) {
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      return res.status(400).json({
        status: "FAIL",
        message: "Validation failed",
        errors: z.flattenError(parsed.error).fieldErrors,
      });
    }

    req.body = parsed.data;
    next();
  };
}

module.exports = {
  validate,
};
