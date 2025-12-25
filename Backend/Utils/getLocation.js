const axios = require("axios");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { configPath } = require(router);
const { LOCATIONAPI } = require(configPath);

const getLocation = async (ip) => {
  const url = `${LOCATIONAPI}/${ip}/json`;
  try {
    const { data } = await axios.get(url);
    const { city, region, country_name, timezone } = data;
    const location = `${city},${region},${country_name},${timezone}`;
    console.log("✅ Location fetched successfully:", location);
    return location;
  } catch (err) {
    console.error("❌ Error fetching location:", err);
    return "Unknown Location";
  }
};

module.exports = getLocation;
