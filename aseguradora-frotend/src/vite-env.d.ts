/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base del backend (sin barra final), ej. http://localhost:5000/api */
  readonly VITE_API_BASE_URL: string
  /** Tiempo máximo de espera para fetch en ms */
  readonly VITE_API_TIMEOUT_MS: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
