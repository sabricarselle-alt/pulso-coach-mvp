---
name: Gemini provider
description: PULSO Coach usa Gemini API con fallback demo para entornos académicos sin cuota o sin clave.
---

PULSO Coach debe usar Gemini como proveedor principal mediante `GEMINI_API_KEY`, con `gemini-2.5-flash` como modelo por defecto. Si falta la clave, el endpoint conserva la experiencia usando una recomendación demo determinista basada en el check-in.

**Why:** El entorno académico necesita una alternativa de free tier frente a una cuenta de OpenAI sin cuota, pero el producto debe seguir siendo usable para demostraciones.

**How to apply:** Ejecutar siempre el guardrail de riesgo antes de la rama demo o de la llamada a Gemini; no exponer la clave al navegador y mantener el formato estructurado de cinco campos.