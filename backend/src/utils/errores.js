// Error con código HTTP (404, 400, etc.) para responder con el estado correcto
export class ErrorHttp extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}