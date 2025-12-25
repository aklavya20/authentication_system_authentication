const jwt = require("jsonwebtoken");
const path = require("path");
const bcrypt = require("bcrypt");
const router = path.join(__dirname, "../path.js");
const { utilsRanSecKey, utilsSchema, configPath } = require(router);
const { USERTABLE, RESETTABLE } = require(configPath);
const {
  insertPasswordResetToken,
  readPasswordResetToken,
  updatePassword,
} = require(utilsSchema);
const { randomSecretKey } = require(utilsRanSecKey);

const resetTokenGeneration = async (req) => {
  const jwtbody = {
    email: req.body.email,
  };
  const secretKey = randomSecretKey();
  try {
    const token = jwt.sign(jwtbody, secretKey, { expiresIn: "2m" });
    await insertPasswordResetToken(RESETTABLE, token, secretKey);
    return token;
  } catch (err) {
    return err;
  }
};

const resetTokenValidation = async (req) => {
  const token = req.body.resetToken;
  const password = req.body.password;
  try {
    const result = await readPasswordResetToken(RESETTABLE, token);
    const { secretkey } = result.rows[0];
    const decoded = jwt.verify(token, secretkey);
    const hashedpassword = await bcrypt.hash(password, 10);
    await updatePassword(USERTABLE, decoded.email, hashedpassword);
    return decoded.email;
  } catch (err) {
    return err;
  }
};

module.exports = {
  resetTokenGeneration,
  resetTokenValidation,
};
