import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/manrope";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
