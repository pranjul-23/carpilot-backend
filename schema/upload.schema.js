const { z } = require("zod");

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_FILE_SIZE = 5 * 1024 * 1025; // 5 MB

const licensePresignedUrlSchema = z.object({
  contentType: z.enum(ALLOWED_MIME_TYPES, {
    message: "Only JPEG, PNG and PDF files are allowed.",
  }),
  fileSize: z
    .number()
    .int()
    .positive()
    .max(MAX_FILE_SIZE, "File size cannot be exceeded 5 MB."),
});

module.exports = {
  licensePresignedUrlSchema,
  ALLOWED_MIME_TYPES,
};
