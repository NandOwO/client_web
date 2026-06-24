# Proyecto Cliente TACHITO (Frontend Web)

Este es el cliente web principal para el proyecto Tachito. Está desarrollado utilizando **React** y **Vite**.

## Requisitos Previos
- [Node.js](https://nodejs.org/) (versión recomendada: 18+ o 20+)
- NPM (o el gestor de paquetes que prefieras como PNPM).

## 🚀 Cómo arrancar el proyecto

El ecosistema de Tachito se compone de varias partes. Principalmente, necesitarás arrancar tanto el servidor backend como este cliente web frontend para que la aplicación funcione en su totalidad.

### 1. Iniciar el Servidor Backend (Node.js)

Para que el frontend pueda consumir los datos correctamente, primero levanta la API:

1. Abre una terminal y dirígete a la carpeta del backend:
   ```bash
   cd ../backend
   ```
2. Instala las dependencias (si es tu primera vez en el proyecto):
   ```bash
   npm install
   ```
3. Ejecuta el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
   *(El servidor backend utiliza `nodemon` para reiniciarse automáticamente cuando detecta cambios).*

### 2. Iniciar el Cliente Web (React / Vite)

Con el backend en ejecución, abre una **nueva terminal** para el frontend:

1. Dirígete a la carpeta del cliente web (donde te encuentras ahora):
   ```bash
   cd client_web
   ```
2. Instala las dependencias del frontend:
   ```bash
   npm install
   ```
3. Configura las variables de entorno. Puedes copiar el archivo de ejemplo para empezar:
   ```bash
   cp .env.example .env.local
   ```
   *(Asegúrate de configurar los valores correctos en `.env.local` si la aplicación los requiere).*
4. Inicia el servidor de desarrollo de React:
   ```bash
   npm run dev
   ```
5. El terminal te indicará una URL local (generalmente `http://localhost:5173/` o tu IP local). Abre ese enlace en tu navegador web para visualizar y probar la aplicación.

## 📦 Comandos Disponibles en el Frontend

Dentro de la carpeta `client_web`, puedes ejecutar los siguientes scripts mediante `npm run <comando>`:

- `dev`: Inicia el servidor de desarrollo de Vite.
- `build`: Construye la aplicación optimizada y lista para producción (los archivos resultantes se guardarán en la carpeta `dist`).
- `preview`: Sirve localmente la versión de producción generada por `build` para simular cómo se comportará en un servidor real.
- `lint`: Ejecuta el validador de TypeScript para buscar posibles errores de tipado o de sintaxis.

## 🛠️ Tecnologías y Librerías Principales

- **Vite** (Herramienta de construcción y servidor de desarrollo).
- **React 19** (Librería principal para UI).
- **Tailwind CSS v4** (Framework de estilos utilitarios).
- **Radix UI** (Componentes base sin estilos y accesibles).
- **Framer Motion** y **Motion** (Para animaciones fluidas).
- **Lucide React** (Para los íconos de la interfaz).
