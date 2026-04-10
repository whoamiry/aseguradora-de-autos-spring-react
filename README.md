# Proyecto Aseguradora - Full Stack

Este repositorio contiene una aplicación completa para la gestión de aseguradoras, compuesta por un backend en **Spring Boot** y un frontend en **React**.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente:
*   **Java JDK 21** (Es la versión configurada en el proyecto)
*   **Node.js 20.x** o superior
*   **Maven 3.x** (Opcional, se incluye `mvnw`)
*   **PostgreSQL 15** o superior
*   **Git**

---

## 🗄️ 1. Configuración de la Base de Datos

1. Abre tu gestor de base de datos (pgAdmin o psql).
2. Crea una nueva base de datos llamada: `aseguradora`
3. Asegúrate de que el usuario `postgres` tenga permisos o usa tu usuario preferido (ajustándolo en el siguiente paso).

---

## 🚀 2. Configuración del Backend (Spring Boot)

La aplicación backend se encuentra en la carpeta `/demo`.

### Pasos:
1. Entra a la carpeta del backend:
   ```bash
   cd demo
   ```
2. Crea un archivo llamado `.env` en la raíz de la carpeta `/demo` con el siguiente contenido:
   ```env
   SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/aseguradora
   SPRING_DATASOURCE_USERNAME=postgres
   SPRING_DATASOURCE_PASSWORD=tu_password_aqui
   SERVER_PORT=8082
   ```
3. Ejecuta el proyecto usando el Maven Wrapper:
   *   **En Windows:**
       ```powershell
       ./mvnw.cmd spring-boot:run
       ```
   *   **En Linux/Mac:**
       ```bash
       ./mvnw spring-boot:run
       ```
4. El backend estará disponible en: `http://localhost:8082`

---

## 💻 3. Configuración del Frontend (React)

La aplicación frontend se encuentra en la carpeta `/aseguradora-frotend`.

### Pasos:
1. Entra a la carpeta del frontend:
   ```bash
   cd aseguradora-frotend
   ```
2. Instala las dependencias:
   ```bash
   npm install --legacy-peer-deps
   ```
   *(Nota: Se usa `--legacy-peer-deps` por una incompatibilidad actual entre Vite 8 y el plugin de Tailwind)*
3. Crea un archivo llamado `.env` en la raíz de la carpeta `/aseguradora-frotend` con el siguiente contenido:
   ```env
   VITE_API_BASE_URL=http://localhost:8082/api
   VITE_API_TIMEOUT_MS=30000
   ```
4. Inicia la aplicación en modo desarrollo:
   ```bash
   npm run dev
   ```
5. Accede a la aplicación en: `http://localhost:3000` (o el puerto que indique la terminal).

---

## 🛠️ Estructura del Proyecto

*   `/demo`: Código fuente del backend (Java, Spring Boot, JPA).
*   `/aseguradora-frotend`: Código fuente del frontend (TypeScript, React, Vite).
*   `AppContext.tsx`: Manejo de estado global en el frontend.

## 📝 Notas Adicionales
*   **Seguridad**: El sistema cuenta con autenticación JWT.
*   **Coberturas**: Por el momento, la gestión de coberturas se maneja de forma local en el frontend para facilitar la navegación en la demo.
