// src/db/models/cars.js
import { model, Schema } from 'mongoose';

const carsSchema = new Schema(
  {
    // Зберігаємо UUID як рядок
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
    // Міняємо на Schema.Types.Mixed, щоб поле приймало і числа, і рядки ("10.5" або 10.5)
    fuelConsumption: {
      type: Schema.Types.Mixed,
      required: true,
    },
    engineSize: {
      type: String,
      required: true,
    },
    accessories: {
      type: [String],
      required: true,
      default: [],
    },
    functionalities: {
      type: [String],
      required: true,
      default: [],
    },
    // ВИПРАВЛЕНО: міняємо на Mixed, бо в базі у тебе лежить Число 40, а не рядок "40"
    rentalPrice: {
      type: Schema.Types.Mixed,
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
      type: [String],
      required: true,
      default: [],
    },
    mileage: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const CarsCollection = model('cars', carsSchema, 'cars');
