import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "./pages/Analytics";
import { AppLayout } from "./components/layout/AppLayout";
import { Dashboard } from "./pages/Dashboard";
import { Experiments } from "./pages/Experiments";
import { ExperimentDetails } from "./pages/ExperimentDetails";
import { Monitoring } from "./pages/Monitoring";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/experiments" element={<Experiments />} />
          <Route path="/experiments/:id" element={<ExperimentDetails />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

