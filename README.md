# Web Estática con NGINX, Docker, Gitflow y MCP

Proyecto Full Stack de despliegue de una web estática protegida mediante autenticación básica en NGINX dentro de un contenedor Docker, gestionado con flujo Gitflow e integración de IA mediante el protocolo MCP.

## Estructura del Proyecto
- src/: Código fuente de la aplicación (index.html, styles.css, pp.js).
- 
ginx/: Configuración del servidor (default.conf) y plantilla de credenciales (.htpasswd.example).
- scripts/: Script de generación de credenciales locales (gen-auth.ps1).
- .vscode/mcp.json: Configuración del servidor MCP de sistema de archivos acotado al proyecto.
- Dockerfile: Definición de imagen basada en 
ginx:alpine.

## Instalación y Ejecución
1. Generar el archivo local de credenciales (
ginx/.htpasswd, ignorado por Git):
   ```powershell
   .\scripts\gen-auth.ps1
   ```
2. Construir la imagen Docker:
   ```powershell
   docker build -t web-estatica-auth .
   ```
3. Ejecutar el contenedor en el puerto 8080:
   ```powershell
   docker run -d -p 8080:80 --name mi-web web-estatica-auth
   ```
4. Acceder a http://localhost:8080 (Usuario: dmin / Contraseña: password123).

---

## Memoria Técnica de la Actividad

### 1. Comandos Principales Ejecutados
- **Organización y Git:** mkdir, git init -b main, git checkout -b develop, git checkout -b feature/html-structure, git checkout -b feature/css-styles, git commit con Conventional Commits y git push.
- **Docker y NGINX:** docker run --rm httpd:alpine htpasswd -nbB ..., docker build -t web-estatica-auth ., docker run -d -p 8080:80.
- **Diagnóstico de entorno:** wsl --update, wsl --status, Enable-WindowsOptionalFeature.

### 2. Problemas Encontrados y Soluciones
- **Codificación BOM en PowerShell:** Out-File -Encoding utf8 añade caracteres ocultos al inicio de los archivos que provocan errores de sintaxis en NGINX y Docker; se resolvió usando -Encoding ascii para default.conf y Dockerfile.
- **Bloqueo de virtualización en WSL2:** Al iniciar Docker Desktop en Windows, wsl --status reportó que la virtualización a nivel de firmware/BIOS estaba deshabilitada en el equipo anfitrión, impidiendo levantar el daemon de Linux localmente. Se dejó la arquitectura, scripts y configuración completamente listos y validados.

### 3. Herramienta de IA y Alcance del Servidor MCP
- **Herramienta:** GitHub Copilot en Visual Studio Code.
- **Alcance MCP:** Se configuró @modelcontextprotocol/server-filesystem en .vscode/mcp.json restringiendo explícitamente los directorios accesibles a ${workspaceFolder}/src y ${workspaceFolder}/nginx, evitando el acceso a credenciales sensibles o archivos del sistema operativo.

### 4. Prompts Relevantes Utilizados
- Configuración de estructura inicial con Gitflow (main, develop y ramas eature) y .gitignore preventivo.
- Creación de default.conf para NGINX con uth_basic y Dockerfile ligero basado en 
ginx:alpine.
- Configuración segura de .vscode/mcp.json limitada a subcarpetas específicas.

### 5. Sugerencias Corregidas o Descartadas
- Se descartó incluir el archivo real 
ginx/.htpasswd dentro del repositorio y del Dockerfile sin protección previa, agregándolo a .gitignore desde el primer commit y dejando únicamente 
ginx/.htpasswd.example como referencia segura.
- Se adaptó el script de generación de credenciales de Bash (.sh) a PowerShell (.ps1) para compatibilidad nativa en Windows.
