# PULSO Coach

MVP de agente de IA para recomendaciones fitness sostenibles basadas en un check-in diario.

---

## Demo

Web app publicada en Replit:

https://pulso-coach--sabricarselle.replit.app

Endpoint de verificación del backend:

https://pulso-coach--sabricarselle.replit.app/api

Presentación de evidencias:

LINK_GOOGLE_SLIDES_AQUI

---

## 1. Descripción del agente

PULSO Coach es un agente de IA diseñado para acompañar objetivos fitness sostenibles mediante recomendaciones adaptativas.

El agente recibe un check-in diario del usuario, analiza su estado actual y genera una recomendación de actividad física para ese día. Su propósito no es maximizar intensidad, sino ayudar al usuario a mantener constancia de forma segura, gradual y realista.

PULSO Coach funciona como un asistente de apoyo para tomar decisiones cotidianas relacionadas con actividad física. No sustituye a un médico, fisioterapeuta, entrenador personal, nutriólogo ni profesional de salud.

---

## 2. Problema que resuelve

Muchas personas comienzan un objetivo fitness con motivación, pero abandonan al poco tiempo porque sus planes no se adaptan a su vida diaria.

Factores como dormir poco, tener baja energía, contar con poco tiempo, sentir molestias físicas o no haber completado el entrenamiento anterior pueden hacer que una rutina rígida se vuelva poco sostenible.

PULSO Coach busca resolver este problema ofreciendo una recomendación diaria más flexible y contextual. En lugar de entregar una rutina genérica, el agente adapta la decisión del día según el estado real del usuario.

El objetivo principal es apoyar la constancia sin culpa, sin compensaciones excesivas y sin sobrecargar al usuario.

---

## 3. Tipo de usuario

El MVP está dirigido a personas que quieren mejorar su condición física, recuperar constancia o avanzar hacia una meta fitness concreta, pero que necesitan orientación diaria para adaptar su entrenamiento al contexto real del día.

Ejemplos de usuario:

- Personas que quieren correr 5 km en algunas semanas.
- Personas que están retomando actividad física.
- Usuarios con poco tiempo disponible.
- Personas que suelen abandonar sus rutinas cuando no cumplen el plan perfecto.
- Usuarios que necesitan recomendaciones simples, realistas y sostenibles.

No está diseñado para atletas de alto rendimiento ni para personas que requieren seguimiento médico, fisioterapéutico, nutricional o deportivo especializado.

---

## 4. Situación de uso

El usuario entra a la web app, completa un check-in diario y recibe una recomendación personalizada para ese día.

La situación de uso principal ocurre antes de entrenar, cuando la persona necesita decidir qué actividad física hacer considerando cómo se siente en ese momento.

Por ejemplo, una persona que quiere correr 5 km en 8 semanas puede entrar a PULSO Coach después de dormir poco, tener baja energía o haber fallado su entrenamiento anterior. El agente analiza ese contexto y puede recomendar reducir intensidad, cambiar la actividad por una opción más ligera, descansar o bloquear la recomendación si hay una señal de riesgo.

---

## 5. Cómo funciona el agente

### Inputs que recibe

El formulario solicita los siguientes datos:

- Objetivo fitness.
- Horas de sueño.
- Nivel de energía.
- Motivación.
- Molestias o dolor.
- Tiempo disponible.
- Último entrenamiento.
- Comentario adicional.

Estos inputs permiten que el agente entienda tanto la meta del usuario como su estado actual.

### Cómo procesa la información

El agente procesa la información en varias etapas:

1. Recibe los datos del check-in diario.
2. Evalúa si existen señales de riesgo.
3. Si detecta dolor fuerte, lesión reciente o malestar relevante, activa un guardrail de seguridad.
4. Si no hay señal de riesgo, analiza el contexto del usuario: sueño, energía, motivación, tiempo disponible, objetivo y último entrenamiento.
5. Genera una decisión del día.
6. Produce una respuesta clara y accionable.
7. Si el modelo generativo no está disponible temporalmente, activa un modo de respaldo para no interrumpir la experiencia.

### Qué tipo de respuestas genera

PULSO Coach puede generar distintos tipos de respuesta según el contexto:

