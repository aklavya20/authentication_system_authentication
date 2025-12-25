const path = require("path");
const router = path.join(__dirname, "../path.js");
const {
  utilsJWT,
  utilsSchema,
  utilsEmailVer,
  utilsSendMail,
  configPath,
} = require(router);
const { jwtVerification } = require(utilsJWT);
const { readVerificationStatus } = require(utilsSchema);
const { jwtTokenGeneration } = require(utilsEmailVer);
const { sendMail } = require(utilsSendMail);
const { USERTABLE, BASEURL } = require(configPath);
const verifyToken = async (req, res, next) => {
  try {
    const decoded = await jwtVerification(req);
    if (!decoded || !decoded.email) {
      return res
        .status(401)
        .json({ msg: "Unauthorized - Missing or invalid token data" });
    }
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Unauthorized", error: err.message });
  }
};

const isVerified = async (req, res, next) => {
  try {
    const email = req.body.email;
    const subject = "Email Verification";
    const msg = "Please Verify your email to complete the signup process:";
    const result = await readVerificationStatus(USERTABLE, email);
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    if (user.isverified === true) {
      next();
    } else {
      const mailVerToken = await jwtTokenGeneration(req);
      const verificationLink = `${BASEURL}/Verification?token=${mailVerToken}`;
      sendMail(verificationLink, email, subject, msg);
      return res.status(403).json({
        msg: "We send you the verification link at you email since you are not verified. Please verify your email to continue.",
        data: email,
      });
    }
  } catch (err) {
    return res.status(500).json({
      msg: "Error checking verification status",
      error: err,
    });
  }
};

module.exports = { verifyToken, isVerified };
