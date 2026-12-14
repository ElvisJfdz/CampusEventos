# CampusEventos | Gestión de eventos universitarios

Aplicación web para administrar eventos académicos, participantes e inscripciones. El proyecto responde al Producto Académico N.° 04 de Ingeniería Web y sus dos entregables: código fuente con historial de commits en GitHub y Documento Técnico.

## 1. Funcionalidades

- Panel principal con estadísticas de eventos, participantes e inscripciones.
- Registrar, visualizar, buscar, actualizar y eliminar eventos.
- Registrar estudiantes y docentes.
- Inscribir participantes en eventos y consultar los registros.
- Validar campos, correos duplicados, inscripciones repetidas y cupos disponibles.
- API REST en Express con persistencia local JSON.
- Pruebas con Jest, React Testing Library, Supertest y Cypress.
- Flujo de integración continua con GitHub Actions.

## 2. Tecnologías

| Tecnología | Función |
|---|---|
| React + Vite | Interfaz y compilación |
| React Router | Navegación |
| Axios | Consumo de API |
| Bootstrap 5 + Bootstrap Icons | Estilos y componentes visuales |
| Node.js + Express | API REST |
| JSON | Persistencia local para demostración |
| Jest + React Testing Library | Prueba unitaria de interfaz |
| Node Test Runner + Supertest | Pruebas de integración de API |
| Cypress | Pruebas funcionales |
| Git + GitHub Actions | Control de versiones e integración continua |

## 3. Arquitectura

```mermaid
flowchart LR
  U[Usuario] --> R[React + React Router]
  R --> AX[Axios]
  AX -->|HTTP / JSON| API[API REST Express]
  API --> V[Validaciones y reglas de negocio]
  V --> DB[(backend/data/db.json)]
  GH[GitHub Actions] --> T[Pruebas y compilación]
```

El frontend y el backend se ejecutan como procesos independientes. React administra la interfaz y la navegación. Axios envía solicitudes HTTP. Express recibe las solicitudes, valida los datos y ejecuta las operaciones de lectura y escritura sobre el almacenamiento JSON.

## 4. Estructura

```text
EF_DAW_CampusEventos/
├── .github/workflows/ci.yml
├── backend/
│   ├── src/app.js
│   ├── src/seed.js
│   ├── src/server.js
│   ├── src/store.js
│   ├── src/validation.js
│   ├── tests/api.test.js
│   ├── tests/validation.test.js
│   └── package.json
├── frontend/
│   ├── .env.example
│   ├── cypress/e2e/eventos.cy.js
│   ├── src/components/
│   ├── src/pages/
│   ├── src/services/api.js
│   ├── src/styles/global.css
│   ├── src/__tests__/
│   ├── src/App.jsx
│   └── package.json
├── docs/
│   ├── INFORME_TECNICO.md
│   ├── Documento_Tecnico_CampusEventos.docx
│   ├── Documento_Tecnico_CampusEventos.pdf
│   └── Eventos_API.postman_collection.json
├── .gitignore
└── README.md
```

## 5. Requisitos previos

- Node.js 20 o 22 LTS.
- npm.
- Git.
- Visual Studio Code (recomendado).

Descargas: https://nodejs.org/ · https://git-scm.com/downloads · https://code.visualstudio.com/

## 6. Ejecución en Windows

Extrae el ZIP y abre la carpeta `EF_DAW_CampusEventos` en Visual Studio Code.

**Terminal 1 — backend:**

```powershell
cd backend
npm install
npm run dev
```

La API responde en `http://localhost:4000`. Verifica el servicio en `http://localhost:4000/api/health`. El puerto predeterminado es 4000; si necesitas cambiarlo, define la variable de entorno `PORT` antes de iniciar Node.js.

**Terminal 2 — frontend:**

```powershell
cd frontend
npm install
npm run dev
```

Abre la dirección que muestra Vite; normalmente `http://localhost:5173`. La URL de la API se configura con `VITE_API_URL`; puedes copiar `frontend/.env.example` como `frontend/.env` si deseas modificarla. El valor predeterminado ya apunta a `http://localhost:4000/api`.

Mantén ambas terminales abiertas. El backend crea `backend/data/db.json` al iniciarse por primera vez. Ese archivo está excluido de Git para no subir datos locales de ejecución; si se elimina, se vuelven a cargar los datos de demostración.

## 7. API REST

URL base: `http://localhost:4000/api`

