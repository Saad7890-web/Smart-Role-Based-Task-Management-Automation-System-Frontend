import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Projects from "./pages/Projects";
import Signup from "./pages/Signup";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/projects"
              element={
                <ProtectedRoute roles={["Admin", "Manager"]}>
                  <Projects />
                </ProtectedRoute>
              }
            />
            <Route
              path="/"
              element={
                <div className="p-6">
                  Welcome — go to{" "}
                  <Link className="text-primary" to="/projects">
                    Projects
                  </Link>
                </div>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
