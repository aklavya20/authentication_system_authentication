const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsLogger, serverLogs } = require(router);
const logger = require(utilsLogger);

const logHandler = (req, res, next) => {
  res.on("finish", () => {
    const logs = `${new Date().toISOString()} METHOD:${req.method} URL:${
      req.url
    } IP:${req.ip} HEADERS:${req.headers["user-agent"]} STATUS-CODE:${
      res.statusCode
    } \n `;
    const msg = "✅ Server Logs Written Successfully";
    logger(serverLogs, logs, msg);
  });
  next();
};

module.exports = logHandler;
