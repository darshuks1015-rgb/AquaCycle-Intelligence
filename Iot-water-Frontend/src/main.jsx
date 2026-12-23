import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./index.css";
import App from "./App";

const Router = import.meta.env.MODE === "demo" ? HashRouter : BrowserRouter;
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Router>
        <App />
        {import.meta.env.MODE === "demo" && <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:99999,background:"#083344",color:"white",textAlign:"center",fontSize:13,pointerEvents:"none"}}>Demo · Simulated readings · AI and alerts offline</div>}
      </Router>
    </QueryClientProvider>
  </StrictMode>
);