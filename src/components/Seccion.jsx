import Revelar from './Revelar.jsx'

// Envoltorio común para todas las secciones
export default function Seccion({ id, antetitulo, titulo, alterna = false, children }) {
  return (
    <section id={id} className={`seccion ${alterna ? 'seccion--alterna' : ''}`}>
      <div className="contenedor">
        <Revelar>
          <p className="seccion__antetitulo">{antetitulo}</p>
          <h2 className="seccion__titulo">{titulo}</h2>
        </Revelar>
        {children}
      </div>
    </section>
  )
}
