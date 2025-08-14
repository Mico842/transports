// routes/driversrouter.js
const express = require('express');
const router = express.Router();
const driversController = require('../controllers/drivers')


    router.post('/create',driversController.createdrivers);
    router.get('/Alltransports',driversController.getdrivers);
  router.put('/update/:id',driversController.updatedrivers);
   router.delete('/delete/:id',driversController.deletedrivers);
module.exports = router;