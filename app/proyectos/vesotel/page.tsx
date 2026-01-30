import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, SnowflakeIcon, ServerIcon, ShieldCheckIcon, DatabaseIcon } from "lucide-react";
import Link from "next/link";
// Images
import architectureImg from "../../assets/architecture.png";
import dbSchemaImg from "../../assets/db_schema.svg";

export default function SkiVesotelPage() {
  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> Volver al Portfolio
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <SnowflakeIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              Ski Vesotel
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-8">
              Plataforma de gestión integral para escuela de esquí. Permite a los profesores registrar sus horas (clases particulares, cursillos) y a la administración gestionar nóminas, tarifas y usuarios.
            </p>

            {/* Architecture Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <ServerIcon className="h-6 w-6" /> Arquitectura del Sistema
            </h2>
            <p className="mb-4">El sistema sigue una arquitectura de microservicios contenerizada:</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 border rounded-xl bg-card text-card-foreground shadow-sm">
                <h3 className="text-lg font-bold mb-3">1. Frontend</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Contenedor:</strong> <code>vesotel_frontend_container</code></li>
                  <li><strong>Framework:</strong> Next.js 14 (App Router)</li>
                  <li><strong>Puerto:</strong> 3000 (Expuesto vía Caddy)</li>
                  <li><strong>Build:</strong> Producción (Optimizado)</li>
                </ul>
              </div>
              <div className="p-6 border rounded-xl bg-card text-card-foreground shadow-sm">
                <h3 className="text-lg font-bold mb-3">2. Backend</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Contenedor:</strong> <code>vesotel_backend_container</code></li>
                  <li><strong>Framework:</strong> Python FastAPI / SQLAlchemy</li>
                  <li><strong>Base de Datos:</strong> PostgreSQL 16</li>
                  <li><strong>Auth:</strong> JWT + Soporte OIDC (Authentik)</li>
                </ul>
              </div>
            </div>

             <figure className="my-8">
              <img 
                src={architectureImg.src} 
                alt="Arquitectura del Sistema Ski Vesotel" 
                className="rounded-xl border shadow-lg w-full h-auto"
              />
              <figcaption className="text-center text-sm text-muted-foreground mt-2">Diagrama de Arquitectura y Flujo de Datos</figcaption>
            </figure>

            {/* Database Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <DatabaseIcon className="h-6 w-6" /> Estructura de Datos
            </h2>
            <p className="mb-4">
              El núcleo del sistema es una base de datos relacional PostgreSQL que gestiona usuarios, empresas y registros de trabajo.
            </p>
            
             <figure className="my-8">
              <img 
                src={dbSchemaImg.src} 
                alt="Esquema de Base de Datos" 
                className="rounded-xl border shadow-lg w-full h-auto bg-white p-2"
              />
              <figcaption className="text-center text-sm text-muted-foreground mt-2">Diagrama Entidad-Relación</figcaption>
            </figure>

            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-bold mb-2">Tablas Principales</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Users:</strong> Tabla central con roles y perfiles.</li>
                        <li><strong>Companies:</strong> Escuelas de esquí o entidades legales.</li>
                        <li><strong>CompanyMember:</strong> Tabla pivote (Many-to-Many) que define roles por empresa.</li>
                        <li><strong>UserCompanyRate:</strong> Tarifas y retenciones específicas por usuario y empresa.</li>
                        <li><strong>WorkLog:</strong> Registro diario (horas o días), con cálculo automático de importes brutos y netos.</li>
                    </ul>
                </div>
            </div>

            {/* Security Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <ShieldCheckIcon className="h-6 w-6" /> Seguridad y Despliegue
            </h2>
            <p className="mb-4">
              El acceso público sigue un esquema de <strong>Defensa en Profundidad</strong> con 3 capas, diseñado para exponer el servicio de forma segura.
            </p>

            <div className="grid gap-4 md:grid-cols-3 mb-8">
                <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Capa 1: Reverse Proxy</h4>
                    <p className="text-sm text-muted-foreground">Plesk + Let's Encrypt SSL. Termina la conexión segura y redirige al túnel.</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Capa 2: Túnel SSH</h4>
                    <p className="text-sm text-muted-foreground">Conexión cifrada persistente (SystemD) entre el VPS público y el servidor local.</p>
                </div>
                 <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Capa 3: Docker</h4>
                    <p className="text-sm text-muted-foreground">Red privada aislada. Contenedores con usuarios no privilegiados (UID 1000).</p>
                </div>
            </div>
            
            <div className="mt-12 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Nota:</strong> Este es un proyecto en producción real. La documentación completa incluye configuraciones de despliegue sensibles que se han omitido por seguridad.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
