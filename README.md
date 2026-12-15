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

## Funcionalidades previstas

- Navegación entre vistas mediante History API.
- Conversaciones con un personaje ficticio mediante inteligencia artificial.
- Integración con la API de Gemini.
- Diseño responsive mediante una estrategia Mobile-First.
- Diferenciación visual entre los mensajes del usuario y del personaje.
- Indicador de generación de respuestas.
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

## Tecnologías previstas

- **HTML5:** estructura semántica de la aplicación.
- **CSS3:** estilos y diseño responsive.
- **Flexbox y CSS Grid:** distribución de los elementos.
- **JavaScript:** lógica, interactividad y manipulación del DOM.
- **History API:** navegación entre vistas sin recargar la página.
- **Gemini API:** generación de respuestas mediante inteligencia artificial.
- **Node.js y npm:** entorno de desarrollo y gestión de dependencias.
- **Vitest:** pruebas automatizadas.
- **Vercel:** funciones serverless y despliegue.
- **Git y GitHub:** control de versiones.

## Identidad visual

La aplicación tendrá un diseño minimalista y moderno, priorizando la facilidad de uso, la legibilidad y la consistencia visual.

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

Se utilizará una estrategia Mobile-First con los siguientes rangos:

- **Mobile:** ancho inferior a 768 px.
- **Tablet:** desde 768 px hasta menos de 1024 px.
- **Desktop:** desde 1024 px.

## Seguridad

Las credenciales necesarias para acceder a la API de Gemini serán gestionadas mediante variables de entorno y utilizadas exclusivamente desde el backend.

El archivo `.env.example` documentará las variables necesarias sin incluir credenciales reales.

## Instalación y configuración

Pendiente de documentación.

## Pruebas automatizadas

Pendiente de implementación.

## Despliegue

Pendiente de implementación en Vercel.

## Capturas de pantalla

Se incorporarán durante el desarrollo de la interfaz.

## Estado del proyecto

**En desarrollo.**

- [x] Análisis de requisitos.
- [x] Planificación y diseño.
- [x] Inicialización y configuración del proyecto.
- [x] Desarrollo de la interfaz responsive.
- [ ] Implementación de la navegación SPA.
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
| Documentación | Generación de la primera versión del README.md. |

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
