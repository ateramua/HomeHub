import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import houseRoutes from './src/routes/houseRoutes.js'; // ✅ matches default export
import userRoutes from './src/routes/userRoutes.js'; // if you have users

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Mount routes
app.use('/api/houses', houseRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));