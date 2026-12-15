# Evaluación Final: Gestión de Estudiantes (Spring Boot + JWT + MySQL + React)

**Curso:** Desarrollo de Aplicaciones Web (IX semestre), FIS UNCP
**Modalidad:** programación por pares

| Integrante | Parte |
|---|---|
| Ramos Tacza, Camilda | Backend: Spring Boot, JWT, JPA/MySQL, CRUD (`backend/`) |
| Torres Ambrosio, Katherine Medally | Frontend: React, Axios, LocalStorage, diseño responsive (`frontend/`) |

## Arquitectura

```
React (Vite, :5173) --Axios + "Authorization: Bearer <JWT>"--> Spring Boot (:8080) --JPA--> MySQL (evalfinal_db)
```

```
backend/
└── src/main/java/pe/edu/uncp/estudiantes/
    ├── config/        SecurityConfig (rutas públicas/protegidas, CORS, BCrypt)
    ├── controller/    AuthController (/register, /login), EstudianteController (/students)
    ├── dto/           RegisterRequest, LoginRequest, AuthResponse, EstudianteRequest
    ├── entity/        Estudiante, Usuario
    ├── exception/     Manejo global de errores (400, 401, 404, 409)
    ├── repository/    EstudianteRepository, UsuarioRepository (Spring Data JPA)
    ├── security/      JwtService, JwtAuthFilter, UsuarioDetailsService
    └── service/       EstudianteService
frontend/
└── src/
    ├── api/http.js            Axios + interceptor JWT + LocalStorage
    ├── services/              authService, estudianteService
    ├── pages/                 LoginPage, EstudiantesPage
    └── components/            EstudianteForm, EstudianteTable, Navbar, Icon
```

## Requisitos

- Java 17 o superior, Maven (o IntelliJ IDEA / VS Code con Extension Pack for Java)
- MySQL 8 (XAMPP sirve: usuario `root`, sin contraseña)
- Node.js 18 o superior

## Ejecución

### 1. Base de datos
Encienda MySQL. La base `evalfinal_db` y sus tablas se crean solas al iniciar el backend (`createDatabaseIfNotExist=true`, `ddl-auto=update`).
Si su usuario `root` tiene contraseña, defínala antes de iniciar: `$env:DB_PASSWORD="su_clave"` (PowerShell).

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
En IntelliJ: abrir la carpeta `backend` y ejecutar `EstudiantesApiApplication`. La API queda en http://localhost:8080.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Abrir http://localhost:5173, crear una cuenta en "Regístrate" y gestionar estudiantes.

## Endpoints

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| POST | `/register` | No | Registra un usuario y devuelve un JWT |
| POST | `/login` | No | Autentica y devuelve un JWT |
| GET | `/students` | Sí | Lista estudiantes |
| POST | `/students` | Sí | Registra un estudiante |
| PUT | `/students/{id}` | Sí | Actualiza un estudiante |
| DELETE | `/students/{id}` | Sí | Elimina un estudiante |

Sin token o con token inválido, las rutas protegidas responden **401**. Las pruebas están en `backend/api.http`.

## Seguridad

- Contraseñas cifradas con **BCrypt**.
- JWT firmado con **HS256** (jjwt), expiración de 2 horas, validado en `JwtAuthFilter` en cada petición.
- API **stateless** (sin sesiones) y **CORS** habilitado solo para el frontend (`localhost:5173`).
- Validaciones con Bean Validation: DNI de 8 dígitos, correo válido y campos obligatorios. Código, DNI y correo son únicos (409 si se repiten).
- En el frontend, el token se guarda en **LocalStorage**; un interceptor de Axios lo envía en cada petición y cierra la sesión si el backend responde 401.
