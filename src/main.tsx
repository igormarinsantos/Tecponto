import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./index.css";
import { captureAttribution } from "@/lib/attribution";
import { loadTagManager } from "@/lib/tracking";

captureAttribution();
loadTagManager();

createRoot(document.getElementById("root")!).render(<App />);
