const crypto = require("crypto");

const { createUploadPresignedUrl } = require("../utils/storage");

const FILE_TYPE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "application/pdf": "pdf",
};

async function getLicenseUploadUrl(req, res) {
  const { contentType } = req.body;
  const ext = FILE_TYPE[contentType];
  if (!ext) {
    return res.status(400).json({
      success: false,
      message: "Unsupported file type. Only JPEG, PNG, and PDF are allowed.",
    });
  }
  const objectKey = `license/${crypto.randomUUID()}.${ext}`;

  const uploadUrl = await createUploadPresignedUrl({
    objectKey,
    contentType,
    expiresIn: 300,
  });

  return res.status(200).json({
    success: true,
    message: "Presigned upload URL generated.",
    data: {
      uploadUrl,
      objectKey,
      expiresIn: 300,
    },
  });
}

module.exports = {
  getLicenseUploadUrl,
};
