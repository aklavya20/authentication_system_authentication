const jwt = require("jsonwebtoken");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsRanSecKey, utilsSchema, configPath } = require(router);
const { randomSecretKey } = require(utilsRanSecKey);
const { readLoginToken } = require(utilsSchema);
const { LOGINTABLE } = require(configPath);

const jwtApproveLogin = async (req) => {
  const jwtbody = {
    email: req.body.email,
  };
  const secretKey = randomSecretKey();
  try {
    const approvetoken = jwt.sign(jwtbody, secretKey, { expiresIn: "5m" });
    return { approvetoken, secretKey };
  } catch (err) {
    console.error("❌ Error generating JWT for login approval:", err);
  }
};

const jwtVerifyApprovedLogin = async (req) => {
  const token = req.body.approveToken;
  const email = req.body.email;
  const result = await readLoginToken(LOGINTABLE, email);
  const { secretkey } = result.rows[0];
  try {
    const decoded = jwt.verify(token, secretkey);
    return decoded;
  } catch (err) {
    console.error("❌ Error verifying JWT for login approval:", err);
  }
};

module.exports = { jwtApproveLogin, jwtVerifyApprovedLogin };
