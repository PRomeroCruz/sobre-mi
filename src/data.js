// ============================================================
//  TODOS LOS TEXTOS DE LA WEB ESTÁN AQUÍ, EN ESPAÑOL (es) E INGLÉS (en).
//  Para cambiar algo, edita este archivo. Si cambias un texto en
//  español, cambia también su versión en inglés.
//  Cualquier campo que dejes vacío ('') no se muestra en la web.
// ============================================================

// Datos que no cambian con el idioma
export const datos = {
  nombre: 'Pablo Andrés Romero Cruz',
  nombreCorto: 'Pablo Romero Cruz',
  iniciales: 'PR',
  email: 'parocruz18@gmail.com',
  // Teléfono oculto para evitar spam. Si quieres mostrarlo: telefono: '685 911 297'
  telefono: '',
  linkedin: 'https://www.linkedin.com/in/pablo-romero-cruz-708b95419',
  github: 'https://github.com/PRomeroCruz',
  // Pon tu foto en la carpeta /public con este nombre
  foto: '/foto.jpg',
  // Pon tus CV en PDF en la carpeta /public con estos nombres
  // (si no tienes CV en inglés, pon el mismo archivo en los dos)
  cv: { es: '/cv-pablo-romero.pdf', en: '/cv-pablo-romero-en.pdf' },
}

