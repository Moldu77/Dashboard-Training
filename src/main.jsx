import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App.jsx";
import "./styles.css";

// Service worker : met l'app en cache pour qu'elle s'ouvre même hors ligne,
// et la met à jour automatiquement quand une nouvelle version est publiée.
registerSW({ immediate: true });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
