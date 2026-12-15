import axios from "axios";

const TOKEN_KEY = "token";
const USER_KEY = "usuario";

/* ---------- Manejo del JWT en LocalStorage ---------- */
export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  getUsuario: () => JSON.parse(localStorage.getItem(USER_KEY) || "null"),
  save: ({ token, username, nombre }) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify({ username, nombre }));
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};

/* ---------- Cliente Axios ---------- */
const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Agrega "Authorization: Bearer <token>" a cada petición
http.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si el token expiró o no es válido (401), se cierra la sesión
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const esLogin = error.config?.url?.includes("/login");
    if (error.response?.status === 401 && !esLogin) {
      tokenStorage.clear();
      window.dispatchEvent(new Event("sesion-expirada"));
    }
    return Promise.reject(error);
  }
);

/* Convierte la respuesta de error del backend en un texto legible */
export function mensajeDeError(error) {
  const data = error.response?.data;
  if (data?.errores) return Object.values(data.errores).join(". ");
  if (data?.mensaje) return data.mensaje;
  if (error.response?.status === 401) return "Usuario o contraseña incorrectos";
  if (!error.response) return "No se pudo conectar con el servidor";
  return "Ocurrió un error inesperado";
}

export default http;
