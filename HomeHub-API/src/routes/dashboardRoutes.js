const express = require('express');
const router = express.Router();
const { getAllHouses, getHouseById } = require('../controllers/dashboardController');

router.get('/', getAllHouses);


module.exports = router;