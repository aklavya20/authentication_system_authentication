const express = require("express");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const {
  utilsFileUpload,
  authController,
  middleVer,
  middleRateLimit,
  uploadPath,
} = require(router);
const fileUpload = require(utilsFileUpload);
const uploadfile = fileUpload(uploadPath, 6);
const authRoute = express.Router();
const {
  loginController,
  signupController,
  approveLoginController,
  logoutController,
  verifyController,
  forgotPasswordController,
  resetPasswordController,
} = require(authController);
const { verifyToken, isVerified } = require(middleVer);
const rateLimiter = require(middleRateLimit);

authRoute.post("/auth/login", rateLimiter, isVerified, loginController);
authRoute.post("/auth/approve-login", rateLimiter, approveLoginController);
authRoute.post(
  "/auth/signup",
  rateLimiter,
  uploadfile.single("file"),
  signupController
);
authRoute.post("/auth/send-verification", rateLimiter, verifyController);
authRoute.post("/auth/verification", verifyToken, (req, res) => {
  res.status(200).json({
    msg: "Welcome to Home",
    user: req.user,
  });
});
authRoute.post("/auth/logout", rateLimiter, logoutController);
authRoute.post("/auth/forgot-password", rateLimiter, forgotPasswordController);
authRoute.post("/auth/reset-password", rateLimiter, resetPasswordController);
 
module.exports = authRoute;
