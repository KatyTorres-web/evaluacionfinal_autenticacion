import { useEffect, useState } from "react";
import LoginPage from "./pages/LoginPage";
import EstudiantesPage from "./pages/EstudiantesPage";
import { tokenStorage } from "./api/http";
import { logout } from "./services/authService";

/* Si hay token en LocalStorage se muestra el CRUD; si no, el login */
export default function App() {
  const [usuario, setUsuario] = useState(() => (tokenStorage.get() ? tokenStorage.getUsuario() : null));

  useEffect(() => {
    const expirar = () => setUsuario(null);
    window.addEventListener("sesion-expirada", expirar);
    return () => window.removeEventListener("sesion-expirada", expirar);
  }, []);

  const salir = () => {
    logout();
    setUsuario(null);
  };

  return usuario
    ? <EstudiantesPage usuario={usuario} onLogout={salir} />
    : <LoginPage onLogin={(datos) => setUsuario({ username: datos.username, nombre: datos.nombre })} />;
}
