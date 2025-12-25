const fs = require("fs");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { configCloudinary, configPath, utilsSchema } = require(router);
const cloudinary = require(configCloudinary);
const { USERTABLE } = require(configPath);
const { updateProfileURL } = require(utilsSchema);

const cloudinaryUpload = async (filePath, folder, email) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: folder,
      use_filename: true,
      unique_filename: false,
      resource_type: "image",
    });
    const url = result.secure_url;
    fs.unlink(filePath, (err) => {
        if(err){
            return console.error("❌ Error deleting file:", err);
        } else {
            console.log("✅ File deleted successfully");
        }
    })
    await updateProfileURL(USERTABLE, email, url);
    console.log(`✅ File uploaded to cloudinary: EMAIL: ${email}, URL: ${url}`);
  } catch (err) {
    console.error("❌ Error in file upload:",err);
    throw err;
  }
};

module.exports = cloudinaryUpload;