import { useUsuario } from "../context/UsuarioContext";
import Sidebar from "../components/Sidebar";

const disciplinasEmProgresso = [
  { id: 1, nome: "Front-end", aula: "Aula 2: Conceitos do desenvolvimento Front-end e Git + Github.", progresso: 65 },
  { id: 2, nome: "Banco de Dados II", aula: "Aula 3: Modelagem relacional.", progresso: 50 },
  { id: 3, nome: "Criatividade e Inovação", aula: "Aula 4: Design Thinking.", progresso: 40 },
  { id: 4, nome: "Estatística Aplicada", aula: "Aula 2: Probabilidade.", progresso: 30 },
];

function saudacaoPorHorario() {
  const hora = new Date().getHours();
  if (hora < 12) return "Bom dia";
  if (hora < 18) return "Boa tarde";
  return "Boa noite";
}

function DashboardPage() {
  const { usuario } = useUsuario();

  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>{saudacaoPorHorario()}, {usuario?.nome}.</h1>
        <p>Bem-vindo de volta à sua sessão de estudo focado. Você tem 2 tarefas para esta semana.</p>

        <div className="lista-progresso">
          {disciplinasEmProgresso.map((disciplina) => (
            <div className="card-progresso" key={disciplina.id}>
              <span className="tag">EM PROGRESSO</span>
              <div className="card-progresso-topo">
                <div>
                  <h2>{disciplina.nome}</h2>
                  <p>{disciplina.aula}</p>
                </div>
                <button className="botao-secundario">Retomar Estudo →</button>
              </div>
              <div className="barra-progresso">
                <div
                  className="barra-progresso-preenchida"
                  style={{ width: `${disciplina.progresso}%` }}
                ></div>
              </div>
              <span className="progresso-texto">{disciplina.progresso}%</span>
            </div>
          ))}
        </div>

        <div className="cards">
          <div className="card">
            <h2>Tempo de Estudo</h2>
            <p className="card-numero">12h 45m</p>
            <p>Esta semana</p>
          </div>
          <div className="card">
            <h2>Tarefas Pendentes</h2>
            <p className="card-numero">2</p>
            <p>Próximo vencimento em 2 dias</p>
          </div>
          <div className="card">
            <h2>Discussões com IA</h2>
            <p className="card-numero">8</p>
            <p>Tópicos ativos</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;