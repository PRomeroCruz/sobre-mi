import Revelar from './Revelar.jsx'
import { useIdioma } from '../idioma.jsx'
import { datos } from '../data.js'
import { IconoMail, IconoTelefono, IconoLinkedin, IconoGithub, IconoDescarga } from './Iconos.jsx'

export default function Contacto() {
  const { t, idioma } = useIdioma()
  const c = t.contacto

  // Iconos redondos de contacto
  const canales = [
    { href: `mailto:${datos.email}`, icono: <IconoMail />, texto: 'Email' },
    datos.telefono && {
      href: `tel:+34${datos.telefono.replace(/\s/g, '')}`,
      icono: <IconoTelefono />,
      texto: c.telefono,
    },
    { href: datos.linkedin, icono: <IconoLinkedin />, texto: 'LinkedIn', externo: true },
    { href: datos.github, icono: <IconoGithub />, texto: 'GitHub', externo: true },
    { href: datos.cv[idioma], icono: <IconoDescarga />, texto: 'CV', descarga: true },
  ].filter(Boolean)

  return (
    <section id="contacto" className="seccion seccion--alterna">
      <div className="contenedor">
        <Revelar className="contacto">
          <p className="seccion__antetitulo">{c.antetitulo}</p>
          <h2 className="seccion__titulo">{c.titulo}</h2>
          <p className="contacto__texto">{c.texto}</p>

          <ul className="contacto__iconos">
            {canales.map((canal) => (
              <li key={canal.texto}>
                <a
                  href={canal.href}
                  className="contacto__icono"
                  {...(canal.externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                  {...(canal.descarga ? { download: true } : {})}
                >
                  <span className="contacto__circulo">{canal.icono}</span>
                  <span className="contacto__etiqueta">{canal.texto}</span>
                </a>
              </li>
            ))}
          </ul>

          <a href={`mailto:${datos.email}`} className="contacto__email">
            {datos.email}
          </a>
        </Revelar>
      </div>
    </section>
  )
}
