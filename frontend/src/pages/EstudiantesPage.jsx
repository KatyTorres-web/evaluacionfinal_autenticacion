import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import EstudianteForm from "../components/EstudianteForm";
import EstudianteTable from "../components/EstudianteTable";
import Icon from "../components/Icon";
import { mensajeDeError } from "../api/http";
import {
  actualizarEstudiante, crearEstudiante, eliminarEstudiante, listarEstudiantes,
} from "../services/estudianteService";

/* Pregunta 5: pantalla principal que consume la API protegida con JWT */
export default function EstudiantesPage({ usuario, onLogout }) {
  const [estudiantes, setEstudiantes] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null); // { tipo: "ok" | "error", texto }
  const [filtro, setFiltro] = useState("");

  const cargar = async () => {
    setCargando(true);
    try {
      setEstudiantes(await listarEstudiantes());
    } catch (err) {
      setAviso({ tipo: "error", texto: mensajeDeError(err) });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 3500);
    return () => clearTimeout(t);
  }, [aviso]);

  const guardar = async (datos) => {
    setGuardando(true);
    try {
      const { id, ...cuerpo } = datos;
      if (seleccionado) {
        await actualizarEstudiante(seleccionado.id, cuerpo);
        setAviso({ tipo: "ok", texto: "Estudiante actualizado correctamente" });
        setSeleccionado(null);
      } else {
        await crearEstudiante(cuerpo);
        setAviso({ tipo: "ok", texto: "Estudiante registrado correctamente" });
      }
      await cargar();
      return true;
    } catch (err) {
      setAviso({ tipo: "error", texto: mensajeDeError(err) });
      return false;
    } finally {
      setGuardando(false);
    }
  };

  const eliminar = async (estudiante) => {
    if (!window.confirm(`¿Eliminar a ${estudiante.nombres} ${estudiante.apellidos}?`)) return;
    try {
      await eliminarEstudiante(estudiante.id);
      if (seleccionado?.id === estudiante.id) setSeleccionado(null);
      setAviso({ tipo: "ok", texto: "Estudiante eliminado" });
      await cargar();
    } catch (err) {
      setAviso({ tipo: "error", texto: mensajeDeError(err) });
    }
  };

  const filtrados = useMemo(() => {
    const t = filtro.trim().toLowerCase();
    if (!t) return estudiantes;
    return estudiantes.filter((e) =>
      [e.codigo, e.dni, e.nombres, e.apellidos, e.carreraProfesional].join(" ").toLowerCase().includes(t));
  }, [estudiantes, filtro]);

  return (
    <>
      <Navbar usuario={usuario} onLogout={onLogout} />
      <main className="container">
        {aviso && <div className={`alert ${aviso.tipo === "ok" ? "alert-ok" : "alert-error"} toast`}>{aviso.texto}</div>}

        <div className="layout">
          <EstudianteForm
            estudiante={seleccionado}
            onGuardar={guardar}
            onCancelar={() => setSeleccionado(null)}
            guardando={guardando}
          />

          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Estudiantes <span className="count">{estudiantes.length}</span></h2>
              <div className="input-icon search">
                <Icon name="search" />
                <input placeholder="Buscar por código, DNI, nombre..." value={filtro}
                       onChange={(e) => setFiltro(e.target.value)} />
              </div>
            </div>
            <EstudianteTable
              estudiantes={filtrados}
              cargando={cargando}
              onEditar={(e) => { setSeleccionado(e); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              onEliminar={eliminar}
            />
          </section>
        </div>
      </main>
    </>
  );
}
