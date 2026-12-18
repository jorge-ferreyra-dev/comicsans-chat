# ComicSans Chat

*Conversá con tus personajes favoritos.*

## Descripción del proyecto

ComicSans Chat es una aplicación web de tipo Single Page Application (SPA) que tiene como objetivo permitir a los usuarios mantener conversaciones con personajes ficticios mediante inteligencia artificial.

El proyecto se desarrolla en un contexto académico, simulando el rol de un desarrollador frontend junior para ComicSansCon, una agencia digital orientada a fanáticos de los videojuegos, las películas y las series.

La aplicación busca ofrecer una experiencia interactiva, intuitiva y adaptable a diferentes dispositivos.

## Personaje seleccionado

### Tony Stark — Iron Man (Marvel)

Tony Stark es un personaje del universo cinematográfico de Marvel, reconocido por su inteligencia, creatividad, ingenio y conocimientos científicos y tecnológicos.

Su personalidad se caracteriza por:

- Inteligencia y capacidad de resolución de problemas.
- Humor sarcástico e ingenioso.
- Confianza en sí mismo.
- Interés por la ciencia, la ingeniería y la tecnología.
- Capacidad de innovación.

La elección de este personaje se debe al interés por la ciencia y la tecnología, así como a su personalidad distintiva, que permite generar conversaciones entretenidas e interesantes.

## Funcionalidades

### Funcionalidades implementadas

- Navegación entre vistas mediante History API sin recargar la página.
- Renderizado dinámico de las vistas mediante JavaScript.
- Navegación mediante los botones Atrás y Adelante del navegador.
- Acceso directo y recarga de las rutas de la SPA en el entorno de desarrollo.
- Diseño responsive mediante una estrategia Mobile-First.
- Menú hamburguesa funcional en dispositivos móviles.
- Gestión dinámica de los atributos de accesibilidad del menú.
- Diferenciación visual entre los mensajes del usuario y del personaje.
- Interfaz visual del indicador de generación de respuestas y de los mensajes de error.

### Funcionalidades pendientes

- Conversaciones con un personaje ficticio mediante inteligencia artificial.
- Integración con la API de Gemini.
- Gestión dinámica del indicador de generación de respuestas.
- Gestión de errores.
- Historial de conversación durante la sesión, hasta recargar la página.
- Desplazamiento automático de la conversación.
- Protección de credenciales mediante funciones serverless.
- Pruebas unitarias automatizadas.

## Vistas de la aplicación

| Vista | Ruta | Descripción |
|---|---|---|
| Home | `/home` | Presentación de la aplicación y acceso al chat. |
| Chat | `/chat` | Interfaz de conversación con el personaje. |
| About | `/about` | Información sobre el proyecto y el personaje seleccionado. |

La ruta inicial `/` también muestra la vista Home.

Las tres vistas se renderizan dinámicamente a partir de un único documento HTML mediante un router desarrollado en JavaScript.

## Tecnologías

### Tecnologías utilizadas

- **HTML5:** estructura semántica de la aplicación.
- **CSS3:** estilos y diseño responsive.
- **Flexbox y CSS Grid:** distribución de los elementos.
- **JavaScript:** lógica, interactividad y manipulación del DOM.
- **History API:** navegación entre vistas sin recargar la página.
- **Node.js y npm:** entorno de desarrollo y gestión de dependencias.
- **Vite:** servidor de desarrollo y soporte para el desarrollo de la SPA.
- **Git y GitHub:** control de versiones.

### Tecnologías pendientes de integración

- **Gemini API:** generación de respuestas mediante inteligencia artificial.
- **Vitest:** pruebas automatizadas.
- **Vercel:** funciones serverless y despliegue.

## Identidad visual

La aplicación presenta un diseño minimalista y moderno, priorizando la facilidad de uso, la legibilidad y la consistencia visual.

### Paleta de colores

| Elemento | Color |
|---|---|
| Fondo principal | `#F8FAFC` |
| Superficies | `#FFFFFF` |
| Texto principal | `#1E293B` |
| Color de acento | `#4F46E5` |
| Bordes | `#E2E8F0` |

### Tipografía

Inter.

### Diseño responsive

Se utiliza una estrategia Mobile-First con los siguientes rangos:

- **Mobile:** ancho inferior a 768 px.
- **Tablet:** desde 768 px hasta menos de 1024 px.
- **Desktop:** desde 1024 px.

## Seguridad

Las credenciales necesarias para acceder a la API de Gemini serán gestionadas mediante variables de entorno y utilizadas exclusivamente desde el backend.

El archivo `.env.example` documenta las variables necesarias sin incluir credenciales reales.

La integración del backend y la gestión efectiva de las credenciales se realizarán en etapas posteriores.

## Instalación y configuración

### Requisitos previos

- Node.js.
- npm.
- Git.

El entorno de desarrollo actual utiliza Node.js v22.18.0 y Vite v8.4.4.

