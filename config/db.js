// config.js
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost', // Change if needed
  user: 'root',
  password: '', // Your MySQL password
  database: 'transports',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;