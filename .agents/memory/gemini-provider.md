---
name: Gemini provider
description: Modelo activo, versión de API, restricciones de cuentas nuevas, healthcheck y errores de producción en PULSO Coach
---

## Modelo activo
`gemini-3.5-flash` — elegido por el usuario porque `gemini-2.5-flash` y `gemini-2.5-flash-lite` devuelven 404 "no longer available to new users" en generateContent para proyectos nuevos.

**Why:** El alias `gemini-2.5-flash` aparece en models.list y en el dashboard de cuotas de AI Studio, pero el endpoint generateContent lo bloquea para cuentas nuevas. `gemini-3.5-flash` y `gemini-flash-latest` funcionan correctamente.

**How to apply:** Antes de usar un modelo de Gemini, verificar con `curl v1beta/models/{modelo}:generateContent` que el endpoint de generación realmente responda. models.list no es suficiente garantía.

## SDK y versión de API
- Paquete: `@google/genai` v1.52.0
- Versión de API configurada: `httpOptions: { apiVersion: "v1" }` en la inicialización de `GoogleGenAI`
- El SDK usa `v1beta` por defecto; se sobreescribe en el constructor.

## Modo demo
Si falta `GEMINI_API_KEY`, el servidor responde con una recomendación local basada en el check-in (campo `demo: true`). El secreto está configurado tanto en desarrollo como en producción.

## Healthcheck de producción
- El path `/api/healthz` es el startup health check configurado en `artifact.toml`.
- La plataforma también hace healthcheck sobre el service path `/api` antes y durante el arranque.
- Se agregó `GET /` en el router de Express (que mapea a `GET /api` externamente) para que devuelva 200. Sin esta ruta, el healthchecker recibía 404 que reportaba como 500.
- Los errores `healthcheck /api returned status 500` durante arranque son una race condition normal (el healthchecker pregunta antes de que el proceso levante). Son esperados y no indican fallo real.

## Error 503 de Gemini
`gemini-3.5-flash` puede devolver 503 UNAVAILABLE por alta demanda temporal. Es transitorio. No hay retry automático implementado actualmente.
