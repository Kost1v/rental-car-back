import express from 'express';
import cors from 'cors';
import carsRouter from './routes/cars.js';
import { getEnvVar } from './utils/getEnvVar.js';
import { initMongoDB } from './db/initMongoDB.js';
import { CarsCollection } from './db/models/cars.js';

import mongoose from 'mongoose'; // Якщо імпорту mongoose ще немає зверху файлу
const PORT = Number(getEnvVar('PORT', '3000'));


mongoose.connection.once('open', async () => {
  try {
    console.log('\n================ ДІАГНОСТИКА ТА СІДИНГ ================');

    // Перевіряємо скільки машин є в колекції
    const count = await CarsCollection.countDocuments({});
    console.log(` Знайдено машин у базі даних: ${count}`);

    if (count === 0) {
      console.log(
        ' База порожня! Створюємо тестовий автомобіль для фронтенду...',
      );

      const testCar = {
        id: 'test-id-12345',
        year: 2022,
        brand: 'Volvo',
        model: 'XC60',
        type: 'SUV',
        img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341',
        description:
          'Premium SUV with excellent safety features and hybrid engine.',
        fuelConsumption: '7.5',
        engineSize: '2.0L',
        accessories: ['Leather seats', 'Panoramic roof', 'Premium sound'],
        functionalities: ['Adaptive Cruise Control', 'Lane Assist'],
        rentalPrice: '45',
        rentalCompany: 'Luxury Cars',
        address: 'Ukraine, Lviv, Stepana Bandery Street',
        rentalConditions: ['Minimum age: 21', 'Driving experience: 2 years'],
        mileage: 25000,
      };

      await CarsCollection.create(testCar);
      console.log(' Тестовий автомобіль успішно додано в MongoDB Atlas!');
    }

    console.log('=======================================================\n');
  } catch (err) {
    console.error('Помилка під час діагностики/сідингу:', err);
  }
});

const app = express();
app.use(cors());
app.use(express.json());

// Підключаємо роутер для автомобілів
app.use('/cars', carsRouter);

// Додаємо роут для брендів (фронтенд робить запит на /brands)
app.get('/brands', async (req, res) => {
  try {
    const brands = await CarsCollection.distinct('brand');
    res.status(200).json(brands);
  } catch (error) {
		res.status(500).json({ message: 'Failed to fetch brands' });
		console.log(error);
  }
});

app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

initMongoDB();

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
