const mysql = require("mysql2/promise");

let pool;

async function initDB() {

  pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "password",
    database: "webrtc_app",
    connectionLimit: 10
  });

  console.log("MySQL connected");
}

function getDB() {
  if (!pool) {
    throw new Error("DB not initialized");
  }
  return pool;
}

module.exports = {
  initDB,
  getDB
};