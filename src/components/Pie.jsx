import { useEffect, useState } from 'react'
import { useIdioma } from '../idioma.jsx'
import { datos } from '../data.js'
import { IconoMail, IconoLinkedin, IconoGithub } from './Iconos.jsx'

export default function Pie() {
  const { t } = useIdioma()
  const [mostrarSubir, setMostrarSubir] = useState(false)

  useEffect(() => {
    const alScroll = () => setMostrarSubir(window.scrollY > 700)
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  const enlaces = [
    { href: '#sobre-mi', texto: t.nav.sobreMi },
    { href: '#habilidades', texto: t.nav.habilidades },
    { href: '#proyectos', texto: t.nav.proyectos },
    { href: '#trayectoria', texto: t.nav.trayectoria },
    { href: '#contacto', texto: t.nav.contacto },
  ]

  return (
    <>
      <footer className="footer">
        <div className="contenedor footer__grid">
          <div>
            <a href="#inicio" className="navbar__logo">
              <span className="navbar__marca">{datos.iniciales}</span>
              <span>{datos.nombreCorto}</span>
            </a>
            <p className="footer__puesto">{t.hero.puesto}</p>
            <p className="footer__puesto">{t.hero.especialidad}</p>
          </div>

          <nav aria-label={t.pieNavegacion}>
            <h3 className="footer__titulo">{t.pieNavegacion}</h3>
            <ul className="footer__lista">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a href={e.href}>{e.texto}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="footer__titulo">{t.pieContacto}</h3>
            <ul className="footer__lista">
              <li>
                <a href={`mailto:${datos.email}`}>
                  <IconoMail /> {datos.email}
                </a>
              </li>
              <li>
                <a href={datos.linkedin} target="_blank" rel="noreferrer">
                  <IconoLinkedin /> LinkedIn
                </a>
              </li>
              <li>
                <a href={datos.github} target="_blank" rel="noreferrer">
                  <IconoGithub /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="contenedor footer__legal">
          <p>© {new Date().getFullYear()} {datos.nombre}</p>
          <p>{t.pie}</p>
        </div>
      </footer>

      <a
        href="#inicio"
        className={`boton-subir ${mostrarSubir ? 'visible' : ''}`}
        aria-label={t.volverArriba}
        title={t.volverArriba}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </a>
    </>
  )
}
