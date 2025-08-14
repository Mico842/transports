// controllers/busController.js
const pool = require('../config/db');

// Create bus
exports.createbus= async (req, res) => {
  try {
    const { plate_number,model,driver_id} = req.body;
    const [result] = await pool.query(
      'INSERT INTO bus (plate_number,model,driver_id) VALUES (?, ?, ?)',
      [plate_number,model,driver_id]
    );
    res.json({ message: 'students created successfully', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all 
exports.getbus = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bus');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single bus
exports.getbusById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM drivers WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'bus not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update bus
 exports.updatebus = async (req, res) => {
  try {
    const { plate_number, model, driver_id } = req.body;
    const { id } = req.params;

    await pool.query(
      'UPDATE bus SET plate_number = ?, model = ?, driver_id = ? WHERE id = ?',
      [plate_number, model, driver_id, id] // ✅ Fixed: added `id`
    );

    res.json({ message: 'Bus updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// Delete bus


exports.deletebus = async (req, res) => {
  try {
    await pool.query('DELETE FROM bus WHERE id=?', [req.params.id]);
    res.json({ message: 'bus deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};