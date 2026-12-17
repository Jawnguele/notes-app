import { createContext, useContext, useEffect, useState } from "react";
import { api, getToken, getWithRetry, setToken } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // After a refresh the token is still here, so ask the server whose it is.
  useEffect(() => {
    if (!getToken()) return;
    getWithRetry("/auth/me")
      .then((res) => setUser(res.data))
      .catch((err) => err.response?.status === 401 && setToken(null));
  }, []);

  async function login(details) {
    const { data } = await api.post("/auth/login", details);
    setToken(data.token);
    const me = await api.get("/auth/me");
    setUser(me.data);
  }
  async function register(details) {
    await api.post("/auth/register", details);
    await login(details);
  }
  function logout() {
    setToken(null);
    setUser(null);
  }
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
