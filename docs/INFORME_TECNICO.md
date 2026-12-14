# DOCUMENTO TÉCNICO — CAMPUS EVENTOS

**Universidad:** Universidad Continental  
**Asignatura:** Ingeniería Web  
**Producto académico:** N.° 04 — Proyecto  
**Evaluación:** Evaluación Final — Actividad Grupal  
**Proyecto:** CampusEventos — Plataforma web de gestión de eventos universitarios  
**Integrante que presenta:** Elvis Jehysion Fernandez Condo  
**Docente:** __________________________________________  
**Fecha:** 12 de diciembre de 2026  
**Repositorio GitHub:** Pegar aquí la URL del repositorio publicado.

---

## 1. Introducción

La evaluación final plantea la necesidad de implementar una plataforma web para gestionar eventos académicos, conferencias, talleres y seminarios dirigidos a estudiantes y docentes. La publicación manual de actividades dificulta que la comunidad universitaria encuentre los eventos, realice sus inscripciones y consulte la participación.

CampusEventos reúne estas tareas en una aplicación web. El frontend está desarrollado con React y presenta las funciones mediante componentes reutilizables. El backend utiliza Node.js y Express para ofrecer una API REST. Ambos lados intercambian información en formato JSON mediante solicitudes HTTP.

## 2. Objetivos

### 2.1 Objetivo general

Desarrollar una aplicación web en React que permita gestionar eventos universitarios mediante una interfaz intuitiva, consumiendo servicios REST y aplicando pruebas unitarias, de integración y funcionales.

### 2.2 Objetivos específicos

- Construir una interfaz adaptable para administrar eventos académicos.
- Organizar la interfaz mediante componentes React reutilizables.
- Registrar, visualizar, buscar, actualizar y eliminar eventos.
- Registrar estudiantes y docentes como participantes.
- Inscribir participantes en eventos y consultar las inscripciones realizadas.
- Integrar el frontend con una API REST mediante Axios.
- Incorporar pruebas automatizadas y control de versiones con Git y GitHub.

## 3. Alcance y requerimientos del sistema

### 3.1 Gestión de eventos

El sistema permite registrar, visualizar, consultar, buscar, filtrar, actualizar y eliminar eventos. Cada evento contiene título, descripción, tipo, fecha, hora, modalidad, lugar, número de cupos y ponente o responsable. Los tipos contemplados son Conferencia, Taller y Seminario; las modalidades son Presencial y Virtual.

### 3.2 Gestión de participantes

El sistema permite registrar estudiantes y docentes con nombres, apellidos, correo electrónico y rol. La API valida los campos obligatorios, el formato del correo y evita registrar dos participantes con el mismo correo.

### 3.3 Gestión de inscripciones

El sistema permite seleccionar un evento y un participante, registrar la inscripción y consultar la relación de personas inscritas. Se evita duplicar la inscripción de una persona al mismo evento y se controla que no se supere el número de cupos. También se puede consultar la lista de participantes de un evento.

### 3.4 Requerimientos no funcionales

La interfaz se adapta a pantallas de escritorio y móviles. La navegación mantiene las mismas opciones en las secciones principales. Los formularios muestran etiquetas y mensajes de validación. El frontend y el backend se mantienen separados para facilitar su mantenimiento y pruebas.

## 4. Arquitectura del proyecto

La aplicación utiliza una arquitectura cliente-servidor dividida en frontend y backend. Cada parte se ejecuta de forma independiente y se comunica mediante una API REST.

| Capa | Tecnología | Responsabilidad |
|---|---|---|
| Presentación | React | Renderizar las vistas y componentes de la aplicación. |
| Navegación | React Router | Cambiar entre panel principal, eventos, participantes e inscripciones. |
| Comunicación | Axios | Enviar solicitudes HTTP y recibir respuestas JSON. |
| Estilos | Bootstrap 5, Bootstrap Icons y CSS propio | Mantener una interfaz consistente y adaptable. |
| Backend | Node.js y Express | Exponer rutas REST y aplicar reglas de validación. |
| Persistencia | Archivo JSON local | Guardar eventos, participantes e inscripciones durante la demostración. |
| Calidad | Jest, React Testing Library, Node Test Runner, Supertest y Cypress | Verificar componentes, validaciones, API y flujos funcionales. |
| Integración continua | GitHub Actions | Ejecutar pruebas y compilación al publicar cambios. |

