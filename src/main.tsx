import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./i18n";
import { validateEmailJSConfig } from "./lib/validateEnv";

// Validate EmailJS configuration in development
if (import.meta.env.DEV) {
  validateEmailJSConfig();
}

createRoot(document.getElementById("root")!).render(<App />);
