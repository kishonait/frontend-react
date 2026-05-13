import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    env: {
      apiBase: "http://localhost:3000"      },

    setupNodeEvents() {
      return {}
    },

    experimentalModifyObstructiveThirdPartyCode: true,
  },
});