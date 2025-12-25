const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsSchema, utilsJWT, utilsLocation, configPath } = require(router);
const { insertUserAnalytics } = require(utilsSchema);
const { jwtVerification } = require(utilsJWT);
const getLocation = require(utilsLocation);
const { ANALYTICSTABLE } = require(configPath);

const trackController = async (req, res) => {
  try {
    const { eventType, eventTime, pageName, deviceInfo, clickComponent } =
      req.body;
    const decoded = await jwtVerification(req);
    const userEmail = decoded.email;
    const location = await getLocation(req.clientIp);
    await insertUserAnalytics(
      ANALYTICSTABLE,
      userEmail,
      eventType,
      eventTime,
      pageName,
      deviceInfo,
      location,
      clickComponent
    );
    res.status(200).json({ msg: "Activity tracked successfully" });
  } catch (err) {
    console.error("Error tracking activity:", err);
    res
      .status(500)
      .json({ msg: "Failed to track activity", error: err.message });
  }
};

module.exports = trackController;
