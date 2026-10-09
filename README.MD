# Guardaparques API

Backend desarrollado en Java con Spring Boot para la gestión de parques, guardaparques y reportes estadísticos de un sistema de conservación y administración territorial.

## Descripción del proyecto

Esta aplicación expone una API REST para registrar, consultar, actualizar y eliminar:

- Parques
- Guardaparques
- Reportes y estadísticas por sexo, tipo de parque, cantidad por ubicación y dashboard general

La solución está orientada a un modelo de negocio con relaciones entre parques y guardaparques, utilizando PostgreSQL como motor de base de datos y JPA/Hibernate para persistencia.

## Stack tecnológico

- Java 17
- Spring Boot 3.2.5
- Maven
- PostgreSQL 16
- Spring Data JPA
- Hibernate
- Spring Validation
- Springdoc OpenAPI (Swagger)
- Lombok
- MapStruct

## Arquitectura

El proyecto sigue una arquitectura basada en capas:

- `controller`: expone los endpoints REST
- `service`: lógica de negocio
- `repository`: acceso a datos con Spring Data JPA
- `model`: entidades JPA
- `dto`: request/response para transferencia de datos
- `mapper`: conversión entre entidades y DTOs
- `specification`: filtros dinámicos para consultas
- `exception`: manejo centralizado de errores
- `config`: configuración de Swagger y web

## Base de datos

Se utiliza PostgreSQL con una base llamada `guardaparques`.

Configuración por defecto en `src/main/resources/application.yaml`:

- URL: `jdbc:postgresql://localhost:5432/guardaparques`
- Usuario: `root`
- Contraseña: `root`

El archivo `src/main/resources/data.sql` precarga datos iniciales de ejemplo para parques y guardaparques.

## Requisitos previos

- Java 17+
- Maven 3.9+
- Docker y Docker Compose
- PostgreSQL (o levantarlo con Docker como se indica a continuación)

## Levantar la base de datos con Docker

Desde la raíz del proyecto:

```bash
docker compose up -d
```

Esto levanta un contenedor PostgreSQL en el puerto `5432`.

## Ejecutar la aplicación

Opción 1: con Maven

```bash
./mvnw spring-boot:run
```

Opción 2: con Maven wrapper en Windows

```powershell
mvnw.cmd spring-boot:run
```

La API queda disponible en:

```text
http://localhost:8080
```

Swagger UI:

```text
http://localhost:8080/swagger-ui/index.html
```

## Endpoints principales

### Parques

- `GET /api/parques` — listar parques con filtros opcionales
  - Parámetros: `nombre`, `tipoParque`, `propietario`
- `GET /api/parques/{id}` — buscar parque por ID
- `POST /api/parques` — crear nuevo parque
- `PUT /api/parques/{id}` — actualizar parque
- `DELETE /api/parques/{id}` — eliminar parque

### Guardaparques

- `GET /api/guardaparques` — listar guardaparques con filtros opcionales
  - Parámetros: `apellido`, `nombre`, `departamento`, `parqueId`
- `GET /api/guardaparques/{id}` — buscar guardaparque por ID
- `POST /api/guardaparques` — crear guardaparque
- `PUT /api/guardaparques/{id}` — actualizar guardaparque
- `DELETE /api/guardaparques/{id}` — eliminar guardaparque

### Reportes y dashboard

- `GET /api/reportes/dashboard` — métricas generales del sistema
- `GET /api/reportes/guardaparques-por-sexo` — distribución de guardaparques por sexo
- `GET /api/reportes/guardaparques-por-parque` — cantidad de guardaparques por parque
- `GET /api/reportes/parques-por-tipo` — distribución de parques por tipo
- `GET /api/reportes/guardaparques-por-ubicacion` — cantidad por departamento/municipio

## Modelos principales

### `Parque`

Campos:

- `id`
- `tipoParque` (`NACIONAL`, `PROVINCIAL`, `PRIVADO`)
- `nombre`
- `fechaInauguracion`
- `domicilio`
- `latitud`
- `longitud`
- `cantidadEspecies`
- `propietario`

### `Guardaparque`

Campos:

- `id`
- `apellido`
- `nombre`
- `dni`
- `titulo`
- `sexo`
- `telefono`
- `email`
- `fechaNacimiento`
- `departamento`
- `municipio`
- `domicilio`
- `parque` (relación muchos-a-uno con `Parque`)

## Relación de negocio

Un guardaparque puede estar asignado a un único parque, mientras que un parque puede tener varios guardaparques asociados.

## Datos de ejemplo

El proyecto incluye seed data con parques y guardaparques de Misiones, Argentina. Por ejemplo:

- Parque Nacional Iguazú
- Parque Provincial Urugua-í
- Parque Provincial Moconá

## Estructura de carpetas

```text
src/
├── main/
│   ├── java/com/ccpm/guardaparques/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── exception/
│   │   ├── mapper/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── service/
│   │   ├── specification/
│   │   └── GuardaparquesApplication.java
│   └── resources/
│       ├── application.yaml
│       └── data.sql
└── test/
    └── java/com/ccpm/guardaparques/
```

## Swagger / documentación de API

La API está documentada con Springdoc OpenAPI. El archivo de configuración de Swagger se encuentra en:

- `src/main/java/com/ccpm/guardaparques/config/SwaggerConfig.java`

Permite visualizar y probar los endpoints desde una UI interactiva.

## Manejo de errores

La aplicación cuenta con un `GlobalExceptionHandler` para centralizar respuestas de error, con validaciones y mensajes más claros para clientes.

## Ejemplo de uso

Obtener todos los parques:

```bash
curl http://localhost:8080/api/parques
```

Crear un parque:

```bash
curl -X POST http://localhost:8080/api/parques \
  -H "Content-Type: application/json" \
  -d '{
    "tipoParque": "NACIONAL",
    "nombre": "Parque de ejemplo",
    "fechaInauguracion": "2024-01-15",
    "domicilio": "Calle Falsa 123",
    "latitud": -26.1234,
    "longitud": -54.5678,
    "cantidadEspecies": 500,
    "propietario": "Municipio"
  }'
```

## Consideraciones

- La propiedad `ddl-auto` está configurada como `create-drop`, por lo que al reiniciar la aplicación se recrea el esquema y se vuelven a ejecutar los scripts de carga.
- Para entornos de desarrollo local, conviene mantener PostgreSQL levantado con Docker para reproducibilidad.


## Licencia

No se especifica licencia en el proyecto. 
