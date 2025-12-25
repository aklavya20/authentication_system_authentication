const jwt = require("jsonwebtoken");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsRanSecKey, utilsSchema, configPath } = require(router);
const { insertToken, readToken } = require(utilsSchema);
const { randomSecretKey } = require(utilsRanSecKey);
const { TOKENTABLE, TOKENREFTABLE } = require(configPath);

const jwtGeneration = async (req) => {
  const secretKey = randomSecretKey();
  const jwtBody = {
    email: req.body.email,
  };
  try {
    const jwtToken = jwt.sign(jwtBody, secretKey, { expiresIn: "1h" });
    await insertToken(
      TOKENTABLE,
      TOKENREFTABLE,
      jwtBody.email,
      jwtToken,
      secretKey
    );
    return { jwtToken, secretKey };
  } catch (err) {
    return err;
  }
};

const jwtVerification = async (req) => {
  const token = req.cookies.jwttoken;
  try {
    const result = await readToken(TOKENTABLE, token);
    const { secretkey } = result.rows[0];
    const decoded = jwt.verify(token, secretkey);
    return decoded;
  } catch (err) {
    return err;
  }
};

module.exports = { jwtGeneration, jwtVerification };
