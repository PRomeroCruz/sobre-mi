import Seccion from './Seccion.jsx'
import Revelar from './Revelar.jsx'
import { useIdioma } from '../idioma.jsx'

function Lista({ titulo, items, retrasoBase = 0 }) {
  return (
    <div>
      <h3 className="trayectoria__columna">{titulo}</h3>
      <ol className="linea-tiempo">
        {items.map((it, n) => (
          <Revelar as="li" key={n} className="linea-tiempo__item" retraso={retrasoBase + n * 120}>
            <span className="linea-tiempo__punto" aria-hidden="true" />
            {it.fecha && <p className="linea-tiempo__fecha">{it.fecha}</p>}
            <h4>{it.titulo}</h4>
            {it.lugar && <p className="linea-tiempo__lugar">{it.lugar}</p>}
            {it.texto && <p className="linea-tiempo__texto">{it.texto}</p>}
          </Revelar>
        ))}
      </ol>
    </div>
  )
}

export default function Trayectoria() {
  const { t } = useIdioma()
  const tr = t.trayectoria

  return (
    <Seccion id="trayectoria" antetitulo={tr.antetitulo} titulo={tr.titulo}>
      <div className="trayectoria">
        <Lista titulo={tr.experienciaTitulo} items={tr.experiencia} />
        <Lista titulo={tr.formacionTitulo} items={tr.formacion} retrasoBase={150} />
      </div>
    </Seccion>
  )
}
