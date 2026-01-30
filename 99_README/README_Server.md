# Servidor Vesotel - Documentación Central

> Este documento centraliza toda la información técnica de la infraestructura del servidor.

El servidor opera como un ecosistema de **contenedores Docker** orquestados, divididos en diferentes "Stacks" (carpetas con `docker-compose.yml`). Todos los servicios web son accesibles a través de un único punto de entrada (Reverse Proxy).

---

## 🔗 Redes y Conectividad

Para entender cómo se hablan los contenedores entre sí, es vital entender las redes Docker configuradas:

| Nombre Red              | Tipo               | Uso Principal                                                            | Contenedores Clave                                                           |
|:----------------------- |:------------------ |:------------------------------------------------------------------------ |:---------------------------------------------------------------------------- |
| **`proxy_network`**     | `bridge` (Externa) | **Pública**. Conecta el Proxy con cualquier servicio que deba tener web. | `caddy`, `vesotel_frontend`, `jellyfin`, `portainer`, `odoo`, `authentik`... |
| **`vesotel_network`**   | `bridge`           | **Privada** del Stack Ski. Conecta Front <-> Back <-> DB.                | `postgres`, `vesotel_backend`, `vesotel_frontend`                            |
| **`authentik_network`** | `bridge`           | **Privada** de Auth. Conecta Server <-> Redis <-> DB                     | `authentik_server`, `authentik_worker`, `authentik_db`, `authentik_redis`    |
| **`odoo_internal`**     | `internal`         | **Aislada**. Solo para Odoo y su DB.                                     | `odoo_app`, `odoo_db`                                                        |
| **`dai_network`**       | `bridge`           | **Privada** del stack de desarrollo DAI.                                 | `mongo`, `node-app`                                                          |

---

## 📦 Catálogo de Servicios

### 1. Reverse Proxy (`00_Proxy`)

* **Core**: **Caddy Server**.
* **Función**: Recibe TODO el tráfico del puerto 80/443. Redirige a los contenedores internos basándose en los puertos de acceso.
* **SSL**: Gestiona certificados TLS autofirmados.

### 2. Pi-hole (`02_DockerPiHole`)

* **Función**: Servidor DNS de la red ("Sinkhole").
* **Uso**: Bloquea publicidad y rastreadores a nivel de DNS antes de que lleguen a tus dispositivos.
* **Interfaz**: Accesible vía web para ver estadísticas de bloqueo.

### 3. Media Stack (*Arr) (`03_DockerMedia`)

La suite de automatización de entretenimiento.

* **Jellyfin / Plex**: Servidores de streaming (como Netflix propio).
* **Radarr**: Gestor de Películas (Busca, añade y envía a descargar).
* **Sonarr**: Gestor de Series.
* **Prowlarr**: Gestor de Indexers (Trackers Torrent).
* **Qbittorrent**: Cliente de descarga.
* **Conexión**: *Arr apps hablan con Prowlarr para buscar, y con Qbittorrent para descargar. Plex/Jellyfin leen la carpeta `/media`.
* **Almacenamiento**: Envia las descargas a un NAS Qnap para no saturar el almacenamiento del servidor 

### 4. SilverBullet (`04_DokcerSilverBullet`)

* **Uso**: Gestión de notas personales (PKM).
* **Estado**: Operativo simple. Almacena notas en markdown.

### 5. Accesorios y Gestión (`05_Accesories`)

Herramientas para mantener el servidor sano:

* **Homepage**: *Dashboard*. Es la página de inicio del navegador, con enlaces bonitos a todo esto.
* **Portainer**: GUI para Docker. Permite ver logs y reiniciar contenedores con clics.
* **Uptime Kuma**: Monitorización. Te avisa si se caen los servidores.
* **Glances**: Monitor de recursos (CPU/RAM).
* **Vaultwarden**: Gestor de contraseñas Bitwarden self-hosted (NECESARIO HTTPS PARA EL ACCESO Y FUNCIONAMIENTO).

### 6. JupyterLab (`06_DataAnalysis`)

* **Uso**: Entorno de notebooks Python para análisis de datos científicos.
* **Config**: Mapea una carpeta local para guardar los `.ipynb`.

### 7. SSO / Authentik (`07_Authentik`)

* **Estado**: **EN PRUEBAS**.
* **Objetivo**: Centralizar las contraseñas. Que con 1 solo usuario puedas entrar al Media Server, Portainer, y a la App de Ski.
* **Protocolos**: Soporta OIDC y SAML. Integrado parcialmente con el Backend de Ski.

### 8. Desarrollo DAI (`08_DAI`)

* **Stack**: Mongo + Express + Node.
* **Uso**: Entorno académico/pruebas para asignaturas de desarrollo web.

### 9. Odoo ERP (`09_Odoo`)

* **Versión**: 18.
* **Uso**: Gestión empresarial.
* **DB**: Tiene su propia base de datos Postgres aislada (no la comparte con Ski).

### 10. Investor Vesotel (`06_InvestorApp`)

* **Estado**: **En Desarrollo**.
* **Stack**: React/Next.js + FastAPI.
* **Nota**: Comparte infraestructura base con Ski pero corre en puertos alternativos para desarrollo.

### 11. Ski Vesotel (Producción) (`01_DockerData`)

* **La Joya de la Corona**. El sistema principal de producción.
* 👉 **[Ver Documentación Detallada y Esquema DB](./README_SKI.md)**

---
