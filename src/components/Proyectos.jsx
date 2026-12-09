import Seccion from './Seccion.jsx'
import Revelar from './Revelar.jsx'
import Contador from './Contador.jsx'
import Diagrama from './Diagrama.jsx'
import Galeria from './Galeria.jsx'
import Tecnologia from './Tecnologia.jsx'
import { useIdioma } from '../idioma.jsx'
import { IconoGithub, IconoEnlace } from './Iconos.jsx'

export default function Proyectos() {
  const { t } = useIdioma()
  const p = t.proyectos

  return (
    <Seccion id="proyectos" antetitulo={p.antetitulo} titulo={p.titulo} alterna>
      <div className="proyectos">
        {p.lista.map((pr, n) => (
          <Revelar
            as="article"
            key={n}
            retraso={n * 150}
            className={`tarjeta tarjeta--interactiva proyecto ${pr.destacado ? 'proyecto--destacado' : ''}`}
          >
            {/* Imagen de portada del proyecto */}
            {pr.portada && (
              <a
                className="proyecto__portada"
                href={pr.demo || pr.repo || undefined}
                target="_blank"
                rel="noreferrer"
                tabIndex={pr.demo || pr.repo ? undefined : -1}
                aria-label={pr.titulo}
              >
                <span className="galeria__navegador" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <img src={pr.portada} alt="" loading="lazy" />
              </a>
            )}

            <p className="proyecto__contexto">{pr.contexto}</p>
            <h3>{pr.titulo}</h3>
            <p className="proyecto__descripcion">{pr.descripcion}</p>

            {/* Cifras clave del proyecto */}
            {pr.metricas && (
              <dl className="metricas">
                {pr.metricas.map((m, i) => (
                  <div key={i} className="metrica">
                    <dt>
                      <Contador valor={m.valor} />
                    </dt>
                    <dd>{m.texto}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Detalle por apartados */}
            {pr.bloques && (
              <div className="proyecto__bloques">
                {pr.bloques.map((b, i) => (
                  <div key={i} className="proyecto__bloque">
                    <h4>{b.titulo}</h4>
                    <p>{b.texto}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Capturas del proyecto (solo aparece si hay alguna en data.js) */}
            <Galeria
              capturas={pr.capturas}
              formato={pr.formatoCapturas}
              textos={{ ...p.galeria, titulo: pr.tituloCapturas || p.galeria.titulo }}
            />

            {/* Diagramas de arquitectura y calidad */}
            {pr.diagramas && (
              <div className="proyecto__diagramas">
                {pr.diagramas.map((d, i) => (
                  <Diagrama key={i} titulo={d.titulo} pasos={d.pasos} />
                ))}
              </div>
            )}

            <ul className="chips">
              {pr.tecnologias.map((tec) => (
                <li key={tec} className="chip chip--pequeno">
                  <Tecnologia nombre={tec} />
                </li>
              ))}
            </ul>

            {(pr.repo || pr.demo) && (
              <div className="proyecto__enlaces">
                {pr.repo && (
                  <a href={pr.repo} target="_blank" rel="noreferrer">
                    <IconoGithub /> {p.codigo} <span className="flecha">→</span>
                  </a>
                )}
                {pr.demo && (
                  <a href={pr.demo} target="_blank" rel="noreferrer">
                    <IconoEnlace /> {p.demo} <span className="flecha">→</span>
                  </a>
                )}
              </div>
            )}
          </Revelar>
        ))}
      </div>
    </Seccion>
  )
}