### 4.1 Flujo de funcionamiento

1. El usuario selecciona una opción o completa un formulario en React.
2. El componente correspondiente llama al servicio centralizado de Axios.
3. Axios envía una solicitud HTTP a la API de Express.
4. Express valida los datos y aplica las reglas del sistema.
5. El almacenamiento JSON consulta o actualiza los registros.
6. La API devuelve una respuesta JSON con el código HTTP correspondiente.
7. React actualiza la vista y muestra el resultado al usuario.

### 4.2 Organización de carpetas

```text
EF_DAW_CampusEventos/
├── .github/workflows/ci.yml
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── seed.js
│   │   ├── server.js
│   │   ├── store.js
│   │   └── validation.js
│   ├── tests/
│   │   ├── api.test.js
│   │   └── validation.test.js
│   └── package.json
├── frontend/
│   ├── cypress/e2e/eventos.cy.js
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/api.js
│   │   ├── styles/global.css
│   │   ├── __tests__/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── docs/
│   ├── Eventos_API.postman_collection.json
│   ├── INFORME_TECNICO.md
│   ├── Documento_Tecnico_CampusEventos.docx
│   └── Documento_Tecnico_CampusEventos.pdf
├── requests.http
├── .gitignore
└── README.md
```

## 5. Diseño UX/UI

La interfaz se organizó para que el usuario identifique las funciones principales sin recorrer varias pantallas. El menú lateral permite entrar a cada sección y el área de contenido muestra los formularios, indicadores y registros.

| Pantalla | Diseño y función |
|---|---|
| Panel principal | Presenta indicadores de eventos, participantes, inscripciones y próximos eventos. Muestra actividades destacadas y accesos a las demás secciones. |
| Eventos académicos | Presenta tarjetas de eventos, búsqueda por texto, filtro por tipo y acciones para registrar, editar o eliminar. |
| Participantes | Incluye un formulario de registro y una tabla con nombres, correo y rol de los participantes. |
| Inscripciones | Permite seleccionar un evento y un participante, confirmar la inscripción y filtrar los registros por evento. |

Se utiliza una paleta de azul marino, azul y tonos neutros. Las tarjetas mantienen una jerarquía visual común. Los formularios identifican sus campos con etiquetas, muestran mensajes de error o confirmación y solicitan confirmación antes de eliminar un evento. Las reglas CSS incluyen ajustes para pantallas medianas y pequeñas.

## 6. Componentes React

| Componente | Responsabilidad |
|---|---|
| `App` | Define las rutas y la estructura general de la aplicación. |
| `Sidebar` | Presenta el menú de navegación. |
| `Topbar` | Muestra la barra superior de la aplicación. |
| `PageHeader` | Mantiene títulos, descripciones y acciones de las páginas. |
| `StatCard` | Presenta indicadores del panel principal. |
| `EventCard` | Muestra los datos principales de un evento y sus acciones disponibles. |
| `EventForm` | Permite registrar y actualizar eventos mediante un formulario reutilizable. |
| `Dashboard` | Consulta estadísticas y muestra eventos destacados. |
| `Eventos` | Gestiona el listado, búsqueda, filtro, creación, edición y eliminación de eventos. |
| `Participantes` | Registra y muestra estudiantes y docentes. |
| `Inscripciones` | Registra inscripciones y permite consultar los participantes inscritos. |

Los componentes de presentación reciben información mediante `props`. Las páginas utilizan los hooks `useState` y `useEffect` para administrar el estado y cargar la información de la API.

## 7. Integración con API REST

La URL base local es `http://localhost:4000/api`. Axios centraliza la comunicación en `frontend/src/services/api.js`. El backend Express procesa las solicitudes y responde con datos JSON.

