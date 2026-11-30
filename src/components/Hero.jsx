import { useState } from 'react'
import { useIdioma } from '../idioma.jsx'
import { datos } from '../data.js'
import { IconoDescarga, IconoMail, IconoGithub, IconoLinkedin } from './Iconos.jsx'
import Tecnologia from './Tecnologia.jsx'

// style={{ '--i': n }} marca el orden en que aparece cada elemento al cargar
export default function Hero() {
  const { t, idioma } = useIdioma()
  const [fotoError, setFotoError] = useState(false)

  return (
    <section id="inicio" className="hero">
      {/* Luces de fondo animadas */}
      <div className="hero__fondo" aria-hidden="true">
        <span className="luz luz--1" />
        <span className="luz luz--2" />
      </div>

      <div className="contenedor">
        <div className="hero__grid">
          <div className="hero__texto">
            <p className="insignia entrada" style={{ '--i': 0 }}>
              <span className="insignia__punto" aria-hidden="true" />
              {t.hero.disponible}
            </p>
            <p className="hero__saludo entrada" style={{ '--i': 1 }}>{t.hero.saludo}</p>
            <h1 className="entrada" style={{ '--i': 1 }}>
              <span className="texto-degradado">{datos.nombreCorto}</span>
            </h1>
            <p className="hero__puesto entrada" style={{ '--i': 2 }}>{t.hero.puesto}</p>
            <ul className="hero__stack entrada" style={{ '--i': 3 }} aria-label={t.hero.especialidad}>
              {t.hero.stack.map((tec) => (
                <li key={tec}>
                  <Tecnologia nombre={tec} />
                </li>
              ))}
            </ul>
            <p className="hero__resumen entrada" style={{ '--i': 4 }}>{t.hero.resumen}</p>

            <div className="hero__botones entrada" style={{ '--i': 5 }}>
              <a href="#contacto" className="boton boton--primario">
                <IconoMail /> {t.hero.contactar}
              </a>
              <a href={datos.cv[idioma]} className="boton boton--secundario" download>
                <IconoDescarga /> {t.hero.descargarCv}
              </a>
            </div>

            <div className="hero__redes entrada" style={{ '--i': 6 }}>
              <a href={datos.linkedin} target="_blank" rel="noreferrer">
                <IconoLinkedin /> LinkedIn
              </a>
              <a href={datos.github} target="_blank" rel="noreferrer">
                <IconoGithub /> GitHub
              </a>
            </div>
          </div>

          <div className="hero__foto-marco entrada entrada--foto" style={{ '--i': 2 }}>
            <div className="hero__foto">
              {fotoError ? (
                <span className="hero__iniciales">{datos.iniciales}</span>
              ) : (
                <img style={{ objectPosition: "center 20%" }} src={datos.foto} alt={t.hero.foto} onError={() => setFotoError(true)} />
              )}
            </div>
          </div>
        </div>

        <dl className="datos-clave entrada" style={{ '--i': 7 }}>
          {t.datosClave.map((d, n) => (
            <div key={n}>
              <dt>{d.etiqueta}</dt>
              <dd>{d.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
