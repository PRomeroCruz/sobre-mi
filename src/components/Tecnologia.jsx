import { useState } from 'react'

// Logos oficiales de cada tecnología, servidos por Devicon (devicon.dev, licencia MIT).
// Si una tecnología no tiene logo, se muestra un punto de color.
const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'

// nombre (en minúsculas) -> [ruta del icono, ¿se invierte en modo oscuro?]
const LOGOS = {
  javascript: ['javascript/javascript-original.svg'],
  typescript: ['typescript/typescript-original.svg'],
  react: ['react/react-original.svg'],
  'next.js': ['nextjs/nextjs-original.svg', true],
  html5: ['html5/html5-original.svg'],
  css3: ['css3/css3-original.svg'],
  css: ['css3/css3-original.svg'],
  'css modules': ['css3/css3-original.svg'],
  'tailwind css': ['tailwindcss/tailwindcss-original.svg'],
  'node.js': ['nodejs/nodejs-original.svg'],
  express: ['express/express-original.svg', true],
  postgresql: ['postgresql/postgresql-original.svg'],
  firebase: ['firebase/firebase-original.svg'],
  'firebase auth': ['firebase/firebase-original.svg'],
  'firebase authentication': ['firebase/firebase-original.svg'],
  firestore: ['firebase/firebase-original.svg'],
  'firebase emulator suite': ['firebase/firebase-original.svg'],
  git: ['git/git-original.svg'],
  github: ['github/github-original.svg', true],
  'github actions': ['githubactions/githubactions-original.svg'],
  'visual studio code': ['vscode/vscode-original.svg'],
  'vs code': ['vscode/vscode-original.svg'],
  vercel: ['vercel/vercel-original.svg', true],
  netlify: ['netlify/netlify-original.svg'],
  vite: ['vitejs/vitejs-original.svg'],
  vitest: ['vitest/vitest-original.svg'],
  playwright: ['playwright/playwright-original.svg'],
  'bases de datos sql': ['azuresqldatabase/azuresqldatabase-original.svg'],
  'sql databases': ['azuresqldatabase/azuresqldatabase-original.svg'],
}

export default function Tecnologia({ nombre }) {
  const logo = LOGOS[nombre.toLowerCase()]
  const [error, setError] = useState(false)

  return (
    <span className="tecnologia">
      {logo && !error ? (
        <img
          src={CDN + logo[0]}
          alt=""
          aria-hidden="true"
          className={`tecnologia__logo ${logo[1] ? 'tecnologia__logo--invertir' : ''}`}
          width="16"
          height="16"
          loading="lazy"
          onError={() => setError(true)}
        />
      ) : (
        <span className="tecnologia__punto" aria-hidden="true" />
      )}
      {nombre}
    </span>
  )
}