| Método | Endpoint | Función |
|---|---|---|
| GET | `/health` | Comprueba el estado de la API. |
| GET | `/estadisticas` | Devuelve los indicadores generales. |
| GET | `/eventos` | Lista los eventos. |
| GET | `/eventos?search=react` | Busca eventos por texto. |
| GET | `/eventos?tipo=Taller` | Filtra eventos por tipo. |
| GET | `/eventos/:id` | Consulta un evento por identificador. |
| POST | `/eventos` | Registra un evento. |
| PUT | `/eventos/:id` | Actualiza un evento. |
| DELETE | `/eventos/:id` | Elimina un evento y sus inscripciones asociadas. |
| GET | `/participantes` | Lista los participantes. |
| POST | `/participantes` | Registra un participante. |
| GET | `/inscripciones` | Lista las inscripciones. |
| GET | `/inscripciones?eventoId=evt-001` | Filtra inscripciones por evento. |
| POST | `/inscripciones` | Registra una inscripción. |
| GET | `/eventos/:id/participantes` | Consulta las personas inscritas en un evento. |

Los códigos HTTP principales son 200 para consultas y actualizaciones, 201 para registros, 204 para eliminaciones, 400 para datos inválidos, 404 para recursos inexistentes y 409 para duplicidad o capacidad alcanzada.

### 7.1 Reglas de validación

- Los campos obligatorios deben contener información del tipo esperado.
- La fecha debe corresponder a un día real del calendario y la hora debe respetar el formato de 24 horas.
- Los cupos deben ser un número entero positivo.
- El correo del participante debe tener formato válido y no estar registrado previamente.
- No se permite duplicar la inscripción de una persona en el mismo evento.
- No se permite superar la capacidad del evento ni reducir sus cupos por debajo de las inscripciones existentes.
- Cuando se elimina un evento, también se eliminan sus inscripciones asociadas.

## 8. Estrategia de pruebas

La estrategia combina pruebas de validación, integración de API, componentes React y recorridos funcionales en navegador.

| Nivel | Herramienta | Alcance de las pruebas incorporadas |
|---|---|---|
| Validaciones | Node Test Runner | Reglas de eventos, participantes, inscripciones, fechas, horas y cupos. |
| Integración de API | Node Test Runner y Supertest | Rutas REST, respuestas HTTP, operaciones CRUD de eventos, registro de participantes e inscripciones. |
| Componentes | Jest y React Testing Library | Presentación de tarjetas, acciones de edición y eliminación, validación y carga de datos del formulario. |
| Funcional | Cypress | Visualización, búsqueda, registro, actualización y eliminación de eventos; registro de participantes e inscripción desde el navegador. |
| Integración continua | GitHub Actions | Ejecución de pruebas de backend y frontend, compilación de Vite y pruebas funcionales. |

El repositorio incluye 16 pruebas de integración de API, 10 pruebas unitarias de validación, 5 pruebas de componentes y 5 recorridos funcionales de Cypress. Estos archivos forman parte de la entrega y se ejecutan con los comandos indicados en el README.

**Resultado de la revisión interna de preparación:** se ejecutaron satisfactoriamente las 10 pruebas unitarias de validación y 9 comprobaciones adicionales del almacenamiento y la persistencia JSON (19 de 19 aprobadas). También se verificó la sintaxis de los archivos JavaScript del backend y de configuración. La instalación de dependencias externas agotó el tiempo disponible en el entorno de preparación; por esa razón, las pruebas Supertest, Jest, la compilación de Vite, Cypress y el flujo de GitHub Actions quedan pendientes de ejecución en un equipo con acceso al registro de paquetes. No se presentan esos resultados como aprobados ni se incluyen capturas simuladas.

## 9. Instalación y ejecución

Se requiere Node.js 20 o 22 LTS, npm y un editor como Visual Studio Code.

### 9.1 Iniciar el backend

Desde una terminal, abrir la carpeta del proyecto y ejecutar:

```powershell
cd backend
npm install
npm run dev
```

