# CRUD Demo API (Spring Boot)

A production-ready REST API with:
- CRUD for products
- User registration and login with JWT (stateless)
- Database migrations with Flyway
- API documentation via Swagger/OpenAPI

## Tech Stack
- Java 17
- Spring Boot 3.2.x (Web, Data JPA, Validation, Security)
- H2 in-memory database
- Flyway migrations
- JSON Web Tokens (jjwt 0.11.5)
- springdoc-openapi 2.3.x

## Project Structure

```bash
.
├── backend
│   ├── src
│   │   └── main
│   │       ├── java/com/example/cruddemo
│   │       │   ├── config          # Security & OpenAPI config
│   │       │   ├── controller      # REST Controllers
│   │       │   ├── dto             # Data Transfer Objects
│   │       │   ├── entity          # JPA Entities
│   │       │   ├── exception       # Global Error Handling
│   │       │   ├── repository      # JPA Repositories
│   │       │   ├── security        # JWT Auth Logic
│   │       │   └── service         # Business Logic
│   │       └── resources
│   │           ├── db/migration    # Flyway SQL migrations
│   │           └── application.properties
│   └── pom.xml
├── frontend
│   ├── app
│   │   ├── assets          # Static assets (CSS, etc.)
│   │   ├── composables     # Vue Composables (Business Logic)
│   │   ├── layouts         # Layout wrappers
│   │   ├── middleware      # Route guards (Auth)
│   │   ├── pages           # Vue Pages
│   │   ├── plugins         # Nuxt Plugins (Axios)
│   │   └── stores          # Pinia Stores
│   ├── nuxt.config.ts
│   └── package.json
└── README.md
```

## Screenshots

| Login Page | Dashboard |
|:---:|:---:|
| ![Login](screenshots/screencapture-login.png) | ![Dashboard](screenshots/screencapture-1.png) |

| Product Management | User Management |
|:---:|:---:|
| ![Products](screenshots/screencapture-2.png) | ![Users](screenshots/screencapture-3.png) |

| Role Management |
|:---:|
| ![Roles](screenshots/screencapture-4.png) |


## Prerequisites
- JDK 17+
- Maven 3.9+
- Node.js 18+ (for frontend)
- MySQL 8.0+ (running on port 3306)

## Configuration
Main settings are in `src/main/resources/application.properties`:
- `server.port=8082` (change as needed)
- MySQL datasource:
  - URL: `jdbc:mysql://localhost:3306/cruddemo` (automatically created if not exists)
  - User: `root`
  - Password: (empty)
  - Override via `DB_USERNAME` and `DB_PASSWORD` environment variables.
- Swagger paths: `/swagger-ui.html`, `/api-docs`
- JWT:
  - `application.security.jwt.secret-key` (Base64-encoded; do NOT commit real secrets)
  - `application.security.jwt.expiration` (milliseconds)

Production recommendation:
- Set `JWT_SECRET` environment variable instead of using the default value:
  - Linux/macOS: `export JWT_SECRET="your-base64-secret"`
  - Windows (PowerShell): `$env:JWT_SECRET="your-base64-secret"`

## Run
```bash
mvn clean compile
mvn spring-boot:run
```
The API will be available at `http://localhost:8082/`.

## API Documentation (Swagger)
- UI: `http://localhost:8082/swagger-ui.html`
- JSON: `http://localhost:8082/api-docs`
- Click "Authorize" and enter: `Bearer <your_jwt_token>`

## Frontend (Nuxt 4)
- CORS del backend permite `http://localhost:3000`.
- Base URL del API: `http://localhost:8082`.

### Crear proyecto
```bash
npm create nuxt@latest
# nombre sugerido: client-nuxt
cd client-nuxt
npm install
npm run dev
# app en http://localhost:3000
```

### Configuración
- Archivo `.env`:
  - `NUXT_PUBLIC_API_BASE_URL=http://localhost:8082`
- Lectura en código: `useRuntimeConfig().public.apiBaseUrl` o `import.meta.env.NUXT_PUBLIC_API_BASE_URL`.

### Autenticación (Implementada)
- **Composables**:
  - `useApi`: Wrapper de `useFetch` que inyecta automáticamente el token JWT.
  - `useAuth`: Maneja login, registro y estado del usuario (usa cookies para persistencia).
- **Middleware**:
  - `auth`: Protege rutas como `/dashboard`.

Ejemplo de uso en componentes:
```ts
const { login } = useAuth()
await login(username, password)
```

### Páginas
- `/`: Landing page.
- `/login`: Formulario de inicio de sesión.
- `/register`: Formulario de registro.
- `/dashboard`: Área protegida (requiere auth).

## Authentication Flow
Endpoints:
- `POST /api/v1/auth/register` — Sign up a new user
- `POST /api/v1/auth/login` — Obtain a JWT
- `GET /api/v1/users/me` — Get authenticated user details (requires Bearer token)

Examples (curl):
```bash
curl -X POST http://localhost:8082/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"pass1234"}'

curl -X POST http://localhost:8082/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass1234"}'
# => {"token":"<JWT>"}

curl http://localhost:8082/api/v1/users/me \
  -H "Authorization: Bearer <JWT>"
```

## Product CRUD
Endpoints:
- `GET /api/v1/products` — List products
- `GET /api/v1/products/{id}` — Get by ID
- `POST /api/v1/products` — Create (validated body)
- `PUT /api/v1/products/{id}` — Update
- `DELETE /api/v1/products/{id}` — Delete

Example create:
```bash
curl -X POST http://localhost:8082/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","description":"High-end","price":1200.00}'
```

## Migrations
Flyway runs automatically at startup:
- `V1__create_products_table.sql` — creates `products`
- `V2__create_users_table.sql` — creates `users` with unique constraints

## Security
- Stateless JWT via `Authorization: Bearer <token>`
- Passwords are stored using BCrypt
- Public endpoints: `/api/v1/auth/**`, Swagger routes
- All other endpoints require authentication

## Build a JAR
```bash
mvn clean package
java -jar target/crud-demo-0.0.1-SNAPSHOT.jar
```

## Notes
- H2 is volatile; data resets on restart (ideal for local dev).
- Replace H2 with a persistent DB (PostgreSQL/MySQL) for production and update datasource settings accordingly.

