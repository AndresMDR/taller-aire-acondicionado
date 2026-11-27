import { obtenerHistorialPorPlaca } from '../repositories/vehiculos.repository.js';
import { normalizarPlaca } from '../utils/placa.js';
import { calcularEstado, estaActiva } from '../utils/garantia.js';
import { ErrorHttp } from '../utils/errores.js';

const armarVehiculo = (fila) => ({
  id: fila.vehiculo_id,
  placa: fila.placa,
  marca: fila.marca,
  modelo: fila.modelo,
  anio: fila.anio,
  color: fila.color,
  cliente: fila.cliente,
  telefono: fila.telefono,
});

const armarServicio = (fila, estado) => ({
  id: fila.servicio_id,
  descripcion: fila.descripcion,
  precio: fila.precio,
  tecnico: fila.tecnico,
  garantiaMeses: fila.garantia_meses,
  vence: fila.garantia_meses ? fila.vence : null,
  estado,
});

// Convierte las filas planas de MySQL en: vehículo > facturas > servicios
export function armarHistorial(filas, hoy = new Date()) {
  const facturas = new Map();
  let garantiasVigentes = 0;

  for (const fila of filas) {
    if (!fila.factura_id) continue; // vehículo sin facturas todavía

    if (!facturas.has(fila.factura_id)) {
      facturas.set(fila.factura_id, {
        id: fila.factura_id,
        numero: fila.numero,
        fecha: fila.fecha,
        total: 0,
        servicios: [],
      });
    }
    if (!fila.servicio_id) continue;

    const estado = calcularEstado(fila.vence, fila.garantia_meses, hoy);
    if (estaActiva(estado)) garantiasVigentes++;

    const factura = facturas.get(fila.factura_id);
    factura.total += fila.precio;
    factura.servicios.push(armarServicio(fila, estado));
  }

  const lista = [...facturas.values()];
  return {
    vehiculo: armarVehiculo(filas[0]),
    resumen: {
      totalFacturas: lista.length,
      totalGastado: lista.reduce((suma, factura) => suma + factura.total, 0),
      garantiasVigentes,
    },
    facturas: lista,
  };
}

export async function consultarHistorial(placaIngresada) {
  const placa = normalizarPlaca(placaIngresada);
  const filas = await obtenerHistorialPorPlaca(placa);

  if (filas.length === 0) {
    throw new ErrorHttp(404, `No hay un vehículo con la placa ${placa}`);
  }
  return armarHistorial(filas);
}