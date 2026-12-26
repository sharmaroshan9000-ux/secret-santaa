
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import Draw from "./pages/Draw";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function Home() {
  return (
    <div>
      <h1>🎅 Secret Santa</h1>
      <p>Welcome to our Secret Santa website!</p>

      <a href="/login">Go to Login</a>
      <br />
      <a href="/register">Go to Registration</a>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/draw"
          element={
            <ProtectedRoute allowedRole="participant">
              <Draw />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
