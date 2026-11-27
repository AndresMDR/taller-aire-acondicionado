import { consultarHistorial } from '../services/vehiculos.service.js';

export async function consultarPorPlaca(req, res) {
  res.json(await consultarHistorial(req.params.placa));
}