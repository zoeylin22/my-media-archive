import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PersonToast from "./components/PersonToast.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <PersonToast />
  </StrictMode>,
);
