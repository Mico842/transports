// migration.js
const pool = require('./config/db');

async function runMigration() {
  try {
    // Create database if it doesn't exist
    await pool.query("CREATE DATABASE IF NOT EXISTS transports");
    await pool.query("USE transports");

    // Create transports table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS drivers (
        id INT AUTO_INCREMENT PRIMARY KEY,
       f_name VARCHAR(50) NOT NULL,
    l_name VARCHAR(100) NOT NULL,
       email VARCHAR(100) NOT NULL,
       gender VARCHAR(100) NOT NULL,
        
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
     // Create bus table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS bus (
        id INT AUTO_INCREMENT PRIMARY KEY,
       plate_number VARCHAR(50) NOT NULL,
    model VARCHAR(100) NOT NULL,
       driver_id VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Migration completed: 'drivers' table ready!");
    process.exit(0);
  } catch (err) {
    console.error(" Migration failed:", err.message);
    process.exit(1);
  }
}

runMigration();
