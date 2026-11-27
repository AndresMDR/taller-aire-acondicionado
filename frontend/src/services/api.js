// Consulta el historial de un vehículo en el backend
export async function consultarPlaca(placa) {
  let respuesta
  try {
    respuesta = await fetch(`/api/vehiculos/${encodeURIComponent(placa)}`)
  } catch {
    throw new Error('No hay conexión con el servidor. Revisa que el backend esté encendido.')
  }

  const datos = await respuesta.json().catch(() => ({}))

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || 'No se pudo consultar. Intenta de nuevo.')
  }
  return datos
}