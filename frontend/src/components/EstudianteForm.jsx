import { useEffect, useState } from "react";
import Icon from "./Icon";

const VACIO = { codigo: "", dni: "", nombres: "", apellidos: "", correoElectronico: "", carreraProfesional: "" };

const CARRERAS = [
  "Ingeniería de Sistemas", "Ingeniería Civil", "Ingeniería Industrial", "Ingeniería Eléctrica",
  "Ingeniería Mecánica", "Administración de Empresas", "Contabilidad", "Economía",
  "Medicina Humana", "Enfermería", "Educación", "Arquitectura",
];

/* Pregunta 4: formulario de registro / edición de estudiantes */
export default function EstudianteForm({ estudiante, onGuardar, onCancelar, guardando }) {
  const [form, setForm] = useState(VACIO);
  const editando = Boolean(estudiante);

  useEffect(() => {
    setForm(estudiante ? { ...VACIO, ...estudiante } : VACIO);
  }, [estudiante]);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    const ok = await onGuardar(form);
    if (ok && !editando) setForm(VACIO);
  };

  return (
    <form className="card form-grid" onSubmit={enviar}>
      <h2 className="card-title">
        <Icon name={editando ? "edit" : "plus"} /> {editando ? "Editar estudiante" : "Registrar estudiante"}
      </h2>

      <label className="field">
        <span>Código</span>
        <input name="codigo" value={form.codigo} onChange={cambiar} placeholder="2021100123" maxLength={20} required />
      </label>
      <label className="field">
        <span>DNI</span>
        <input name="dni" value={form.dni} onChange={cambiar} placeholder="8 dígitos"
               inputMode="numeric" pattern="\d{8}" title="El DNI debe tener 8 dígitos" maxLength={8} required />
      </label>
      <label className="field">
        <span>Nombres</span>
        <input name="nombres" value={form.nombres} onChange={cambiar} required />
      </label>
      <label className="field">
        <span>Apellidos</span>
        <input name="apellidos" value={form.apellidos} onChange={cambiar} required />
      </label>
      <label className="field">
        <span>Correo electrónico</span>
        <input type="email" name="correoElectronico" value={form.correoElectronico} onChange={cambiar}
               placeholder="nombre@uncp.edu.pe" required />
      </label>
      <label className="field">
        <span>Carrera profesional</span>
        <select name="carreraProfesional" value={form.carreraProfesional} onChange={cambiar} required>
          <option value="">Seleccione...</option>
          {CARRERAS.map((c) => <option key={c} value={c}>{c}</option>)}
          {form.carreraProfesional && !CARRERAS.includes(form.carreraProfesional) && (
            <option value={form.carreraProfesional}>{form.carreraProfesional}</option>
          )}
        </select>
      </label>

      <div className="form-actions">
        {editando && (
          <button type="button" className="btn btn-ghost" onClick={onCancelar}>
            <Icon name="x" /> Cancelar
          </button>
        )}
        <button className="btn btn-primary" disabled={guardando}>
          <Icon name="save" /> {guardando ? "Guardando..." : editando ? "Actualizar" : "Registrar"}
        </button>
      </div>
    </form>
  );
}
