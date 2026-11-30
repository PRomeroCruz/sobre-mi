import { useEffect } from 'react'
import { IdiomaProvider, useIdioma } from './idioma.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SobreMi from './components/SobreMi.jsx'
import Habilidades from './components/Habilidades.jsx'
import Proyectos from './components/Proyectos.jsx'
import Trayectoria from './components/Trayectoria.jsx'
import Contacto from './components/Contacto.jsx'
import Pie from './components/Pie.jsx'

// Brillo que sigue al ratón dentro de las tarjetas
function useBrilloTarjetas() {
  useEffect(() => {
    const alMover = (e) => {
      const tarjeta = e.target.closest?.('.tarjeta--interactiva')
      if (!tarjeta) return
      const r = tarjeta.getBoundingClientRect()
      tarjeta.style.setProperty('--x', `${e.clientX - r.left}px`)
      tarjeta.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', alMover, { passive: true })
    return () => document.removeEventListener('pointermove', alMover)
  }, [])
}

// Enlace para usuarios de teclado (solo visible al pulsar Tab)
function SaltarContenido() {
  const { idioma } = useIdioma()
  return (
    <a href="#sobre-mi" className="saltar-contenido">
      {idioma === 'es' ? 'Saltar al contenido' : 'Skip to content'}
    </a>
  )
}

export default function App() {
  useBrilloTarjetas()

  return (
    <IdiomaProvider>
      <SaltarContenido />
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Habilidades />
        <Proyectos />
        <Trayectoria />
        <Contacto />
      </main>
      <Pie />
    </IdiomaProvider>
  )
}
