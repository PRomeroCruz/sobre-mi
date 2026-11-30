import { useEffect, useRef, useState } from 'react'

// Hace aparecer su contenido con una animación suave
// cuando entra en pantalla al hacer scroll.
// Uso: <Revelar retraso={100}> ... </Revelar>
export default function Revelar({ as: Etiqueta = 'div', retraso = 0, className = '', children, ...resto }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    <Etiqueta
      ref={ref}
      className={`revelar ${visible ? 'revelar--visible' : ''} ${className}`}
      style={{ transitionDelay: `${retraso}ms` }}
      {...resto}
    >
      {children}
    </Etiqueta>
  )
}
