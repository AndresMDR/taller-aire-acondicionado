const moneda = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export const formatoMoneda = (valor) => moneda.format(valor)

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

// Convierte '2026-03-10' en '10 mar 2026'
export function formatoFecha(texto) {
  if (!texto) return ''
  const [anio, mes, dia] = texto.split('-').map(Number)
  return `${dia} ${MESES[mes - 1]} ${anio}`
}


// Convierte '3001234567' en '300 123 4567'
export function formatoTelefono(texto) {
  const digitos = String(texto ?? '').replace(/\D/g, '')
  if (digitos.length !== 10) return texto ?? ''
  return `${digitos.slice(0, 3)} ${digitos.slice(3, 6)} ${digitos.slice(6)}`
}