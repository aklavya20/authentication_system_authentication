const cassandra = require("cassandra-driver");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const connectToCassandra = async (
  endpoint,
  dataCenter,
  databaseName,
  attempt,
  maxtries,
  delay,
  strategy,
  factor
) => {
  for (let i = attempt; i <= maxtries; i++) {
    try {
      const createKeyspaceQuery = `CREATE KEYSPACE IF NOT EXISTS ${databaseName} WITH replication = {'class':'${strategy}','replication_factor':${factor}}`;
      const tempclient = new cassandra.Client({
        contactPoints: [endpoint],
        localDataCenter: dataCenter,
      });

      await tempclient.connect();
      await tempclient.execute(createKeyspaceQuery);
      console.log(`✅ ${databaseName} created successfully`);
      await tempclient.shutdown();

      const client = new cassandra.Client({
        contactPoints: [endpoint],
        localDataCenter: dataCenter,
        keyspace: databaseName,
      });
      await client.connect();
      console.log("✅ Connected to Cassandra");
      return client;
    } catch (err) {
      console.error(`❌ Failed to connect Attempt No.${i}`, err);
      if (i === maxtries) {
        throw err;
      }
      await sleep(delay);
    }
  }
};

module.exports = connectToCassandra;
     