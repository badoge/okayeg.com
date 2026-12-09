import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "okayegcom",
    compatibilityDate: "2026-12-07",
    workersDev: true,
    previewUrls: true,
    observability: {
      enabled: true,
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
