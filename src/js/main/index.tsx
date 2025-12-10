import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "sonner";
import { initBolt } from "../lib/utils/bolt";
import { App } from "./main";
import "./main.css";

initBolt();

ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
  <React.StrictMode>
    <Toaster />
    <App />
  </React.StrictMode>
);
