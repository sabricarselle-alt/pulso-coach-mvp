# PULSO Coach

PULSO Coach es un MVP de agente de IA diseñado para acompañar objetivos fitness sostenibles mediante recomendaciones adaptativas basadas en un check-in diario.

El proyecto busca demostrar cómo un agente puede recibir información contextual del usuario, aplicar criterios de seguridad y entregar una respuesta personalizada dentro de una experiencia web simple, clara y centrada en el bienestar.

## Link de la app publicada

App publicada en Replit:

https://pulso-coach--sabricarselle.replit.app

Endpoint de verificación del backend:

https://pulso-coach--sabricarselle.replit.app/api

## Problema que resuelve

Muchas personas comienzan un objetivo fitness con motivación, pero abandonan al poco tiempo porque sus planes no se adaptan a su vida diaria. Factores como dormir poco, tener baja energía, contar con poco tiempo, sentir molestias físicas o no haber completado el entrenamiento anterior pueden hacer que una rutina rígida se vuelva poco realista.

PULSO Coach busca resolver este problema ofreciendo una recomendación diaria más flexible, segura y sostenible. El objetivo no es maximizar intensidad, sino ayudar al usuario a mantener constancia sin culpa y sin sobrecargar el cuerpo.

## Usuario objetivo

El MVP está dirigido a personas que quieren mejorar su condición física, recuperar constancia o avanzar hacia una meta concreta de actividad física, pero necesitan orientación diaria para adaptar su entrenamiento al contexto real del día.

Ejemplos de usuario:

- Personas que quieren correr 5 km en algunas semanas.
- Personas que están retomando actividad física.
- Usuarios con poco tiempo disponible.
- Personas que suelen abandonar sus rutinas cuando no cumplen el plan perfecto.
- Usuarios que necesitan recomendaciones simples, realistas y sostenibles.

No está diseñado para atletas de alto rendimiento ni para personas que requieren seguimiento médico, fisioterapéutico, nutricional o deportivo especializado.

## Situación de uso

El usuario entra a la web app, completa un check-in diario y recibe una recomendación personalizada para ese día.

El agente considera variables como sueño, energía, motivación, molestias físicas, tiempo disponible, último entrenamiento y comentario adicional. A partir de esos datos, decide si conviene mantener el entrenamiento, reducir intensidad, cambiar la actividad por algo más ligero, recomendar descanso o bloquear la recomendación por seguridad.

## Cómo funciona

### Inputs del usuario

El formulario solicita:

- Objetivo fitness.
- Horas de sueño.
- Nivel de energía.
- Motivación.
- Molestias o dolor.
- Tiempo disponible.
- Último entrenamiento.
- Comentario adicional.

### Procesamiento

El flujo del agente sigue esta lógica:

1. El usuario completa el check-in diario.
2. La interfaz captura los datos.
3. El backend valida señales de seguridad.
4. Si existe una señal de riesgo, el sistema bloquea la recomendación de ejercicio.
5. Si no hay señal de riesgo, el sistema genera una recomendación adaptativa mediante Gemini API.
6. Si el modelo no está disponible temporalmente, se activa un modo de respaldo.
7. La respuesta se muestra en pantalla con una estructura clara.

### Tipo de respuesta

La respuesta del agente se organiza en:

- Estado detectado.
- Decisión del día.
- Recomendación concreta.
- Motivo.
- Mensaje final.

## Guardrail de seguridad

PULSO Coach incorpora un guardrail de seguridad que se ejecuta antes de cualquier recomendación.

Si el usuario reporta dolor fuerte, lesión reciente, mareo, dolor en pecho, falta de aire inusual, fatiga extrema o malestar importante, la app no recomienda ejercicio. En su lugar, activa una pausa protectora y sugiere priorizar el cuidado del usuario.

Este comportamiento es central para el proyecto porque el agente opera dentro de un contexto relacionado con salud física y actividad corporal. PULSO Coach no sustituye a un médico, fisioterapeuta, entrenador personal, nutriólogo ni profesional de salud.

## Modelo de lenguaje y proveedor de IA

El MVP utiliza Gemini API como proveedor principal para generar recomendaciones adaptativas.

Durante la implementación se evaluó inicialmente el uso de OpenAI API, pero para efectos del MVP académico se utilizó Gemini API por disponibilidad, viabilidad de prueba e integración dentro del entorno de desarrollo.

El modelo activo configurado para esta versión es:

`gemini-3.5-flash`

La API key se gestiona mediante variables de entorno en Replit:

`GEMINI_API_KEY`

