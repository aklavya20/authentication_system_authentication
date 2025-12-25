const jwt = require("jsonwebtoken");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { configPath, utilsSchema, utilsRanSecKey } = require(router);
const { USERTABLE, VERIFICATIONTABLE } = require(configPath);
const {
  insertVerificationToken,
  readVerificationToken,
  updateVerification,
} = require(utilsSchema);
const {randomSecretKey} = require(utilsRanSecKey);

const jwtTokenGeneration = async (req) => {
  const jwtBody = {
    email: req.body.email,
  };
  const secretKey = randomSecretKey();
  try {
    const token = jwt.sign(jwtBody, secretKey, { expiresIn: "10m" });
    await insertVerificationToken(VERIFICATIONTABLE, token, secretKey);
    return token;
  } catch (err) {
    console.log("This is emailverifier error:", err);
    return err;
  }
};

const jwtTokenVerification = async (req) => {
  const token = req.body.token;
  try {
    const result = await readVerificationToken(VERIFICATIONTABLE, token);
    const { secretkey } = result.rows[0];
    const decoded = jwt.verify(token, secretkey);
    await updateVerification(USERTABLE, decoded.email);
    return decoded.email;
  } catch (err) {
    return err;
  }
};

module.exports = { jwtTokenGeneration, jwtTokenVerification };
