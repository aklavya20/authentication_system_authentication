const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsSchema, configPath } = require(router);
const {
  createTableSchema,
  createTokenTable,
  createTokenRefTable,
  createVerificationTable,
  createResetPasswordTable,
  createUserAnalyticsTable,
  createLoginTable,
} = require(utilsSchema);
const {
  USERTABLE,
  TOKENTABLE,
  TOKENREFTABLE,
  VERIFICATIONTABLE,
  RESETTABLE,
  ANALYTICSTABLE,
  LOGINTABLE,
} = require(configPath);

const tableInit = async () => {
  await createTableSchema(USERTABLE);
  await createTokenTable(TOKENTABLE);
  await createTokenRefTable(TOKENREFTABLE);
  await createVerificationTable(VERIFICATIONTABLE);
  await createResetPasswordTable(RESETTABLE);
  await createUserAnalyticsTable(ANALYTICSTABLE);
  await createLoginTable(LOGINTABLE);
};

module.exports = tableInit;
