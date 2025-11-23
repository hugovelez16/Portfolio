# Portfolio Profesional - Hugo Vélez Gutiérrez

Este repositorio contiene el código fuente de mi portfolio personal y profesional. Diseñado para ser una carta de presentación moderna, interactiva y minimalista, mostrando mis habilidades, proyectos y trayectoria académica.

🔗 **Visita la web:** [hugovelez.vesotel.com](https://hugovelez.vesotel.com)

## 🚀 Tecnologías y Herramientas

El proyecto está construido utilizando las últimas tecnologías de desarrollo web para asegurar rendimiento, accesibilidad y una gran experiencia de usuario:

- **[Next.js 14](https://nextjs.org/)**: Framework de React utilizado con App Router para una arquitectura robusta y optimizada.
- **[TypeScript](https://www.typescriptlang.org/)**: Para un código tipado, seguro y escalable.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework de utilidades para un diseño rápido, responsivo y personalizado.
- **[Magic UI](https://magicui.design/)**: Colección de componentes animados (basados en Framer Motion) para dar vida a la interfaz.
- **[Framer Motion](https://www.framer.com/motion/)**: Librería potente para las animaciones complejas.
- **GitHub Actions**: CI/CD para el despliegue automático.

## ✨ Características Principales

- **Diseño Moderno y Limpio**: Estética minimalista con una paleta de colores personalizada (Vesotel Theme).
- **Animaciones Suaves**: Transiciones de entrada, textos animados y efectos visuales interactivos.
- **Totalmente Responsivo**: Adaptado perfectamente a móviles, tablets y escritorio.
- **Modo Oscuro/Claro**: Soporte nativo para preferencias de sistema (adaptable).
- **Grid Interactivo**: Sección de proyectos visualizada con un diseño "Bento Grid".
- **Optimización**: Exportación estática (SSG) para una carga ultrarrápida.

## 🛠️ Instalación y Uso Local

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

## 📦 Construcción y Despliegue

El proyecto está configurado para generar una **exportación estática** (`output: 'export'`), lo que permite alojarlo en cualquier servidor web simple (Apache, Nginx, Plesk, etc.).

### Build Manual

Para generar la carpeta `out/` con los archivos estáticos:

```bash
npm run build
```

### Despliegue Automático (CI/CD)

Este repositorio cuenta con un workflow de **GitHub Actions** configurado en `.github/workflows/deploy.yml`.

- Cada vez que se hace un **push a la rama `main`**, el sistema automáticamente:
  1.  Instala las dependencias.
  2.  Construye el proyecto (`npm run build`).
  3.  Despliega los archivos resultantes vía **FTP/FTPS** al servidor de producción.

## 📂 Estructura del Proyecto

```
.
├── app/                 # Rutas y páginas de Next.js (App Router)
│   ├── globals.css      # Estilos globales y variables CSS
│   ├── layout.tsx       # Layout raíz
│   └── page.tsx         # Página principal (Home)
├── components/          # Componentes de React
│   ├── magicui/         # Componentes de animación (Magic UI)
│   └── ui/              # Componentes base de UI
├── lib/                 # Utilidades (cn, helpers)
├── public/              # Archivos estáticos
└── ...config files      # Configuraciones (Tailwind, Next, TS, etc.)
```

## 👤 Autor

**Hugo Vélez Gutiérrez**

- Estudiante de Ingeniería Informática @ UGR
- GitHub: [@hugovelez16](https://github.com/hugovelez16)
- LinkedIn: [Hugo Vélez Gutiérrez](https://www.linkedin.com/in/hugovelezgutierrez)

---

_Creado con ❤️ y mucho código._
