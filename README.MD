# 🌳 Sistema de Gestión de Guardaparques y Parques (CCPM)

Sistema integral desarrollado para la gestión, inventario, control y estadística de los Parques y Guardaparques en la Provincia de Misiones, Argentina.


---

## Arquitectura del Repositorio

```text
/
├── backend/          # API RESTful (Spring Boot 3 / PostgreSQL)
└── frontend/         # Interfaz de Usuario (React / Vite)
```

## Tecnologías Principales
Backend: Java 17, Spring Boot 3.2.5, Spring Data JPA (Specifications), PostgreSQL, OpenAPI (Swagger).

Frontend: React, Vite, CSS / Librería de Componentes.

## Levantar el proyecto con Docker Compose

Desde la raíz del repositorio:

```bash
docker compose up --build
```

La interfaz queda disponible en `http://localhost:3000`, la API en `http://localhost:8080` y Swagger UI en `http://localhost:8080/swagger-ui/index.html`. El frontend se sirve como build de producción; Nginx reenvía las llamadas `/api` al backend.

El backend usa el perfil `dev`. Hibernate recrea el esquema al iniciar y `data.sql` vuelve a cargar los datos iniciales. PostgreSQL no tiene un volumen persistente, por lo que los datos guardados se pierden al eliminar o recrear su contenedor. Para detener el grupo: `docker compose down`.

## Documentación Específica por Módulo
Para instrucciones detalladas sobre cómo clonar, configurar, levantar y desplegar cada sección del sistema, consulta los READMEs internos:

📂 Documentación del Backend

📂 Documentación del Frontend

## Autor / Equipo
CCPM - Sistema de Gestión Provincial.