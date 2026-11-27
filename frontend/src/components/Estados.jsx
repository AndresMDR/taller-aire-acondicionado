import { motion } from 'motion/react'
import { Snowflake, SearchX } from 'lucide-react'
import './Estados.css'

const entrada = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3 },
}

export function EstadoVacio() {
  return (
    <motion.div className="estado" {...entrada}>
      <div className="estado__icono estado__icono--pulso">
        <Snowflake size={36} />
      </div>
      <h2>Consulta un vehículo</h2>
      <p>Escribe la placa para ver todo el trabajo realizado, sus facturas y el estado de cada garantía.</p>
    </motion.div>
  )
}

export function Cargando() {
  return (
    <motion.div className="cargando" {...entrada} aria-busy="true" aria-live="polite">
      <div className="esqueleto esqueleto--vehiculo" />
      <div className="cargando__cifras">
  <div className="esqueleto esqueleto--cifra esqueleto--ancha" />
  <div className="esqueleto esqueleto--cifra" />
  <div className="esqueleto esqueleto--cifra" />
</div>
      <div className="esqueleto esqueleto--factura" />
      <div className="esqueleto esqueleto--factura" />
    </motion.div>
  )
}

export function MensajeError({ mensaje }) {
  return (
    <motion.div
      className="estado"
      initial={{ opacity: 0, x: 0 }}
      animate={{ opacity: 1, x: [0, -8, 8, -5, 5, 0] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="alert"
    >
      <div className="estado__icono estado__icono--error">
        <SearchX size={36} />
      </div>
      <h2>No se pudo consultar</h2>
      <p>{mensaje}</p>
    </motion.div>
  )
}