La clave no está incluida en el código ni en el repositorio.

## Modo de respaldo

La app incluye un modo de respaldo para mantener la experiencia activa cuando el modelo generativo no está disponible temporalmente o responde con saturación.

En ese caso, PULSO Coach genera una respuesta alternativa basada en reglas simples del check-in. Este modo evita que el usuario vea un error técnico y permite conservar el flujo principal del agente: recibir información, validar seguridad y entregar una orientación prudente.

El modo de respaldo no reemplaza la generación principal mediante Gemini API, pero mejora la estabilidad del MVP publicado.

## Herramientas utilizadas

- Replit: desarrollo, preview y publicación de la web app.
- React: construcción de la interfaz.
- TypeScript: estructura y tipado de datos.
- Express: backend/API del MVP.
- Gemini API: generación de recomendaciones adaptativas.
- GitHub: repositorio del proyecto.
- Canva: diseño de mockups visuales y apoyo para documentación.

## Arquitectura general

Usuario  
↓  
Formulario de check-in diario  
↓  
Validación de seguridad  
↓  
Guardrail de riesgo  
↓  
Generación de recomendación con Gemini API  
↓  
Modo de respaldo si el modelo no está disponible  
↓  
Respuesta personalizada en pantalla  

## Pruebas realizadas

### Caso con señal de riesgo

Se probó un escenario donde el usuario reporta dolor fuerte y desea entrenar pierna.

Resultado: el sistema activó correctamente una pausa protectora, bloqueó la recomendación de ejercicio y priorizó el cuidado del usuario.

### Caso sin señal de riesgo

Se probó un escenario donde el usuario reporta bajo descanso, energía baja, poco tiempo disponible y ausencia de dolor.

Resultado: el sistema generó una recomendación adaptativa, reduciendo la intensidad y proponiendo una actividad más ligera y sostenible.

### Verificación del backend

También se validó el endpoint público:

`/api`

El endpoint responde:

`{"status":"ok"}`

Esto confirma que el backend publicado está activo.

## Evidencias visuales

Las capturas del proyecto documentan:

- App publicada con URL visible.
- Endpoint `/api` funcionando.
- Formulario del caso sin riesgo.
- Estado de carga del agente.
- Recomendación adaptativa.
- Formulario del caso con riesgo.
- Pausa protectora.
- Panel de publicación en Replit.
- Estructura del proyecto.

## Limitaciones actuales

- El MVP no cuenta con historial persistente del usuario.
- No se conecta con wearables, calendario ni sensores externos.
- El sistema depende de información autodeclarada por el usuario.
- El modo de respaldo usa reglas simples y no sustituye la generación completa del modelo.
- No incluye autenticación de usuarios.
- No almacena métricas longitudinales de progreso.
- No sustituye atención médica, fisioterapéutica, nutricional o de entrenamiento profesional.

## Mejoras futuras

- Agregar historial de check-ins.
- Implementar memoria de progreso semanal.
- Generar reportes de avance.
- Conectar con wearables o apps de actividad física.
- Agregar calendario de entrenamiento.
- Mejorar el sistema de fallback con reglas más detalladas.
- Añadir pruebas automatizadas para los guardrails.
- Incorporar dashboard de hábitos y consistencia.
- Permitir personalización del tono del agente.
- Agregar autenticación y manejo de privacidad.

## Aprendizajes del proyecto

La construcción de PULSO Coach permitió comprobar que diseñar un agente de IA no consiste únicamente en escribir un buen prompt. Para que el agente funcione dentro de una experiencia real, es necesario integrar interfaz, backend, reglas de seguridad, proveedor de modelo de lenguaje, manejo de errores y documentación.

Uno de los aprendizajes más importantes fue separar la seguridad de la generación conversacional. El guardrail debe operar antes de llamar al modelo, ya que su función es evitar recomendaciones potencialmente riesgosas.

También fue importante incorporar un modo de respaldo. Esto permitió que la app publicada no dependiera completamente de la disponibilidad temporal del modelo generativo y pudiera mantener una experiencia funcional para el usuario.

## Estado final del MVP

El MVP cuenta con:

- Web app publicada.
- Repositorio público en GitHub.
- Formulario funcional de check-in.
- Guardrail de seguridad.
- Recomendación adaptativa mediante Gemini API.
- Modo de respaldo.
- Evidencia visual de pruebas.
- Documentación del proceso.

Con esto, PULSO Coach cumple el objetivo de demostrar una experiencia funcional de agente de IA orientado a objetivos fitness sostenibles.
