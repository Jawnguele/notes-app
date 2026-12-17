import axios from "axios";

const TIMEOUT_MS = 15_000;
const MAX_TRIES = 3;
const RETRY_DELAY_MS = 1_000;
const TOKEN_KEY = "notes-token";

if (!import.meta.env.VITE_API_URL) {
  throw new Error("VITE_API_URL is not set. Copy .env.example to .env.local, or set it on Vercel.");
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: TIMEOUT_MS,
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

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Only for reading. Sending a POST twice could save the same thing twice.
export async function getWithRetry(path, options) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await api.get(path, options);
    } catch (err) {
      const worthRetrying = !err.response || err.response.status >= 500;
      if (axios.isCancel(err) || !worthRetrying || attempt === MAX_TRIES) throw err;
      await wait(RETRY_DELAY_MS * attempt);
    }
  }
}
