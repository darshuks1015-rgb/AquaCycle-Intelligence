import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "@/layouts/DashboardLayout";

import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Analytics from "@/pages/Analytics";
import AIAssistant from "@/pages/AIAssistant";
import Reports from "@/pages/Reports";
// import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <Routes>

      {/* Public Landing Page */}
      <Route path="/" element={import.meta.env.MODE === "demo" ? <Navigate replace to="/dashboard" /> : <Landing />} />
      <Route path="/login" element={import.meta.env.MODE === "demo" ? <Navigate replace to="/dashboard" /> : <Login />} />

      {/* Application */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="ai" element={import.meta.env.MODE === "demo" ? <section className="p-8"><h2 className="text-xl font-semibold">AI Assistant</h2><p>The demo uses simulated readings. Gemini is offline.</p></section> : <AIAssistant />} />
        <Route path="reports" element={<Reports />} />
        {/* <Route path="settings" element={<Settings />} /> */}
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;