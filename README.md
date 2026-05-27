# Campus Space Optimizer

Sistema web para gestionar ambientes universitarios, solicitudes de reserva y planificacion de espacios academicos. El proyecto combina un backend Spring Boot con una SPA en React/Vite y un modulo de optimizacion con OptaPlanner para apoyar la asignacion de aulas, laboratorios y auditorios segun capacidad, equipamiento, accesibilidad y disponibilidad.

## Vista previa



## Funcionalidades principales

- Autenticacion con JWT y control de acceso para operaciones REST.
- Gestion de catalogos academicos: ambientes, equipos, bloques horarios, facultades, carreras, profesores, coordinadores, asignaturas, grupos, periodos, usuarios, roles y operadores logisticos.
- Registro y seguimiento de solicitudes de reserva academica.
- Administracion de plantillas de reserva y excepciones operativas.
- Planificacion diaria o por rango de fechas usando OptaPlanner.
- Interfaz moderna en React con rutas protegidas y shell de navegacion.
- Vistas legacy en Thymeleaf disponibles bajo rutas administrativas antiguas.

## Stack tecnico

| Capa | Tecnologia |
| --- | --- |
| Backend | Java 17, Spring Boot 3.4.4, Spring MVC, Spring Security |
| Persistencia | Spring Data JPA, Hibernate, PostgreSQL |
| Optimizacion | OptaPlanner |
| Mapeo | MapStruct, Lombok |
| Frontend | React, Vite, TypeScript, Tailwind CSS |
| UI | Radix UI, Material UI, Lucide React, Recharts |
| Testing | JUnit, Spring Boot Test |

## Estructura del proyecto

```text
.
+-- src/main/java/com/uam/springboot/manager/app
|   +-- config/          # Configuracion y datos seed
|   +-- controller/      # Controladores MVC, REST y SPA
|   +-- dto/             # DTOs de request/response
|   +-- jwt/             # Autenticacion y seguridad JWT
|   +-- mapper/          # Mappers MapStruct
|   +-- model/           # Entidades y modelo del solver
|   +-- repository/      # Repositorios JPA
|   +-- service/         # Logica de negocio
+-- src/main/resources
|   +-- static/          # Build de la SPA y assets estaticos
|   +-- templates/       # Vistas Thymeleaf legacy
|   +-- application*.properties
+-- src/test/java        # Pruebas automatizadas
+-- UI                   # Frontend React/Vite
```

## Requisitos

- Java 17
- Maven Wrapper incluido en el repositorio
- Node.js 18 o superior
- npm
- PostgreSQL

## Configuracion de base de datos

La aplicacion usa PostgreSQL y, por defecto, espera una base de datos local llamada `POOII_Ambientes`.

```sql
CREATE DATABASE "POOII_Ambientes";
```

La configuracion base esta en `src/main/resources/application.properties`:

```properties
server.port=8181
server.servlet.context-path=/api
spring.datasource.url=jdbc:postgresql://localhost:5432/POOII_Ambientes
spring.datasource.username=postgres
spring.datasource.password=postgres
app.jwt.secret=change-this-jwt-secret-minimum-32-chars
```

Para evitar cambiar el archivo localmente, puedes sobrescribir credenciales al arrancar Spring Boot:

```bash
./mvnw spring-boot:run -Dspring-boot.run.arguments="--spring.datasource.username=postgres --spring.datasource.password=tu_password"
```

En Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run '-Dspring-boot.run.arguments=--spring.datasource.username=postgres --spring.datasource.password=tu_password'
```

Tambien puedes usar variables de entorno:

```text
DB_URL=jdbc:postgresql://localhost:5432/POOII_Ambientes
DB_USERNAME=postgres
DB_PASSWORD=tu_password
JWT_SECRET=una_clave_larga_de_al_menos_32_caracteres
```

## Ejecucion local

### 1. Instalar dependencias del frontend

```bash
cd UI
npm install
```

### 2. Compilar la SPA para Spring Boot

Este comando genera los assets dentro de `src/main/resources/static`.

```bash
npm run build:spring
cd ..
```

### 3. Levantar el backend

```bash
./mvnw spring-boot:run
```

En Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

La aplicacion queda disponible en:

```text
http://localhost:8181/api
```

Rutas utiles:

- `http://localhost:8181/api/login`
- `http://localhost:8181/api/inicio`
- `http://localhost:8181/api/solicitudes`
- `http://localhost:8181/api/planificacion`
- `http://localhost:8181/api/solver`

## Datos de prueba

El proyecto incluye un seeder activado con el perfil `seed`.

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=seed
```

En Windows:

```powershell
.\mvnw.cmd spring-boot:run '-Dspring-boot.run.profiles=seed'
```

Usuarios creados por el seeder:

| Rol | Email | Password |
| --- | --- | --- |
| Administrador | `admin@uam.edu.ni` | `admin123` |
| Coordinador | `coord@uam.edu.ni` | `coord123` |
| Logistica | `logistica@uam.edu.ni` | `logistica123` |

El perfil tambien crea facultad, carrera, ambientes, equipos, profesores, asignaturas, grupos, periodo academico, bloques horarios, solicitudes, plantillas y una excepcion de reserva.

## Desarrollo frontend independiente

Para trabajar solo en la interfaz:

```bash
cd UI
npm run dev
```

Si el backend esta corriendo en Spring Boot, configura la URL base de API para desarrollo:

```bash
VITE_API_BASE_URL=http://localhost:8181/api npm run dev
```

En Windows PowerShell:

```powershell
$env:VITE_API_BASE_URL='http://localhost:8181/api'
npm run dev
```

## API principal

El backend se sirve bajo el context path `/api`. Algunos endpoints relevantes son:

| Modulo | Endpoint |
| --- | --- |
| Autenticacion | `POST /api/auth/login` |
| Registro | `POST /api/auth/registry` |
| Solicitudes | `/api/solicitudes` |
| Items de solicitud | `/api/solicitud-items` |
| Ambientes | `/api/ambientes` |
| Plantillas | `/api/plantillas` |
| Excepciones | `/api/excepciones` |
| Solver diario | `GET /api/planificacion/solver` |
| Solver por rango | `GET /api/planificacion/solver/rango` |
| Solver y persistencia | `POST /api/planificacion/solver/rango/persist` |

Ejemplo de planificacion por rango:

```text
GET /api/planificacion/solver/rango?periodoAcademicoId=1&fechaInicio=2026-02-02&fechaFin=2026-02-06
```

## Comandos utiles

```bash
# Ejecutar pruebas backend
./mvnw test

# Compilar frontend para servirlo desde Spring Boot
cd UI && npm run build:spring

# Build normal de frontend
cd UI && npm run build

# Levantar backend con datos seed
./mvnw spring-boot:run -Dspring-boot.run.profiles=seed
```

## Notas de seguridad

- Las credenciales del perfil `seed` son solo para desarrollo.
- Cambia las credenciales de PostgreSQL antes de desplegar.
- No publiques tokens JWT ni contrasenas reales en issues, commits o capturas.

## Estado del proyecto

Proyecto academico en evolucion. Actualmente incluye una SPA moderna servida por Spring Boot, endpoints REST protegidos por JWT, vistas Thymeleaf legacy y un flujo de planificacion apoyado por OptaPlanner.
