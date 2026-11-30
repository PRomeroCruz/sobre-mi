import Seccion from './Seccion.jsx'
import Revelar from './Revelar.jsx'
import Tecnologia from './Tecnologia.jsx'
import { useIdioma } from '../idioma.jsx'

export default function Habilidades() {
  const { t } = useIdioma()
  const h = t.habilidades

  return (
    <Seccion id="habilidades" antetitulo={h.antetitulo} titulo={h.titulo}>
      <div className="habilidades">
        {h.grupos.map((g, n) => (
          <Revelar key={n} className="tarjeta tarjeta--interactiva" retraso={n * 120}>
            <h3 className="tarjeta__titulo">{g.grupo}</h3>
            <ul className="chips">
              {g.items.map((item) => (
                <li key={item} className="chip">
                  <Tecnologia nombre={item} />
                </li>
              ))}
            </ul>
          </Revelar>
        ))}
      </div>
    </Seccion>
  )
}
