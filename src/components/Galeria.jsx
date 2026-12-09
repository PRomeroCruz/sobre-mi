import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

// Galería de capturas con visor a pantalla completa.
// Se usa desde Proyectos.jsx con las capturas definidas en data.js
export default function Galeria({ capturas = [], textos, formato }) {
  const [abierta, setAbierta] = useState(null) // índice de la captura abierta

  const cerrar = useCallback(() => setAbierta(null), [])
  const mover = useCallback(
    (paso) => setAbierta((i) => (i + paso + capturas.length) % capturas.length),
    [capturas.length]
  )

  // Teclado: Esc para cerrar, flechas para cambiar de imagen
  useEffect(() => {
    if (abierta === null) return
    const alPulsar = (e) => {
      if (e.key === 'Escape') cerrar()
      if (e.key === 'ArrowRight') mover(1)
      if (e.key === 'ArrowLeft') mover(-1)
    }
    document.addEventListener('keydown', alPulsar)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', alPulsar)
      document.body.style.overflow = ''
    }
  }, [abierta, cerrar, mover])

  if (!capturas.length) return null

  return (
    <div className="galeria">
      <h4 className="diagrama__titulo">{textos.titulo}</h4>
      <ul
        className={`galeria__miniaturas ${
          formato === 'movil'
            ? 'galeria__miniaturas--movil'
            : capturas.length % 4 !== 0 && capturas.length % 3 === 0
              ? 'galeria__miniaturas--3'
              : ''
        }`}
      >
        {capturas.map((c, i) => (
          <li key={i}>
            <button className="galeria__miniatura" onClick={() => setAbierta(i)} aria-label={`${textos.ampliar}: ${c.texto}`}>
              <span className="galeria__navegador" aria-hidden="true">
                <i /><i /><i />
              </span>
              <img src={c.src} alt={c.texto} loading="lazy" />
              <span className="galeria__pie">{c.texto}</span>
            </button>
          </li>
        ))}
      </ul>

      {abierta !== null && createPortal(
        <div className="visor" role="dialog" aria-modal="true" aria-label={capturas[abierta].texto} onClick={cerrar}>
          <figure className="visor__contenido" onClick={(e) => e.stopPropagation()}>
            <img src={capturas[abierta].src} alt={capturas[abierta].texto} />
            <figcaption>
              {capturas[abierta].texto}
              <span className="visor__contador">
                {abierta + 1} / {capturas.length}
              </span>
            </figcaption>
          </figure>
          {capturas.length > 1 && (
            <>
              <button className="visor__flecha visor__flecha--izq" onClick={(e) => { e.stopPropagation(); mover(-1) }} aria-label={textos.anterior}>‹</button>
              <button className="visor__flecha visor__flecha--der" onClick={(e) => { e.stopPropagation(); mover(1) }} aria-label={textos.siguiente}>›</button>
            </>
          )}
          <button className="visor__cerrar" onClick={cerrar} aria-label={textos.cerrar}>✕</button>
        </div>,
        document.body
      )}
    </div>
  )
}
