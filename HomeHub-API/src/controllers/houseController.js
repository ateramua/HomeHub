// src/controllers/houseController.js
import { houses } from '../storage/houseRepository.js';

// GET all houses
export const getHouses = (req, res) => {
  res.json(houses);
};

// GET house by ID
export const getHouseById = (req, res) => {
  const house = houses.find(h => h.id === parseInt(req.params.id));
  if (!house) return res.status(404).json({ error: 'House not found' });
  res.json(house);
};

// POST create a new house
export const createHouse = (req, res) => {
  const newHouse = { id: houses.length + 1, ...req.body };
  houses.push(newHouse);
  res.status(201).json(newHouse);
};

// PUT update house
export const updateHouse = (req, res) => {
  const house = houses.find(h => h.id === parseInt(req.params.id));
  if (!house) return res.status(404).json({ error: 'House not found' });

  Object.assign(house, req.body);
  res.json(house);
};

// DELETE house
export const deleteHouse = (req, res) => {
  const index = houses.findIndex(h => h.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'House not found' });

  const deleted = houses.splice(index, 1);
  res.json(deleted[0]);
};