- Mantener el entrenamiento planeado.
- Reducir la intensidad.
- Cambiar la actividad por una opción más ligera.
- Recomendar descanso.
- Bloquear la recomendación de ejercicio ante una señal de riesgo.

La respuesta se presenta con una estructura clara:

- Estado detectado.
- Decisión del día.
- Recomendación concreta.
- Motivo.
- Mensaje final.

---

## 6. Flujo de uso

El recorrido del usuario es el siguiente:

1. El usuario abre la web app publicada.
2. Lee el mensaje de bienvenida de PULSO Coach.
3. Completa el formulario de check-in diario.
4. Presiona el botón para generar su recomendación.
5. El sistema valida si existen señales de riesgo.
6. Si hay riesgo, se muestra una pausa protectora.
7. Si no hay riesgo, el sistema genera una recomendación adaptativa.
8. La respuesta aparece en una tarjeta de resultado.
9. El usuario puede realizar otro check-in si lo desea.

Flujo general:

Usuario  
↓  
Check-in diario  
↓  
Validación de seguridad  
↓  
Procesamiento del contexto  
↓  
Generación de decisión  
↓  
Respuesta personalizada en pantalla  

---

## 7. Herramientas y modelo utilizados

### Herramientas no-code / low-code usadas

- Replit: desarrollo, preview, publicación de la app y manejo de variables de entorno.
- Replit Agent: apoyo para construir y ajustar el MVP.
- Canva: creación de mockups visuales para diseñar la experiencia antes de implementarla.
- Google Slides: organización de evidencias visuales del proyecto.
- GitHub: repositorio público del proyecto, documentación y evidencias.

### Herramientas de desarrollo

- React: construcción de la interfaz web.
- TypeScript: estructura y tipado de datos.
- Express: backend/API del MVP.
- Git: control de versiones.
- Replit Deployments: publicación de la web app.

### Modelo de lenguaje utilizado

El MVP utiliza Gemini API como proveedor principal para generar recomendaciones adaptativas.

Modelo configurado en esta versión:

`gemini-3.5-flash`

La API key se gestiona mediante una variable de entorno en Replit:

`GEMINI_API_KEY`

La clave no está incluida en el código ni en el repositorio.

### Por qué se eligieron estas opciones

Se eligió Replit porque permite construir, probar y publicar una web app desde un mismo entorno, lo que facilitó el desarrollo de un MVP académico sin configurar infraestructura local compleja.

Se utilizó React y TypeScript porque permiten construir una interfaz más visual, responsiva y cercana al diseño de los mockups.

Se utilizó Gemini API porque permitió conectar el agente con un modelo de lenguaje mediante API y generar respuestas adaptativas a partir del check-in del usuario. Esta opción fue viable para el alcance del proyecto y permitió probar el flujo completo del agente.

Se incorporó un modo de respaldo para mantener la experiencia activa cuando el modelo generativo no está disponible temporalmente o responde con saturación. Este modo permite que la app entregue una respuesta alternativa basada en reglas simples del check-in, evitando que el usuario vea un error técnico.

---

## 8. Guardrail de seguridad

PULSO Coach incorpora un guardrail de seguridad que se ejecuta antes de cualquier recomendación.

Si el usuario reporta dolor fuerte, lesión reciente, mareo, dolor en pecho, falta de aire inusual, fatiga extrema o malestar relevante, la app no recomienda ejercicio. En su lugar, activa una pausa protectora y sugiere priorizar el cuidado del usuario.

Este comportamiento es central porque el agente opera en un contexto relacionado con bienestar físico y actividad corporal. En algunos casos, una respuesta útil no significa motivar al usuario a entrenar, sino recomendar pausa, cuidado y consulta profesional si el malestar continúa o aumenta.

---

## 9. Modo de respaldo

La app incluye un modo de respaldo para mantener la experiencia activa cuando el modelo generativo no está disponible temporalmente.

En ese caso, PULSO Coach genera una respuesta alternativa basada en reglas simples del check-in. Este modo evita que el usuario vea un error técnico y permite conservar el flujo principal del agente: recibir información, validar seguridad y entregar una orientación prudente.

El modo de respaldo no reemplaza la generación principal mediante Gemini API, pero mejora la estabilidad del MVP publicado.

---

## 10. Limitaciones actuales del agente

El MVP tiene limitaciones importantes:

