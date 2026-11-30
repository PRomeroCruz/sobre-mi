# Portfolio · Pablo Romero Cruz

Portfolio personal hecho con **React + Vite**: bilingüe (español/inglés), con modo claro/oscuro y adaptado a móvil.

## 1. Antes de nada: personalízalo

| Qué | Dónde |
|---|---|
| Tu email real | `src/data.js` → `email` |
| Tu foto | Copia tu foto a `public/foto.jpg` (vertical o cuadrada, fondo neutro) |
| Tu CV en español | `public/cv-pablo-romero.pdf` |
| Tu CV en inglés | `public/cv-pablo-romero-en.pdf` (si no lo tienes, copia el español con ese nombre) |
| Cualquier texto, en los dos idiomas | `src/data.js` → bloques `es` y `en` |
| Colores | `src/styles.css`, al principio del archivo |

Si no hay foto, se ven tus iniciales "PR".
La web abre en español si el navegador del visitante está en español, y en inglés si no. El botón ES/EN cambia el idioma y la web lo recuerda.

## 2. Probarlo en tu ordenador

Necesitas [Node.js](https://nodejs.org) (versión LTS). En Git Bash, dentro de la carpeta:

```bash
npm install
npm run dev
```

Abre http://localhost:5173. Al guardar cambios, la web se actualiza sola.

## 3. Subirlo a GitHub

1. En GitHub, crea un repositorio nuevo llamado `sobre-mi` (público y sin README).
2. En Git Bash, dentro de la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Primera versión del portfolio"
git branch -M main
git remote add origin https://github.com/PRomeroCruz/sobre-mi.git
git push -u origin main
```

## 4. Publicarlo en Vercel (gratis y activo siempre)

1. Entra en https://vercel.com y elige **Continue with GitHub**.
2. **Add New… → Project** → busca `sobre-mi` → **Import**.
3. Vercel detecta Vite solo. Pulsa **Deploy**.
4. En 1 minuto tienes la URL (tipo `sobre-mi-xxxx.vercel.app`). Puedes cambiarla en
   **Settings → Domains**, por ejemplo a `pablo-romero.vercel.app`.

A partir de aquí, cada vez que hagas cambios:

```bash
git add .
git commit -m "Describe el cambio"
git push
```

Y Vercel publica la versión nueva automáticamente.

## 5. Después de publicarlo

- En `index.html`, cambia `https://pablo-romero.vercel.app` por tu URL real (aparece 3 veces).
  Así, al compartir el enlace en LinkedIn o WhatsApp saldrá la tarjeta con tu foto (`public/og-image.png`).
  Puedes comprobar cómo se ve en https://www.linkedin.com/post-inspector/

- Pon la URL en tu CV, en LinkedIn (sección "Destacado" o en el perfil) y en tu GitHub.
- Añade proyectos nuevos en `src/data.js` cuando los tengas.
