# Yu-Gi-Oh! Academy

Aplicación web y móvil para consultar información del juego de cartas Yu-Gi-Oh! y gestionar cartas mediante cuentas de usuario.

El proyecto está desarrollado con Angular, Java y Spring Boot, MariaDB y una aplicación Android con Kotlin y Jetpack Compose. El backend expone una API REST utilizada por el frontend web y la aplicación móvil.

## Índice

1. [Descripción del proyecto](#1-descripción-del-proyecto)
2. [Tecnologías utilizadas](#2-tecnologías-utilizadas)
3. [Arquitectura y estructura](#3-arquitectura-y-estructura)
4. [Funcionalidades](#4-funcionalidades)
5. [Base de datos](#5-base-de-datos)
6. [Backend: Spring Boot](#6-backend-spring-boot)
7. [Frontend web: Angular](#7-frontend-web-angular)
8. [Aplicación Android](#8-aplicación-android)
9. [Seguridad y control de propiedad](#9-seguridad-y-control-de-propiedad)
10. [Requisitos del entorno](#10-requisitos-del-entorno)
11. [Puesta en marcha](#11-puesta-en-marcha)
12. [Documentación](#12-documentación)
13. [Estado del proyecto](#13-estado-del-proyecto)
14. [Autoría](#14-autoría)

---

## 1. Descripción del proyecto

Yu-Gi-Oh! Academy es una aplicación web y móvil dedicada al universo del juego de cartas Yu-Gi-Oh!.

Su objetivo es ofrecer una plataforma desde la que se pueda consultar información sobre cartas, tipos de cartas, invocaciones, reglas y estrategias. Además, los usuarios registrados pueden gestionar sus propias cartas.

El sistema está compuesto por tres aplicaciones principales:

- **Frontend web:** interfaz desarrollada con Angular.
- **Backend:** API REST desarrollada con Java y Spring Boot.
- **Aplicación móvil:** aplicación Android desarrollada con Kotlin y Jetpack Compose.

La información se almacena en MariaDB. El backend centraliza el acceso a los datos y aplica las reglas de autenticación y autorización.

## 2. Tecnologías utilizadas

| Tecnología | Utilización |
|---|---|
| Angular 22 | Desarrollo de la aplicación web. |
| TypeScript | Lógica del frontend. |
| HTML y CSS | Estructura y presentación de las interfaces. |
| Java | Lenguaje del backend. |
| Spring Boot | Desarrollo de la API REST. |
| Spring Data JPA / Hibernate | Persistencia y acceso a la base de datos. |
| Spring Security | Autenticación y protección de endpoints. |
| JWT | Autenticación mediante tokens. |
| BCrypt | Hash de contraseñas. |
| MariaDB | Sistema gestor de bases de datos. |
| Maven | Gestión de dependencias y compilación del backend. |
| Android Studio | Entorno de desarrollo Android. |
| Kotlin | Lenguaje de programación Android. |
| Jetpack Compose | Construcción de interfaces Android. |
| Retrofit | Comunicación HTTP de Android con la API REST. |
| Git y GitHub | Control de versiones y alojamiento del código. |

### Versiones del entorno de desarrollo comprobadas

Las siguientes versiones corresponden al entorno utilizado durante el desarrollo:

| Herramienta | Versión |
|---|---|
| Eclipse Temurin OpenJDK | 25.0.4.1 LTS |
| Node.js | 26.13.0 |
| Angular CLI | 22.2.4 |
| Angular | 22.2.3 |
| npm | 12.2.1, según `npm -v` |

La versión de Java efectiva para compilar el backend debe coincidir con la configuración del proyecto Maven. Si se utiliza otro equipo, se recomienda revisar también `pom.xml` y la configuración de Gradle del proyecto Android.

## 3. Arquitectura y estructura

La comunicación general del sistema funciona de la siguiente manera:

1. El usuario utiliza la aplicación web Angular o la aplicación Android.
2. La aplicación cliente envía peticiones HTTP a la API REST.
3. Spring Boot recibe las peticiones y ejecuta la lógica correspondiente.
4. Spring Security comprueba la autenticación y los permisos cuando el endpoint lo requiere.
5. Spring Data JPA accede a MariaDB.
6. El backend devuelve una respuesta a la aplicación cliente.

### Carpetas principales

La organización del proyecto incluye los siguientes componentes:

```text
YuGiOhAcademy/
├── yugioh-academy-api/     # Backend Spring Boot
└── YuGiOh-Academy/         # Frontend Angular

YugiohAcademyTestAPI/       # Proyecto de aplicación Android
```

La ubicación física de la aplicación Android puede variar según cómo se haya descargado o abierto el proyecto.

## 4. Funcionalidades

### Aplicación web

La aplicación web incluye las siguientes secciones y funcionalidades:

- **Inicio:** página principal y navegación por la aplicación.
- **Catálogo:** consulta pública de las cartas disponibles.
- **Detalle de carta:** consulta de la información individual de una carta.
- **Registro:** creación de una cuenta de usuario.
- **Inicio de sesión:** autenticación mediante correo y contraseña.
- **Gestionar cartas:** registro, modificación y eliminación de las cartas propias.
- **Estrategias:** consulta de la información de estrategias.
- **Guías:** acceso al contenido de aprendizaje.
- **Ayuda:** preguntas frecuentes e información de ayuda.
- **Perfil:** consulta de los datos del usuario autenticado.
- **Modo claro y modo oscuro:** cambio de apariencia visual.

### Gestión de cartas

Los usuarios autenticados pueden:

- Registrar cartas.
- Consultar las cartas que les pertenecen en la sección de gestión.
- Modificar sus propias cartas.
- Eliminar sus propias cartas.

El catálogo general es público. La gestión privada utiliza el endpoint específico de las cartas del usuario autenticado.

### Aplicación Android

El proyecto Android se comunica con la API REST mediante Retrofit. Entre las funcionalidades trabajadas se encuentran:

- Inicio de sesión.
- Recuperación de la información del perfil.
- Consulta de cartas.
- Gestión de cartas.
- Búsqueda y filtrado de cartas.
- Acceso a recursos de estrategias, reglas y tipos de invocación disponibles en la API.

Las operaciones disponibles dependen de la pantalla y del recurso implementado en la versión Android del proyecto.

## 5. Base de datos

La base de datos utilizada se denomina:

```text
yugioh_academy
```

Se gestiona mediante MariaDB.

### Tablas principales

| Tabla | Descripción |
|---|---|
| `usuario` | Almacena las cuentas de usuario. |
| `carta` | Almacena la información de las cartas y su propietario. |
| `tipo_carta` | Contiene los tipos de cartas. |
| `estrategia` | Almacena las estrategias. |
| `carta_estrategia` | Relaciona cartas y estrategias. |
| `tipo_invocacion` | Contiene los tipos de invocación. |
| `carta_invocacion` | Relaciona cartas y tipos de invocación. |
| `regla` | Almacena las reglas del juego. |

### Relación entre cartas y usuarios

La tabla `carta` incorpora la referencia `id_usuario`, que identifica al usuario propietario de cada carta.

Esta relación permite que el backend determine qué cartas puede modificar o eliminar cada usuario.

### Relaciones entre cartas y estrategias

La relación entre `carta` y `estrategia` se gestiona mediante la tabla intermedia `carta_estrategia`.

Esta tabla incluye información adicional sobre la relación, como la utilidad y el contexto de la estrategia para una carta.

### Relaciones entre cartas e invocaciones

La tabla `carta_invocacion` permite relacionar las cartas con los tipos de invocación y almacenar observaciones asociadas.

## 6. Backend: Spring Boot

El backend se encuentra en el proyecto:

```text
yugioh-academy-api
```

El paquete principal es:

```text
com.yugiohacademy.api
```

El backend se encarga de:

- Exponer los endpoints de la API REST.
- Gestionar el registro y el inicio de sesión.
- Validar los tokens JWT.
- Consultar y modificar la información almacenada en MariaDB.
- Aplicar las reglas de autorización.
- Comprobar la propiedad de las cartas antes de modificarlas o eliminarlas.

### Organización del backend

El código se organiza en paquetes con responsabilidades diferenciadas:

- `config`: configuración de Spring Security y de la aplicación.
- `controller`: controladores que reciben las peticiones HTTP.
- `dto`: objetos utilizados para transportar datos.
- `entity`: entidades asociadas a las tablas de la base de datos.
- `repository`: interfaces de acceso a datos.
- `security`: servicios y filtros relacionados con JWT.
- `service`: lógica de negocio.

### Autenticación

Los endpoints principales de autenticación son:

| Método | Endpoint | Función |
|---|---|---|
| POST | `/api/auth/registro` | Registrar un usuario. |
| POST | `/api/auth/login` | Iniciar sesión. |
| GET | `/api/usuarios/perfil` | Consultar el perfil autenticado. |

Las contraseñas se almacenan mediante hash BCrypt. Tras iniciar sesión correctamente, el backend proporciona un token JWT que se utiliza para acceder a los endpoints protegidos.

### Endpoints de cartas

Entre los endpoints de cartas se encuentran:

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/cartas` | Consultar el catálogo público. |
| GET | `/api/cartas/{id}` | Consultar una carta por su identificador. |
| GET | `/api/cartas/mis-cartas` | Consultar las cartas del usuario autenticado. |
| POST | `/api/cartas` | Registrar una carta. |
| PUT | `/api/cartas/{id}` | Actualizar una carta propia. |
| DELETE | `/api/cartas/{id}` | Eliminar una carta propia. |

Los endpoints de modificación y eliminación comprueban que la carta pertenece al usuario autenticado.

La API también dispone de recursos para estrategias, reglas, tipos de invocación y relaciones entre cartas, estrategias e invocaciones.

## 7. Frontend web: Angular

El frontend se encuentra en la carpeta:

```text
YuGiOh-Academy
```

Está desarrollado con Angular y TypeScript.

La aplicación utiliza rutas para organizar sus diferentes páginas y servicios para comunicarse con el backend.

### Servicios principales

- `AuthService`: gestiona las operaciones de autenticación.
- `CartaService`: realiza las peticiones relacionadas con las cartas.

El servicio de cartas utiliza la API REST del backend, cuya dirección de desarrollo habitual es:

```text
http://localhost:8080/api/cartas
```

La aplicación web se ejecuta normalmente en:

```text
http://localhost:4200
```

La autenticación utiliza el token JWT para realizar las peticiones que requieren identificar al usuario.

## 8. Aplicación Android

El proyecto Android se denomina:

```text
YugiohAcademyTestAPI
```

Está desarrollado con Kotlin y Jetpack Compose, y utiliza Retrofit para comunicarse con el backend.

La aplicación incluye el acceso mediante credenciales y la comunicación con los recursos de la API, incluyendo el perfil y las cartas.

### Dirección del backend

La dirección base debe adaptarse al dispositivo desde el que se ejecuta la aplicación:

- **Emulador Android estándar:** `http://10.0.2.2:8080/`
- **Dispositivo físico:** `http://IP_LOCAL_DEL_ORDENADOR:8080/`

En un dispositivo físico, el ordenador y el móvil deben estar conectados a la misma red y el firewall debe permitir la comunicación con el puerto 8080.

La dirección IP local puede cambiar, por lo que debe comprobarse antes de configurar la conexión.

## 9. Seguridad y control de propiedad

Yu-Gi-Oh! Academy utiliza Spring Security y JWT para proteger las operaciones que requieren autenticación.

Además, el backend incorpora un control de propiedad sobre las cartas.

El funcionamiento es el siguiente:

- Cualquier usuario puede consultar el catálogo público.
- Para registrar una carta es necesario estar autenticado.
- Al registrar una carta, el backend asigna automáticamente como propietario al usuario autenticado.
- Cada usuario puede consultar sus propias cartas mediante `/api/cartas/mis-cartas`.
- Cada usuario solamente puede modificar sus propias cartas.
- Cada usuario solamente puede eliminar sus propias cartas.
- Si un usuario intenta modificar o eliminar una carta que pertenece a otra cuenta, el backend rechaza la operación con una respuesta HTTP `403 Forbidden`.

La comprobación de propiedad se realiza en el backend, por lo que no depende únicamente de los controles visuales del frontend.

## 10. Requisitos del entorno

Para trabajar con el proyecto se necesitan:

- Windows 64 bits o un entorno compatible.
- Java JDK compatible con la configuración Maven del backend.
- Node.js y npm compatibles con la versión de Angular.
- Angular CLI.
- MariaDB.
- Visual Studio Code para el frontend.
- Un entorno de desarrollo Java para el backend.
- Android Studio y Android SDK para la aplicación móvil.
- Git para obtener el código fuente.

### Versiones utilizadas durante el desarrollo

- OpenJDK Temurin 25.0.4.1 LTS.
- Node.js 26.13.0.
- Angular CLI 22.2.4.
- Angular 22.2.3.
- npm 12.2.1, según la comprobación independiente con `npm -v`.

Consulta el Manual de instalación para conocer los pasos de preparación y configuración del entorno.

## 11. Puesta en marcha

Los siguientes comandos muestran el procedimiento habitual de ejecución en Windows. Antes de iniciar las aplicaciones, MariaDB debe estar activo y la base de datos debe estar creada y configurada.

### 11.1. Backend

Abrir una terminal en la carpeta `yugioh-academy-api`.

Si el proyecto incluye Maven Wrapper:

```bat
mvnw.cmd spring-boot:run
```

También se puede utilizar Maven instalado en el sistema:

```bash
mvn spring-boot:run
```

El backend utiliza el puerto:

```text
8080
```

### 11.2. Frontend

Abrir una terminal en la carpeta `YuGiOh-Academy`.

Instalar las dependencias:

```bash
npm install
```

Iniciar Angular:

```bash
ng serve
```

Abrir en el navegador:

```text
http://localhost:4200
```

### 11.3. Aplicación Android

1. Abrir `YugiohAcademyTestAPI` desde Android Studio.
2. Esperar a que finalice la sincronización de Gradle.
3. Comprobar la dirección base de Retrofit.
4. Asegurarse de que el backend está iniciado y es accesible.
5. Seleccionar un emulador o dispositivo Android.
6. Ejecutar la aplicación desde Android Studio.

## 12. Documentación

El proyecto dispone de documentación complementaria:

- **Manual de instalación:** explica cómo preparar el entorno, configurar MariaDB, iniciar el backend, ejecutar Angular y preparar la aplicación Android.
- **Manual de uso:** explica cómo navegar por la aplicación, registrarse, iniciar sesión, consultar cartas y utilizar las funcionalidades disponibles.

Cuando los documentos estén incorporados al repositorio, se pueden enlazar desde aquí, por ejemplo:

```text
docs/Manual_de_instalacion.pdf
docs/Manual_de_uso.pdf
```

Los nombres y rutas anteriores son una propuesta de organización. Deben coincidir con los nombres definitivos de los archivos añadidos al repositorio.

## 13. Estado del proyecto

### Funcionalidades implementadas y comprobadas

- [x] Estructura y navegación principal del frontend Angular.
- [x] Secciones de inicio, catálogo, guías, estrategias y ayuda.
- [x] Registro e inicio de sesión.
- [x] Autenticación mediante JWT.
- [x] Conexión del backend Spring Boot con MariaDB.
- [x] Consulta de cartas desde el backend.
- [x] Consulta de los detalles de una carta.
- [x] Registro de cartas.
- [x] Actualización de cartas.
- [x] Eliminación de cartas.
- [x] Gestión de cartas asociadas al usuario autenticado.
- [x] Control de propiedad en las operaciones de modificación y eliminación.
- [x] Protección de endpoints mediante Spring Security.
- [x] Corrección y comprobación del guardado de la descripción de las cartas.
- [x] Proyecto Android con Kotlin y Jetpack Compose.
- [x] Comunicación de Android con la API mediante Retrofit.
- [x] Integración de operaciones de autenticación y consulta de recursos desde Android.

### Mejoras y tareas de evolución

El proyecto puede ampliarse con nuevas funcionalidades, mejoras de interfaz, pruebas automatizadas y documentación adicional. Las tareas futuras se incorporarán conforme se implementen y se compruebe su funcionamiento.

## 14. Autoría

Proyecto académico desarrollado como parte del ciclo formativo de Desarrollo de Aplicaciones Multiplataforma (DAM).

**Nombre del proyecto:** Yu-Gi-Oh! Academy.
