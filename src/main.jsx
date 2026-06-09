import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { BookingProvider } from "./context/BookingContext";
import { LeadProvider } from "./context/LeadContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <LeadProvider>
  <BookingProvider>
    <App />
  </BookingProvider>
</LeadProvider>
    </BrowserRouter>
  </React.StrictMode>
);