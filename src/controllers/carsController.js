import * as service from '../services/carsService.js';

export const getAllCars = (req, res) => {
  res.json(service.getAll());
};

export const getCarById = (req, res) => {
  const id = Number(req.params.id);
  const car = service.getById(id);
  if (!car) return res.status(404).json({ message: 'Not found' });
  res.json(car);
};

// export const getAllCars = async (req, res) => {
//   try {
//     const cars = await service.getAll();
//     res.json(cars);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Failed to get cars' });
//   }
// };

// export const getCarById = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const car = await service.getById(id);
//     if (!car) return res.status(404).json({ message: 'Not found' });
//     res.json(car);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Failed to get car' });
//   }
// };
