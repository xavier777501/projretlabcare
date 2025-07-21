import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // ton fichier Tailwind CSS

import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 700, // durée de l'animation en ms
  easing: "ease-in-out",
  once: true,    // animation une seule fois au scroll
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
