import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";                  // Main App component
import { AuthProvider } from "./context/AuthContext.jsx";  // Auth context

// Mount React to the #root div in index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
