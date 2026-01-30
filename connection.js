const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config();

const hostname = process.env.DATABASE_HOST;
const database = process.env.DATABASE_NAME;
const port = process.env.DATABASE_PORT;
const username = process.env.DATABASE_USER;
const password = process.env.DATABASE_PASSWORD;
const con = mysql.createConnection({
  host: hostname,
  user: username,
  password,
  database,
  port,
});

con.connect(function (err) {
  if (err) throw err;
  console.log("Connected!");
});

module.exports = con;
