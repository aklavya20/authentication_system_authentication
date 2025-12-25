const path = require("path");
const router = path.join(__dirname, "../path.js");
const {
  utilsLogger,
  utilsSafePassword,
  signupLogs,
  loginLogs,
  logoutLogs,
} = require(router);
const logger = require(utilsLogger);
const safePassword = require(utilsSafePassword);

const signupLogger = async (
  req,
  res,
  name,
  email,
  password,
  hashedpassword,
  fileURL,
  jwtToken
) => {
  res.on("finish", () => {
    const safeUserPassword = safePassword(password);
    const logs = `${new Date().toISOString()} METHOD:${req.method} URL:${
      req.url
    } IP:${req.ip} HEADERS:${req.headers["user-agent"]} STATUS-CODE:${
      res.statusCode
    } VALUES: ${name}--${email}--${safeUserPassword}--${hashedpassword}--${fileURL}--${jwtToken} \n`;
    const msg = "✅ Auth Logs Written Successfully";
    logger(signupLogs, logs, msg);
  });
};

const loginLogger = async (req, res, email, password, jwtToken) => {
  res.on("finish", () => {
    const safeUserPassword = safePassword(password);
    const logs = `${new Date().toISOString()} METHOD:${req.method} URL:${
      req.url
    } IP:${req.ip} HEADERS:${req.headers["user-agent"]} STATUS-CODE:${
      res.statusCode
    } VALUES: ${email}--${safeUserPassword}--${jwtToken.type}--${jwtToken.token} \n`;
    const msg = "✅ Auth Logs Written Successfully";
    logger(loginLogs, logs, msg);
  });
};

const logoutLogger = async (req, res, jwtToken) => {
  res.on("finish", () => {
    const logs = `${new Date().toISOString()} METHOD:${req.method} URL:${
      req.url 
    } IP:${req.ip} HEADERS:${req.headers["user-agent"]} STATUS-CODE:${
      res.statusCode
    } VALUES: ${jwtToken} \n`;
    const msg = "✅ Auth Logs Written Successfully";
    logger(logoutLogs, logs, msg);
  });
};

module.exports = { signupLogger, loginLogger, logoutLogger };
