import React from "react";
import ReactDOM from "react-dom/client";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App.jsx";
import "./index.css";
import "hover.css/css/hover-min.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#d56b4b", contrastText: "#fffaf6" },
    background: { default: "#f3f1ec", paper: "#f3f1ec" },
    text: { primary: "#252922", secondary: "#72766d" },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 14 },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
