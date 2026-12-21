# Portfolio — Cristian Ibarra

Next.js (App Router) + TypeScript. Sin dependencias de UI: estilos en `src/app/globals.css`.

## Desarrollo

```bash
npm install
npm run dev
```

## Editar contenido

Todo el contenido vive en `src/data/`:

- `site.ts`: nombre, textos, correo, redes (reemplaza los placeholders), navegación
- `projects.ts`: casos de estudio (cada objeto genera card + página `/proyectos/[slug]`)
- `stack.ts`: grid de tecnologías

Colores y espaciados: variables `:root` al inicio de `globals.css`.

## Deploy en Vercel

1. Sube el proyecto a GitHub.
2. En vercel.com → Add New → Project → importa el repo. Vercel detecta Next.js solo; no hay que configurar nada.
3. Deploy. Cada push a `main` redeploya.

Dominio propio: Project → Settings → Domains. El sitemap y la metadata usan
`VERCEL_PROJECT_PRODUCTION_URL` automáticamente.
