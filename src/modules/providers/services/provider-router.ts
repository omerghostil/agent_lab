import { DEFAULT_PROVIDERS, type ProviderProfile } from "../models/provider-profile";

export interface InferenceRequest {
  provider: "openai" | "gemini";
  model: string;
  apiKey: string;
  systemPrompt: string;
  userMessage: string;
  imageBase64?: string;
  imageMimeType?: string;
  temperature: number;
  maxOutputTokens: number;
  timeoutMs: number;
}

export interface InferenceResponse {
  content: string;
  inputTokens: number;
  outputTokens: number;
  latencyMs: number;
  model: string;
  provider: string;
  costUsd: number;
  error?: string;
}

function getProviderProfile(provider: string, model: string): ProviderProfile | undefined {
  return DEFAULT_PROVIDERS.find((p) => p.provider === provider && p.model === model);
}

function calculateCost(
  profile: ProviderProfile,
  inputTokens: number,
  outputTokens: number
): number {
  const inputCost = (inputTokens / 1_000_000) * profile.inputPricePerMToken;
  const outputCost = (outputTokens / 1_000_000) * profile.outputPricePerMToken;
  return Math.round((inputCost + outputCost) * 1_000_000) / 1_000_000;
}

async function callOpenAI(request: InferenceRequest): Promise<InferenceResponse> {
  const startTime = Date.now();
  const messages: Array<Record<string, unknown>> = [
    { role: "system", content: request.systemPrompt },
  ];

  if (request.imageBase64) {
    messages.push({
      role: "user",
      content: [
        { type: "text", text: request.userMessage },
        {
          type: "image_url",
          image_url: {
            url: `data:${request.imageMimeType || "image/jpeg"};base64,${request.imageBase64}`,
          },
        },
      ],
    });
  } else {
    messages.push({ role: "user", content: request.userMessage });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), request.timeoutMs);

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${request.apiKey}`,
      },
      body: JSON.stringify({
        model: request.model,
        messages,
        temperature: request.temperature,
        max_tokens: request.maxOutputTokens,
      }),
      signal: controller.signal,
    });

    const data = await response.json();
    const latencyMs = Date.now() - startTime;

    if (!response.ok) {
      return {
        content: "",
        inputTokens: 0,
        outputTokens: 0,
        latencyMs,
        model: request.model,
        provider: "openai",
        costUsd: 0,
        error: data.error?.message || `HTTP ${response.status}`,
      };
    }

    const inputTokens = data.usage?.prompt_tokens || 0;
    const outputTokens = data.usage?.completion_tokens || 0;
    const profile = getProviderProfile("openai", request.model);
    const costUsd = profile ? calculateCost(profile, inputTokens, outputTokens) : 0;

    return {
      content: data.choices?.[0]?.message?.content || "",
      inputTokens,
      outputTokens,
      latencyMs,
      model: request.model,
      provider: "openai",
      costUsd,
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function callGemini(request: InferenceRequest): Promise<InferenceResponse> {
  const startTime = Date.now();

  const parts: Array<Record<string, unknown>> = [];

  if (request.imageBase64) {
    parts.push({
      inlineData: {
        mimeType: request.imageMimeType || "image/jpeg",
        data: request.imageBase64,
      },
    });
  }

  parts.push({ text: request.userMessage });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), request.timeoutMs);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${request.model}:generateContent?key=${request.apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: request.systemPrompt }] },
        contents: [{ parts }],
        generationConfig: {
          temperature: request.temperature,
          maxOutputTokens: request.maxOutputTokens,
        },
      }),
      signal: controller.signal,
    });

    const data = await response.json();
    const latencyMs = Date.now() - startTime;

    if (!response.ok) {
      return {
        content: "",
        inputTokens: 0,
        outputTokens: 0,
        latencyMs,
        model: request.model,
        provider: "gemini",
        costUsd: 0,
        error: data.error?.message || `HTTP ${response.status}`,
      };
    }

    const inputTokens = data.usageMetadata?.promptTokenCount || 0;
    const outputTokens = data.usageMetadata?.candidatesTokenCount || 0;
    const profile = getProviderProfile("gemini", request.model);
    const costUsd = profile ? calculateCost(profile, inputTokens, outputTokens) : 0;

    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    return {
      content,
      inputTokens,
      outputTokens,
      latencyMs,
      model: request.model,
      provider: "gemini",
      costUsd,
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function runInference(request: InferenceRequest): Promise<InferenceResponse> {
  if (request.provider === "openai") {
    return callOpenAI(request);
  }
  if (request.provider === "gemini") {
    return callGemini(request);
  }
  return {
    content: "",
    inputTokens: 0,
    outputTokens: 0,
    latencyMs: 0,
    model: request.model,
    provider: request.provider,
    costUsd: 0,
    error: `ספק לא נתמך: ${request.provider}`,
  };
}
