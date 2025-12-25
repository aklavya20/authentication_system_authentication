const path = require("path");
const router = path.join(__dirname, "path.js");
const {
  configPath,
  middleLog,
  servchecroute,
  authenticationRoute,
  trackingRoute,
} = require(router);
const logHandler = require(middleLog);
const serverCheckupRoute = require(servchecroute);
const authRoute = require(authenticationRoute);
const trackRoute = require(trackingRoute);
const { ALLOWED_ORIGINS } = require(configPath);
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const requestIp = require("request-ip");

const app = express();
const corsOption = {
  origin: function (origin, callback) {
    if (!origin) {
      return callback(null, true);
    }
    if (ALLOWED_ORIGINS.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS: " + origin));
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(express.text());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors(corsOption));
app.set("trust proxy", false);
app.use(logHandler);
app.use(requestIp.mw());
app.use(serverCheckupRoute);
app.use(authRoute);
app.use(trackRoute);
module.exports = app;
