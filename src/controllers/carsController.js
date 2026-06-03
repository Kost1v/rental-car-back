import * as service from '../services/carsService.js';

export const getAllCars = async (req, res) => {
  try {
    // Передаємо параметри запиту (пагінацію та фільтри) у сервіс
    const cars = await service.getAll(req.query);
    res.json(cars);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to get cars' });
  }
};

export const getCarById = async (req, res) => {
  try {
    const id = req.params.id;
    const car = await service.getById(id);

    if (!car) return res.status(404).json({ message: 'Not found' });

    res.json(car);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to get car' });
  }
};
