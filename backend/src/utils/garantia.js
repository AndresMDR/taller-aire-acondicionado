const DIAS_POR_VENCER = 15;
const MS_POR_DIA = 86_400_000;

export const ESTADO = Object.freeze({
  SIN_GARANTIA: 'sin_garantia',
  VENCIDA: 'vencida',
  POR_VENCER: 'por_vencer',
  VIGENTE: 'vigente',
});

// Decide el estado de una garantía según su fecha de vencimiento (formato 'AAAA-MM-DD')
export function calcularEstado(vence, garantiaMeses, hoy = new Date()) {
  if (!garantiaMeses) return ESTADO.SIN_GARANTIA;

  const inicioDeHoy = new Date(hoy);
  inicioDeHoy.setHours(0, 0, 0, 0);
  const dias = Math.round((new Date(`${vence}T00:00:00`) - inicioDeHoy) / MS_POR_DIA);

  if (dias < 0) return ESTADO.VENCIDA;
  if (dias <= DIAS_POR_VENCER) return ESTADO.POR_VENCER;
  return ESTADO.VIGENTE;
}

export const estaActiva = (estado) =>
  estado === ESTADO.VIGENTE || estado === ESTADO.POR_VENCER;