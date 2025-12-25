const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsPath, envPath } = require(router);
require("dotenv").config({ path: envPath });
const getLocalIP = require(utilsPath);

const rawHost = process.env.HOST || "127.0.0.1";
const HOST = rawHost === "0.0.0.0" ? getLocalIP() : rawHost;

const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : [];

module.exports = {
  PORT: parseInt(process.env.PORT, 10) || 80,
  HOST,
  ENDPOINT: process.env.ENDPOINT,
  TOKENLENGTH: parseInt(process.env.TOKENLENGTH, 10),
  SECURETOKENLENGTH: parseInt(process.env.SECURETOKENLENGTH, 10),
  MAXTRIES: process.env.MAXTRIES,
  DELAY: process.env.DELAY,
  STRATEGY: process.env.STRATEGY,
  REPLICATION_FACTOR: parseInt(process.env.REPLICATION_FACTOR, 10),
  DATACENTER: process.env.DATACENTER,
  DATABASENAME: process.env.DATABASENAME,
  TOKENTABLE: process.env.TOKENTABLE,
  TOKENREFTABLE: process.env.TOKENREFTABLE,
  USERTABLE: process.env.USERTABLE,
  VERIFICATIONTABLE: process.env.VERIFICATIONTABLE,
  RESETTABLE: process.env.RESETTABLE,
  ANALYTICSTABLE: process.env.ANALYTICSTABLE,
  LOGINTABLE: process.env.LOGINTABLE,
  BASEURL: process.env.BASEURL,
  LOCATIONAPI: process.env.LOCATIONAPI,
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: parseInt(process.env.SMTP_PORT, 10),
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS,
  ALLOWED_ORIGINS,
};
