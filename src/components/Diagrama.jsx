import Revelar from './Revelar.jsx'

// Diagrama de pasos conectados por flechas animadas
export default function Diagrama({ titulo, pasos }) {
  return (
    <div className="diagrama">
      <h4 className="diagrama__titulo">{titulo}</h4>
      <ol className="diagrama__pasos" style={{ '--columnas': pasos.length }}>
        {pasos.map((p, i) => (
          <Revelar as="li" key={i} className="diagrama__paso" retraso={i * 140}>
            <span className="diagrama__numero">{String(i + 1).padStart(2, '0')}</span>
            <strong>{p.titulo}</strong>
            <span className="diagrama__detalle">{p.detalle}</span>
            {i < pasos.length - 1 && <span className="diagrama__flecha" aria-hidden="true" />}
          </Revelar>
        ))}
      </ol>
    </div>
  )
}
