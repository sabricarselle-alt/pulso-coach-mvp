---
name: OpenAI fallback
description: Cuenta con integración administrada de OpenAI no disponible y uso del SDK oficial con secreto del proyecto.
---

Cuando la integración administrada de OpenAI no puede configurarse porque requiere una mejora de cuenta, el camino compatible es solicitar `OPENAI_API_KEY` mediante el flujo seguro de secretos y usar el SDK oficial únicamente en el servidor.

**Why:** La integración administrada puede detenerse antes de provisionar variables cuando la cuenta no tiene acceso habilitado; insistir en reintentos no resuelve el bloqueo.

**How to apply:** Comprobar primero la integración administrada; si la cuenta la rechaza, pedir el secreto mediante el flujo de secretos y mantener el key fuera del navegador y de los logs.