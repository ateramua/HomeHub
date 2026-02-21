// src/routes/houseRoutes.js
import express from 'express';
import {
  getHouses,
  getHouseById,
  createHouse,
  updateHouse,
  deleteHouse
} from '../controllers/houseController.js';

const router = express.Router();

// Routes
router.get('/', getHouses);          // GET /api/houses
router.get('/:id', getHouseById);    // GET /api/houses/:id
router.post('/', createHouse);       // POST /api/houses
router.put('/:id', updateHouse);     // PUT /api/houses/:id
router.delete('/:id', deleteHouse);  // DELETE /api/houses/:id

export default router;  // ES Module export