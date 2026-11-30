import Revelar from './Revelar.jsx'
import { useIdioma } from '../idioma.jsx'
import { datos } from '../data.js'
import { IconoMail, IconoTelefono, IconoLinkedin, IconoGithub } from './Iconos.jsx'

export default function Contacto() {
  const { t } = useIdioma()
  const c = t.contacto

  return (
    <section id="contacto" className="seccion seccion--alterna">
      <div className="contenedor">
        <Revelar className="contacto">
          <p className="seccion__antetitulo">{c.antetitulo}</p>
          <h2 className="seccion__titulo">{c.titulo}</h2>
          <p className="contacto__texto">{c.texto}</p>
          <div className="contacto__botones">
            <a href={`mailto:${datos.email}`} className="boton boton--primario">
              <IconoMail /> {datos.email}
            </a>
            {datos.telefono && (
              <a href={`tel:+34${datos.telefono.replace(/\s/g, '')}`} className="boton boton--secundario">
                <IconoTelefono /> {datos.telefono}
              </a>
            )}
          </div>
          <div className="contacto__redes">
            <a href={datos.linkedin} target="_blank" rel="noreferrer">
              <IconoLinkedin /> LinkedIn
            </a>
            <a href={datos.github} target="_blank" rel="noreferrer">
              <IconoGithub /> GitHub
            </a>
          </div>
        </Revelar>
      </div>
    </section>
  )
}
