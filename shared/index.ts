/**
 * Shared Module Barrel Export
 * Central export point for all shared functionality
 */

// Components
export * from "./components";

// Hooks
export { useAuth } from "./hooks/useAuth";

// API
export { apiClient, ApiClient } from "./api/client";

// Types
export * from "./types";

// AI Services
export { WhisperService } from "./lib/ai/whisperService";
export type { WhisperConfig, WhisperResult } from "./lib/ai/whisperService";
export {
  normalizePhraseToEnglish,
  normalizeSymptomsToEnglish,
} from "./lib/ai/symptomNormalization";
export type { SupportedLanguage } from "./lib/ai/symptomNormalization";

