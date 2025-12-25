const bcrypt = require("bcrypt");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const {
  utilsSchema,
  utilsJWT,
  utilsEmailVer,
  utilsResetPassword,
  utilsSendMail,
  utilsApproveLogin,
  utilsCloudUpload,
  configPath,
  middleAuth,
} = require(router);
const {
  insertDataSchema,
  insertLoginData,
  readDataSchema,
  readLoginData,
  updateLastLogin,
  updateLoginData,
  deleteToken,
} = require(utilsSchema);
const { jwtGeneration } = require(utilsJWT);
const { jwtTokenGeneration, jwtTokenVerification } = require(utilsEmailVer);
const {
  resetTokenGeneration,
  resetTokenValidation,
} = require(utilsResetPassword);
const { sendMail } = require(utilsSendMail);
const { jwtApproveLogin, jwtVerifyApprovedLogin } = require(utilsApproveLogin);
const cloudinaryUpload = require(utilsCloudUpload);
const {
  USERTABLE,
  TOKENTABLE,
  TOKENREFTABLE,
  LOGINTABLE,
  BASEURL,
} = require(configPath);
const { signupLogger, loginLogger, logoutLogger } = require(middleAuth);

const signupController = async (req, res) => {
  const { name, email, password } = req.body;
  const fileUrl = req.file?.path;
  const subject = "Email Verification";
  const msg = "Please Verify your email to complete the signup process:";
  try {
    const result = await readDataSchema(USERTABLE, email);
    if (result.rows.length === 1) {
      return res.status(400).json({
        msg: "User with this mail already exsist!",
        data: req.body.email,
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    await insertDataSchema(name, email, hashedpassword, fileUrl, USERTABLE);
    const mailVerToken = await jwtTokenGeneration(req);
    signupLogger(
      req,
      res,
      name,
      email,
      password,
      hashedpassword,
      fileUrl,
      mailVerToken
    );
    const verificationLink = `${BASEURL}/Verification?email=${email}&token=${mailVerToken}`;
    sendMail(verificationLink, email, subject, msg);
    if (fileUrl) cloudinaryUpload(fileUrl, "Uploads", email);
    return res.status(201).json({
      msg: "Signup Successful",
      data: `A Verification email is set at your registered mail id EMAIL:${email}`,
    });
  } catch (err) {
    console.error("This is signupController error:", err);
    return res
      .status(500)
      .json({ msg: "Signup Failed", error: err.message || err });
  }
};

const loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await readDataSchema(USERTABLE, email);

    if (!result || result.rows.length === 0) {
      return res
        .status(404)
        .json({ msg: "User not found!", data: req.body.email });
    }

    const user = result.rows[0];
    const ismatch = await bcrypt.compare(password, user.password);
    if (!ismatch) {
      return res
        .status(401)
        .json({ msg: "Invalid Credentials", data: req.body });
    }
    const loginData = await readLoginData(LOGINTABLE, email);
    if (loginData.rows.length === 0) {
      const approveLogin = await jwtApproveLogin(req);
      const { approvetoken, secretKey } = approveLogin;
      await insertLoginData(
        LOGINTABLE,
        email,
        req.ip,
        req.headers["user-agent"],
        approvetoken,
        secretKey,
        false
      );
      const url = `${BASEURL}/approve-login?email=${email}&approveToken=${approvetoken}`;
      const subject = "New Login Activity Detected";
      const msg = `This is your very first login activity from this IP Address: ${req.ip} and Browser: ${req.headers["user-agent"]}. We have sent you this email to ensure the security of your account. If this was not you, please ignore this email.`;
      sendMail(url, email, subject, msg);
      loginLogger(req, res, email, password, {
        type: "approvaltoken",
        token: approvetoken,
      });
      return res.status(401).json({
        msg: "New login activity detected. Please check your email for details.",
        data: "Suspicious Login Attempt",
      });
    }
    const row = loginData.rows[0];
    const isApproved =
      row.approved === true ||
      row.approved === "true" ||
      row.approved === "True" ||
      row.approved === "t" ||
      row.approved === 1 ||
      row.approved === "1";

    if (
      row.ip !== req.ip ||
      row.user_agent !== req.headers["user-agent"] ||
      !isApproved
    ) {
      const approveLogin = await jwtApproveLogin(req);
      const { approvetoken, secretKey } = approveLogin;
      await insertLoginData(
        LOGINTABLE,
        email,
        req.ip,
        req.headers["user-agent"],
        approvetoken,
        secretKey,
        false
      );
      const url = `${BASEURL}/approve-login?email=${email}&approveToken=${approvetoken}`;
      const subject = "New Login Activity Detected";
      const msg = `A new login activity was detected from a different IP Address: ${req.ip} and Browser: ${req.headers["user-agent"]}. We have sent you this email to ensure the security of your account. If this was not you, please ignore this email.`;
      sendMail(url, email, subject, msg);
      loginLogger(req, res, email, password, {
        type: "approvaltoken",
        token: approvetoken,
      });
      return res.status(401).json({
        msg: "New login activity detected from a different IP or Browser. Please check your email for details.",
        data: "Suspicious Login Attempt",
      });
    }
    const { jwtToken } = await jwtGeneration(req);
    loginLogger(req, res, email, password, { type: "JWTToken", token: token });

    await updateLastLogin(USERTABLE, email);

    return res
      .status(200)
      .cookie("jwttoken", jwtToken, {
        httpOnly: true,
        sameSite: "Lax",
        maxAge: 3600000,
      })
      .json({ msg: "Logged In!", data: "Login Successful" });
  } catch (err) {
    return res
      .status(500)
      .json({ msg: "Login Failed!", error: err.message || err });
  }
};

const approveLoginController = async (req, res) => {
  const { email } = req.body;
  try {
    const decoded = await jwtVerifyApprovedLogin(req);
    if (decoded.email !== email) {
      return res.status(400).json({ msg: "Invalid email in token!" });
    }
    console.log("Approve LoginRoute email decoded");
    await updateLoginData(LOGINTABLE, email);
    console.log("Approve LoginRoute email updated");
    const token = await jwtGeneration(req);
    return res
      .status(200)
      .cookie("jwttoken", token, {
        httpOnly: true,
        sameSite: "Lax",
        maxAge: 3600000,
      })
      .json({ msg: "Logged In!", data: "Login Successful" });
  } catch (err) {
    return res.status(500).json({
      msg: "Error approving login",
      error: err.message || err,
    });
  }
};

const logoutController = async (req, res) => {
  const token = req.cookies.jwttoken;
  if (!token) return res.status(400).json({ msg: "No token provided!" });

  try {
    logoutLogger(req, res, token);
    await deleteToken(TOKENTABLE, TOKENREFTABLE, token);
    return res
      .status(200)
      .clearCookie("jwttoken", {
        httpOnly: true,
        sameSite: "Lax",
      })
      .json({ msg: "User Logged out successfully!" });
  } catch (err) {
    res.status(500).json({ msg: "Logout failed!", error: err.message || err });
  }
};

const verifyController = async (req, res) => {
  try {
    const email = await jwtTokenVerification(req);
    if (!email) {
      return res.status(400).json({ msg: "Invalid or expired token!" });
    } else {
      const { jwtToken, secretKey } = await jwtGeneration(req);
      await insertLoginData(
        LOGINTABLE,
        email,
        req.ip,
        req.headers["user-agent"],
        jwtToken,
        secretKey,
        true
      );
      return res
        .status(200)
        .cookie("jwttoken", jwtToken, {
          httpOnly: true,
          sameSite: "Lax",
          maxAge: 3600000,
        })
        .json({
          msg: "Verification Successful",
          data: {
            email: email,
          },
        });
    }
  } catch (err) {
    return res
      .status(500)
      .json({ msg: "Verification Failed", error: err.message || err });
  }
};

const forgotPasswordController = async (req, res) => {
  const email = req.body.email;
  const subject = "Password Reset Request";
  const msg =
    "Please click the link below to reset your password if this is not requested by you, please ignore this email.";
  try {
    const resetToken = await resetTokenGeneration(req);
    const resetLink = `${BASEURL}/reset-password?token=${resetToken}`;
    sendMail(resetLink, email, subject, msg);
    return res.status(200).json({
      msg: "A reset passord email is sent to your registered mail id",
      data: req.body.email,
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Error sending reset password email",
      error: err.message || err,
    });
  }
};

const resetPasswordController = async (req, res) => {
  try {
    const result = await resetTokenValidation(req);
    return res.json({
      msg: "Password reset successfully",
      data: result,
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Error resetting password",
      error: err.message || err,
    });
  }
};

module.exports = {
  signupController,
  loginController,
  approveLoginController,
  logoutController,
  verifyController,
  forgotPasswordController,
  resetPasswordController,
};
