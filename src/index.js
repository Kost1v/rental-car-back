import express from 'express';
import cors from 'cors';
import carsRouter from './routes/cars.js';
import { getEnvVar } from './utils/getEnvVar.js';
import { initMongoDB } from './db/initMongoDB.js';
import { getAllCars } from './controllers/carsController.js';

const PORT = Number(getEnvVar('PORT', '3000'));

const app = express();
app.use(cors());
app.use(express.json());

app.use('/cars', carsRouter);

app.use((req, res) => {
	res.status(404).json({ message: 'Not found' });
});

app.use((err, req, res, next) => {
	console.error(err);
	res.status(500).json({ message: 'Internal Server Error' });
});

initMongoDB();
app.get('/cars', async (req, res) => {
	const cars = await getAllCars();
	
	res.status(200).json({
    data: cars,
  });
});
app.listen(PORT, () => {
	console.log(`Server listening on http://localhost:${PORT}`);	
});