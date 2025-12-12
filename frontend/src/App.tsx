import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={<Navigate to="/overview" replace />}
        />

        <Route path="/overview" element={<Dashboard />} />
        <Route path="/transactions" element={<Dashboard />} />
        <Route path="/settings" element={<Dashboard />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;