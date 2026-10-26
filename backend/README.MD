# Backend | CCPM Gestión de Guardaparques

API REST para administrar parques, guardaparques y reportes. Está implementada con Spring Boot 3 y persiste la información en PostgreSQL.

## Tecnologías

- Java 17 y Spring Boot 3.2.5
- Maven Wrapper, Spring Web, Spring Data JPA, Hibernate y Bean Validation
- PostgreSQL 16, P6Spy, MapStruct y Lombok
- Springdoc OpenAPI / Swagger UI

## Requisitos

- JDK 17.
- Docker con Docker Compose v2 para usar PostgreSQL, o PostgreSQL 16 instalado localmente.

## Ejecución

Desde la raíz, puede iniciarse solo PostgreSQL:

```bash
docker compose up -d database
```

Luego, desde `backend/` con perfil `dev`:

```bash
# Linux/macOS
SPRING_PROFILES_ACTIVE=dev ./mvnw spring-boot:run

# Windows PowerShell
$env:SPRING_PROFILES_ACTIVE = "dev"
.\mvnw.cmd spring-boot:run
```

La API queda disponible en `http://localhost:8080`, Swagger UI en `http://localhost:8080/swagger-ui/index.html` y OpenAPI en `http://localhost:8080/v3/api-docs`.

Compilación y pruebas:

```bash
# Linux/macOS
./mvnw verify

# Windows PowerShell
.\mvnw.cmd verify
```

## Configuración y datos

La configuración de desarrollo está en `src/main/resources/application-dev.yaml`:

- URL: `jdbc:p6spy:postgresql://localhost:5432/guardaparques`
- Usuario: `root`
- Contraseña: `root`
- `ddl-auto`: `create-drop`
- Datos iniciales: `src/main/resources/data.sql`

El esquema se recrea y los datos iniciales se cargan al arrancar. Por ello, los registros creados no deben considerarse persistentes entre reinicios.

`application-prod.yaml` requiere las variables `DB_URL`, `DB_USERNAME` y `DB_PASSWORD` y usa `ddl-auto: none` sin cargar `data.sql`.

## Carga de fotos de perfil

Los endpoints de creación y actualización de guardaparques aceptan `multipart/form-data` con dos partes:

- `guardaparque`: objeto JSON válido como `GuardaparqueRequest`.
- `foto`: archivo opcional. Su `Content-Type` debe comenzar con `image/`.

Ejemplo de creación:

```bash
curl -X POST http://localhost:8080/api/guardaparques \
  -F 'guardaparque={"nombre":"Juan","apellido":"Perez","dni":"12345678","telefono":"3764-000000","titulo":"Guardaparques","departamento":"Capital","parqueId":1};type=application/json' \
  -F 'foto=@perfil.jpg;type=image/jpeg'
```

Las mismas partes se usan con `PUT /api/guardaparques/{id}`. Si no se envía `foto`, el valor existente se conserva al actualizar; si se envía una nueva, se reemplaza y se devuelve el nombre único generado como `fotoUrl`.

Los archivos se guardan en `uploads/guardaparques/` y se pueden consultar directamente desde `GET /api/uploads/{fotoUrl}`. En Docker Compose, esa carpeta pertenece al sistema de archivos del contenedor backend y debe declararse como volumen para que las imágenes sobrevivan al recrearlo.

## Endpoints principales

- `GET|POST /api/parques`
- `GET|PUT|DELETE /api/parques/{id}`
- `GET|POST /api/guardaparques` con filtros opcionales en `GET`
- `GET|PUT|DELETE /api/guardaparques/{id}`
- `GET /api/uploads/{fotoUrl}`
- `GET /api/reportes/dashboard`
- `GET /api/reportes/guardaparques-por-sexo`
- `GET /api/reportes/guardaparques-por-parque`
- `GET /api/reportes/parques-por-tipo`
- `GET /api/reportes/guardaparques-por-ubicacion`

## Seguridad actual

La API no implementa Spring Security ni tokens. El login existente corresponde al frontend y no protege los endpoints del backend; cualquier cliente puede invocar la API directamente.

## Estructura

```text
src/main/java/com/ccpm/guardaparques/
├── config/          # CORS, recursos estáticos y OpenAPI
├── controller/      # Endpoints REST
├── dto/             # Modelos de entrada y salida
├── exception/       # Manejo de errores
├── mapper/          # Conversión entre entidades y DTOs
├── model/           # Entidades JPA
├── repository/      # Acceso a datos
├── service/         # Lógica y almacenamiento de archivos
├── specification/   # Filtros dinámicos
└── GuardaparquesApplication.java

src/main/resources/
├── application-dev.yaml
├── application-prod.yaml
├── data.sql
└── spy.properties
```
