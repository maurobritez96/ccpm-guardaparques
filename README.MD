# CCPM Gestión de Guardaparques

Aplicación para administrar parques y guardaparques de la provincia de Misiones. Incluye operaciones de gestión, filtros y un dashboard con reportes estadísticos.

## Tecnologías

- Backend: Java 17, Spring Boot 3, Spring Data JPA, Hibernate y PostgreSQL 16.
- Frontend: React, TypeScript, Vite y Material UI.
- Entorno: Docker Compose para ejecutar la base de datos, la API y la interfaz.

## Requisitos

Para ejecutar todo con contenedores, se necesita Docker Desktop o Docker Engine con Docker Compose v2.

Para desarrollo local se necesita Java 17, Node.js 22 con npm y Docker para levantar PostgreSQL. También se puede usar una instalación local de PostgreSQL con la configuración indicada en la documentación del backend.

## Ejecutar con Docker Compose

Desde la raíz del repositorio:

```bash
docker compose up --build -d
```

La primera ejecución construye las imágenes del backend y del frontend. Para seguir los registros:

```bash
docker compose logs -f
```

Servicios disponibles:

- Aplicación web: `http://localhost:3000`
- API REST: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- PostgreSQL: `localhost:5432` (base `guardaparques`, usuario y contraseña `root`)

El frontend se sirve como build de producción y Nginx reenvía las solicitudes `/api` a la API. El backend se ejecuta con el perfil `dev`: Hibernate usa `create-drop` y `data.sql` carga datos de ejemplo cada vez que inicia.

Para detener los servicios:

```bash
docker compose down
```

No se configura un volumen para PostgreSQL. Los datos ingresados se pierden al eliminar o recrear el contenedor, y el esquema se vuelve a crear al iniciar el backend.

## Desarrollo local

1. Desde la raíz, inicia solo PostgreSQL:

	```bash
	docker compose up -d database
	```

2. En una terminal, ejecuta el backend con el perfil `dev`:

	Linux/macOS:

	```bash
	cd backend
	SPRING_PROFILES_ACTIVE=dev ./mvnw spring-boot:run
	```

	Windows PowerShell:

	```powershell
	cd backend
	$env:SPRING_PROFILES_ACTIVE = "dev"
	.\mvnw.cmd spring-boot:run
	```

3. En otra terminal, instala las dependencias e inicia Vite:

	```bash
	cd frontend
	npm ci
	npm run dev
	```

	La interfaz de desarrollo queda en `http://localhost:5173` y usa la API en `http://localhost:8080/api`.

La documentación detallada de cada módulo, su estructura y comandos está en [backend/README.MD](backend/README.MD) y [frontend/README.md](frontend/README.md).

## Estructura del repositorio

```text
.
├── backend/       # API REST, lógica de negocio y acceso a PostgreSQL
├── frontend/      # Interfaz React y clientes HTTP
└── docker-compose.yml
```

## Módulos principales

- Parques: alta, consulta, edición y baja de parques.
- Guardaparques: gestión de datos y asignación a parques.
- Reportes: métricas generales y distribuciones para el dashboard.