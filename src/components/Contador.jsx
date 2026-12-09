import { useEffect, useRef, useState } from 'react'

// Número que cuenta desde 0 hasta su valor cuando aparece en pantalla
export default function Contador({ valor, duracion = 1400 }) {
  const final = parseInt(valor, 10)
  const sufijo = String(valor).replace(/^\d+/, '') // p. ej. el "+" de "370+"
  const ref = useRef(null)
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const el = ref.current
    const sinAnimacion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!el || isNaN(final) || sinAnimacion || !('IntersectionObserver' in window)) {
      setActual(final)
      return
    }
    let frame
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      const inicio = performance.now()
      const paso = (ahora) => {
        const progreso = Math.min((ahora - inicio) / duracion, 1)
        const suavizado = 1 - Math.pow(1 - progreso, 3)
        setActual(Math.round(final * suavizado))
        if (progreso < 1) frame = requestAnimationFrame(paso)
      }
      frame = requestAnimationFrame(paso)
    }, { threshold: 0.5 })
    observador.observe(el)
    return () => {
      observador.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [final, duracion])

  if (isNaN(final)) return <span>{valor}</span>
  return (
    <span ref={ref}>
      {actual}
      {sufijo}
    </span>
  )
}
