import { useEffect, useState } from 'react'
import { useIdioma } from '../idioma.jsx'
import { datos } from '../data.js'
import { IconoSol, IconoLuna, IconoMenu, IconoCerrar } from './Iconos.jsx'

export default function Navbar() {
  const { t, idioma, setIdioma } = useIdioma()
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema || 'oscuro')
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [conBorde, setConBorde] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [activa, setActiva] = useState('')

  const enlaces = [
    { href: '#sobre-mi', texto: t.nav.sobreMi },
    { href: '#habilidades', texto: t.nav.habilidades },
    { href: '#proyectos', texto: t.nav.proyectos },
    { href: '#trayectoria', texto: t.nav.trayectoria },
    { href: '#contacto', texto: t.nav.contacto },
  ]

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem('tema', tema)
    } catch (e) {
      /* no pasa nada */
    }
  }, [tema])

  // Borde de la barra y barra de progreso al hacer scroll
  useEffect(() => {
    const alScroll = () => {
      setConBorde(window.scrollY > 10)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgreso(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  // Marca en el menú la sección que se está viendo
  useEffect(() => {
    const secciones = document.querySelectorAll('main section[id]')
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActiva(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    secciones.forEach((s) => observador.observe(s))
    return () => observador.disconnect()
  }, [])

  return (
    <header className={`navbar ${conBorde ? 'navbar--borde' : ''}`}>
      <nav className="navbar__contenido contenedor">
        <a href="#inicio" className="navbar__logo">
          <span className="navbar__marca">{datos.iniciales}</span>
          <span className="navbar__nombre">{datos.nombreCorto}</span>
        </a>

        <ul className={`navbar__enlaces ${menuAbierto ? 'abierto' : ''}`}>
          {enlaces.map((e) => (
            <li key={e.href}>
              <a
                href={e.href}
                onClick={() => setMenuAbierto(false)}
                className={activa === e.href.slice(1) ? 'activo' : ''}
                aria-current={activa === e.href.slice(1) ? 'true' : undefined}
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__acciones">
          {/* Selector de idioma */}
          <div className="selector-idioma" role="group" aria-label={t.nav.idioma}>
            {['es', 'en'].map((cod) => (
              <button
                key={cod}
                className={idioma === cod ? 'activo' : ''}
                onClick={() => setIdioma(cod)}
                aria-pressed={idioma === cod}
                lang={cod}
              >
                {cod.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Selector de tema */}
          <button
            className="boton-icono"
            onClick={() => setTema(tema === 'oscuro' ? 'claro' : 'oscuro')}
            aria-label={tema === 'oscuro' ? t.nav.temaClaro : t.nav.temaOscuro}
            title={tema === 'oscuro' ? t.nav.temaClaro : t.nav.temaOscuro}
          >
            {tema === 'oscuro' ? <IconoSol /> : <IconoLuna />}
          </button>

          <button
            className="boton-icono navbar__hamburguesa"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label={t.nav.menu}
            aria-expanded={menuAbierto}
          >
            {menuAbierto ? <IconoCerrar /> : <IconoMenu />}
          </button>
        </div>
      </nav>
      <div className="barra-progreso" style={{ transform: `scaleX(${progreso / 100})` }} aria-hidden="true" />
    </header>
  )
}