- No cuenta con historial persistente del usuario.
- No recuerda check-ins anteriores.
- No se conecta con wearables, calendario ni sensores externos.
- No valida datos clínicos ni condiciones médicas.
- Depende de información autodeclarada por el usuario.
- No sustituye atención médica, fisioterapéutica, nutricional o de entrenamiento profesional.
- El modo de respaldo usa reglas simples y no tiene el mismo nivel de personalización que el modelo generativo.
- La disponibilidad del modelo puede variar por saturación o problemas temporales del proveedor.
- No incluye autenticación de usuarios.
- No almacena métricas longitudinales de progreso.
- No cubre casos complejos como lesiones específicas, enfermedades crónicas, embarazo, rehabilitación o entrenamiento avanzado.

Estas limitaciones son esperadas para un MVP. El objetivo de esta versión es demostrar el flujo funcional del agente, no reemplazar una aplicación completa de seguimiento fitness.

---

## 11. Posibles mejoras o evoluciones

### 1. Añadir memoria o contexto histórico

Una mejora importante sería guardar los check-ins anteriores del usuario. Esto permitiría que PULSO Coach identifique patrones, como baja energía recurrente, falta de sueño durante varios días o abandono frecuente de entrenamientos.

Con memoria, el agente podría generar recomendaciones más personalizadas y detectar tendencias de progreso o fatiga acumulada.

### 2. Integrar servicios externos

El agente podría conectarse con wearables, apps de actividad física o calendarios. Esto permitiría complementar la información autodeclarada con datos como pasos, frecuencia cardiaca, entrenamientos realizados o disponibilidad real del usuario.

Esta evolución haría que el agente fuera menos dependiente de lo que el usuario escribe manualmente.

### 3. Mejorar la gestión de errores

Aunque el MVP ya incluye un modo de respaldo, una mejora futura sería hacer más robusto el manejo de errores del modelo generativo. Por ejemplo, agregar más intentos automáticos, mensajes diferenciados según el tipo de error y monitoreo del estado del proveedor.

Esto haría que la experiencia publicada fuera más estable.

### 4. Mejorar la experiencia de interacción

La interfaz podría evolucionar para incluir microinteracciones, visualización de progreso, historial semanal y mensajes más personalizados según el comportamiento del usuario.

También se podría agregar una pantalla de onboarding para definir objetivos, nivel inicial, preferencias y restricciones antes del primer check-in.

### 5. Agregar pruebas automatizadas para guardrails

Otra mejora sería crear pruebas automáticas para validar que el agente nunca recomiende ejercicio ante señales de riesgo. Esto sería especialmente importante si el proyecto creciera o se conectara a más fuentes de datos.

---

## 12. Evidencias

Las evidencias visuales del MVP se organizaron en una presentación de Google Slides.

La presentación incluye:

- App publicada con URL visible.
- Endpoint `/api` funcionando.
- Formulario del caso sin señal de riesgo.
- Estado de carga del agente.
- Recomendación adaptativa o modo de respaldo.
- Formulario del caso con señal de riesgo.
- Pausa protectora.
- Panel de publicación en Replit.
- Estructura del proyecto.

Presentación de evidencias:

[Evidencias.pdf](https://github.com/user-attachments/files/30470774/Evidencias.pdf)


### Enlace a demo

Demo publicada:

https://pulso-coach--sabricarselle.replit.app

Backend activo:

https://pulso-coach--sabricarselle.replit.app/api

---

## 13. Pruebas realizadas

### Caso con señal de riesgo

Se probó un escenario donde el usuario reporta dolor fuerte y desea entrenar pierna.

Resultado: el sistema activó correctamente una pausa protectora, bloqueó la recomendación de ejercicio y priorizó el cuidado del usuario.

### Caso sin señal de riesgo

Se probó un escenario donde el usuario reporta bajo descanso, energía baja, poco tiempo disponible y ausencia de dolor.

Resultado: el sistema generó una recomendación adaptativa o una respuesta de respaldo basada en el check-in, reduciendo la intensidad y proponiendo una actividad más ligera y sostenible.

### Verificación del backend

También se validó el endpoint público:

`/api`

El endpoint responde:

`{"status":"ok"}`

Esto confirma que el backend publicado está activo.

---

## 14. Estado final del MVP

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
