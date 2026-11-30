import Seccion from './Seccion.jsx'
import Revelar from './Revelar.jsx'
import { useIdioma } from '../idioma.jsx'

export default function SobreMi() {
  const { t } = useIdioma()
  const s = t.sobreMi

  return (
    <Seccion id="sobre-mi" antetitulo={s.antetitulo} titulo={s.titulo} alterna>
      <div className="sobre-mi">
        <Revelar className="sobre-mi__texto">
          {s.parrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Revelar>
        <Revelar as="aside" className="tarjeta sobre-mi__datos" retraso={150}>
          {s.datos.map((bloque, b) => (
            <div key={b} className="sobre-mi__bloque">
              <h3 className="tarjeta__titulo">{bloque.titulo}</h3>
              <ul className="lista-datos">
                {bloque.filas.map((f, n) => (
                  <li key={n}>
                    <span>{f.clave}</span>
                    {f.valor && <span className="lista-datos__valor">{f.valor}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Revelar>
      </div>
    </Seccion>
  )
}
