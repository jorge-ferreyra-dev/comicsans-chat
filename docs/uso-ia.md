# Registro del uso de inteligencia artificial

## ComicSans Chat

**Autor:** Jorge Ferreyra  
**Herramienta utilizada:** ChatGPT (OpenAI).  
**Proyecto:** Desarrollo de una SPA para conversar con personajes ficticios mediante inteligencia artificial.

## 1. Introducción

Durante el desarrollo de este proyecto integrador utilicé inteligencia artificial como herramienta de acompañamiento, aprendizaje, planificación y revisión técnica.

El objetivo principal fue desarrollar autonomía como programador, comprender las decisiones técnicas y aplicar los conocimientos adquiridos durante la formación académica.

La IA fue utilizada principalmente como mentor de desarrollo web, mientras que la implementación del código quedó bajo mi responsabilidad.

## 2. Registro 01 — Prompt inicial y metodología de trabajo

### Objetivo

Establecer una metodología de trabajo que permitiera utilizar la inteligencia artificial como profesor y mentor, evitando la generación directa de soluciones completas.

### Prompt utilizado

> Quiero que actúes como profesor y mentor de desarrollo web durante la realización de mi próximo proyecto integrador, que consiste en desarrollar una SPA para conversar con un personaje ficticio mediante inteligencia artificial.
>
> Mis conocimientos actuales:
>
> - HTML5 semántico.
> - CSS moderno y diseño Mobile-First.
> - Flexbox y media queries.
> - Modelo de caja y unidades relativas.
> - Pseudoclases, transiciones y accesibilidad básica.
> - JavaScript y manipulación del DOM.
> - Node.js, desarrollo de APIs y fundamentos de backend.
> - Git y GitHub.
> - Fundamentos de testing.
>
> Metodología de trabajo:
>
> - No me entregues directamente el código ni la solución completa.
> - Quiero escribir el código por mi cuenta.
> - Explicame los conceptos antes de implementarlos.
> - Dividí el proyecto en etapas y cada etapa en pequeñas tareas.
> - Revisá mis implementaciones y explicame los errores.
> - Realizá preguntas de comprensión para validar mi aprendizaje.
> - No avances a la siguiente etapa hasta que hayamos completado la actual.
> - Introducí nuevos conceptos únicamente cuando sean necesarios.
>
> Objetivos iniciales:
>
> 1. Analizar detalladamente la consigna y los requisitos.
> 2. Elaborar una hoja de ruta del proyecto.
> 3. Definir la estructura y el diseño de la interfaz.
> 4. Construir una primera versión visual con enfoque Mobile-First.
> 5. Incorporar progresivamente la lógica y la integración con inteligencia artificial.
>
> Quiero respetar las tecnologías y los requisitos establecidos por el profesor, evitando agregar complejidad innecesaria.
>
> Mi objetivo no es solamente aprobar el proyecto, sino comprender cada decisión técnica y desarrollar autonomía como programador.
>
> A continuación, voy a compartirte la consigna completa. Primero analizala y luego organizaremos el desarrollo.

### Resumen de la respuesta obtenida

La IA aceptó desempeñar el rol de mentor y propuso un ciclo de trabajo basado en seis pasos:

1. Comprensión conceptual.
2. Planificación.
3. Implementación autónoma.
4. Revisión de código.
5. Validación del aprendizaje.
6. Cierre de etapa.

También propuso una hoja de ruta preliminar que posteriormente fue adaptada a los requisitos específicos de la consigna.

Los criterios establecidos fueron la simplicidad, la comprensión, la progresividad, las buenas prácticas, la autonomía y el cumplimiento académico.

### Aplicación durante el proyecto

Esta metodología permitió organizar el desarrollo en etapas y abordar progresivamente los requisitos de la aplicación.

La IA colaboró en el análisis de la consigna, la planificación, la elección del personaje, el diseño visual, la definición de componentes y la resolución de dudas técnicas.

Delegué algunas decisiones de diseño visual, como la selección de colores, la tipografía y la distribución de los componentes, manteniendo bajo mi responsabilidad la implementación del código.

