import { Routes, Route } from "react-router-dom";

import FormPage from "./routes/FormPage";
import ConfirmationPage from "./routes/ConfirmationPage";
import NotFoundPage from "./routes/NotFoundPage";

function App() {
  return (
    <div className="min-h-screen">

      <Routes>

        {/* Default page = Form */}
        <Route path="/" element={<FormPage />} />

        {/* Confirmation */}
        <Route path="/confirmation" element={<ConfirmationPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>

    </div>
  );
}

export default App;
