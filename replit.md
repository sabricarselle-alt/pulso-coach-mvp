# PULSO Coach

PULSO Coach es un check-in diario de wellness que ajusta el movimiento a la energía real de cada persona, priorizando seguridad, constancia y sostenibilidad.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/pulso-coach` — aplicación web React/Vite y experiencia principal de check-in.
- `artifacts/api-server/src/routes/recommendations.ts` — guardrail de seguridad y generación de recomendaciones.
- `lib/api-spec/openapi.yaml` — contrato fuente del endpoint de recomendaciones.
- `lib/api-client-react/src/generated` — hooks y tipos generados desde el contrato.

## Architecture decisions

- El guardrail se ejecuta en el servidor antes de cualquier llamada a Gemini.
- Las recomendaciones se devuelven en un formato estructurado para separar estado, decisión, acción, motivo y mensaje final.
- La interfaz usa el hook generado desde OpenAPI para mantener el contrato cliente-servidor tipado.

## Product

- El usuario completa un check-in de objetivo, sueño, energía, motivación, molestias, tiempo disponible, último entrenamiento y contexto adicional.
- Las señales de riesgo bloquean la recomendación deportiva y priorizan descanso y consulta profesional.
- Los check-ins sin señales de riesgo se envían a Gemini mediante `GEMINI_MODEL`, con `gemini-2.5-flash` como valor predeterminado.
- Si no existe `GEMINI_API_KEY`, el servidor usa una recomendación demo basada en los datos del check-in.

## User preferences

- La experiencia debe sentirse clara, moderna y wellness-tech, con fondo claro, teal/verde suave, tarjetas redondeadas y mensajes directos.

## Gotchas

- Después de cambiar `lib/api-spec/openapi.yaml`, ejecutar `pnpm --filter @workspace/api-spec run codegen`.
- `GEMINI_API_KEY` se usa únicamente en el servidor; nunca debe exponerse al frontend.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
