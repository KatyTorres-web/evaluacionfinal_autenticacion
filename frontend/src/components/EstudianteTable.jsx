import Icon from "./Icon";

/* Pregunta 4: tabla de estudiantes con opciones de editar y eliminar */
export default function EstudianteTable({ estudiantes, onEditar, onEliminar, cargando }) {
  if (cargando) return <p className="empty">Cargando estudiantes...</p>;
  if (estudiantes.length === 0) return <p className="empty">No hay estudiantes registrados.</p>;

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Código</th>
            <th>DNI</th>
            <th>Apellidos y nombres</th>
            <th>Correo electrónico</th>
            <th>Carrera profesional</th>
            <th className="col-acciones">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((e) => (
            <tr key={e.id}>
              <td data-label="Código">{e.codigo}</td>
              <td data-label="DNI">{e.dni}</td>
              <td data-label="Estudiante"><strong>{e.apellidos}</strong>, {e.nombres}</td>
              <td data-label="Correo">{e.correoElectronico}</td>
              <td data-label="Carrera"><span className="badge">{e.carreraProfesional}</span></td>
              <td className="col-acciones">
                <button className="btn-icon" title="Editar" onClick={() => onEditar(e)}><Icon name="edit" /></button>
                <button className="btn-icon danger" title="Eliminar" onClick={() => onEliminar(e)}><Icon name="trash" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
