const { Router } = require("express");
const { validate } = require("../middlewares/validate.middleware");
const { licensePresignedUrlSchema } = require("../schema/upload.schema");
const { getLicenseUploadUrl } = require("../controllers/upload.controller");

const router = Router();

router.post(
  "/license",
  validate(licensePresignedUrlSchema),
  getLicenseUploadUrl,
);

module.exports = router;
