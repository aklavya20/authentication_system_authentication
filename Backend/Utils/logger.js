const file = require("fs");

const logger = (path, data, msg) => {
  file.appendFile(path, data, (err) => {
    if (err) {
      console.error("❌ Failed to write logs:", err);
    }
    console.log(msg);
  });
};

module.exports = logger;
