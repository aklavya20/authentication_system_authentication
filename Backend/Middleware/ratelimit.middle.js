const rateLimit = require("express-rate-limit");

const rateLimiter = rateLimit({
  windowMs: 6 * 60 * 1000,
  max: 6,
  message: {
    status: 429,
    error: "Too many requests, Please try after sometime",
  },
  standardHeaders: false,
  legacyHeaders: false,
});

module.exports = rateLimiter;
