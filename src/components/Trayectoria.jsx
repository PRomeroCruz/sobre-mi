import Seccion from './Seccion.jsx'
import Revelar from './Revelar.jsx'
import { useIdioma } from '../idioma.jsx'

// Línea de tiempo central: las entradas se alternan a izquierda y derecha.
// Experiencia y formación se intercalan, de la más reciente a la más antigua.
export default function Trayectoria() {
  const { t } = useIdioma()
  const tr = t.trayectoria

  const exp = tr.experiencia.map((e) => ({ ...e, tipo: 'experiencia', etiqueta: tr.experienciaTitulo }))
  const form = tr.formacion.map((f) => ({ ...f, tipo: 'formacion', etiqueta: tr.formacionTitulo }))
  const items = []
  for (let i = 0; i < Math.max(exp.length, form.length); i++) {
    if (exp[i]) items.push(exp[i])
    if (form[i]) items.push(form[i])
  }

  return (
    <Seccion id="trayectoria" antetitulo={tr.antetitulo} titulo={tr.titulo}>
      <ol className="zigzag">
        {items.map((it, n) => (
          <li key={n} className={`zigzag__item ${n % 2 ? 'zigzag__item--der' : 'zigzag__item--izq'}`}>
            <span className={`zigzag__punto zigzag__punto--${it.tipo}`} aria-hidden="true" />
            <Revelar className="zigzag__tarjeta tarjeta tarjeta--interactiva" retraso={80}>
              <div className="zigzag__cabecera">
                <span className={`zigzag__tipo zigzag__tipo--${it.tipo}`}>{it.etiqueta}</span>
                {it.fecha && <span className="zigzag__fecha">{it.fecha}</span>}
              </div>
              <h3>{it.titulo}</h3>
              {it.lugar && <p className="zigzag__lugar">{it.lugar}</p>}
              {it.texto && <p className="zigzag__texto">{it.texto}</p>}
            </Revelar>
          </li>
        ))}
      </ol>
    </Seccion>
  )
}
