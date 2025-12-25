const multer = require("multer");
const path = require("path");
const fs = require("fs");

const fileUpload = (uploadPath, maxUploadSize) => {

  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  const storageSpace = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadPath),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const baseName = path.basename(file.originalname);
      const timeStamp = Date.now();
      cb(null, `${baseName}-${timeStamp}${ext}`);
    },
  });

  const fileFilters = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, JPG and PNG file are allowed."));
    }
  };

  return multer({
    storage: storageSpace,
    fileFilter: fileFilters,
    limits: { fileSize: maxUploadSize * 1024 * 1024, files: 1 },
  });
};

module.exports = fileUpload;
