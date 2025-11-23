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
              Vesotel Jornada es una aplicación web moderna diseñada para facilitar el seguimiento y la gestión de las jornadas laborales de los empleados.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4 text-vesotel-dark dark:text-vesotel-light">🖼️ Galería de Capturas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="space-y-2">
                <img 
                  src="https://github.com/user-attachments/assets/225e41b5-adb5-4008-b1f0-38a5a359aece" 
                  alt="Lista de Registros" 
                  className="rounded-lg border shadow-sm w-full h-auto"
                />
                <p className="text-sm text-center text-muted-foreground">Lista de Registros</p>
              </div>
              <div className="space-y-2">
                <img 
                  src="https://github.com/user-attachments/assets/8abc3b01-def4-49a0-9464-e7e785f93faa" 
                  alt="Resumenes Mensuales" 
                  className="rounded-lg border shadow-sm w-full h-auto"
                />
                <p className="text-sm text-center text-muted-foreground">Resumenes Mensuales</p>
              </div>
              <div className="md:col-span-2 space-y-2">
                <img 
                  src="https://github.com/user-attachments/assets/e0393db7-2766-4c9d-87d5-494b9cdc2f12" 
                  alt="Panel de Administración (Timeline)" 
                  className="rounded-lg border shadow-sm w-full h-auto"
                />
                <p className="text-sm text-center text-muted-foreground">Panel de Administración (Timeline)</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4 text-vesotel-dark dark:text-vesotel-light">✨ Características Principales</h2>
            
            <h3 className="text-xl font-bold mt-6 mb-3 text-vesotel-dark dark:text-vesotel-light">Para Usuarios</h3>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li><strong>Dashboard Personalizado:</strong> Visualiza un resumen mensual de ingresos, horas trabajadas y días de tutorial.</li>
              <li><strong>Registro de Jornadas:</strong> Añade nuevos registros de trabajo de tipo "Particular" (por horas) o "Tutorial" (por días).</li>
              <li><strong>Cálculo Automático de Ingresos:</strong> El sistema calcula los importes basándose en las tarifas personales del usuario, aplicando pluses de nocturnidad, coordinación y cálculo de IRPF si corresponde.</li>
              <li><strong>Lista Detallada de Registros:</strong> Un historial completo de todas las jornadas laborales, con opciones para editar y eliminar.</li>
              <li><strong>Calendario Interactivo:</strong> Una vista de calendario que muestra todos los eventos de trabajo, permitiendo seleccionar un día para ver los detalles.</li>
              <li><strong>Resumen de Actividad:</strong> Estadísticas totales y desglosadas por mes de toda la actividad laboral.</li>
              <li><strong>Exportación a WhatsApp:</strong> Genera un resumen mensual formateado y listo para ser enviado por WhatsApp.</li>
              <li><strong>Perfil y Ajustes:</strong> Gestiona la información personal y las tarifas por hora, día, coordinación y nocturnidad.</li>
            </ul>

            <h3 className="text-xl font-bold mt-6 mb-3 text-vesotel-dark dark:text-vesotel-light">Para Administradores</h3>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li><strong>Panel de Administración:</strong> Un centro de control completo para supervisar la aplicación.</li>
              <li><strong>Gestión de Solicitudes de Acceso:</strong> Aprueba o rechaza las solicitudes de nuevos usuarios que quieren unirse a la aplicación.</li>
              <li><strong>Gestión de Usuarios:</strong> Visualiza y gestiona la lista de usuarios activos, edita sus perfiles, configura sus tarifas y revoca su acceso.</li>
              <li><strong>Timeline Diario:</strong> Un cronograma visual que muestra la actividad de todos los usuarios para un día seleccionado, perfecto para la planificación y supervisión.</li>
              <li><strong>Estadísticas por Usuario:</strong> Accede a un desglose detallado de las estadísticas históricas y mensuales de cada usuario.</li>
              <li><strong>Doble Vista:</strong> El administrador puede cambiar entre la "vista de administrador" y la "vista de usuario" para experimentar la aplicación como un empleado normal.</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4 text-vesotel-dark dark:text-vesotel-light">🚀 Stack Tecnológico</h2>
            <p className="text-muted-foreground mb-4">Este proyecto está construido con un conjunto de tecnologías modernas y eficientes:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li><strong>Framework:</strong> Next.js (App Router)</li>
              <li><strong>Lenguaje:</strong> TypeScript</li>
              <li><strong>Estilo y UI:</strong> Tailwind CSS, ShadCN UI, Lucide React</li>
              <li><strong>Backend y Base de Datos:</strong> Firebase (Auth & Firestore)</li>
              <li><strong>Despliegue:</strong> GitHub Actions, Static Export, FTP</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4 text-vesotel-dark dark:text-vesotel-light">📂 Estructura del Proyecto</h2>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`src/
├── app/                  # Rutas de la aplicación (App Router)
│   ├── (app)/            # Rutas protegidas para usuarios logueados
│   ├── admin/            # Rutas del panel de administración
│   ├── login/            # Página de inicio de sesión
│   └── ...
├── components/           # Componentes React reutilizables (UI, etc.)
├── firebase/             # Configuración y hooks de Firebase
├── hooks/                # Hooks de React personalizados
├── lib/                  # Utilidades, tipos, y lógica de negocio
└── ...`}
            </pre>
            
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
