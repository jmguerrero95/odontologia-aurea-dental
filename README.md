# Aurea Dental — Plataforma Web Marca Blanca Premium

Sitio web odontológico **100% estático** (sin Node.js ni VPS requerido en producción), diseñado primero en **Penpot** (24 láminas Desktop + Móvil + Design System) e implementado con **React 19 + TypeScript + Vite 6 + Tailwind CSS v4**.

Listo para desplegarse en **GitHub Pages**, **cPanel / Apache / LiteSpeed**, **Hostinger**, **HostGator**, **Netlify** o **Cloudflare Pages**.

## Características incluidas

- **Identidad Marca Blanca centralizada** (`src/config/brand.ts`): cambia nombre, dominio, teléfonos, dirección, licencias, pólizas y redes en un solo archivo.
- **11 vistas completas y responsivas (Desktop & Móvil)**:
  1. **Inicio Flagship**: barra de urgencias 24/7, hero editorial limpio, barra de agendamiento rápido, convenios en banda monocromática, **Triaje Guiado Interactivo de Síntomas**, especialidades con layout asimétrico, flujo **DSD 3D**, comparador *Antes/Después*, especialistas, testimonios ilustrativos, *Aurea Care Club* y franja de urgencias.
  2. **Catálogo de Tratamientos**: filtros por categoría, búsqueda en vivo y ordenamiento por inversión o duración.
  3. **Detalle de Tratamiento**: protocolo clínico paso a paso, especificaciones, caso relacionado, acordeón FAQ y tarjeta sticky de reserva.
  4. **Antes y Después + Simulador DSD con Selfie**: comparador arrastrable (mouse, táctil y presets) + **simulador real con HTML5 Canvas** que procesa tu selfie localmente en el navegador con tonos `B1`, `BL4` y `BL2`, descarga de imagen y envío por WhatsApp.
  5. **Equipo Médico & Tecnología 3D**: suites, equipamiento propio, perfiles en modal y bloque de *Turismo Dental VIP*.
  6. **Planes & Calculadora de Financiación**: calculadora interactiva real (parte del valor de lista sin descuentos preactivados; tratamiento, unidades, cuota inicial, planes/convenios −10% a −20%, plazos 6/12/18/24 cuotas 0% interés) y membresías *Aurea Care Club* con selector mensual/anual.
  7. **Agendamiento Inteligente (Wizard)**: toggle de *Urgencia Hoy*, selección de días hábiles, horarios, datos y guardado persistente en `localStorage`.
  8. **Confirmación con QR Real**: código **QR escaneable** (`qrcode`), descarga de archivo de calendario **`.ics`**, enlace a **Google Calendar**, recordatorio WhatsApp e impresión.
  9. **Portal del Paciente Interactivo**: muestra citas agendadas por el usuario, reprogramación y cancelación en vivo, modal QR, progreso del plan por fases, visor modal de estudios 3D/radiografías y chat concierge.
  10. **Urgencias 24/7 & Contacto**: distinción clara entre horario regular y guardia de urgencias, triaje interactivo con primeros auxilios inmediatos, formulario de llamada prioritaria y mapa interactivo OpenStreetMap + botones Google Maps y Waze.
  11. **Páginas Legales (`#/legal/...`)**: *Habeas Data* (Ley 1581 de 2012), *Consentimiento Informado* y *Habilitación / Bioseguridad* (referencia Res. 3100).
- **SEO & PWA**: `favicon.svg`, `apple-touch-icon.png`, `og-preview.jpg`, `manifest.webmanifest` y esquema JSON-LD `Dentist`.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación estática

```bash
npm run typecheck
npm run build
```

La carpeta generada **`dist/`** contiene el sitio 100% estático con rutas relativas (`base: './'`) y `HashRouter`, por lo que nunca devuelve errores `404` al recargar subpáginas.

## Despliegue en cualquier Hosting Compartido (Sin VPS)

1. Ejecuta `npm run build`.
2. Sube **todo el contenido dentro de `dist/`** (incluyendo el archivo oculto `.htaccess`) a la carpeta `public_html/` (o subcarpeta) de tu hosting cPanel/Hostinger/HostGator.
3. ¡Listo! No necesitas Node.js, PM2, Docker ni base de datos.

## Despliegue en GitHub Pages

Este repositorio incluye el workflow automático `.github/workflows/deploy.yml` y también la rama compilada `gh-pages` (con `.nojekyll`).

- **URL pública**: `https://jmguerrero95.github.io/odontologia-aurea-dental/`
- Si es la primera vez, en GitHub ve a **Settings → Pages** y elige **Deploy from a branch (`gh-pages` / `/root`)** o **GitHub Actions**.

## Personalización rápida de Marca Blanca

Edita únicamente [`src/config/brand.ts`](src/config/brand.ts) para renombrar la clínica, cambiar teléfonos/WhatsApp, dirección, coordenadas del mapa, convenios y licencia sanitaria.

---

© 2026 Aurea Dental · Demo de portafolio diseñada por CreativStudio
