import { useState, useEffect } from "react";
import { useUsuario } from "../context/UsuarioContext";
import Sidebar from "../components/Sidebar";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { buscarRespostaTutorIA } from "../services/tutorIAService";

function TutorIAPage() {
  const { usuario } = useUsuario();
  const [usuarioGithub, setUsuarioGithub] = useState("lucasbeskow");
  const [pergunta, setPergunta] = useState("Quem é o professor da disciplina de Front-end?");
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarDados(usuarioBuscado) {
    try {
      setCarregando(true);
      setErro("");
      setDados(null);
      const resultado = await buscarRespostaTutorIA(usuarioBuscado);
      setDados(resultado);
    } catch (erroCapturado) {
      setErro(erroCapturado.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados(usuarioGithub);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    carregarDados(usuarioGithub);
  }

  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>TutorIA</h1>
        <p>Converse com sua tutora inteligente, que busca informações em tempo real.</p>

        <form onSubmit={handleSubmit} className="form-tutoria">
          <InputField
            label="Usuário do GitHub a consultar"
            id="usuarioGithub"
            name="usuarioGithub"
            placeholder="ex: lucasbeskow"
            value={usuarioGithub}
            onChange={(e) => setUsuarioGithub(e.target.value)}
          />
          <Button type="submit">Buscar</Button>
        </form>

        <div className="chat">
          <div className="mensagem mensagem-usuario">
            <div className="avatar avatar-pequeno">{usuario?.nome?.[0]}</div>
            <div className="balao">
              <strong>{usuario?.nome}</strong>
              <p>{pergunta}</p>
            </div>
          </div>

          <div className="mensagem mensagem-ia">
            <div className="avatar avatar-pequeno avatar-ia">IA</div>
            <div className="balao">
              <strong>Tutor IA</strong>

              {carregando && <p>Consultando informações...</p>}

              {erro && <p className="erro">{erro}</p>}

         {dados && !carregando && (
                <div className="resposta-tutoria">
                  <p>
                    Encontrei as informações de {dados.name || dados.login} no GitHub.
                    {dados.bio ? ` Bio: ${dados.bio}` : ""}
                  </p>
                  <ul className="lista-info-github">
                    <li>
                      Repositórios públicos: <strong>{dados.public_repos}</strong>
                    </li>
                    <li>
                      Seguidores: <strong>{dados.followers}</strong>  Seguindo: <strong>{dados.following}</strong>
                    </li>
                    {dados.location && (
                      <li>Localização: <strong>{dados.location}</strong></li>
                    )}
                    {dados.company && (
                      <li>Empresa: <strong>{dados.company}</strong></li>
                    )}
                    <li>
                      Conta criada em: <strong>{new Date(dados.created_at).toLocaleDateString("pt-BR")}</strong>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TutorIAPage;