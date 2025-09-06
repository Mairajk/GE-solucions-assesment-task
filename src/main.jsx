/**
 * Entry point for the React application.
 * Wraps App with RoleProvider for global context and StrictMode for highlighting potential problems.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RoleProvider } from "./contexts/role/RoleContext.jsx"; // Import the RoleProvider

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RoleProvider>
      <App />
    </RoleProvider>
  </StrictMode>
);
