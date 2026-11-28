# WEB_AVANZADO_ORTIZ

Trabajos de Desarrollo de Aplicaciones Web Avanzado (DAWA) – TECSUP, organizados por semana.

| Carpeta | Contenido |
|---|---|
| `semana08/express-mongo-auth` | Laboratorio 08: despliegue de aplicaciones con JWT (Render + GitHub Actions) |
| [`semana09`](semana09/) | Laboratorio 09: introducción a Next.js (CSR vs SSR) con PokeAPI, Open-Meteo y OMDb. Incluye la galería CryptaCine |
| [`semana10`](semana10/) | Laboratorio 10: enrutamiento y páginas en Next.js (SSG e ISR) con PokeAPI y la API de Rick and Morty |
| [`semana11`](semana11/) | Laboratorio 11: componentes y estilización (CSS Modules, Tailwind CSS y shadcn/ui) con un dashboard de proyectos de tema Frutiger Aero |
| [`semana12`](semana12/) | Laboratorio 12: API Routes en Next.js con Prisma y PostgreSQL (Supabase). API REST de autores y libros (CRUD, búsqueda con filtros y paginación, estadísticas) y una interfaz para consumirla. Desplegado en [Vercel](https://next-api-routes-ortizdev-x86.vercel.app). El detalle y las evidencias están en el [README de la semana 12](semana12/README.md) |
| [`semana13`](semana13/next-auth-app/) | Laboratorio 13: autenticación con NextAuth.js (Google, GitHub y credenciales con bcrypt y bloqueo por intentos), protección de rutas y tema Frutiger Aero. Detalle en el [README de la semana 13](semana13/next-auth-app/README.md) |
| [`semana14`](semana14/my-portfolio/) | Laboratorio 14: optimización y SEO con Next.js. Portafolio con meta tags dinámicos (Open Graph y Twitter), `sitemap.xml` y `robots.txt` dinámicos, imágenes optimizadas con `next/image` y tema Frutiger Aero. Lighthouse 98 en móvil y 100 en ordenador. Desplegado en Vercel con el dominio [ortizdev.duckdns.org](https://ortizdev.duckdns.org). Detalle y evidencias en el [README de la semana 14](semana14/my-portfolio/README.md) |
| [`semana15`](semana15/) | Laboratorio 15: conexión backend y frontend. Mini marketplace con API Express, Sequelize y MySQL consumida desde Next.js. Incluye usuarios con roles, categorías y CORS restringido. Desplegado en [Vercel](https://marketplace-s15-ortizdev.vercel.app), con la API en Render y MariaDB en Railway. Detalle y evidencias en el [README de la semana 15](semana15/README.md) |

Cada semana vive en su carpeta `semanaXX/` con su propio `package.json` y `.env.example`.
Los workflows de CI/CD están en `.github/workflows/` (GitHub solo los lee desde la raíz), uno por semana: `deploy-semanaXX.yml`.
