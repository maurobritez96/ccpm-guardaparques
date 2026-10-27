# CCPM Gestión de Guardaparques

Aplicación para administrar parques y guardaparques de la provincia de Misiones. Incluye operaciones CRUD, filtros, carga de fotos de perfil, reportes estadísticos y un login mockeado en el frontend.

## Tecnologías

- Backend: Java 17, Spring Boot 3, Spring Data JPA, Hibernate, Bean Validation y PostgreSQL 16.
- Frontend: React 19, TypeScript, Vite, Material UI, Axios y Recharts.
- Entorno: Docker Compose para ejecutar PostgreSQL, la API y la interfaz.

## Cambios funcionales destacados

- Los guardaparques pueden registrarse o actualizarse con una foto opcional. El backend acepta `multipart/form-data`, valida que el archivo sea una imagen y expone el archivo en `/api/uploads/{fotoUrl}`.
- Los formularios y el detalle muestran la foto mediante el cliente de guardaparques; si no existe una foto, se muestra el avatar predeterminado.
- `/login` contiene un flujo de demostración: cualquier correo con formato válido y contraseña no vacía permite ingresar. Solo usa `localStorage` y no autentica al backend.

El login actual **no implementa seguridad real**. La API sigue siendo accesible directamente sin credenciales ni tokens.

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

No se configura un volumen para PostgreSQL ni para las fotos. Los datos ingresados se pierden al eliminar o recrear el contenedor, el esquema vuelve a crear al iniciar el backend y las imágenes almacenadas dependen del sistema de archivos del contenedor. Para entornos fuera de desarrollo se deben configurar volúmenes persistentes para la base y para `uploads/guardaparques/`.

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