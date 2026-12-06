import { createRoot } from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./auth";
import { StoreProvider } from "./store";
import "./index.css";
import "./theme.css";

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <StoreProvider>
      <App />
    </StoreProvider>
  </AuthProvider>
);