### Instalación local

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/jorge-ferreyra-dev/comicsans-chat.git
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd comicsans-chat
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección indicada por Vite, normalmente:

   http://localhost:5173/

Para detener el servidor de desarrollo, utilizar `Ctrl + C` en la terminal.

### Configuración del servidor de desarrollo

Vite utiliza la carpeta `src/` como raíz de la aplicación mediante el comando `vite src`, definido en los scripts de `package.json`.

Esta configuración permite trabajar con las rutas virtuales de la SPA y acceder directamente a las vistas sin depender de documentos HTML independientes.

Actualmente no es necesario configurar credenciales de Gemini para ejecutar la aplicación, debido a que la integración con inteligencia artificial todavía no se encuentra implementada.

## Verificación funcional

Durante el desarrollo se realizaron pruebas manuales para comprobar el funcionamiento de la interfaz responsive y de la navegación SPA.

### Resultados de la verificación de la SPA

| Comprobación | Resultado |
|---|---|
| Renderizado de Home, Chat y About | Correcto |
| Botones de acceso al chat | Correcto |
| Navegación sin recargar la página | Correcto |
| Navegación hacia atrás y adelante | Correcto |
| Acceso directo y recarga de las rutas | Correcto |
| Visualización del logo y las imágenes | Correcto |
| Visibilidad del footer según la vista | Correcto |
| Apertura y cierre del menú hamburguesa | Correcto |
| Navegación horizontal en escritorio | Correcto |
| Actualización de los atributos de accesibilidad | Correcto |
| Ausencia de errores de JavaScript en consola durante las pruebas | Correcto |

**Resultado: 11 de 11 comprobaciones manuales superadas.**

Estas verificaciones corresponden al entorno de desarrollo local y no sustituyen las pruebas automatizadas.

## Pruebas automatizadas

Pendiente de implementación mediante Vitest.

## Despliegue

Pendiente de implementación en Vercel.

## Capturas de pantalla

Se incorporarán durante el desarrollo del proyecto.

## Estado del proyecto

**En desarrollo.**

- [x] Análisis de requisitos.
- [x] Planificación y diseño.
- [x] Inicialización y configuración del proyecto.
- [x] Desarrollo de la interfaz responsive.
- [x] Implementación de la navegación SPA.
- [ ] Modularización de JavaScript.
- [ ] Implementación del chat.
- [ ] Integración con Gemini.
- [ ] Pruebas automatizadas.
- [ ] Funcionalidades adicionales.
- [ ] Despliegue.

## Registro de uso de inteligencia artificial

Durante el desarrollo del proyecto se utiliza ChatGPT como herramienta de asistencia educativa, siguiendo una metodología de aprendizaje guiado.

### Actividades realizadas con asistencia de IA

| Etapa | Uso de inteligencia artificial |
|---|---|
| Análisis | Interpretación y organización de los requisitos de la consigna. |
| Planificación | Definición de etapas, tareas y objetivos. |
| Identidad visual | Propuestas de colores, tipografía y estilo visual. |
| Diseño | Elaboración conceptual de interfaces y wireframes responsive. |
| Arquitectura | Orientación sobre la organización de archivos y separación de responsabilidades. |
| Aprendizaje | Explicaciones técnicas y actividades de comprensión. |
| Configuración | Orientación y revisión de los archivos iniciales. |
| Revisión de HTML y CSS | Identificación de errores y oportunidades de mejora en la estructura, accesibilidad y estilos. |
| Navegación SPA | Explicación de History API, renderizado dinámico, eventos del DOM y gestión de rutas. |
| Accesibilidad | Orientación sobre la implementación del menú hamburguesa y la actualización de atributos ARIA. |
| Entorno de desarrollo | Orientación para la instalación y configuración de Vite. |
| Depuración | Identificación de problemas relacionados con selectores CSS, métodos de JavaScript, rutas de recursos y recarga de vistas. |
| Verificación | Organización de comprobaciones funcionales manuales. |
| Documentación | Generación y actualización del README.md con asistencia de IA. |

La metodología prioriza la comprensión de los conceptos y la implementación autónoma del código por parte del estudiante. La inteligencia artificial cumple principalmente el rol de tutor, asesor de diseño y revisor.

### Documentación del uso de inteligencia artificial

El registro detallado de las intervenciones de IA, los prompts utilizados, las respuestas obtenidas, las decisiones técnicas y las evidencias del proceso de aprendizaje se encuentra disponible en:

[Registro del uso de inteligencia artificial](./docs/uso-ia.md)

Este registro se actualizará a medida que avance el proyecto.

## Aviso legal

ComicSans Chat es un proyecto académico, no oficial y sin fines comerciales. No está afiliado a Marvel ni a Disney.

Las respuestas del personaje serán simuladas mediante inteligencia artificial y no representan declaraciones oficiales del personaje ni de sus creadores.

## Autor

**Jorge Ferreyra**

Proyecto integrador de desarrollo web.

GitHub: [jorge-ferreyra-dev](https://github.com/jorge-ferreyra-dev)