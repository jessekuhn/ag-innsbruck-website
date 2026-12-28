// @ts-check
import { defineConfig } from "astro/config";

try {
  process.loadEnvFile(".env");
} catch {
  // Ohne .env läuft die Website mit den Inhalten aus src/ (ohne Strapi).
}
const cms = process.env.STRAPI_URL ? new URL(process.env.STRAPI_URL) : undefined;

// Statische Seite: `npm run build` erzeugt den Ordner dist/, der 1:1 auf den Webserver kommt.
export default defineConfig({
  site: "https://ag-innsbruck.at",
  trailingSlash: "always",
  build: { format: "directory" },
  image: {
    remotePatterns: cms
      ? [{ protocol: cms.protocol.slice(0, -1), hostname: cms.hostname, port: cms.port, pathname: "/uploads/**" }]
      : [],
  },
});
