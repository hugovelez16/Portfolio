# Portfolio Profesional - Hugo Vélez Gutiérrez

Este repositorio contiene el código fuente de mi portfolio personal y profesional. Diseñado para ser una carta de presentación moderna, interactiva y minimalista, mostrando mis habilidades, proyectos y trayectoria académica.

**Web:** [hugovelez.vesotel.com](https://hugovelez.vesotel.com)

## Tecnologías y Herramientas

El proyecto está construido utilizando las últimas tecnologías de desarrollo web para asegurar rendimiento, accesibilidad y una gran experiencia de usuario:

- **[Next.js 14](https://nextjs.org/)**: Framework de React utilizado con App Router para una arquitectura robusta y optimizada.
- **[TypeScript](https://www.typescriptlang.org/)**: Para un código tipado, seguro y escalable.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework de utilidades para un diseño rápido, responsivo y personalizado.
- **[Magic UI](https://magicui.design/)**: Colección de componentes animados (basados en Framer Motion) para dar vida a la interfaz.
- **[Framer Motion](https://www.framer.com/motion/)**: Librería potente para las animaciones complejas.
- **GitHub Actions**: CI/CD para el despliegue automático.
- **Playwright**: genera el PDF del CV a partir de la ruta `/cv` en cada build.

## Características Principales

- **Diseño Moderno y Limpio**: Estética minimalista con una paleta de colores personalizada (Vesotel Theme).
- **Animaciones Suaves**: Transiciones de entrada, textos animados y efectos visuales interactivos.
- **Totalmente Responsivo**: Adaptado perfectamente a móviles, tablets y escritorio.
- **Modo Oscuro/Claro**: Soporte nativo para preferencias de sistema (adaptable).
- **Grid Interactivo**: Sección de proyectos visualizada con un diseño "Bento Grid".
- **Optimización**: Exportación estática (SSG) para una carga ultrarrápida.

## Instalación y Uso Local

Si deseas clonar y ejecutar este proyecto en tu máquina local:

1.  **Clonar el repositorio:**

    ```bash
    git clone https://github.com/hugovelez16/Portfolio.git
    cd Portfolio
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## Contenido y CV

Todo el contenido del perfil vive en un único fichero: `content/cv.yaml`. De él salen la web, los PDF del CV (ES y EN) y la guía para LinkedIn.

- Cada texto es `{ es, en }`. Si falta una traducción o un campo, `npm run build` falla indicando la ruta exacta (por ejemplo `experience.0.bullets.1.en`).
- `show` decide dónde aparece cada elemento: `web`, `cv`, `linkedin`. No todo lo de la web tiene que ir al CV.
- `bullets` son las frases cortas del CV y LinkedIn; `web` es el texto opcional de la tarjeta de la web.
- `meta.phone` solo se imprime en el CV; la web nunca lo recibe.

Comandos:

| Comando | Qué hace |
|---------|----------|
| `npm run build` | `next build` y genera `out/assets/CV_Hugo_Velez.pdf` y `out/assets/CV_Hugo_Velez_EN.pdf`. Falla si un PDF pasa de 2 páginas. |
| `npm run cv:pdf` | Solo regenera los PDF (requiere un `out/` existente). |
| `npm run cv:pdf:docker` | Build completo dentro de la imagen de Playwright: el mismo PDF que en CI. |
| `npm run linkedin` | Escribe `linkedin.md` con los textos listos para copiar en LinkedIn y avisa si alguno supera los límites. |
| `npm test` | Tests de la librería del CV y de los scripts. |

El CV se puede ver en el navegador en `/cv/es/` y `/cv/en/` (no indexado). En `npm run dev` el botón de descarga del PDF solo funciona después de un build, porque los PDF ya no se versionan.

**Versión de Playwright**: la de `package.json` (exacta, sin `^`) debe coincidir con la imagen `mcr.microsoft.com/playwright:v<versión>-noble` de `.github/workflows/deploy.yml` y del script `cv:pdf:docker`. Si se actualiza una, se actualizan las tres.

## Construcción y Despliegue

El proyecto está configurado para generar una **exportación estática** (`output: 'export'`), lo que permite alojarlo en cualquier servidor web simple (Apache, Nginx, Plesk, etc.).

### Build Manual

Para generar la carpeta `out/` con los archivos estáticos:

```bash
npm run build
```

### Despliegue Automático (CI/CD)

Este repositorio cuenta con un workflow de **GitHub Actions** configurado en `.github/workflows/deploy.yml`.

- Cada vez que se hace un **push a la rama `main`**, el sistema automáticamente:
  1.  Ejecuta el job dentro de la imagen oficial de Playwright (versión fijada).
  2.  Instala las dependencias y construye la web y los PDF del CV (`npm run build`).
  3.  Publica en el resumen del job el diff de `content/cv.yaml` y la guía de LinkedIn, y sube los PDF como artifact.
  4.  Despliega `out/` vía **FTPS** al servidor de producción (Plesk).

## Estructura del Proyecto

```
.
├── content/cv.yaml      # Fuente única del contenido (web, CV y LinkedIn)
├── app/                 # Rutas y páginas de Next.js (App Router)
│   ├── (site)/          # Web: home y páginas de proyectos
│   ├── cv/[lang]/       # CV imprimible (/cv/es, /cv/en)
│   └── layout.tsx       # Layout raíz
├── components/          # Componentes de React
│   ├── home/            # Home (cliente), recibe el CV como props
│   ├── magicui/         # Componentes de animación (Magic UI)
│   └── ui/              # Componentes base de UI
├── lib/
│   ├── cv/              # Esquema zod, carga y localización del CV
│   └── i18n/            # Etiquetas de interfaz y páginas de proyectos
├── scripts/             # Generación del PDF y de la guía de LinkedIn
├── public/              # Archivos estáticos
└── ...config files      # Configuraciones (Tailwind, Next, TS, etc.)
```

## Autor

**Hugo Vélez Gutiérrez**

- Estudiante de Ingeniería Informática @ UGR
- GitHub: [@hugovelez16](https://github.com/hugovelez16)
- LinkedIn: [Hugo Vélez Gutiérrez](https://www.linkedin.com/in/hugovelezgutierrez)

---
