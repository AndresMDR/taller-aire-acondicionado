import { Router } from 'express';
import { consultarPorPlaca } from '../controllers/vehiculos.controller.js';

const router = Router();

router.get('/:placa', consultarPorPlaca);

export default router;