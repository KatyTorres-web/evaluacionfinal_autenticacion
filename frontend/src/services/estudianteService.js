import http from "../api/http";

export const listarEstudiantes = () => http.get("/students").then((r) => r.data);
export const crearEstudiante = (datos) => http.post("/students", datos).then((r) => r.data);
export const actualizarEstudiante = (id, datos) => http.put(`/students/${id}`, datos).then((r) => r.data);
export const eliminarEstudiante = (id) => http.delete(`/students/${id}`);
