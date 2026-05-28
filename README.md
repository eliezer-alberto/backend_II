# Complementación de la Arquitectura del Servidor - Entrega Final - Backend II

Este proyecto corresponde a la entrega final de la materia **Programación Backend II: Diseño Avanzado Backend** de Coderhouse. En él se implementa un sistema completo de autenticación y autorización utilizando una arquitectura por capas, persistencia en MongoDB Atlas, encriptación de contraseñas con `bcrypt`, y manejo de sesiones seguras mediante **JSON Web Tokens (JWT)** almacenados en **Cookies**, validados a través de **Passport**.

## 🚀 Características del Proyecto

- **Arquitectura por Capas:** Separación clara de responsabilidades en Configuración, Rutas, Controladores, Servicios y Modelos de Datos (Mongoose).
- **Persistencia NoSQL:** Conexión configurada hacia un clúster distribuido en **MongoDB Atlas**.
- **Seguridad y Encriptación:** Hasheo de contraseñas con `bcrypt` (métodos `hashPassword` y `isValidPassword`).
- **Autenticación basada en Token:** Generación de JWT firmado al iniciar sesión.
- **Cookies Seguras:** El token se envía y almacena en el cliente utilizando cookies con la directiva `httpOnly: true`.
- **Estrategia Passport JWT:** Implementación de un extractor personalizado para validar la identidad del usuario desde la cookie en endpoints protegidos.
- **Patrón DTO (Data Transfer Object):** El endpoint `/current` retorna únicamente la información pública y esencial del usuario autenticado, omitiendo datos sensibles.

---

## 🛠️ Tecnologías Utilizadas

- **Node.js** (v24.11.0 o superior)
- **Express.js** (Framework de enrutamiento)
- **Mongoose** (ODM para MongoDB)
- **Passport & Passport-JWT** (Estrategias de autenticación)
- **Bcrypt** (Seguridad en contraseñas)
- **Cookie-Parser** (Gestión de cookies en Express)
- **Dotenv** (Variables de entorno distribuidas por entorno)

---

## ⚙️ Pasos para la Instalación y Ejecución

1. **Clonar el repositorio:**

   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd <NOMBRE_DE_LA_CARPETA>

   ```

2. **Instalar las dependencias:**

   ```bash
   npm install

   ```

3. **Configurar las variables de entorno:**
   Crear un archivo .env en la raíz del proyecto basado en la configuración del servidor:
   ```bash
   PORT=3000
   MONGO_URI=mongodb+srv://<usuario>:<password>@cluster...
   JWT_SECRET=TuPalabraSecretaSegura
   ```
4. **Iniciar el servidor en modo desarrollo:**
   ```bash
   npm run dev
   ```

---

## ⚙️ Endpoints de la API (Base URL: /api/v1/auth)

1. Registro de Usuario
   Ruta: POST /register

   Descripción: Crea un nuevo usuario en la base de datos. Hashea automáticamente la contraseña e inicializa el rol como user de forma predeterminada.

   Estructura del Body (JSON):

   ```bash
   {
   "first_name": "Eliezer",
   "last_name": "Alberto",
   "email": "eliezer.alberto@test.com",
   "password": "password123",
   "age": 30
   }
   ```

2. Login de Usuario
   Ruta: POST /login

   Descripción: Valida las credenciales. Si son correctas, genera un JWT y lo inyecta en la cookie segura authToken. Retorna un mensaje de éxito y los datos del usuario.

3. Obtener Usuario Actual (Protegido)
   Ruta: GET /current

   Descripción: Utiliza la estrategia jwt de Passport para extraer el token de la cookie. Si es válido, decodifica el payload y retorna los datos limpios del usuario logueado (sin contraseñas).
