// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/main.css"; // your CSS file

// Importing this once globally registers the <spline-viewer> custom element
import { SplineViewer } from "@splinetool/viewer"; // you don't need to use SplineViewer variable [web:7][web:53]

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
