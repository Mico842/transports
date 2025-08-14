// controllers/driversController.js
const pool = require('../config/db');

// Create drivers
exports.createdrivers= async (req, res) => {
  try {
    const { f_name,l_name,email,gender} = req.body;
    const [result] = await pool.query(
      'INSERT INTO drivers (f_name,l_name,email,gender) VALUES (?, ?, ?,?)',
      [f_name,l_name,email,gender]
    );
    res.json({ message: 'students created successfully', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all drivers
exports.getdrivers = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM drivers');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single drivers
exports.getdriversById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM drivers WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'drivers not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update drivers
exports.updatedrivers = async (req, res) => {
  try {
    const { f_name,l_name,email,gender } = req.body;
    const { id } = req.params;
    await pool.query(
      'UPDATE drivers SET f_name=?,l_name=?,email=?,gender=? WHERE id = ?',
      [f_name,l_name,email,gender]
    );
    res.json({ message: 'drivers updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Delete drivers


exports.deletedrivers = async (req, res) => {
  try {
    await pool.query('DELETE FROM drivers WHERE id=?', [req.params.id]);
    res.json({ message: 'drivers deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};