import { motion } from 'motion/react'
import { Snowflake } from 'lucide-react'
import './Encabezado.css'

export default function Encabezado() {
  return (
    <header className="encabezado">
      <div className="encabezado__fondo" aria-hidden="true" />
      <motion.div
        className="marca"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="marca__logo">
          <Snowflake size={26} strokeWidth={2.2} />
        </span>
        <div>
          <h1 className="marca__nombre">Thermo Refrigeración</h1>
          <p className="marca__lema">Historial y garantías por placa</p>
        </div>
      </motion.div>
    </header>
  )
}