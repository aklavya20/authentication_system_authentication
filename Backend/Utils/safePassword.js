const safePassword = (password) => {
  if (!password) {
    return "No Password PRovided";
  }
  if (password.length > 10) {
    return `[Suspicious Payload Logged] PAYLOAD: ${password}`;
  }
  return "PASSWORD OK";
};

module.exports = safePassword;