| Método | Endpoint | Función |
|---|---|---|
| GET | `/health` | Estado de la API |
| GET | `/estadisticas` | Indicadores generales |
| GET | `/eventos` | Listar eventos |
| GET | `/eventos?search=react` | Buscar eventos |
| GET | `/eventos?tipo=Taller` | Filtrar por tipo |
| GET | `/eventos/:id` | Consultar un evento |
| POST | `/eventos` | Registrar evento |
| PUT | `/eventos/:id` | Actualizar evento |
| DELETE | `/eventos/:id` | Eliminar evento |
| GET | `/participantes` | Listar participantes |
| POST | `/participantes` | Registrar participante |
| GET | `/inscripciones` | Listar inscripciones |
| GET | `/inscripciones?eventoId=evt-001` | Filtrar inscripciones |
| POST | `/inscripciones` | Inscribir participante |
| GET | `/eventos/:id/participantes` | Consultar inscritos en evento |

Ejemplo de evento:

```json
{
  "titulo": "Taller de Desarrollo Web",
  "descripcion": "Actividad práctica de programación frontend.",
  "tipo": "Taller",
  "fecha": "2027-04-20",
  "hora": "10:00",
  "modalidad": "Presencial",
  "lugar": "Laboratorio 1",
  "cupos": 45,
  "ponente": "Ing. Marco Salazar"
}
```

Ejemplo de inscripción:

```json
{
  "eventoId": "evt-001",
  "participanteId": "par-002"
}
```

Códigos HTTP principales: 200 consulta/actualización; 201 creación; 204 eliminación; 400 datos inválidos; 404 recurso inexistente; 409 duplicidad o capacidad alcanzada; 500 error interno.

## 8. Pruebas

Desde la carpeta del backend:

```powershell
npm install
npm test
```

Desde la carpeta del frontend:

```powershell
npm install
npm test
npm run build
```

Para Cypress, primero inicia backend y frontend y, en otra terminal:

```powershell
cd frontend
npm run test:e2e
```

Supertest comprueba las rutas de eventos, participantes e inscripciones, incluyendo búsquedas, actualización, eliminación, validaciones, cupos y errores HTTP. Node Test Runner comprueba las reglas de validación sin levantar el servidor. Jest y React Testing Library verifican la presentación de tarjetas y el comportamiento del formulario. Cypress recorre los flujos de búsqueda, registro, edición, eliminación e inscripción desde el navegador. La colección `docs/Eventos_API.postman_collection.json` también permite probar las rutas REST desde Postman. Ejecuta las pruebas para obtener los resultados reales antes de entregar; no se adjuntan capturas ni resultados simulados.

## 9. Subir a GitHub

1. Inicia sesión en https://github.com/.
2. Selecciona **New repository**.
3. Escribe `EF_DAW_CampusEventos`.
4. Selecciona la visibilidad indicada por tu docente.
5. No agregues README, licencia ni `.gitignore` desde GitHub; ya existen en el proyecto.
6. Crea el repositorio.
7. Abre PowerShell en la carpeta raíz `EF_DAW_CampusEventos` y ejecuta:

```powershell
git init -b main
git config user.name "Elvis Jehysion Fernandez Condo"
git config user.email "TU_CORREO_GITHUB"
git add README.md .gitignore .github
git commit -m "Preparar estructura y flujo de calidad"
git add backend
git commit -m "Implementar API REST y validaciones"
git add frontend
git commit -m "Implementar interfaz React y pruebas"
git add docs requests.http
git commit -m "Agregar documento técnico y colección API"
git remote add origin https://github.com/TU_USUARIO/EF_DAW_CampusEventos.git
git push -u origin main
```

Cambia `TU_USUARIO` por tu usuario de GitHub y `TU_CORREO_GITHUB` por el correo asociado a tu cuenta. Los cuatro commits propuestos dejan un historial organizado por estructura, backend, frontend y documentación. Si ya configuraste tu identidad globalmente, puedes omitir los dos comandos `git config`.

```powershell
git config --global user.name "Tu nombre"
git config --global user.email "tu-correo@example.com"
```

Autentícate mediante el navegador cuando GitHub lo solicite. No compartas contraseñas ni tokens.

**Comprobación:** en GitHub deben aparecer `backend`, `frontend`, `docs` y `.github`. Entra a **Actions** y revisa que los trabajos finalicen correctamente. Copia la URL del repositorio para incluirla en el informe y en el aula virtual.

Para subir cambios posteriores:

```powershell
git add .
git commit -m "Describir el cambio realizado"
git push
```

No subas `node_modules`, archivos `.env`, contraseñas ni información personal real.

## 10. Alcance y mejoras

Esta versión es una implementación académica de demostración. El almacenamiento JSON evita configurar una base de datos durante la evaluación, pero no está pensado para concurrencia ni despliegue institucional. Para producción se recomienda PostgreSQL, autenticación, roles y permisos, HTTPS, respaldos, auditoría y protección de datos personales.
