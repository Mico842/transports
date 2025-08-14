// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const busroutes = require('./routes/bus');
const driverroutes= require('./routes/drivers');
app.use(cors());
app.use(express.json());

app.use('/api/bus',busroutes);
app.use('/api/driver',driverroutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log('server is running successifully ')
  console.log(`Server running on http://localhost:${PORT}`);
});