### Evaluación crítica

La metodología resultó útil para organizar el proyecto y reforzar conocimientos previamente adquiridos.

Sin embargo, durante el desarrollo fue necesario ajustar el nivel de detalle de algunas explicaciones y evitar introducir conceptos que todavía no habían sido estudiados.

Esto permitió adaptar el acompañamiento de la IA a mis necesidades reales de aprendizaje.

### Evidencias

[Capturas del prompt inicial y respuesta de la IA](./capturas/prompt-inicial/)

## 3. Registro 02 — Revisión integral del HTML y CSS

**Fecha:** 15 de diciembre de 2026.

### Objetivo

Una vez finalizada la maquetación de las tres vistas de la aplicación, solicité una revisión técnica del código para identificar errores, problemas de accesibilidad y oportunidades de mejora.

### Prompt utilizado

> Actúa como un desarrollador Frontend Senior. Revisa mi código HTML y CSS y dame una devolución clara y accionable enfocada en:
>
> 1. **HTML semántico y accesibilidad** (uso correcto de etiquetas, formularios, `labels`, `alt`, etc.).
> 2. **CSS limpio y mantenible** (uso de variables en `:root`, repetición innecesaria de reglas, especificidad).
> 3. **Maquetación con Flexbox y Grid** (posibles desbordamientos o propiedades redundantes).
> 4. **Diseño responsive** (cómo se comportará en móviles).
>
> Muéstrame primero los errores o mejoras más importantes con ejemplos de código corregido, y al final dime qué cosas ya están bien hechas.
>
> Aquí tienes mi código:

Junto con este prompt proporcioné el contenido completo de los archivos `index.html`, `chat.html`, `about.html` y `styles.css`.

### Resumen de la respuesta obtenida

La IA realizó una revisión estática del código y destacó positivamente los siguientes aspectos:

- Uso de HTML semántico.
- Organización de los estilos mediante variables CSS.
- Aplicación del enfoque Mobile-First.
- Utilización de Flexbox y Grid.
- Reutilización de componentes.
- Organización mediante media queries.
- Diferenciación visual de los mensajes del chat.
- Estructura del formulario de envío.

También identificó oportunidades de mejora relacionadas con la accesibilidad, la mantenibilidad y la prevención de posibles problemas de maquetación.

### Mejoras evaluadas

| Mejora propuesta | Estado |
|---|---|
| Prevenir desbordamientos en mensajes extensos | Implementada |
| Personalizar el indicador de foco del teclado | Implementada |
| Mejorar el contraste del borde del input | Implementada |
| Agrupar los estilos comunes de los botones | Implementada |
| Evitar la compresión de los avatares | Implementada |
| Garantizar un tamaño mínimo del botón de envío | Pospuesta |
| Incorporar una alternativa de compatibilidad para `100dvh` | Pospuesta |

### Cambios implementados

**Prevención de desbordamientos**

Se incorporó la propiedad `overflow-wrap: anywhere` a los mensajes del chat para evitar que cadenas de texto extensas sin espacios provoquen desbordamientos horizontales.

**Accesibilidad mediante teclado**

Se utilizó la pseudoclase `:focus-visible` para proporcionar un indicador visual personalizado a los enlaces, botones y campos de entrada cuando reciben el foco mediante la navegación por teclado.

**Contraste del campo de entrada**

Se incorporó una variable CSS denominada `--color-border-input` con el valor `#64748B`, mejorando la identificación visual del campo de entrada sin modificar los bordes decorativos de otros componentes.

**Reutilización de estilos**

Se agruparon las propiedades comunes de los botones `.btn-chat` y `.btn-enviar`, conservando las propiedades particulares de cada componente.

**Dimensiones de los avatares**

Se incorporó `flex-shrink: 0` a los avatares de las vistas Chat y About para evitar que sus dimensiones se reduzcan dentro de contenedores Flexbox.

### Dificultades durante la implementación

Durante la agrupación de los estilos de los botones surgieron dificultades relacionadas con la organización del archivo CSS y la identificación de las propiedades comunes y particulares.

