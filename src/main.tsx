import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Game } from "./components/Game";
import "./styles.css";

// Initialize theme from localStorage or system preference
const initTheme = () => {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add("dark");
  }
};

initTheme();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Game />
  </StrictMode>,
);
