import { CarsCollection } from '../db/models/cars.js';

export const getAll = async (query = {}) => {
  const { brand, rentalPrice, minMileage, maxMileage } = query;

  const filter = {};

  // Фільтрація за брендом (лише якщо бренд передано і він не пустий)
  if (brand && brand.trim() !== '') {
    filter.brand = brand;
  }

  // Фільтрація за ціною
  if (rentalPrice && rentalPrice.trim() !== '') {
    filter.rentalPrice = rentalPrice;
  }

  // Фільтрація за пробігом (строго перевіряємо, щоб це були реальні числа, а не NaN чи пусті рядки)
  const minNum = parseInt(minMileage);
  const maxNum = parseInt(maxMileage);

  if (!isNaN(minNum) || !isNaN(maxNum)) {
    filter.mileage = {};
    if (!isNaN(minNum)) filter.mileage.$gte = minNum;
    if (!isNaN(maxNum)) filter.mileage.$lte = maxNum;
  }

  // Робимо лог у консоль бекенду, щоб побачити який саме фільтр сформувався
  console.log(' СФОРМОВАНИЙ ФІЛЬТР ДЛЯ MONGODB:', filter);

  // Отримуємо автомобілі з бази
  const cars = await CarsCollection.find(filter);

  return {
    cars,
    page: 1,
    totalPages: 1,
    totalCars: cars.length,
  };
};

export const getById = async (carId) => {
  const car = await CarsCollection.findOne({ id: String(carId) });
  return car;
};
