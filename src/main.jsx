import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/vazirmatn";
import "bootstrap-icons/font/bootstrap-icons.css";
import App from "./app.jsx";
import "./css/app.css";
import "./css/style.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
