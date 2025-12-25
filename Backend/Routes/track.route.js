const express = require("express");
const trackRoute = express.Router();
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { trackingController } = require(router);
const trackController = require(trackingController);

trackRoute.post("/track/activity", trackController);

module.exports = trackRoute;
