import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { buscarRespostaTutorIA } from "../services/tutorIAService";

function TutorIAPage() {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        setCarregando(true);
        setErro("");
        const resultado = await buscarRespostaTutorIA("lucasbeskow");
        setDados(resultado);
      } catch (erroCapturado) {
        setErro(erroCapturado.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>TutorIA</h1>
        <p>Sua tutora inteligente, pronta para ajudar.</p>

        <div className="card">
          {carregando && <p>Carregando resposta da TutorIA...</p>}

          {erro && <p className="erro">{erro}</p>}

          {dados && !carregando && (
            <div>
              <p>Olá! Encontrei algumas informações para você:</p>
              <p><strong>Usuário de referência:</strong> {dados.login}</p>
              <p><strong>Nome:</strong> {dados.name}</p>
              <p><strong>Repositórios públicos:</strong> {dados.public_repos}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default TutorIAPage;