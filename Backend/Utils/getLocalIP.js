const os = require("os");

const getLocalIP = () => {
  const interfaces = os.networkInterfaces();
  for (const netintface of Object.values(interfaces)) {
    for (const config of netintface) {
      if (config.family === "IPv4" && !config.internal) {
        return config.address;
      }
    }
  }
  return "localhost";
};

module.exports = getLocalIP;
