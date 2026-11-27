import { useState } from 'react'
import { motion } from 'motion/react'
import { Search, LoaderCircle } from 'lucide-react'
import './BuscadorPlaca.css'

export default function BuscadorPlaca({ onBuscar, cargando }) {
  const [placa, setPlaca] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    const limpia = placa.trim()
    if (limpia) onBuscar(limpia)
  }

  return (
    <motion.form
      className="buscador"
      onSubmit={enviar}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
    >
      <Search className="buscador__icono" size={20} aria-hidden="true" />
      <input
        className="buscador__campo"
        type="text"
        value={placa}
        onChange={(evento) => setPlaca(evento.target.value.toUpperCase())}
        placeholder="Placa, ej. ABC123"
        maxLength={10}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        enterKeyHint="search"
        aria-label="Placa del vehículo"
      />
      <motion.button
        className="buscador__boton"
        type="submit"
        disabled={!placa.trim()}
        whileTap={{ scale: 0.95 }}
      >
        {cargando ? <LoaderCircle className="girar" size={20} /> : 'Buscar'}
      </motion.button>
    </motion.form>
  )
}