import axios from "axios";

const TOKEN_KEY = "notes-token";

if (!import.meta.env.VITE_API_URL) {
  throw new Error("VITE_API_URL is not set. Copy .env.example to .env.local, or set it on Vercel.");
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// Adds the token to every request, so no component has to remember it.
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
