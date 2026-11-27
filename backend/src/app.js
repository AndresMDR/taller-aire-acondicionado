import express from 'express';
import cors from 'cors';
import saludRoutes from './routes/salud.routes.js';
import vehiculosRoutes from './routes/vehiculos.routes.js';
import { rutaNoEncontrada, manejarErrores } from './middlewares/errores.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/salud', saludRoutes);
app.use('/api/vehiculos', vehiculosRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);

export default app;