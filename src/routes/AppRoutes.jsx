import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LandingPage } from "../features/landing";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;