export interface ProviderProfile {
  id: string;
  provider: "openai" | "gemini";
  model: string;
  displayName: string;

  maxInputTokens: number;
  maxOutputTokens: number;
  supportsVision: boolean;

  inputPricePerMToken: number;
  outputPricePerMToken: number;

  defaultTimeoutMs: number;

  isActive: boolean;
}

export const DEFAULT_PROVIDERS: ProviderProfile[] = [
  {
    id: "openai-gpt4o",
    provider: "openai",
    model: "gpt-4o",
    displayName: "GPT-4o",
    maxInputTokens: 128000,
    maxOutputTokens: 16384,
    supportsVision: true,
    inputPricePerMToken: 2.5,
    outputPricePerMToken: 10,
    defaultTimeoutMs: 60000,
    isActive: true,
  },
  {
    id: "openai-gpt4o-mini",
    provider: "openai",
    model: "gpt-4o-mini",
    displayName: "GPT-4o Mini",
    maxInputTokens: 128000,
    maxOutputTokens: 16384,
    supportsVision: true,
    inputPricePerMToken: 0.15,
    outputPricePerMToken: 0.6,
    defaultTimeoutMs: 30000,
    isActive: true,
  },
  {
    id: "gemini-2-flash",
    provider: "gemini",
    model: "gemini-2.0-flash",
    displayName: "Gemini 2.0 Flash",
    maxInputTokens: 1048576,
    maxOutputTokens: 8192,
    supportsVision: true,
    inputPricePerMToken: 0.075,
    outputPricePerMToken: 0.3,
    defaultTimeoutMs: 30000,
    isActive: true,
  },
  {
    id: "gemini-2-pro",
    provider: "gemini",
    model: "gemini-2.5-pro",
    displayName: "Gemini 2.5 Pro",
    maxInputTokens: 1048576,
    maxOutputTokens: 65536,
    supportsVision: true,
    inputPricePerMToken: 1.25,
    outputPricePerMToken: 10,
    defaultTimeoutMs: 120000,
    isActive: true,
  },
];
