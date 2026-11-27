import { pool } from '../config/db.js';

const SQL_HISTORIAL = `
  SELECT v.id AS vehiculo_id, v.placa, v.marca, v.modelo, v.anio, v.color,
         c.nombre AS cliente, c.telefono,
         f.id AS factura_id, f.numero, f.fecha,
         s.id AS servicio_id, s.descripcion, s.precio, s.garantia_meses,
         DATE_ADD(f.fecha, INTERVAL s.garantia_meses MONTH) AS vence,
         t.nombre AS tecnico
  FROM vehiculos v
  JOIN clientes c ON c.id = v.cliente_id
  LEFT JOIN facturas f ON f.vehiculo_id = v.id
  LEFT JOIN servicios s ON s.factura_id = f.id
  LEFT JOIN tecnicos t ON t.id = s.tecnico_id
  WHERE v.placa = ?
  ORDER BY f.fecha DESC, s.id
`;

// Devuelve las filas planas del historial de una placa (vacío si no existe)
export async function obtenerHistorialPorPlaca(placa) {
  const [filas] = await pool.query(SQL_HISTORIAL, [placa]);
  return filas;
}