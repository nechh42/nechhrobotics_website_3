import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { hizOlc } from "./lib/hizOlcum";
import "./index.css";

const kok = document.getElementById("root")!;
// Önceden üretilmiş HTML varsa üzerine bağlan; sayfa kodu inene kadar içerik görünür kalır.
if (kok.hasChildNodes()) hydrateRoot(kok, <App />);
else createRoot(kok).render(<App />);
hizOlc();
