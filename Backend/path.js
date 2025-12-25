const path = require("path");
const utilsPath = path.join(__dirname, "Utils", "getLocalIP.js");
const utilsSchema = path.join(__dirname, "Utils", "schema.js");
const utilsJWT = path.join(__dirname, "Utils", "jwtGenVer.js");
const utilsLogger = path.join(__dirname, "Utils", "logger.js");
const utilsFileUpload = path.join(__dirname, "Utils", "fileUpload.js");
const utilsDB = path.join(__dirname, "Utils", "dbConnect.js");
const utilsTabIn = path.join(__dirname, "Utils", "tableinit.js");
const utilsEmailVer = path.join(__dirname, "Utils", "emailVerifier.js");
const utilsResetPassword = path.join(__dirname, "Utils", "resetPassword.js");
const utilsSendMail = path.join(__dirname, "Utils", "sendMail.js");
const utilsRanSecKey = path.join(__dirname, "Utils", "randomSecretKey.js");
const utilsLocation = path.join(__dirname, "Utils", "getLocation.js");
const utilsSafePassword = path.join(__dirname, "Utils", "safePassword.js");
const utilsApproveLogin = path.join(__dirname, "Utils", "approveLogin.js");
const utilsCloudUpload = path.join(__dirname, "Utils", "cloudinaryUpload.js");

const serverLogs = path.join(__dirname, "Logs", "ServerLogs", "serverlogs.log");
const signupLogs = path.join(__dirname, "Logs", "AuthLogs", "signuplogs.log");
const loginLogs = path.join(__dirname, "Logs", "AuthLogs", "loginlogs.log");
const logoutLogs = path.join(__dirname, "Logs", "AuthLogs", "logoutlogs.log");

const configPath = path.join(__dirname, "Configs", "config.js");
const configCloudinary = path.join(__dirname, "Configs", "cloudinary.js");

const middleVer = path.join(__dirname, "Middleware", "verification.middle.js");
const middleLog = path.join(__dirname, "Middleware", "Loghandler.js");
const middleAuth = path.join(__dirname, "Middleware", "authlog.middle.js");
const middleRateLimit = path.join(
  __dirname,
  "Middleware",
  "ratelimit.middle.js"
);

const servchecroute = path.join(__dirname, "Routes", "serverCheck.route.js");
const authenticationRoute = path.join(__dirname, "Routes", "auth.route.js");
const trackingRoute = path.join(__dirname, "Routes", "track.route.js");

const authController = path.join(
  __dirname,
  "Controllers",
  "auth.controller.js"
);
const trackingController = path.join(
  __dirname,
  "Controllers",
  "track.controller.js"
);

const uploadPath = path.join(__dirname, "Uploads");

const appPath = path.join(__dirname, "app.js");

const envPath = path.join(__dirname, ".env");

module.exports = {
  utilsPath,
  utilsSchema,
  utilsJWT,
  utilsLogger,
  utilsFileUpload,
  utilsDB,
  utilsTabIn,
  utilsEmailVer,
  utilsResetPassword,
  utilsSendMail,
  utilsRanSecKey,
  utilsLocation,
  utilsSafePassword,
  utilsApproveLogin,
  utilsCloudUpload,
  configPath,
  configCloudinary,
  serverLogs,
  signupLogs,
  loginLogs,
  logoutLogs,
  authController,
  trackingController,
  middleVer,
  middleLog,
  middleAuth,
  middleRateLimit,
  servchecroute,
  authenticationRoute,
  trackingRoute,
  uploadPath,
  appPath,
  envPath,
};
