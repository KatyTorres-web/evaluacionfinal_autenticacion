# Evaluación Final: Gestión de Estudiantes (Spring Boot + JWT + MySQL + React)

**Curso:** Desarrollo de Aplicaciones Web (IX semestre), FIS UNCP
**Modalidad:** programación por pares

| Integrante | Rama |
|---|---|
| Ramos Tacza, Camilda | RAMOS_TACZA |
| Torres Ambrosio, Katherine Medally | TORRES_AMBROSIO|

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


### 1. Base de datos
Script: [`backend/database/evalfinal_db.sql`](backend/database/evalfinal_db.sql). Crea la base `evalfinal_db`, las tablas `usuarios` y `estudiantes`, y los datos de prueba.

- **phpMyAdmin:** Importar, elegir el archivo, Continuar.
- **Consola:** `mysql -u root -p < backend/database/evalfinal_db.sql`

Si no se ejecuta el script, el backend igual crea la base y las tablas al iniciar (`createDatabaseIfNotExist=true`, `ddl-auto=update`), pero sin datos.
Si su usuario `root` tiene contraseña: `$env:DB_PASSWORD="su_clave"` (PowerShell) antes de iniciar el backend.

### Usuarios de prueba

| Usuario | Contraseña |
|---|---|
| `admin` | `Admin2026` |
| `camilda` | `Camilda2026` |
| `katherine` | `Katherine2026` |

También se pueden crear usuarios nuevos desde "Regístrate" en la pantalla de login (`POST /register`).