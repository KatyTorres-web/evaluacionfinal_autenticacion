import http, { tokenStorage } from "../api/http";

export async function login(username, password) {
  const { data } = await http.post("/login", { username, password });
  tokenStorage.save(data);
  return data;
}

export async function register(username, password, nombre) {
  const { data } = await http.post("/register", { username, password, nombre });
  tokenStorage.save(data);
  return data;
}

export function logout() {
  tokenStorage.clear();
}
