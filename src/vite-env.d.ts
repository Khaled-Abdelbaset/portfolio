/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_FORM_PROVIDER?: "vercel" | "netlify";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
