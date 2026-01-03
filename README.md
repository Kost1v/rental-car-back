# Rental Car Back (minimal server)

This repository now includes a minimal Express server scaffold to make HTTP requests for testing.

How to run

1. Install dependencies:

```bash
npm install
```

2. Start in development mode (requires nodemon):

```bash
npm run dev
```

or run directly:

```bash
npm start
```

Example requests (after server runs on localhost:3000):

- Get all cars:

```bash
curl http://localhost:3000/cars
```

- Get car by id:

```bash
curl http://localhost:3000/cars/1
```

- Create car:

```bash
curl -X POST http://localhost:3000/cars -H "Content-Type: application/json" -d '{"make":"Ford","model":"Focus","year":2021}'
```

- Update car:

```bash
curl -X PUT http://localhost:3000/cars/1 -H "Content-Type: application/json" -d '{"model":"Corolla Altis"}'
```

- Delete car:

```bash
curl -X DELETE http://localhost:3000/cars/1
```

Notes

- The project uses in-memory storage for example data. For production use, replace `src/services/carsService.js` with a real database implementation.
