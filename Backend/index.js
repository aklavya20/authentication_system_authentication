require("dotenv").config();
const path = require("path");
const router = path.join(__dirname, "path.js");
const { appPath, configPath, utilsDB, utilsTabIn } = require(router);
const app = require(appPath);
const {
  PORT,
  HOST,
  ENDPOINT,
  DATACENTER,
  DATABASENAME,
  MAXTRIES,
  DELAY,
  STRATEGY,
  REPLICATION_FACTOR,
} = require(configPath);
const connectToCassandra = require(utilsDB);
const tableInit = require(utilsTabIn);

const serverStart = async () => {
  try {
    await connectToCassandra(
      ENDPOINT,
      DATACENTER,
      DATABASENAME,
      1,
      MAXTRIES,
      DELAY,
      STRATEGY,
      REPLICATION_FACTOR
    );
    await tableInit();

    app.listen(PORT, HOST, () => {
      console.log(`✅ Server Started on http://${HOST}:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Initialization error:", err.message);
    process.exit(1);
  }
};

serverStart();
