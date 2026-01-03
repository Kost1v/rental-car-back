import { CarsCollection } from "../db/models/cars.js";

export const getAll = async () => {
  const cars = await CarsCollection.find();
  return cars;
};

export const getById = async (carId) => {
  const car = await CarsCollection.findById(carId);
  return car;
};

// let nextId = 3;

// export const getAll = () => cars;

// export const getById = (id) => cars.find((c) => c.id === id);

// export const create = (data) => {
//   const newCar = { id: nextId++, ...(data || {}) };
//   cars.push(newCar);
//   return newCar;
// };

// export const update = (id, data) => {
//   const idx = cars.findIndex((c) => c.id === id);
//   if (idx === -1) return null;
//   cars[idx] = { ...cars[idx], ...(data || {}) };
//   return cars[idx];
// };

// export const remove = (id) => {
//   const idx = cars.findIndex((c) => c.id === id);
//   if (idx === -1) return false;
//   cars.splice(idx, 1);
//   return true;
// };
