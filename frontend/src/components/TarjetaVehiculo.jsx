import { Phone, User } from 'lucide-react'
import { formatoTelefono } from '../utils/formato.js'
import './TarjetaVehiculo.css'

export default function TarjetaVehiculo({ vehiculo }) {
  const { placa, marca, modelo, anio, color, cliente, telefono } = vehiculo
  const detalle = [anio, color].filter(Boolean).join(' · ')

  return (
    <section className="vehiculo">
      <div className="vehiculo__fila">
        <div className="placa" aria-label={`Placa ${placa}`}>
          <span className="placa__pais">COLOMBIA</span>
          <span className="placa__numero">{placa}</span>
        </div>
        <div>
          <h2 className="vehiculo__nombre">
            {marca} {modelo}
          </h2>
          <p className="vehiculo__detalle">{detalle}</p>
        </div>
      </div>

      <div className="vehiculo__cliente">
        <span className="vehiculo__avatar">
          <User size={18} />
        </span>
        <div className="vehiculo__info">
          <p className="vehiculo__cliente-nombre">{cliente}</p>
          {telefono && <p className="vehiculo__telefono">{formatoTelefono(telefono)}</p>}
        </div>
        {telefono && (
          <a className="vehiculo__llamar" href={`tel:${telefono}`} aria-label={`Llamar a ${cliente}`}>
            <Phone size={18} />
          </a>
        )}
      </div>
    </section>
  )
}