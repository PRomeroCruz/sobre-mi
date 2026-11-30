import { createContext, useContext, useEffect, useState } from 'react'
import { textos } from './data.js'

const IdiomaContext = createContext(null)

function idiomaInicial() {
  try {
    const guardado = localStorage.getItem('idioma')
    if (guardado === 'es' || guardado === 'en') return guardado
  } catch (e) {
    /* sin acceso a localStorage */
  }
  // Si el navegador no está en español, empieza en inglés
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function IdiomaProvider({ children }) {
  const [idioma, setIdioma] = useState(idiomaInicial)

  useEffect(() => {
    document.documentElement.lang = idioma
    document.title = textos[idioma].meta.titulo
    try {
      localStorage.setItem('idioma', idioma)
    } catch (e) {
      /* no pasa nada */
    }
  }, [idioma])

  return (
    <IdiomaContext.Provider value={{ idioma, setIdioma, t: textos[idioma] }}>
      {children}
    </IdiomaContext.Provider>
  )
}

// Uso en cualquier componente: const { t, idioma, setIdioma } = useIdioma()
export const useIdioma = () => useContext(IdiomaContext)
