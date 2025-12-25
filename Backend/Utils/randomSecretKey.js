const crypto = require("crypto");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { configPath } = require(router);
const { TOKENLENGTH, SECURETOKENLENGTH } = require(configPath);

const randomSecretKey = () => {
  let result = "";
  let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  for (let i = 0; i < TOKENLENGTH; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result.concat(crypto.randomBytes(SECURETOKENLENGTH).toString("hex"));
};

module.exports = { randomSecretKey };
