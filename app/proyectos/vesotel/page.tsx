import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, TerminalIcon } from "lucide-react";
import Link from "next/link";

export default function VesotelPage() {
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
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <TerminalIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              Vesotel - Gestor de Jornadas
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-lg text-muted-foreground mb-8">
              Aplicación Web multiusuario para la gestión de jornadas laborales. Conexión en tiempo real con base de datos Firebase.
            </p>

            {/* Placeholder content based on description */}
            <h2 className="text-2xl font-bold mt-8 mb-4">Descripción del Proyecto</h2>
            <p>
              Vesotel es una solución integral diseñada para optimizar el registro y control de jornadas laborales en entornos empresariales. 
              Desarrollada con tecnologías web modernas, permite a los empleados fichar sus entradas y salidas de forma sencilla, 
              mientras que los administradores pueden supervisar los registros en tiempo real.
            </p>

            <h3 className="text-xl font-bold mt-6 mb-3">Características Principales</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Gestión de Usuarios:</strong> Roles diferenciados para administradores y empleados.</li>
              <li><strong>Registro en Tiempo Real:</strong> Fichaje de jornadas con geolocalización y marca de tiempo.</li>
              <li><strong>Base de Datos Firebase:</strong> Sincronización instantánea y almacenamiento seguro en la nube.</li>
              <li><strong>Interfaz Intuitiva:</strong> Diseño limpio y fácil de usar para cualquier nivel técnico.</li>
            </ul>

            <h3 className="text-xl font-bold mt-6 mb-3">Tecnologías Utilizadas</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-sm">React</span>
              <span className="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-sm">Firebase</span>
              <span className="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-sm">Tailwind CSS</span>
              <span className="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-sm">JavaScript</span>
            </div>
            
            <div className="mt-12 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Nota:</strong> Este repositorio es actualmente privado. Si estás interesado en conocer más detalles técnicos o ver una demostración, por favor contáctame.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
