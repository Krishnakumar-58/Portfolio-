import React, { useEffect, useMemo, useState } from "react";
import ReactDOM from "react-dom/client";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App.jsx";
import "./index.css";
import "hover.css/css/hover-min.css";

const STORAGE_KEY = "theme";

const getInitialMode = () => {
  const current = document.documentElement.dataset.theme;
  if (current === "dark" || current === "light") return current;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const buildTheme = (mode) => {
  const dark = mode === "dark";
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? "#e07a5a" : "#d56b4b", contrastText: "#fffaf6" },
      background: dark
        ? { default: "#181a17", paper: "#181a17" }
        : { default: "#f3f1ec", paper: "#f3f1ec" },
      text: dark
        ? { primary: "#ecebe5", secondary: "#a3a69c" }
        : { primary: "#252922", secondary: "#72766d" },
    },
    typography: {
      fontFamily: '"DM Sans", sans-serif',
      button: { textTransform: "none", fontWeight: 700 },
    },
    shape: { borderRadius: 14 },
  });
};

function Root() {
  const [mode, setMode] = useState(getInitialMode);
  const theme = useMemo(() => buildTheme(mode), [mode]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", mode === "dark" ? "#181a17" : "#f3f1ec");
  }, [mode]);

  const toggleTheme = () => {
    setMode((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App themeMode={mode} onToggleTheme={toggleTheme} />
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
