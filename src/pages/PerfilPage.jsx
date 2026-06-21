import { useUsuario } from "../context/UsuarioContext";
import Sidebar from "../components/Sidebar";

function PerfilPage() {
  const { usuario } = useUsuario();

  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>Meu perfil</h1>
        <p>Confira seus dados cadastrados.</p>

        <div className="card">
          <p><strong>Nome:</strong> {usuario?.nome}</p>
          <p><strong>E-mail:</strong> {usuario?.email}</p>
        </div>
      </main>
    </div>
  );
}

export default PerfilPage;