import { motion } from 'motion/react'
import TarjetaVehiculo from './TarjetaVehiculo.jsx'
import ResumenCifras from './ResumenCifras.jsx'
import './Resultado.css'

const contenedor = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  salida: { opacity: 0, transition: { duration: 0.2 } },
}

const pieza = {
  oculto: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 26 } },
}

export default function Resultado({ datos }) {
  return (
    <motion.div
      className="resultado"
      variants={contenedor}
      initial="oculto"
      animate="visible"
      exit="salida"
    >
      <motion.div variants={pieza}>
        <TarjetaVehiculo vehiculo={datos.vehiculo} />
      </motion.div>
      <motion.div variants={pieza}>
        <ResumenCifras resumen={datos.resumen} />
      </motion.div>
    </motion.div>
  )
}