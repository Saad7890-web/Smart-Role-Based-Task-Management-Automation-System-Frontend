import { createContext, useEffect, useState } from "react";
import api from "../api/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userJson = localStorage.getItem("user");
    if (token && userJson) setUser(JSON.parse(userJson));
    setLoading(false);
  }, []);

  const login = async ({ email, password }) => {
    const res = await api.post("/login", { email, password });
    const token = res.data.token;
    localStorage.setItem("token", token);

    const payload = JSON.parse(atob(token.split(".")[1]));
    const userObj = {
      id: payload.id,
      username: payload.username,
      role_id: payload.role_id,
      role_name: payload.role_name || null,
    };
    localStorage.setItem("user", JSON.stringify(userObj));
    setUser(userObj);
    return userObj;
  };

  const signup = async (payload) => {
    await api.post("/signup", payload);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
