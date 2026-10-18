# Backend | CCPM Gestión de Guardaparques

API REST para administrar parques, guardaparques y reportes. Está implementada con Spring Boot y persiste la información en PostgreSQL.

## Tecnologías

- Java 17 y Spring Boot 3.2.5
- Maven (Maven Wrapper incluido)
- Spring Web, Spring Data JPA, Hibernate y Bean Validation
- PostgreSQL 16 y P6Spy
- MapStruct y Lombok
- Springdoc OpenAPI / Swagger UI

## Requisitos

- JDK 17
- Docker con Docker Compose v2 para usar el PostgreSQL incluido, o PostgreSQL 16 instalado localmente

## Ejecución con Docker Compose

La forma más sencilla de ejecutar el sistema completo está documentada en el [README de la raíz](../README.MD). Desde la raíz del repositorio, se pueden iniciar únicamente la base de datos y luego ejecutar la API localmente:

```bash
docker compose up -d database
```

La base queda disponible en `localhost:5432`, con base `guardaparques`, usuario `root` y contraseña `root`.

## Ejecución local

Ejecuta los comandos desde la carpeta `backend/` y activa el perfil `dev`.

Linux/macOS:

```bash
SPRING_PROFILES_ACTIVE=dev ./mvnw spring-boot:run
```

Windows PowerShell:

```powershell
$env:SPRING_PROFILES_ACTIVE = "dev"
.\mvnw.cmd spring-boot:run
```

La API queda disponible en `http://localhost:8080`. Swagger UI está en `http://localhost:8080/swagger-ui/index.html` y la definición OpenAPI en `http://localhost:8080/v3/api-docs`.

Para compilar y ejecutar las pruebas:

```bash
./mvnw verify
```

En Windows PowerShell:

```powershell
.\mvnw.cmd verify
```

## Configuración y datos

La configuración para desarrollo está en `src/main/resources/application-dev.yaml`. Con el perfil `dev`, la conexión predeterminada es:

- URL: `jdbc:p6spy:postgresql://localhost:5432/guardaparques`
- Usuario: `root`
- Contraseña: `root`
- `ddl-auto`: `create-drop`
- Inicialización: `src/main/resources/data.sql`

El esquema se elimina y vuelve a crear al iniciar la aplicación, y el script carga los datos iniciales. Por eso, los registros creados durante la ejecución no se conservan al reiniciar el backend. No usar este perfil con información que se necesite conservar.

La configuración `application-prod.yaml` está destinada a otro entorno y requiere `DB_URL`, `DB_USERNAME` y `DB_PASSWORD`; no es necesaria para los comandos de desarrollo de esta guía.

## Estructura

```text
src/main/java/com/ccpm/guardaparques/
├── config/          # Configuración web y OpenAPI
├── controller/      # Endpoints REST
├── dto/             # Modelos de entrada y salida
├── exception/       # Manejo de errores
├── mapper/          # Conversión entre entidades y DTOs
├── model/           # Entidades JPA
├── repository/      # Acceso a datos
├── service/         # Lógica de negocio
├── specification/   # Filtros dinámicos de consultas
└── GuardaparquesApplication.java

src/main/resources/
├── application-dev.yaml
├── application-prod.yaml
└── data.sql
```

## Endpoints principales

- `GET /api/parques` y `GET /api/parques/{id}`; también permite crear, actualizar y eliminar parques.
- `GET /api/guardaparques` y `GET /api/guardaparques/{id}`; también permite crear, actualizar y eliminar guardaparques.
- `GET /api/reportes/dashboard`
- `GET /api/reportes/guardaparques-por-sexo`
- `GET /api/reportes/guardaparques-por-parque`
- `GET /api/reportes/parques-por-tipo`
- `GET /api/reportes/guardaparques-por-ubicacion`

Ejemplo:

```bash
curl http://localhost:8080/api/parques
```
