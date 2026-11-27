export function rutaNoEncontrada(req, res) {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
}

// Express reconoce un manejador de errores porque tiene 4 parámetros
export function manejarErrores(error, req, res, next) {
  const estado = error.estado || 500;

  if (estado === 500) console.error(error);

  res.status(estado).json({
    mensaje: estado === 500 ? 'Error interno del servidor' : error.message,
  });
}