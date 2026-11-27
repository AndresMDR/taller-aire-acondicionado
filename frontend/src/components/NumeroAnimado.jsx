import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

// Muestra un número que "cuenta" desde 0 hasta su valor
export default function NumeroAnimado({ valor, formato = (numero) => numero }) {
  const reducir = useReducedMotion()
  const contador = useMotionValue(0)
  const texto = useTransform(contador, (numero) => formato(Math.round(numero)))

  useEffect(() => {
    const control = animate(contador, valor, { duration: reducir ? 0 : 1.1, ease: 'easeOut' })
    return () => control.stop()
  }, [valor, contador, reducir])

  return <motion.span>{texto}</motion.span>
}