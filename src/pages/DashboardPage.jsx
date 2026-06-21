import { useUsuario } from "../context/UsuarioContext";
import Sidebar from "../components/Sidebar";

function DashboardPage() {
  const { usuario } = useUsuario();

  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>Olá, {usuario?.nome}!</h1>
        <p>Bem-vindo ao seu painel acadêmico.</p>

        <div className="cards">
          <div className="card">
            <h2>Disciplinas</h2>
            <p>Acompanhe suas disciplinas e conteúdos.</p>
          </div>
          <div className="card">
            <h2>Perfil</h2>
            <p>Veja e atualize seus dados pessoais.</p>
          </div>
          <div className="card">
            <h2>TutorIA</h2>
            <p>Converse com a tutora inteligente.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;