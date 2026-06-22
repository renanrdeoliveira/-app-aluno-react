import { NavLink, useNavigate } from "react-router-dom";
import { useUsuario } from "../context/UsuarioContext";

function Sidebar() {
  const { usuario, logout } = useUsuario();
  const navigate = useNavigate();

  function handleSair() {
    logout();
    navigate("/");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-usuario">
        <p>Olá,</p>
        <strong>{usuario?.nome}</strong>
      </div>

      <nav>
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "ativo" : "")}>
          Dashboard
        </NavLink>
        <NavLink to="/disciplinas" className={({ isActive }) => (isActive ? "ativo" : "")}>
          Disciplinas
        </NavLink>
        <NavLink to="/perfil" className={({ isActive }) => (isActive ? "ativo" : "")}>
          Perfil
        </NavLink>
        <NavLink to="/tutoria" className={({ isActive }) => (isActive ? "ativo" : "")}>
          TutorIA
        </NavLink>
      </nav>

      <button className="botao-sair" onClick={handleSair}>
        Sair
      </button>
    </aside>
  );
}

export default Sidebar;