const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "getmecab",
  password: "Deep2003",
  port: 5433,
});

module.exports = pool;