const cassandra = require("cassandra-driver");
const { v4: uuidv4 } = require("uuid");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { configPath } = require(router);
const { ENDPOINT, DATACENTER, DATABASENAME } = require(configPath);

const client = new cassandra.Client({
  contactPoints: [ENDPOINT],
  localDataCenter: DATACENTER,
  keyspace: DATABASENAME,
});

const createTableSchema = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName}(
                   id UUID,
                   name TEXT,
                   email TEXT PRIMARY KEY, 
                   password TEXT,
                   lastlogin TIMESTAMP,
                   file TEXT,
                   isVerified BOOLEAN
  );`;

  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const createTokenTable = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName}( 
          email TEXT, 
          token_value TEXT PRIMARY KEY,
          secretkey TEXT,
          created_at TIMESTAMP
    );`;
  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const createTokenRefTable = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName}(email TEXT PRIMARY KEY, token_value TEXT,created_at TIMESTAMP);`;
  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const createVerificationTable = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName} (token_value TEXT PRIMARY KEY, secretkey TEXT);`;
  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const createResetPasswordTable = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName} (token_value TEXT PRIMARY KEY, secretkey TEXT);`;
  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const createUserAnalyticsTable = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName} (email TEXT, event_type TEXT, event_time TIMESTAMP, page_name TEXT, device_info TEXT, location TEXT, click_component MAP<TEXT, INT>, PRIMARY KEY ((email), event_time)) WITH CLUSTERING ORDER BY (event_time DESC);`;
  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const createLoginTable = async (tableName) => {
  const createTableQuery = `CREATE TABLE IF NOT EXISTS ${tableName} (email TEXT PRIMARY KEY, ip TEXT, user_agent TEXT, approvetoken TEXT, secretkey TEXT, approved BOOLEAN);`;
  try {
    await client.execute(createTableQuery);
    console.log(`✅ ${tableName} Table Created Successfully`);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

const insertDataSchema = async (
  name,
  email,
  password,
  file,
  tableName,
  isVerified = false
) => {
  const id = uuidv4();
  const insertQuery = `INSERT INTO ${tableName}(id,name,email,password,file,isVerified) VALUES(?,?,?,?,?,?);`;
  try {
    await client.execute(
      insertQuery,
      [id, name, email, password, file, isVerified],
      {
        prepare: true,
      }
    );
    console.log(
      `✅ User Added Successfully in ${tableName} table, ID:${id}, NAME:${name}, EMAIL:${email}, PASSWORD:${password}, FILE:${file}`
    );
  } catch (err) {
    console.error("❌ Failed to add user:", err);
    throw err;
  }
};

const insertToken = async (tableName, tokenTable, email, token, secretkey) => {
  const insertQuery = `INSERT INTO ${tableName} (email, token_value, secretkey, created_at) VALUES (?,?,?, toTimestamp(now())) USING TTL 3600;`;
  const insertTokenQuery = `INSERT INTO ${tokenTable} (email,token_value, created_at) VALUES(?,?, toTimestamp(now())) USING TTL 3600;`;
  const selectQuery = `SELECT token_value from ${tokenTable} WHERE email=?;`;
  const deleteQuery = `DELETE FROM ${tableName} WHERE token_value=?;`;
  const deleteTokenQuery = `DELETE FROM ${tokenTable} WHERE email=?;`;
  try {
    const result = await client.execute(selectQuery, [email], {
      prepare: true,
    });
    if (result.rowLength === 0) {
      await client.execute(insertTokenQuery, [email, token], { prepare: true });
    } else {
      const oldToken = result.rows[0].token_value;
      await client.execute(deleteQuery, [oldToken], { prepare: true });
      await client.execute(deleteTokenQuery, [email], { prepare: true });
    }
    await client.execute(insertTokenQuery, [email, token], { prepare: true });
    await client.execute(insertQuery, [email, token, secretkey], {
      prepare: true,
    });
    console.log(
      `✅ Token added Successfully in ${tableName} table, TOKEN:${token}, SECRETKEY:${secretkey}`,
      "\n",
      `✅ Email added Successfully in ${tokenTable} table, EMAIL:${email}, TOKEN::${token}`
    );
  } catch (err) {
    console.error("❌ Failed to add Token:", err);
    throw err;
  }
};

const insertVerificationToken = async (tableName, token, secretkey) => {
  const insertQuery = `INSERT INTO ${tableName} (token_value,secretkey) VALUES (?,?) USING TTL 600`;
  try {
    client.execute(insertQuery, [token, secretkey], { prepare: true });
    console.log(
      `✅ Token added successfully in ${tableName} TOKEN:${token} SECRETKEY:${secretkey}`
    );
  } catch (err) {
    console.error("❌ Failed to add Verification Token:", err);
    throw err;
  }
};

const insertPasswordResetToken = async (tableName, token, secretKey) => {
  const insertQuery = `INSERT INTO ${tableName} (token_value, secretkey) VALUES (?,?) USING TTL 600;`;
  try {
    client.execute(insertQuery, [token, secretKey], { prepare: true });
    console.log(
      `✅ Token added successfully in ${tableName} TOKEN:${token} SECRETKEY:${secretKey}`
    );
  } catch (err) {
    console.error("❌ Failed to add Reset Password Token:", err);
    throw err;
  }
};

const insertUserAnalytics = async (
  tableName,
  email,
  eventType,
  eventTime,
  pageName,
  deviceInfo,
  location,
  clickComponent
) => {
  const insertQuery = `INSERT INTO ${tableName} (email, event_type, event_time, page_name, device_info, location, click_component) VALUES (?, ?, ?, ?, ?, ?, ?);`;
  try {
    await client.execute(
      insertQuery,
      [
        email,
        eventType,
        eventTime,
        pageName,
        deviceInfo,
        location,
        clickComponent,
      ],
      { prepare: true }
    );
    console.log(
      `✅ User Analytics Data added successfully in ${tableName} for EMAIL: ${email}, EVENTTYPE: ${eventType}, EVENTTIME: ${eventTime}, PAGENAME: ${pageName}, DEVICEINFO: ${deviceInfo}, LOCATION: ${location} CLICKCOMPONENT: ${JSON.stringify(
        clickComponent
      )}`
    );
  } catch (err) {
    console.error("❌ Failed to add User Analytics Data:", err);
  }
};

const insertLoginData = async (
  tableName,
  email,
  ip,
  userAgent,
  token,
  secretKey,
  approved
) => {
  const insertQuery = `INSERT INTO ${tableName} (email, ip, user_agent, approvetoken, secretkey, approved) VALUES (?, ?, ?, ?, ?, ?);`;
  try {
    await client.execute(
      insertQuery,
      [email, ip, userAgent, token, secretKey, approved],
      {
        prepare: true,
      }
    );
    console.log(
      `✅ Login Data added successfully in ${tableName} for EMAIL: ${email}, IP: ${ip}, TOKEN: ${token}, SECRETKEY: ${secretKey}, USER_AGENT: ${userAgent}`
    );
  } catch (err) {
    console.error("❌ Failed to add Login Data:", err);
  }
};

const readDataSchema = async (tableName, email) => {
  const readQuery = `SELECT email,password FROM ${tableName} WHERE email = ?;`;
  try {
    const result = await client.execute(readQuery, [email], { prepare: true });
    console.log("✅ User Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to read Data:", err);
    throw err;
  }
};

const readToken = async (tableName, token) => {
  const readQuery = `SELECT secretkey FROM ${tableName} WHERE token_value = ? ;`;
  try {
    const result = await client.execute(readQuery, [token], { prepare: true });
    console.log("✅ JWT Token Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to retrieve JWT token Secret Key");
    throw err;
  }
};

const readVerificationToken = async (tableName, token) => {
  const readQuery = `SELECT secretkey FROM ${tableName} WHERE token_value=?;`;
  try {
    const result = await client.execute(readQuery, [token], { prepare: true });
    console.log("✅ SecretKey Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to retrieve verification token");
    throw err;
  }
};

const readVerificationStatus = async (tableName, email) => {
  const readQuery = `SELECT isVerified FROM ${tableName} WHERE email=?;`;
  try {
    const result = await client.execute(readQuery, [email], { prepare: true });
    console.log("✅ Verification Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to read verification status:", err);
    throw err;
  }
};

const readPasswordResetToken = async (tableName, token) => {
  const readQuery = `SELECT secretkey FROM ${tableName} WHERE token_value=?;`;
  try {
    const result = await client.execute(readQuery, [token], { prepare: true });
    console.log("✅ Password Reset Token Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to read password reset token:", err);
    throw err;
  }
};

const readLoginData = async (tableName, email) => {
  const readQuery = `SELECT ip, user_agent FROM ${tableName} WHERE email = ?;`;
  try {
    const result = await client.execute(readQuery, [email], { prepare: true });
    console.log("✅ Login Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to read login data:", err);
    throw err;
  }
};

const readLoginToken = async (tableName, email) => {
  const readQuery = `SELECT secretkey FROM ${tableName} WHERE email = ?;`;
  try {
    const result = await client.execute(readQuery, [email], { prepare: true });
    console.log("✅ Login Token Data:", result.rows, "\n");
    return result;
  } catch (err) {
    console.error("❌ Failed to read login token:", err);
    throw err;
  }
};

const updateVerification = async (tableName, email) => {
  const updateQuery = `UPDATE ${tableName} SET isVerified = true WHERE email=?`;
  try {
    await client.execute(updateQuery, [email], { prepare: true });
    console.log(
      `✅ Verification status updated for ${email} QUERY:${updateQuery}`
    );
  } catch (err) {
    console.log("❌ Failed to Update Verification Status:", err);
    throw err;
  }
};

const updatePassword = async (tableName, email, newPassword) => {
  const updateQuery = `UPDATE ${tableName} SET password = ? WHERE email = ?;`;
  try {
    await client.execute(updateQuery, [newPassword, email], { prepare: true });
    console.log(
      `✅ Password updated successfully for ${email} QUERY:${updateQuery} `
    );
  } catch (err) {
    console.error("❌ Failed to update password:", err);
    throw err;
  }
};

const updateLastLogin = async (tableName, email) => {
  const updateQuery = `UPDATE ${tableName} SET lastlogin = toTimestamp(now()) WHERE email = ?;`;
  try {
    await client.execute(updateQuery, [email], { prepare: true });
    console.log(
      `✅ Last login updated successfully for ${email} QUERY:${updateQuery}`
    );
  } catch (err) {
    console.error("❌ Failed to update last login:", err);
    throw err;
  }
};

const updateLoginData = async (tableName, email) => {
  const updateQuery = `UPDATE ${tableName} SET approved = true WHERE email = ?;`;
  try {
    await client.execute(updateQuery, [email], { prepare: true });
    console.log(
      `✅ Login Data updated successfully for EMAIL:${email} QUERY:${updateQuery}`
    );
  } catch (err) {
    console.error("❌ Failed to update login data:", err);
    throw err;
  }
};

const updateProfileURL = async (tableName, email, fileUrl) => {
  const updateQuery = `UPDATE ${tableName} SET file = ? WHERE email = ?;`;
  try {
    await client.execute(updateQuery, [fileUrl, email], { prepare: true });
    console.log(
      `✅ Profile URL updated successfully for ${email} QUERY:${updateQuery}`
    );
  } catch (err) {
    console.error("❌ Failed to update login data:", err);
    throw err;
  }
};

const deleteToken = async (tableName, tokenTable, token) => {
  const deleteQuery = `DELETE FROM ${tableName} WHERE token_value=? ;`;
  const deleteTokenQuery = `DELETE FROM ${tokenTable} WHERE email=? ;`;
  const selectQuery = `SELECT email FROM ${tableName} WHERE token_value=? ;`;
  try {
    const oldToken = await client.execute(selectQuery, [token], {
      prepare: true,
    });
    const email = oldToken.rows[0].email;
    await client.execute(deleteTokenQuery, [email], { prepare: true });
    await client.execute(deleteQuery, [token], { prepare: true });
    console.log("✅ Token deleted successfully");
  } catch (err) {
    console.error("❌ Token deletion failed!", err);
    throw err;
  }
};

module.exports = {
  createTableSchema,
  createTokenTable,
  createTokenRefTable,
  createVerificationTable,
  createResetPasswordTable,
  createUserAnalyticsTable,
  createLoginTable,

  insertDataSchema,
  insertToken,
  insertVerificationToken,
  insertPasswordResetToken,
  insertUserAnalytics,
  insertLoginData,

  readDataSchema,
  readToken,
  readVerificationToken,
  readVerificationStatus,
  readPasswordResetToken,
  readLoginData,
  readLoginToken,

  updateVerification,
  updatePassword,
  updateLastLogin,
  updateLoginData,
  updateProfileURL,

  deleteToken,
};