También se produjo un error al agrupar los selectores correspondientes a la pseudoclase `:hover`, provocando que uno de los botones recibiera permanentemente el color destinado a dicho estado.

Solicité una nueva revisión del archivo CSS completo. La IA identificó el error y proporcionó una corrección puntual.

Posteriormente realicé una comprobación visual de las tres vistas para verificar que la maquetación continuara funcionando correctamente.

### Evaluación crítica de las sugerencias

No todas las recomendaciones realizadas por la IA representaban errores que debían corregirse inmediatamente.

Algunas correspondían a optimizaciones preventivas o mejoras de mantenimiento que, si bien eran técnicamente válidas, podían incrementar el tiempo de desarrollo sin aportar un beneficio funcional inmediato.

Durante este proceso comprendí la importancia de evaluar cada sugerencia considerando el alcance del proyecto, su complejidad y los requisitos académicos.

Por este motivo, decidí priorizar la estabilidad de la aplicación y el avance hacia las funcionalidades obligatorias.

### Decisión técnica: organización del CSS

Durante la revisión surgió una consulta sobre la conveniencia de dividir el archivo CSS, que contenía aproximadamente 585 líneas, en diferentes archivos organizados por componentes o vistas.

La IA explicó que la modularización es una práctica habitual en proyectos de mayor tamaño, pero que no constituye una obligación para aplicaciones pequeñas.

Decidí mantener un único archivo `styles.css`, considerando que:

- La consigna no exige la modularización del CSS.
- El alcance de la aplicación es reducido.
- Los estilos se encuentran organizados mediante comentarios y secciones.
- Una reorganización completa podría generar errores innecesarios.
- La prioridad es implementar las funcionalidades obligatorias.

Esta decisión fue tomada después de evaluar las ventajas y desventajas de ambos enfoques.

### Verificación de los resultados

Realicé comprobaciones manuales en el navegador sobre las vistas Home, Chat y About utilizando diferentes tamaños de pantalla.

Verifiqué la distribución de los componentes, la navegación mediante teclado, los efectos visuales de los botones, el contraste del campo de entrada y la ausencia de desbordamientos horizontales.

Los resultados fueron satisfactorios y permitieron finalizar la etapa de maquetación.

La revisión realizada por la IA fue estática y no reemplazó las comprobaciones manuales efectuadas en el navegador. No se realizó una auditoría automatizada de accesibilidad en esta intervención.

### Registro en Git

Una vez finalizada y verificada la maquetación, registré los cambios mediante un commit independiente.

- **Commit:** `96ffd4e`
- **Mensaje:** `feat: implement responsive HTML and CSS layouts`
- **Rama:** `main`
- **Archivos registrados:** 6.
- **Sincronización con GitHub:** exitosa.

### Evidencias

[Capturas del prompt y respuesta de la revisión HTML y CSS](./capturas/revision-html-css/)

## 4. Reflexión sobre el uso de inteligencia artificial

El uso de inteligencia artificial permitió resolver dudas, comprender conceptos técnicos, organizar el desarrollo y detectar oportunidades de mejora.

Una de las principales enseñanzas obtenidas fue que las sugerencias generadas por la IA deben ser analizadas y verificadas antes de incorporarlas al proyecto.

No todas las recomendaciones son necesarias ni adecuadas para todos los contextos. El desarrollador debe conservar la responsabilidad sobre las decisiones técnicas, la implementación y la validación de los resultados.

La IA también colaboró en la redacción del README y del presente documento, utilizando como base las intervenciones realizadas durante el desarrollo.

## 5. Continuidad del registro

Este documento será actualizado durante las siguientes etapas del proyecto para incorporar nuevas intervenciones relacionadas con JavaScript, navegación SPA, integración con Gemini, testing y despliegue.

Se continuará utilizando la inteligencia artificial como herramienta de aprendizaje y asistencia, manteniendo una evaluación crítica de sus respuestas y priorizando la comprensión de las soluciones implementadas.