<div align="center">

# Pablo Romero Cruz · Portfolio

**Desarrollador Web Junior · Full Stack**

Mi web personal: quién soy, qué tecnologías uso y en qué he trabajado.

[![Web](https://img.shields.io/badge/Ver_web-pablo--romero.vercel.app-3b82f6?style=for-the-badge&logo=vercel&logoColor=white)](https://pablo-romero.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Pablo_Romero_Cruz-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pablo-romero-cruz-708b95419)

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS-sin_frameworks-1572b6?logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Desplegado_en-Vercel-000?logo=vercel&logoColor=white)

<img src="public/proyecto/portfolio.jpg" alt="Captura de la web" width="900" />

</div>

---

## ✨ Características

- 🌍 **Bilingüe (español / inglés).** Elige el idioma según el navegador del visitante y recuerda su elección.
- 🌗 **Modo claro y oscuro**, sin parpadeo al cargar.
- 📱 **Adaptada a móvil**, con menú desplegable.
- 🎞️ **Animaciones suaves:** entrada escalonada, aparición al hacer scroll, contadores que cuentan solos y brillo que sigue al ratón en las tarjetas. Se desactivan si el usuario tiene activado *reducir movimiento*.
- 🖼️ **Galería de capturas** con visor a pantalla completa, navegable con teclado.
- 📊 **Diagramas** de arquitectura y de la cadena de calidad del proyecto destacado.
- 🧭 **Menú que marca la sección actual** y barra de progreso de lectura.
- 📄 **CV descargable** en el idioma seleccionado.
- 🔎 **SEO y redes:** etiquetas Open Graph (vista previa con foto al compartir en LinkedIn o WhatsApp) y datos estructurados para Google.
- ♿ **Accesibilidad:** HTML semántico, navegación por teclado, enlace "saltar al contenido" y textos alternativos.

## 🛠️ Tecnologías

| | |
|---|---|
| **Interfaz** | React 18, JavaScript |
| **Herramienta de compilación** | Vite 5 |
| **Estilos** | CSS propio, sin librerías (variables CSS para los temas) |
| **Logos de tecnologías** | [Devicon](https://devicon.dev) |
| **Despliegue** | Vercel, con despliegue automático en cada `git push` |

No usa librerías de componentes, de animación ni de traducción: todo está hecho a mano con React y CSS.

## 📁 Estructura

```
├── index.html              # SEO, Open Graph y datos estructurados
├── public/
│   ├── foto.jpg            # Foto de perfil
│   ├── og-image.png        # Imagen al compartir el enlace
│   ├── cv-pablo-romero*.pdf
│   └── proyecto/           # Capturas de los proyectos
└── src/
    ├── data.js             # ⭐ Todos los textos de la web, en español e inglés
    ├── idioma.jsx          # Contexto de idioma (ES / EN)
    ├── styles.css          # Estilos, temas y animaciones
    ├── App.jsx
    └── components/         # Una sección o pieza por archivo
        ├── Hero.jsx  SobreMi.jsx  Habilidades.jsx  Proyectos.jsx
        ├── Trayectoria.jsx  Contacto.jsx  Navbar.jsx  Pie.jsx
        └── Galeria.jsx  Diagrama.jsx  Contador.jsx  Revelar.jsx  Tecnologia.jsx
```

El contenido está separado del diseño: **para cambiar cualquier texto, proyecto o experiencia solo hay que editar `src/data.js`**.

## 🚀 Ejecutarlo en local

Necesitas [Node.js](https://nodejs.org) 18 o superior.

```bash
git clone https://github.com/PRomeroCruz/sobre-mi.git
cd sobre-mi
npm install
npm run dev
```

Abre http://localhost:5173.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción en local |

## 📬 Contacto

**Pablo Andrés Romero Cruz** · Linares (Jaén), España

- 🌐 [pablo-romero.vercel.app](https://pablo-romero.vercel.app)
- ✉️ [parocruz18@gmail.com](mailto:parocruz18@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/pablo-romero-cruz-708b95419)
- 🐙 [GitHub](https://github.com/PRomeroCruz)

---

<details>
<summary>🇬🇧 <b>English</b></summary>

<br>

Personal portfolio of **Pablo Romero Cruz**, Junior Full Stack Web Developer from Linares (Jaén), Spain.
Built with **React 18 + Vite** and hand-written CSS, with no UI, animation or translation libraries.

**Features:** bilingual (Spanish / English), light and dark mode, responsive, scroll and hover animations
(respecting *reduced motion*), screenshot gallery with a full-screen viewer, project diagrams, active-section
navigation, downloadable CV, Open Graph and structured data, and keyboard accessibility.

All content lives in `src/data.js`, so texts can be changed without touching the components.

```bash
npm install
npm run dev   # http://localhost:5173
```

Live site: **[pablo-romero.vercel.app](https://pablo-romero.vercel.app)**

</details>
