import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:8000`;

export const api = axios.create({
  baseURL: API_BASE_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("water_ai_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function saveSession(data) {
  localStorage.setItem("water_ai_token", data.access_token);
  localStorage.setItem("water_ai_user", JSON.stringify(data.user));
}

export function clearSession() {
  localStorage.removeItem("water_ai_token");
  localStorage.removeItem("water_ai_user");
}

export function getStoredUser() {
  const raw = localStorage.getItem("water_ai_user");
  return raw ? JSON.parse(raw) : null;
}

export const authApi = {
  login: (payload) => api.post("/auth/login", payload),
  register: (payload) => api.post("/auth/register", payload),
  me: () => api.get("/me")
};

export const analysisApi = {
  predict: (file, prompt) => {
    const formData = new FormData();
    formData.append("file", file);
    if (prompt) formData.append("prompt", prompt);
    return api.post("/predict", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
  },
  history: () => api.get("/history"),
  stats: () => api.get("/stats")
};
