const serverlessMysql = require("serverless-mysql");

const db = serverlessMysql({
  config: {
    host: "localhost",
    database: "shinarone",
    user: "root",
    password: "",
    port: 5000,
  },
});

module.exports = db;