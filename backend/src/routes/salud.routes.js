import { Router } from 'express';
import { pool } from '../config/db.js';

const router = Router();

// Confirma que el servidor y la base de datos funcionan
router.get('/', async (req, res) => {
  const [filas] = await pool.query('SELECT COUNT(*) AS vehiculos FROM vehiculos');
  res.json({ ok: true, vehiculos: filas[0].vehiculos });
});

export default router;