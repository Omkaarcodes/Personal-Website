import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
if (import.meta.env.PROD) import("./firebase");import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);