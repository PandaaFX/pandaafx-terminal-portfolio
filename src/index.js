import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App";
import "./assets/css/terminal.css";
import { IpInfoProvider } from "./contexts/IpInfoContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <IpInfoProvider>
      <App />
    </IpInfoProvider>
  </React.StrictMode>
);
