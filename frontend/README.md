# Frontend | CCPM Gestión de Guardaparques

SPA construida con React y TypeScript para gestionar parques, guardaparques, fotos de perfil y reportes estadísticos.

## Tecnologías

- React 19 y TypeScript
- Vite 8 para desarrollo y compilación
- React Router 7 para navegación
- Material UI para componentes y estilos
- Axios para las solicitudes HTTP
- Recharts para gráficos
- ESLint para análisis estático

Se recomienda Node.js 22 LTS con npm.

## Login mockeado

La página `/login` exige completar correo y contraseña, pero no consulta credenciales ni realiza una petición de autenticación al backend:

- Cualquier correo con formato válido y contraseña no vacía inicia la sesión.
- `AuthContext` guarda `isLoggedIn=true` en `localStorage`.
- `ProtectedRoute` impide acceder a las rutas internas sin esa bandera.
- Logout elimina la bandera y redirige al login.

Este mecanismo solo controla la navegación de la interfaz. No protege la API ni debe considerarse seguridad real.

## Fotos de perfil

Los formularios de alta y edición permiten seleccionar una imagen opcional con `accept="image/*"`. `GuardaparqueService` crea un `FormData` con:

- `guardaparque`: objeto JSON del formulario.
- `foto`: archivo seleccionado, cuando existe.

El alta usa `POST /api/guardaparques` y la edición usa `PUT /api/guardaparques/{id}`. La página de detalle muestra `fotoUrl` como `${VITE_API_URL}/uploads/{fotoUrl}`. Sin foto, muestra un avatar con icono de usuario.

## Ejecución con Docker Compose

Para ejecutar la aplicación completa con backend y PostgreSQL, consulta el [README de la raíz](../README.md). En Compose, el frontend se compila para producción y Nginx sirve los archivos estáticos en `http://localhost:3000`; las llamadas a `/api` se reenvían al backend.

## Desarrollo local

Primero inicia el backend con el perfil `dev` y PostgreSQL. Las instrucciones están en [backend/README.md](../backend/README.md).

Desde la carpeta `frontend/`, instala dependencias e inicia Vite:

```bash
npm ci
npm run dev
```

Abre `http://localhost:5173`. La configuración de desarrollo de [`.env.development`](.env.development) define `VITE_API_URL=http://localhost:8080/api`.

## Compilación y análisis

```bash
npm run build
npm run preview
npm run lint
```

`npm run build` ejecuta primero el chequeo de TypeScript y después genera los archivos de producción en `dist/`. `npm run preview` sirve ese build localmente. 

Vite incorpora `VITE_API_URL` durante la compilación; no es una variable que se pueda cambiar después de generar los archivos. El archivo `.env.production` trae `http://IP_VPS:8080/api` como ejemplo: reemplaza `IP_VPS` por la dirección de tu servidor antes de generar un build para producción fuera de Compose. En Compose la variable se establece como `/api`, que Nginx reenvía al backend.

## Rutas principales

- `/login`: inicio de sesión mockeado.
- `/`: dashboard con KPIs y gráficos.
- `/parques`, `/parques/nuevo`, `/parques/:id`, `/parques/:id/editar`.
- `/guardaparques`, `/guardaparques/nuevo`, `/guardaparques/:id`, `/guardaparques/:id/editar`.

Las rutas internas están protegidas únicamente por `ProtectedRoute` en el frontend.

## Estructura

```text
src/
├── components/      # Componentes reutilizables, layout y gráficos del dashboard
│   ├── dashboard/
│   └── layout/
├── pages/           # Dashboard, listados, formularios y detalles
├── services/        # Clientes HTTP y acceso a la API REST
├── types/           # Tipos TypeScript para requests y responses
├── App.tsx          # Enrutamiento y estructura principal
├── App.css
├── index.css        # Variables CSS globales y resets de estilo
└── main.tsx         # Punto de entrada de React

public/              # Recursos estáticos
```

## Configuración de API

- **Desarrollo local**: `VITE_API_URL=http://localhost:8080/api` en `.env.development`.
- **Docker Compose**: `VITE_API_URL=/api`; Nginx resuelve el proxy dentro de la red de contenedores.
- **Build de producción externo a Compose**: definir `VITE_API_URL` antes de `npm run build` con la URL accesible desde el navegador.