La API queda disponible en `http://localhost:4000`. Se puede comprobar en `http://localhost:4000/api/health`.

### 9.2 Iniciar el frontend

Abrir una segunda terminal y ejecutar:

```powershell
cd frontend
npm install
npm run dev
```

Abrir la dirección que muestra Vite, normalmente `http://localhost:5173`. El archivo `frontend/.env.example` permite configurar `VITE_API_URL`; si no se crea un archivo `.env`, se utiliza la URL local predeterminada.

### 9.3 Ejecutar las pruebas

Desde la carpeta `backend`:

```powershell
npm test
```

Desde la carpeta `frontend`:

```powershell
npm test
npm run build
```

Para ejecutar Cypress, mantener activos el backend y el frontend y abrir otra terminal:

```powershell
cd frontend
npm run test:e2e
```

## 10. Repositorio y control de versiones

El primer entregable de la evaluación es un repositorio GitHub que contenga el código fuente y el historial de commits. El proyecto incluye `.gitignore` para excluir dependencias instaladas, archivos de entorno y datos locales; también incluye `.github/workflows/ci.yml` para ejecutar controles de calidad cuando se publiquen cambios.

**Enlace del repositorio:** pegar aquí la URL real después de crear y publicar el repositorio. No se debe presentar una dirección de ejemplo como si fuera un repositorio existente.

Para publicar el proyecto, crear un repositorio vacío en GitHub con el nombre `EF_DAW_CampusEventos`. Después, abrir una terminal en la carpeta raíz del proyecto y ejecutar:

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

Reemplazar `TU_USUARIO` por el usuario real de GitHub y `TU_CORREO_GITHUB` por el correo asociado a la cuenta. Los cuatro commits propuestos organizan el historial por estructura, backend, frontend y documentación. Los cambios posteriores se publican con `git add .`, `git commit -m "Descripción del cambio"` y `git push`. Al finalizar, revisar la pestaña **Actions** del repositorio y copiar la URL real para colocarla en la portada de este documento.

## 11. Conclusiones

CampusEventos reúne en una misma plataforma la gestión de eventos académicos, el registro de participantes y las inscripciones. La separación entre React y Express permite mantener la interfaz y la API de manera independiente. React Router organiza la navegación, Axios centraliza las solicitudes y los componentes reutilizables mantienen una presentación consistente.

La API incorpora validaciones para los datos, las inscripciones duplicadas y la capacidad de los eventos. El repositorio contiene pruebas automatizadas para las reglas, la API, los componentes y los flujos funcionales, además de un flujo de integración continua. El almacenamiento JSON es adecuado para esta demostración académica; para un uso institucional sería recomendable migrar a una base de datos como PostgreSQL e incorporar autenticación, permisos, respaldos y controles adicionales de seguridad.

## 12. Referencias y recursos técnicos

- Coppola, M. (2023). *Desarrollo web: qué es, etapas y principales lenguajes*. HubSpot. https://blog.hubspot.es/website/que-es-desarrollo-web
- Cibertuto. (2022, 26 de diciembre). *Desarrollo de aplicaciones web* [Video]. YouTube. https://youtu.be/qcak7aNuySU?list=PLAZGLwrkAAZ0ScjZEoYAx0GjrGDWj62Gd
- React. (s. f.). *Documentación oficial*. https://react.dev/
- React Router. (s. f.). *Documentación oficial*. https://reactrouter.com/
- Axios. (s. f.). *Documentación oficial*. https://axios-http.com/docs/intro
- Bootstrap. (s. f.). *Documentación oficial*. https://getbootstrap.com/docs/5.3/
- Express. (s. f.). *Documentación oficial*. https://expressjs.com/
- Jest. (s. f.). *Documentación oficial*. https://jestjs.io/docs/getting-started
- Testing Library. (s. f.). *React Testing Library*. https://testing-library.com/docs/react-testing-library/intro/
- Cypress. (s. f.). *Documentación oficial*. https://docs.cypress.io/
- GitHub. (s. f.). *GitHub Actions*. https://docs.github.com/actions
