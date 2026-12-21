# Jefferson Gustavo Aguilar Salazar — Currículum Vitae Editorial (ES / EN)

Sitio web de currículum vitae editorial con soporte bilingüe (**Español / Inglés** mediante `i18next` + `react-i18next`), modo claro/oscuro y generación dinámica de **CV en PDF tamaño A4** en el idioma activo.

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4**
- **i18next** + **react-i18next** (ES / EN con persistencia en `localStorage` y actualización de `<html lang>` y metadatos)
- **Framer Motion** + **Lucide React**
- **pdfmake** (generación de CV editorial A4 con código QR)

## Comandos

```bash
pnpm install
pnpm run dev
pnpm run typecheck
pnpm run build
pnpm run preview
```

## Personalización rápida

- **Contenido en Español:** `src/i18n/locales/es.json`
- **Contenido en Inglés:** `src/i18n/locales/en.json`
- **Correo y teléfono:** completa `cv.contact.email` y `cv.contact.phone` en ambos archivos JSON (se mostrarán automáticamente en la web y en el PDF).
- **Foto de perfil:** guarda tu retrato en `public/images/Jefferson.jpg` (mientras no exista, se muestra el monograma editorial `JA`).
- **Títulos y certificados (PDF/Imagen):** coloca los archivos en `public/documents/` y agrégalos en `cv.documents.items` en `es.json` y `en.json`.
