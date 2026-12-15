import Icon from "./Icon";

export default function Navbar({ usuario, onLogout }) {
  return (
    <header className="navbar">
      <div className="brand"><Icon name="graduation" size={22} /> Gestión de Estudiantes</div>
      <div className="navbar-user">
        <span className="hide-sm">Hola, <strong>{usuario?.nombre || usuario?.username}</strong></span>
        <button className="btn btn-ghost btn-sm" onClick={onLogout}><Icon name="logout" /> Salir</button>
      </div>
    </header>
  );
}
