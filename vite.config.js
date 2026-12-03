import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// En ligne sur GitHub Pages, l'app vit dans le sous-dossier /Dashboard-Training/.
// La variable BASE_PATH est fournie par le déploiement automatique (voir .github/workflows).
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate", // nouvelle version = mise à jour automatique
      includeAssets: [
        "favicon.ico",
        "apple-touch-icon-180x180.png",
        "icon.svg",
        "icons/*.svg",
        "template-program.csv",
      ],
      manifest: {
        name: "Dashboard Training",
        short_name: "Training",
        description:
          "Training planner, character-sheet style, with Nen-inspired stats.",
        lang: "en",
        theme_color: "#16130f",
        background_color: "#f1ebdd",
        display: "standalone",
        orientation: "portrait",
        start_url: base,
        scope: base,
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Les fichiers de l'app sont gardés en cache : elle s'ouvre même sans réseau.
        // Les appels à Google Sheets, eux, passent toujours par le réseau.
        globPatterns: ["**/*.{js,css,html,svg,png,ico,csv}"],
        // Sans ça, ouvrir le modèle .csv sur téléphone (où le téléchargement est souvent
        // remplacé par une ouverture de page) renvoyait la page d'accueil de l'app.
        navigateFallbackDenylist: [/\.csv$/],
      },
    }),
  ],
});
