# PULSO Coach

PULSO Coach es un MVP de check-in diario para ajustar la actividad física de forma segura, realista y sostenible.

## Proveedor de IA

El MVP usa Gemini API como proveedor principal porque `gemini-2.5-flash` está disponible en el free tier de Gemini, una opción adecuada para un entorno académico.

Configura la variable segura:

```bash
GEMINI_API_KEY=tu_clave
```

El servidor usa `gemini-2.5-flash` por defecto. Puedes cambiarlo con `GEMINI_MODEL`.

Si `GEMINI_API_KEY` no existe, la aplicación funciona en modo demo con una respuesta simulada basada en el check-in. El guardrail de seguridad se mantiene activo y se ejecuta antes de cualquier llamada a Gemini.

## Ejecución

Este workspace ejecuta la aplicación web con:

```bash
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/pulso-coach run dev
```

La interfaz conserva el formato:

- Estado detectado
- Decisión del día
- Recomendación concreta
- Motivo
- Mensaje final

## Seguridad

PULSO Coach no sustituye a un médico, entrenador, nutriólogo ni profesional de salud. Si el usuario reporta dolor fuerte, lesión reciente, mareo, dolor en pecho, falta de aire, fatiga extrema o malestar importante, la app bloquea cualquier recomendación de ejercicio.

`requirements.txt` incluye `google-genai` para conservar compatibilidad con el flujo académico original basado en Gemini. La aplicación web usa el SDK oficial equivalente para Node.js.