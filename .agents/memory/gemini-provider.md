---
name: Gemini provider
description: Modelo activo, versión de API y restricciones de cuentas nuevas en PULSO Coach
---

## Modelo activo
`gemini-3.5-flash` — cambiado desde `gemini-2.5-flash` porque Google bloquea ese alias en generateContent para proyectos creados después de cierta fecha, aunque aparezca en models.list y en el dashboard de cuotas de AI Studio.

**Why:** El alias `gemini-2.5-flash` devuelve 404 "no longer available to new users" en el endpoint generateContent (tanto v1 como v1beta), pero sí aparece en models.list. No es un bug del SDK ni de la clave — es una restricción de routing en la API de Google. `gemini-3.5-flash` funciona correctamente.

**How to apply:** Si en el futuro se quiere cambiar el modelo, verificar primero con curl directo a `v1beta/models/{modelo}:generateContent` antes de asumir que un modelo de models.list es callable.

## SDK y versión de API
- SDK: `@google/genai` (paquete `@google/genai`)
- Versión de API configurada: `v1` (httpOptions: { apiVersion: "v1" })
- El SDK usa `v1beta` por defecto; se sobreescribe en la inicialización de `GoogleGenAI`

## Modo demo
Si falta `GEMINI_API_KEY`, el servidor responde con una recomendación local basada en el check-in (campo `demo: true`).
