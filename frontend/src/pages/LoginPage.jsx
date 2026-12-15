import { useState } from "react";
import Icon from "../components/Icon";
import { login, register } from "../services/authService";
import { mensajeDeError } from "../api/http";

/* Pregunta 4: pantalla de inicio de sesión (con opción de crear cuenta) */
export default function LoginPage({ onLogin }) {
  const [modo, setModo] = useState("login"); // "login" | "registro"
  const [form, setForm] = useState({ username: "", password: "", nombre: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);
    try {
      const usuario = modo === "login"
        ? await login(form.username, form.password)
        : await register(form.username, form.password, form.nombre);
      onLogin(usuario);
    } catch (err) {
      setError(mensajeDeError(err));
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="login">
      <section className="login-card">
        <div className="login-logo"><Icon name="graduation" size={30} /></div>
        <h1>Gestión de Estudiantes</h1>
        <p className="muted">
          {modo === "login" ? "Inicia sesión para continuar" : "Crea tu cuenta de usuario"}
        </p>

        <form onSubmit={enviar} className="stack">
          {modo === "registro" && (
            <label className="field">
              <span>Nombre completo</span>
              <input name="nombre" value={form.nombre} onChange={cambiar} required />
            </label>
          )}
          <label className="field">
            <span>Usuario</span>
            <div className="input-icon">
              <Icon name="user" />
              <input name="username" value={form.username} onChange={cambiar} autoComplete="username" required />
            </div>
          </label>
          <label className="field">
            <span>Contraseña</span>
            <div className="input-icon">
              <Icon name="lock" />
              <input type="password" name="password" value={form.password} onChange={cambiar}
                     autoComplete={modo === "login" ? "current-password" : "new-password"}
                     minLength={modo === "registro" ? 6 : undefined} required />
            </div>
          </label>

          {error && <div className="alert alert-error">{error}</div>}

          <button className="btn btn-primary btn-block" disabled={cargando}>
            {cargando ? "Procesando..." : modo === "login" ? "Ingresar" : "Crear cuenta"}
          </button>
        </form>

        <button type="button" className="link" onClick={() => { setModo(modo === "login" ? "registro" : "login"); setError(""); }}>
          {modo === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
        </button>
      </section>
    </main>
  );
}
