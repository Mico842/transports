// routes/busrouter.js
const express = require('express');
const router = express.Router();
const busController = require('../controllers/bus')


    router.post('/create',busController.createbus);
    router.get('/Alltransports',busController.getbus);
  router.put('/update/:id',busController.updatebus);
   router.delete('/delete/:id',busController.deletebus);
module.exports = router;