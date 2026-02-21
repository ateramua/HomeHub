const express = require('express');
const router = express.Router();
const { getAllHouses, getHouseById } = require('../controllers/contactController');

router.get('/', getAllHouses);


module.exports = router;