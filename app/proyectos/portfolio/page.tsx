import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, GraduationCapIcon } from "lucide-react";
import Link from "next/link";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-3xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> Volver al Portfolio
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
              <GraduationCapIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              Portfolio Profesional
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-lg text-muted-foreground mb-8">
              Este portfolio, construido con Next.js, Tailwind CSS y Magic UI.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Sobre este Proyecto</h2>
            <p>
              Este repositorio contiene el código fuente de mi portfolio personal y profesional. Diseñado para ser una carta de presentación moderna, interactiva y minimalista, mostrando mis habilidades, proyectos y trayectoria académica.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">🚀 Tecnologías y Herramientas</h2>
            <p>
              El proyecto está construido utilizando las últimas tecnologías de desarrollo web para asegurar rendimiento, accesibilidad y una gran experiencia de usuario:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong><a href="https://nextjs.org/" className="text-vesotel hover:underline">Next.js 14</a></strong>: Framework de React utilizado con App Router para una arquitectura robusta y optimizada.</li>
              <li><strong><a href="https://www.typescriptlang.org/" className="text-vesotel hover:underline">TypeScript</a></strong>: Para un código tipado, seguro y escalable.</li>
              <li><strong><a href="https://tailwindcss.com/" className="text-vesotel hover:underline">Tailwind CSS</a></strong>: Framework de utilidades para un diseño rápido, responsivo y personalizado.</li>
              <li><strong><a href="https://magicui.design/" className="text-vesotel hover:underline">Magic UI</a></strong>: Colección de componentes animados (basados en Framer Motion) para dar vida a la interfaz.</li>
              <li><strong><a href="https://www.framer.com/motion/" className="text-vesotel hover:underline">Framer Motion</a></strong>: Librería potente para las animaciones complejas.</li>
              <li><strong>GitHub Actions</strong>: CI/CD para el despliegue automático.</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">✨ Características Principales</h2>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Diseño Moderno y Limpio:</strong> Estética minimalista con una paleta de colores personalizada (Vesotel Theme).</li>
              <li><strong>Animaciones Suaves:</strong> Transiciones de entrada, textos animados y efectos visuales interactivos.</li>
              <li><strong>Totalmente Responsivo:</strong> Adaptado perfectamente a móviles, tablets y escritorio.</li>
              <li><strong>Modo Oscuro/Claro:</strong> Soporte nativo para preferencias de sistema (adaptable).</li>
              <li><strong>Grid Interactivo:</strong> Sección de proyectos visualizada con un diseño "Bento Grid".</li>
              <li><strong>Optimización:</strong> Exportación estática (SSG) para una carga ultrarrápida.</li>
            </ul>

            <div className="mt-12 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Nota:</strong> Este repositorio es actualmente privado.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