export const textos = {
  // ============================================================ ESPAÑOL
  es: {
    meta: {
      titulo: 'Pablo Romero Cruz | Desarrollador Web Full Stack',
    },
    nav: {
      sobreMi: 'Perfil',
      habilidades: 'Habilidades',
      proyectos: 'Proyectos',
      trayectoria: 'Trayectoria',
      contacto: 'Contacto',
      temaClaro: 'Cambiar a modo claro',
      temaOscuro: 'Cambiar a modo oscuro',
      idioma: 'Cambiar idioma',
      menu: 'Abrir menú',
    },
    hero: {
      disponible: 'Disponible para incorporación inmediata',
      saludo: 'Hola, soy',
      puesto: 'Desarrollador Web Junior · Full Stack',
      especialidad: 'React · Next.js · Node.js · PostgreSQL · Firebase',
      stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Firebase'],
      resumen:
        'Técnico Superior en DAW. Desarrollo aplicaciones web completas con especial cuidado en la seguridad, la protección de datos y las pruebas automáticas.',
      contactar: 'Contactar',
      descargarCv: 'Descargar CV',
      foto: 'Foto de Pablo Romero Cruz',
    },
    datosClave: [
      { valor: 'C.F.G.S. DAW', etiqueta: 'Titulación' },
      { valor: 'EDUCA360, S.L.', etiqueta: 'Prácticas en empresa' },
      { valor: 'Inglés B1', etiqueta: 'Idiomas' },
      { valor: 'Linares · Remoto', etiqueta: 'Ubicación' },
    ],
    sobreMi: {
      antetitulo: 'Perfil',
      titulo: 'Sobre mí',
      parrafos: [
        'Soy Técnico Superior en Desarrollo de Aplicaciones Web y me interesa sobre todo el desarrollo full stack con JavaScript: interfaces en React y Next.js, y la parte de servidor, datos y seguridad que hay detrás.',
        'En mis prácticas aprendí a trabajar como en un equipo real: por sprints, con control de versiones en Git, pruebas automáticas e integración continua. Me gusta entregar funcionalidades completas y bien probadas.',
        'Vengo de trabajar de cara al público, lo que me ha dado responsabilidad y capacidad para trabajar bajo presión. Busco mi primer puesto como desarrollador web, con incorporación inmediata.',
      ],
      datos: [
        {
          titulo: 'Idiomas',
          filas: [
            { clave: 'Español', valor: 'Nativo' },
            { clave: 'Inglés', valor: 'B1 (certificado)' },
          ],
        },
        {
          titulo: 'Otros datos',
          filas: [
            { clave: 'Disponibilidad', valor: 'Inmediata' },
            { clave: 'Modalidad', valor: 'Presencial o remoto' },
            { clave: 'Carnet de conducir', valor: 'B y A2' },
          ],
        },
      ],
    },
    habilidades: {
      antetitulo: 'Habilidades',
      titulo: 'Conocimientos técnicos',
      grupos: [
        {
          grupo: 'Frontend',
          items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'CSS Modules', 'Tailwind CSS', 'PWA', 'Diseño responsive'],
        },
        {
          grupo: 'Backend y datos',
          items: ['Node.js', 'Express', 'API REST', 'PostgreSQL', 'Firebase Authentication', 'Firestore', 'Validación con Zod'],
        },
        {
          grupo: 'Seguridad y pruebas',
          items: ['Control de roles', 'Verificación en dos pasos', 'RGPD', 'Vitest', 'Playwright'],
        },
        {
          grupo: 'Herramientas',
          items: ['Git', 'GitHub', 'GitHub Actions', 'Firebase Emulator Suite', 'Vercel', 'Netlify', 'Visual Studio Code'],
        },
      ],
    },
    proyectos: {
      antetitulo: 'Proyectos',
      titulo: 'Trabajo destacado',
      codigo: 'Código',
      demo: 'Ver demo',
      galeria: { titulo: 'Capturas · datos ficticios', ampliar: 'Ampliar', anterior: 'Anterior', siguiente: 'Siguiente', cerrar: 'Cerrar' },
      lista: [
        {
          titulo: 'Kynetia · App de entrenamiento y nutrición',
          contexto: 'Trabajo de Fin de Grado (DAW) · Proyecto propio · 2026',
          descripcion:
            'Aplicación web progresiva full stack para planificar, registrar y seguir el entrenamiento, la nutrición y el progreso. El usuario indica sus deportes, sus días y su objetivo, y Kynetia genera un plan de hasta 20 semanas a su medida. Diseñada, desarrollada y publicada por mí de principio a fin.',
          metricas: [
            { valor: '20', texto: 'semanas de plan a medida' },
            { valor: '91', texto: 'ejercicios con técnica animada' },
            { valor: '370+', texto: 'alimentos en el diario' },
            { valor: '27', texto: 'deportes disponibles' },
          ],
          bloques: [
            {
              titulo: 'Qué hace',
              texto:
                'Misión diaria y nota de preparación, plan con fases y descargas, registro de series con récords y descanso, diario de comidas con asistente de dieta, gráficas de progreso, medidas y comparación con amigos.',
            },
            {
              titulo: 'Sin conexión y sincronizada',
              texto:
                'PWA instalable que guarda primero en el dispositivo, funciona sin red y sincroniza entre dispositivos con control de versión para detectar conflictos. Avisos push con la app cerrada.',
            },
            {
              titulo: 'Seguridad',
              texto:
                'Contraseñas con scrypt, sesión en cookie HttpOnly guardando solo el hash del token, bloqueo tras 5 intentos fallidos, límite de peticiones por IP y comprobación de origen en cada cambio.',
            },
            {
              titulo: 'Calidad',
              texto:
                'Pruebas de la lógica y de la API, y una prueba de la interfaz de principio a fin con Playwright en Chromium, todo en GitHub Actions en cada push. Gráficas, exportación a Excel y avisos push sin librerías externas.',
            },
          ],
          diagramas: [
            {
              titulo: 'Cómo viajan los datos',
              pasos: [
                { titulo: 'Dispositivo', detalle: 'Se guarda al momento y funciona sin conexión' },
                { titulo: 'Sincronización', detalle: 'Sube los cambios en menos de un segundo' },
                { titulo: 'API Express', detalle: 'Sesión segura y control de versión (409 si hay conflicto)' },
                { titulo: 'PostgreSQL', detalle: 'Datos en Neon, con tablas para estadísticas' },
              ],
            },
            {
              titulo: 'Cadena de calidad',
              pasos: [
                { titulo: 'Push', detalle: 'Git y GitHub' },
                { titulo: 'Pruebas', detalle: 'Lógica y compilación' },
                { titulo: 'Base de datos', detalle: 'PostgreSQL 16 temporal' },
                { titulo: 'Playwright', detalle: 'Usuario nuevo de principio a fin' },
                { titulo: 'Vercel', detalle: 'Publicación automática' },
              ],
            },
          ],
          formatoCapturas: 'movil',
          tituloCapturas: 'Capturas en el móvil · cuenta de ejemplo',
          capturas: [
            { src: '/proyecto/kynetia/acceso.jpg', texto: 'Acceso' },
            { src: '/proyecto/kynetia/hoy.jpg', texto: 'Hoy' },
            { src: '/proyecto/kynetia/preparacion.jpg', texto: 'Preparación' },
            { src: '/proyecto/kynetia/entreno.jpg', texto: 'Entreno' },
            { src: '/proyecto/kynetia/plan.jpg', texto: 'Plan' },
            { src: '/proyecto/kynetia/comida.jpg', texto: 'Comida' },
            { src: '/proyecto/kynetia/progreso.jpg', texto: 'Progreso' },
          ],
          tecnologias: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'PWA', 'Playwright', 'GitHub Actions', 'Vercel'],
          repo: 'https://github.com/PRomeroCruz/kynetia',
          demo: 'https://kynetia.vercel.app',
          portada: '/proyecto/kynetia/escritorio.jpg',
          destacado: true,
        },
        {
          titulo: 'Educa360 · Portal de consultas médicas',
          contexto: 'EDUCA360, S.L. · Prácticas FCT · Sep – Nov 2026',
          descripcion:
            'Portal clínico para 6 perfiles de usuario, desarrollado en un equipo de 7 personas trabajando por sprints.',
          metricas: [
            { valor: '7', texto: 'personas en el equipo' },
            { valor: '6', texto: 'perfiles de usuario' },
            { valor: '23', texto: 'pruebas unitarias' },
            { valor: '27', texto: 'pruebas de reglas de seguridad' },
          ],
          bloques: [
            {
              titulo: 'Mis tareas',
              texto:
                'Plantillas de disponibilidad y cálculo de huecos con bloqueos y festivos, ficha del profesional, historia clínica (diagnósticos, firma y adendas), publicación de resultados y gestión de usuarios y roles.',
            },
            {
              titulo: 'Seguridad',
              texto:
                'Permisos validados en el servidor y en las reglas de Firestore, verificación en dos pasos (TOTP) con códigos de respaldo y límite de intentos contra ataques de fuerza bruta.',
            },
            {
              titulo: 'Protección de datos (RGPD)',
              texto:
                'Auditoría de accesos que el paciente puede consultar, datos enmascarados para el alumnado y exportación de la historia clínica en PDF y JSON.',
            },
            {
              titulo: 'Calidad',
              texto:
                '23 pruebas unitarias, 27 pruebas de reglas de seguridad y pruebas de extremo a extremo con Playwright, con integración continua en GitHub Actions.',
            },
          ],
          // 📸 Capturas del proyecto (imágenes en public/proyecto/). Todos los datos son ficticios.
          capturas: [
            { src: '/proyecto/portada.jpg', texto: 'Portada pública del portal' },
            { src: '/proyecto/2fa.jpg', texto: 'Inicio de sesión con verificación en dos pasos (TOTP)' },
            { src: '/proyecto/panel-medico.jpg', texto: 'Panel del profesional sanitario' },
            { src: '/proyecto/agenda.jpg', texto: 'Agenda semanal con el estado de cada cita' },
            { src: '/proyecto/historia.jpg', texto: 'Historia clínica: actos firmados y diagnósticos' },
            { src: '/proyecto/auditoria.jpg', texto: 'El paciente ve quién ha accedido a sus datos' },
            { src: '/proyecto/panel-admin.jpg', texto: 'Panel de administración con estadísticas' },
            { src: '/proyecto/usuarios.jpg', texto: 'Gestión de usuarios y roles' },
          ],
          diagramas: [
            {
              titulo: 'Cómo se protege cada acceso',
              pasos: [
                { titulo: 'Inicio de sesión', detalle: 'Firebase Auth + verificación en dos pasos (TOTP)' },
                { titulo: 'Servidor Next.js', detalle: 'Permisos por rol y validación con Zod' },
                { titulo: 'Firestore', detalle: 'Reglas de seguridad por perfil' },
                { titulo: 'Auditoría', detalle: 'Registro de accesos consultable por el paciente' },
              ],
            },
            {
              titulo: 'Cadena de calidad',
              pasos: [
                { titulo: 'Commit', detalle: 'Git y GitHub' },
                { titulo: 'GitHub Actions', detalle: 'Integración continua' },
                { titulo: 'Vitest', detalle: '23 pruebas unitarias' },
                { titulo: 'Reglas', detalle: '27 pruebas de seguridad' },
                { titulo: 'Playwright', detalle: 'Pruebas de extremo a extremo' },
              ],
            },
          ],
          tecnologias: ['React', 'Next.js', 'Firebase Auth', 'Firestore', 'Zod', 'Vitest', 'Playwright', 'GitHub Actions'],
          repo: 'https://github.com/PRomeroCruz/Educa360',
          portada: '/proyecto/panel-admin.jpg',
          demo: '',
          destacado: true,
        },
        {
          titulo: 'Ullassa Travel · Web de agencia de viajes',
          tituloCapturas: 'Capturas de la web publicada',
          contexto: 'Proyecto para un cliente real · 2026',
          descripcion:
            'Nueva web de Ullassa Travel, una agencia de viajes de autor en grupos reducidos. Proyecto hecho de principio a fin por mí: diseño, desarrollo y despliegue, para sustituir su web anterior.',
          bloques: [
            {
              titulo: 'Qué incluye',
              texto:
                'Portada con las próximas salidas, una página por viaje con galería, itinerario y tarjeta de reserva, viajes a medida, página sobre la guía, contacto y páginas legales.',
            },
            {
              titulo: 'Formulario de contacto',
              texto:
                'Envío de mensajes desde una ruta de API de Next.js con Resend, validación en el servidor y protección antispam, además de botón directo a WhatsApp.',
            },
            {
              titulo: 'SEO y legal',
              texto:
                'Mismas URLs que la web anterior para no perder posicionamiento, sitemap y robots generados, Open Graph, datos estructurados en cada viaje y banner de cookies con consentimiento antes de cargar Google Analytics.',
            },
            {
              titulo: 'Diseño y accesibilidad',
              texto:
                'Sistema de diseño propio con CSS Modules y variables CSS, pensado primero para móvil, navegable con teclado y respetando la preferencia de reducir movimiento.',
            },
          ],
          capturas: [
            { src: '/proyecto/ullassa/portada.jpg', texto: 'Portada con carrusel de destinos' },
            { src: '/proyecto/ullassa/salidas.jpg', texto: 'Próximas salidas en grupo' },
            { src: '/proyecto/ullassa/viaje.jpg', texto: 'Página de un viaje: cabecera y datos clave' },
            { src: '/proyecto/ullassa/reserva.jpg', texto: 'Descripción del viaje y tarjeta de reserva' },
            { src: '/proyecto/ullassa/galeria.jpg', texto: 'Galería de fotos del viaje' },
            { src: '/proyecto/ullassa/contacto.jpg', texto: 'Contacto con formulario y WhatsApp' },
          ],
          tecnologias: ['Next.js', 'React', 'TypeScript', 'CSS Modules', 'Resend', 'Google Analytics', 'Netlify'],
          repo: 'https://github.com/PRomeroCruz/ullassa-travel',
          demo: 'https://ullassa-travel.netlify.app',
          portada: '/proyecto/ullassa/portada.jpg',
          destacado: false,
        },
      ],
    },
    trayectoria: {
      antetitulo: 'Trayectoria',
      titulo: 'Experiencia y formación',
      experienciaTitulo: 'Experiencia',
      formacionTitulo: 'Formación',
      experiencia: [
        {
          titulo: 'Desarrollador web en prácticas (FCT)',
          lugar: 'EDUCA360, S.L. · Proyecto Educa360',
          fecha: 'Sep 2026 – Nov 2026',
          texto: 'Portal clínico con React, Next.js y Firebase en un equipo de 7 personas. Detalle en Proyectos.',
        },
        {
          titulo: 'Repartidor y atención al cliente',
          lugar: 'Telepizza · Linares',
          fecha: 'Ene 2025 – Jun 2026',
          texto: 'Atención al público, pedidos y cobros; reparto puntual en horas punta.',
        },
      ],
      formacion: [
        {
          titulo: 'C.F.G.S. Desarrollo de Aplicaciones Web (DAW)',
          lugar: 'IES Oretania (Linares) · Davante MEDAC (Jaén)',
          fecha: '2023 – 2026',
          texto: 'Título de Técnico Superior en Desarrollo de Aplicaciones Web.',
        },
        {
          titulo: 'Bachillerato de Ciencias y Tecnología',
          lugar: 'Colegio La Presentación · Linares',
          // ⚠️ Pon aquí los años, por ejemplo: '2019 – 2021'
          fecha: '',
          texto: '',
        },
      ],
    },
    contacto: {
      antetitulo: 'Contacto',
      titulo: 'Disponible para nuevas oportunidades',
      telefono: 'Teléfono',
      texto:
        'Busco mi primer puesto como desarrollador web, con incorporación inmediata, en la provincia de Jaén o en remoto. Para cualquier oferta o consulta, puede contactarme por email o a través de LinkedIn.',
    },
    pie: 'Desarrollado con React y desplegado en Vercel.',
    pieNavegacion: 'Navegación',
    pieContacto: 'Contacto',
    volverArriba: 'Volver arriba',
  },

  // ============================================================ ENGLISH
  en: {
    meta: {
      titulo: 'Pablo Romero Cruz | Full Stack Web Developer',
    },
    nav: {
      sobreMi: 'Profile',
      habilidades: 'Skills',
      proyectos: 'Projects',
      trayectoria: 'Background',
      contacto: 'Contact',
      temaClaro: 'Switch to light mode',
      temaOscuro: 'Switch to dark mode',
      idioma: 'Change language',
      menu: 'Open menu',
    },
    hero: {
      disponible: 'Available to start immediately',
      saludo: "Hi, I'm",
      puesto: 'Junior Web Developer · Full Stack',
      especialidad: 'React · Next.js · Node.js · PostgreSQL · Firebase',
      stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Firebase'],
      resumen:
        'Web Application Development graduate. I build complete web applications with a strong focus on security, data protection and automated testing.',
      contactar: 'Get in touch',
      descargarCv: 'Download CV',
      foto: 'Photo of Pablo Romero Cruz',
    },
    datosClave: [
      { valor: 'Web Dev. Diploma', etiqueta: 'Qualification' },
      { valor: 'EDUCA360, S.L.', etiqueta: 'Internship' },
      { valor: 'English B1', etiqueta: 'Languages' },
      { valor: 'Linares · Remote', etiqueta: 'Location' },
    ],
    sobreMi: {
      antetitulo: 'Profile',
      titulo: 'About me',
      parrafos: [
        'I hold a Higher Technician Diploma in Web Application Development and I am mainly interested in full stack development with JavaScript: interfaces with React and Next.js, and the server, data and security layers behind them.',
        'During my internship I learned to work as part of a real team: in sprints, with Git version control, automated testing and continuous integration. I enjoy delivering complete, well-tested features.',
        'My background in customer-facing roles has given me a sense of responsibility and the ability to work under pressure. I am looking for my first web developer position and can start immediately.',
      ],
      datos: [
        {
          titulo: 'Languages',
          filas: [
            { clave: 'Spanish', valor: 'Native' },
            { clave: 'English', valor: 'B1 (certified)' },
          ],
        },
        {
          titulo: 'Other details',
          filas: [
            { clave: 'Availability', valor: 'Immediate' },
            { clave: 'Work mode', valor: 'On-site or remote' },
            { clave: 'Driving licence', valor: 'B and A2' },
          ],
        },
      ],
    },
    habilidades: {
      antetitulo: 'Skills',
      titulo: 'Technical skills',
      grupos: [
        {
          grupo: 'Frontend',
          items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'CSS Modules', 'Tailwind CSS', 'PWA', 'Responsive design'],
        },
        {
          grupo: 'Backend & data',
          items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Firebase Authentication', 'Firestore', 'Validation with Zod'],
        },
        {
          grupo: 'Security & testing',
          items: ['Role-based access control', 'Two-factor authentication', 'GDPR', 'Vitest', 'Playwright'],
        },
        {
          grupo: 'Tools',
          items: ['Git', 'GitHub', 'GitHub Actions', 'Firebase Emulator Suite', 'Vercel', 'Netlify', 'Visual Studio Code'],
        },
      ],
    },
    proyectos: {
      antetitulo: 'Projects',
      titulo: 'Selected work',
      codigo: 'Code',
      demo: 'Live demo',
      galeria: { titulo: 'Screenshots · sample data', ampliar: 'Enlarge', anterior: 'Previous', siguiente: 'Next', cerrar: 'Close' },
      lista: [
        {
          titulo: 'Kynetia · Training and nutrition app',
          contexto: 'Final degree project (DAW) · Own project · 2026',
          descripcion:
            'Full stack progressive web app to plan, log and track training, nutrition and progress. Users enter their sports, available days and goal, and Kynetia builds a tailored plan of up to 20 weeks. Designed, built and deployed by me end to end.',
          metricas: [
            { valor: '20', texto: 'weeks of tailored plan' },
            { valor: '91', texto: 'exercises with animated technique' },
            { valor: '370+', texto: 'foods in the diary' },
            { valor: '27', texto: 'sports available' },
          ],
          bloques: [
            {
              titulo: 'What it does',
              texto:
                'Daily mission and readiness score, plan with phases and deloads, set logging with records and rest timer, food diary with a diet assistant, progress charts, body measurements and comparison with friends.',
            },
            {
              titulo: 'Offline and synced',
              texto:
                'Installable PWA that saves to the device first, works without a connection and syncs across devices with versioning to detect conflicts. Push notifications even when the app is closed.',
            },
            {
              titulo: 'Security',
              texto:
                'Passwords hashed with scrypt, session in an HttpOnly cookie storing only the token hash, lockout after 5 failed attempts, per-IP rate limiting and origin checks on every change.',
            },
            {
              titulo: 'Quality',
              texto:
                'Logic and API tests plus an end-to-end UI test with Playwright in Chromium, all running on GitHub Actions on every push. Charts, Excel export and push notifications built without external libraries.',
            },
          ],
          diagramas: [
            {
              titulo: 'How data flows',
              pasos: [
                { titulo: 'Device', detalle: 'Saved instantly, works offline' },
                { titulo: 'Sync', detalle: 'Uploads changes in under a second' },
                { titulo: 'Express API', detalle: 'Secure session and versioning (409 on conflict)' },
                { titulo: 'PostgreSQL', detalle: 'Data on Neon, with tables for statistics' },
              ],
            },
            {
              titulo: 'Quality pipeline',
              pasos: [
                { titulo: 'Push', detalle: 'Git and GitHub' },
                { titulo: 'Tests', detalle: 'Logic and build' },
                { titulo: 'Database', detalle: 'Temporary PostgreSQL 16' },
                { titulo: 'Playwright', detalle: 'New user, end to end' },
                { titulo: 'Vercel', detalle: 'Automatic deployment' },
              ],
            },
          ],
          formatoCapturas: 'movil',
          tituloCapturas: 'Mobile screenshots · sample account',
          capturas: [
            { src: '/proyecto/kynetia/acceso.jpg', texto: 'Sign in' },
            { src: '/proyecto/kynetia/hoy.jpg', texto: 'Today' },
            { src: '/proyecto/kynetia/preparacion.jpg', texto: 'Readiness' },
            { src: '/proyecto/kynetia/entreno.jpg', texto: 'Workout' },
            { src: '/proyecto/kynetia/plan.jpg', texto: 'Plan' },
            { src: '/proyecto/kynetia/comida.jpg', texto: 'Food' },
            { src: '/proyecto/kynetia/progreso.jpg', texto: 'Progress' },
          ],
          tecnologias: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'PWA', 'Playwright', 'GitHub Actions', 'Vercel'],
          repo: 'https://github.com/PRomeroCruz/kynetia',
          demo: 'https://kynetia.vercel.app',
          portada: '/proyecto/kynetia/escritorio.jpg',
          destacado: true,
        },
        {
          titulo: 'Educa360 · Medical appointments portal',
          contexto: 'EDUCA360, S.L. · Internship · Sep – Nov 2026',
          descripcion:
            'Clinical portal for 6 user roles, built by a 7-person team working in sprints.',
          metricas: [
            { valor: '7', texto: 'team members' },
            { valor: '6', texto: 'user roles' },
            { valor: '23', texto: 'unit tests' },
            { valor: '27', texto: 'security rules tests' },
          ],
          bloques: [
            {
              titulo: 'My tasks',
              texto:
                'Availability templates and slot calculation with blocked periods and public holidays, practitioner profile, health records (diagnoses, signatures and addenda), results publishing, and user and role management.',
            },
            {
              titulo: 'Security',
              texto:
                'Permissions enforced on the server and in Firestore security rules, two-factor authentication (TOTP) with backup codes, and rate limiting against brute-force attacks.',
            },
            {
              titulo: 'Data protection (GDPR)',
              texto:
                'Access audit log that patients can review, masked data for student users, and health record export to PDF and JSON.',
            },
            {
              titulo: 'Quality',
              texto:
                '23 unit tests, 27 security rules tests and end-to-end tests with Playwright, with continuous integration on GitHub Actions.',
            },
          ],
          // Same images as in Spanish, with English captions
          capturas: [
            { src: '/proyecto/portada.jpg', texto: 'Public landing page' },
            { src: '/proyecto/2fa.jpg', texto: 'Sign-in with two-factor authentication (TOTP)' },
            { src: '/proyecto/panel-medico.jpg', texto: 'Practitioner dashboard' },
            { src: '/proyecto/agenda.jpg', texto: 'Weekly schedule with appointment status' },
            { src: '/proyecto/historia.jpg', texto: 'Health record: signed visits and diagnoses' },
            { src: '/proyecto/auditoria.jpg', texto: 'Patients can see who accessed their data' },
            { src: '/proyecto/panel-admin.jpg', texto: 'Admin dashboard with statistics' },
            { src: '/proyecto/usuarios.jpg', texto: 'User and role management' },
          ],
          diagramas: [
            {
              titulo: 'How every access is protected',
              pasos: [
                { titulo: 'Sign-in', detalle: 'Firebase Auth + two-factor authentication (TOTP)' },
                { titulo: 'Next.js server', detalle: 'Role-based permissions and Zod validation' },
                { titulo: 'Firestore', detalle: 'Security rules per user role' },
                { titulo: 'Audit log', detalle: 'Access history patients can review' },
              ],
            },
            {
              titulo: 'Quality pipeline',
              pasos: [
                { titulo: 'Commit', detalle: 'Git and GitHub' },
                { titulo: 'GitHub Actions', detalle: 'Continuous integration' },
                { titulo: 'Vitest', detalle: '23 unit tests' },
                { titulo: 'Rules', detalle: '27 security tests' },
                { titulo: 'Playwright', detalle: 'End-to-end tests' },
              ],
            },
          ],
          tecnologias: ['React', 'Next.js', 'Firebase Auth', 'Firestore', 'Zod', 'Vitest', 'Playwright', 'GitHub Actions'],
          repo: 'https://github.com/PRomeroCruz/Educa360',
          portada: '/proyecto/panel-admin.jpg',
          demo: '',
          destacado: true,
        },
        {
          titulo: 'Ullassa Travel · Travel agency website',
          tituloCapturas: 'Screenshots of the live site',
          contexto: 'Real client project · 2026',
          descripcion:
            'New website for Ullassa Travel, an agency offering small-group signature trips. I built it end to end, from design and development to deployment, to replace their previous site.',
          bloques: [
            {
              titulo: 'What it includes',
              texto:
                'Home page with upcoming departures, a page per trip with gallery, itinerary and booking card, tailor-made trips, a page about the guide, contact and legal pages.',
            },
            {
              titulo: 'Contact form',
              texto:
                'Messages sent from a Next.js API route with Resend, server-side validation and spam protection, plus a direct WhatsApp button.',
            },
            {
              titulo: 'SEO & legal',
              texto:
                'Same URLs as the old site to keep search rankings, generated sitemap and robots, Open Graph, structured data on every trip and a cookie banner that asks for consent before loading Google Analytics.',
            },
            {
              titulo: 'Design & accessibility',
              texto:
                'Custom design system with CSS Modules and CSS variables, mobile-first, keyboard-navigable and respecting the reduced-motion preference.',
            },
          ],
          capturas: [
            { src: '/proyecto/ullassa/portada.jpg', texto: 'Home page with destination carousel' },
            { src: '/proyecto/ullassa/salidas.jpg', texto: 'Upcoming group departures' },
            { src: '/proyecto/ullassa/viaje.jpg', texto: 'Trip page: header and key details' },
            { src: '/proyecto/ullassa/reserva.jpg', texto: 'Trip description and booking card' },
            { src: '/proyecto/ullassa/galeria.jpg', texto: 'Trip photo gallery' },
            { src: '/proyecto/ullassa/contacto.jpg', texto: 'Contact page with form and WhatsApp' },
          ],
          tecnologias: ['Next.js', 'React', 'TypeScript', 'CSS Modules', 'Resend', 'Google Analytics', 'Netlify'],
          repo: 'https://github.com/PRomeroCruz/ullassa-travel',
          demo: 'https://ullassa-travel.netlify.app',
          portada: '/proyecto/ullassa/portada.jpg',
          destacado: false,
        },
      ],
    },
    trayectoria: {
      antetitulo: 'Background',
      titulo: 'Experience & education',
      experienciaTitulo: 'Experience',
      formacionTitulo: 'Education',
      experiencia: [
        {
          titulo: 'Web Developer Intern',
          lugar: 'EDUCA360, S.L. · Educa360 project',
          fecha: 'Sep 2026 – Nov 2026',
          texto: 'Clinical portal with React, Next.js and Firebase in a 7-person team. Details under Projects.',
        },
        {
          titulo: 'Delivery driver & customer service',
          lugar: 'Telepizza · Linares',
          fecha: 'Jan 2025 – Jun 2026',
          texto: 'Customer service, orders and payments; on-time delivery during peak hours.',
        },
      ],
      formacion: [
        {
          titulo: 'Higher Technician Diploma in Web Application Development',
          lugar: 'IES Oretania (Linares) · Davante MEDAC (Jaén)',
          fecha: '2023 – 2026',
          texto: 'Spanish two-year higher vocational qualification (C.F.G.S. DAW).',
        },
        {
          titulo: 'Bachillerato in Science and Technology',
          lugar: 'Colegio La Presentación · Linares',
          // ⚠️ Pon aquí los mismos años que en español
          fecha: '',
          texto: 'Spanish upper secondary education.',
        },
      ],
    },
    contacto: {
      antetitulo: 'Contact',
      titulo: 'Open to new opportunities',
      telefono: 'Phone',
      texto:
        'I am looking for my first web developer position and can start immediately, in the Jaén area or remotely. For any opportunity or enquiry, please contact me by email or via LinkedIn.',
    },
    pie: 'Built with React and deployed on Vercel.',
    pieNavegacion: 'Navigation',
    pieContacto: 'Contact',
    volverArriba: 'Back to top',
  },
}
