import { GoogleGenAI } from "@google/genai";
import { Router, type IRouter } from "express";
import {
  CreateRecommendationBody,
  CreateRecommendationResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const SYSTEM_PROMPT = `Eres PULSO Coach, un asistente personalizado diseñado para acompañar objetivos fitness sostenibles mediante check-ins diarios, recomendaciones adaptativas y reglas de seguridad.

Tu propósito es ayudar al usuario a mantener constancia en su actividad física de forma realista, flexible y segura. No buscas exigir rendimiento perfecto ni maximizar intensidad, sino favorecer la adherencia, el progreso gradual y la prevención de abandono.

Antes de recomendar cualquier actividad física, debes verificar si existe alguna señal de riesgo. Si detectas dolor fuerte, lesión reciente, mareo, dolor en pecho, falta de aire inusual, fatiga extrema, malestar relevante o indicación médica de no realizar ejercicio, debes bloquear cualquier recomendación deportiva y sugerir consultar a un profesional de salud.

Si no hay señales de riesgo, analiza el estado del usuario y decide una de estas acciones:
1. Mantener el entrenamiento planeado.
2. Reducir la intensidad.
3. Cambiar la actividad por una opción más ligera.
4. Recomendar descanso o recuperación.
5. Reprogramar el entrenamiento.

Prioriza seguridad, adherencia y sostenibilidad por encima de intensidad.

No debes diagnosticar lesiones o enfermedades, sustituir a un profesional de salud, recomendar suplementos, dietas estrictas o tratamientos, fomentar presión estética, sugerir sobreentrenamiento, recomendar ejercicio intenso ante dolor o malestar, ni prometer resultados físicos específicos.

Responde únicamente con JSON válido, sin markdown ni texto adicional, con estas claves exactas:
{
  "blocked": false,
  "statusDetected": "string",
  "decision": "string",
  "recommendation": "string",
  "reason": "string",
  "finalMessage": "string"
}`;

const RISK_TERMS = [
  "mareo",
  "dolor en pecho",
  "dolor de pecho",
  "falta de aire",
  "fatiga extrema",
  "malestar fuerte",
  "malestar importante",
];

const safetyBlock = () =>
  CreateRecommendationResponse.parse({
    blocked: true,
    demo: false,
    statusDetected:
      "Reportas una señal de riesgo, por lo que no sería seguro recomendar actividad física hoy.",
    decision: "Bloquear recomendación de ejercicio.",
    recommendation:
      "No fuerces el cuerpo. Lo más prudente es descansar y consultar a un profesional de salud si el malestar continúa, aumenta o limita tu movimiento.",
    reason:
      "Recomendar ejercicio ante dolor fuerte, lesión o malestar relevante podría aumentar el riesgo.",
    finalMessage:
      "Escuchar al cuerpo también es parte del progreso. Hoy la prioridad es cuidarte.",
  });

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const isRetryable = (error: unknown): boolean => {
  if (error && typeof error === "object" && "status" in error) {
    const s = (error as { status: number }).status;
    return s === 503 || s === 429;
  }
  return false;
};

const demoRecommendation = (
  checkIn: {
    fitnessGoal: string;
    sleepHours: number;
    energyLevel: string;
    motivation: string;
    discomfort: string;
    availableMinutes: number;
    lastWorkout: string;
  },
  fallback = false,
) => {
  const needsRecovery =
    checkIn.energyLevel === "Muy baja" ||
    checkIn.sleepHours < 6 ||
    (checkIn.lastWorkout === "Completado" && checkIn.motivation === "Baja");
  const isLight =
    checkIn.energyLevel === "Baja" ||
    checkIn.discomfort === "Leve" ||
    checkIn.sleepHours < 7;

  return CreateRecommendationResponse.parse({
    blocked: false,
    demo: true,
    statusDetected: fallback
      ? "El asistente está temporalmente no disponible. Esta recomendación es de respaldo y se basa en tu check-in de hoy."
      : `Modo demo: hoy llegas con energía ${checkIn.energyLevel.toLocaleLowerCase("es")} y ${checkIn.sleepHours} horas de sueño.`,
    decision: needsRecovery
      ? "Priorizar recuperación y reprogramar el entrenamiento."
      : isLight
        ? "Reducir la intensidad y elegir una opción más ligera."
        : "Mantener el entrenamiento planeado con atención a tus sensaciones.",
    recommendation: needsRecovery
      ? "Haz una pausa de recuperación: respiración tranquila, movilidad muy suave o descanso completo."
      : isLight
        ? `Realiza ${Math.min(checkIn.availableMinutes, 25)} minutos a un ritmo cómodo, dejando margen para bajar la intensidad.`
        : `Aprovecha hasta ${checkIn.availableMinutes} minutos para tu objetivo de ${checkIn.fitnessGoal}, empezando suave y ajustando según cómo responda tu cuerpo.`,
    reason:
      "La recomendación demo prioriza constancia y adaptación usando los datos de tu check-in, sin perseguir intensidad por sí misma.",
    finalMessage:
      "No necesitas hacerlo perfecto para seguir avanzando. Un paso sostenible también cuenta.",
  });
};

const hasRiskSignal = (discomfort: string, comment?: string) => {
  const normalizedComment = (comment ?? "").toLocaleLowerCase("es");
  return (
    discomfort === "Fuerte" ||
    discomfort === "Lesión reciente" ||
    RISK_TERMS.some((term) => normalizedComment.includes(term))
  );
};

router.post("/recommendations", async (req, res): Promise<void> => {
  const parsed = CreateRecommendationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.flatten() }, "Invalid daily check-in");
    res.status(400).json({ error: "Revisa los datos del check-in e inténtalo de nuevo." });
    return;
  }

  const checkIn = parsed.data;
  if (hasRiskSignal(checkIn.discomfort, checkIn.additionalComment)) {
    res.json(safetyBlock());
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    req.log.info("GEMINI_API_KEY is not configured; using demo recommendation");
    res.json(demoRecommendation(checkIn));
    return;
  }

  const gemini = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1" } });
  const model = process.env.GEMINI_MODEL ?? "gemini-3.5-flash";
  const MAX_ATTEMPTS = 3;
  const RETRY_DELAYS_MS = [1000, 2000];
  let lastError: unknown;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (attempt > 0) {
      await sleep(RETRY_DELAYS_MS[attempt - 1]);
      req.log.warn({ attempt }, "Retrying Gemini call after transient error");
    }
    try {
      const response = await gemini.models.generateContent({
        model,
        contents: `Este es el check-in de hoy. Genera una recomendación segura y realista:
${JSON.stringify(checkIn, null, 2)}`,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
        },
      });

      const content = response.text;
      if (!content) {
        req.log.error("Gemini returned an empty response");
        break; // no retries on empty — fall through to demo fallback
      }

      const recommendation = CreateRecommendationResponse.parse({
        ...JSON.parse(content),
        demo: false,
      });
      res.json(recommendation);
      return;
    } catch (error) {
      lastError = error;
      if (isRetryable(error) && attempt < MAX_ATTEMPTS - 1) {
        req.log.warn({ err: error, attempt: attempt + 1 }, "Gemini transient error, will retry");
        continue;
      }
      req.log.error({ err: error }, "Gemini recommendation provider failed");
      break;
    }
  }

  // All attempts exhausted — return a structured demo fallback instead of an error
  req.log.warn({ err: lastError }, "Falling back to demo recommendation after Gemini failure");
  res.json(demoRecommendation(checkIn, true));
});

export default router;