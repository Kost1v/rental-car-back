// src/db/models/cars.js

import { model, Schema } from 'mongoose';

const carsSchema = new Schema(
  {
    // Оскільки в твоєму JSON вже є власне ID (UUID), ми зберігаємо його як рядок.
    // MongoDB все одно створить свій внутрішній _id.
    id: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    img: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    fuelConsumption: {
      type: String, // "10.5" у форматі рядка
      required: true,
    },
    engineSize: {
      type: String, // "3.6L V6"
      required: true,
    },
    accessories: {
      type: [String], // Масив рядків
      required: true,
      default: [],
    },
    functionalities: {
      type: [String], // Масив рядків
      required: true,
      default: [],
    },
    rentalPrice: {
      type: String, // "40"
      required: true,
    },
    rentalCompany: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    rentalConditions: {
      type: [String], // Масив рядків
      required: true,
      default: [],
    },
    mileage: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true, // Додає createdAt та updatedAt
    versionKey: false, 
  },
);

// Створюємо та експортуємо модель
export const CarsCollection = model('cars', carsSchema);
