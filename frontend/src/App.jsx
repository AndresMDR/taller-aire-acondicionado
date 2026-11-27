import { useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Encabezado from './components/Encabezado.jsx'
import BuscadorPlaca from './components/BuscadorPlaca.jsx'
import { EstadoVacio, Cargando, MensajeError } from './components/Estados.jsx'
import Resultado from './components/Resultado.jsx'
import { consultarPlaca } from './services/api.js'
import './App.css'

export default function App() {
  const [estado, setEstado] = useState('vacio') // vacio | cargando | error | listo
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')
  const ultimaBusqueda = useRef(0)

  async function buscar(placa) {
    const numero = ++ultimaBusqueda.current
    setEstado('cargando')

    try {
      const resultado = await consultarPlaca(placa)
      if (numero !== ultimaBusqueda.current) return // llegó una búsqueda más nueva
      setDatos(resultado)
      setEstado('listo')
    } catch (excepcion) {
      if (numero !== ultimaBusqueda.current) return
      setError(excepcion.message)
      setEstado('error')
    }
  }

  return (
    <div className="app">
      <Encabezado />
      <BuscadorPlaca onBuscar={buscar} cargando={estado === 'cargando'} />

      <main className="contenido">
        <AnimatePresence mode="wait">
          {estado === 'vacio' && <EstadoVacio key="vacio" />}
          {estado === 'cargando' && <Cargando key="cargando" />}
          {estado === 'error' && <MensajeError key="error" mensaje={error} />}
          {estado === 'listo' && <Resultado key="listo" datos={datos} />}
        </AnimatePresence>
      </main>
    </div>
  )
}