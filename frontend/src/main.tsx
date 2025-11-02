// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@context/AuthContext";
import { InvoiceProvider } from "@context/InvoiceContext";
import { PaymentProvider } from "@context/PaymentContext";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <InvoiceProvider>
          <PaymentProvider>
          <App />
          </PaymentProvider>
        </InvoiceProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
