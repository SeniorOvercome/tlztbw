// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SERIS_GATEWAY_URL?: string;
  readonly VITE_SERIS_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
