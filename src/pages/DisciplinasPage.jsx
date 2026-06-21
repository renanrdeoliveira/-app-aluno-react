import Sidebar from "../components/Sidebar";

const disciplinasEmCurso = [
  { id: 1, nome: "Front-end", professor: "Prof. Lucas Beskow Vergara", status: "EM CURSO", progresso: 65 },
  { id: 2, nome: "Banco de Dados II", professor: "Prof. Cris", status: "EM CURSO", progresso: 50 },
  { id: 3, nome: "Criatividade e Inovação", professor: "Prof. Gustavo", status: "EM CURSO", progresso: 40 },
  { id: 4, nome: "Estatística Aplicada", professor: "Prof. Leandro", status: "EM CURSO", progresso: 30 },
];

const disciplinasProximoSemestre = [
  { id: 5, nome: "Back-end", professor: "A definir", status: "PRÓXIMO SEMESTRE", progresso: 0 },
  { id: 6, nome: "Arquitetura de Software", professor: "A definir", status: "PRÓXIMO SEMESTRE", progresso: 0 },
  { id: 7, nome: "Desenvolvimento de Jogos", professor: "A definir", status: "PRÓXIMO SEMESTRE", progresso: 0 },
  { id: 8, nome: "Machine Learning", professor: "A definir", status: "PRÓXIMO SEMESTRE", progresso: 0 },
  { id: 9, nome: "Projeto Integrador: Sistema Web", professor: "A definir", status: "PRÓXIMO SEMESTRE", progresso: 0 },
];

const todasDisciplinas = [...disciplinasEmCurso, ...disciplinasProximoSemestre];

function DisciplinasPage() {
return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>Minhas Disciplinas</h1>

        <h2 className="titulo-secao">Em Curso</h2>
        <div className="cards">
          {disciplinasEmCurso.map((disciplina) => (
            <div className="card card-disciplina" key={disciplina.id}>
              <div className="card-disciplina-topo">
                <h2>{disciplina.nome}</h2>
                <span className="status status-ativo">{disciplina.status}</span>
              </div>
              <p>{disciplina.professor}</p>

              <div className="progresso-linha">
                <span>Progresso</span>
                <span>{disciplina.progresso}%</span>
              </div>
              <div className="barra-progresso">
                <div
                  className="barra-progresso-preenchida"
                  style={{ width: `${disciplina.progresso}%` }}
                ></div>
              </div>

              <button className="botao">Acessar Disciplina</button>
            </div>
          ))}
        </div>

        <h2 className="titulo-secao">Próximo Semestre</h2>
        <div className="cards">
          {disciplinasProximoSemestre.map((disciplina) => (
            <div className="card card-disciplina" key={disciplina.id}>
              <div className="card-disciplina-topo">
                <h2>{disciplina.nome}</h2>
                <span className="status status-inativo">{disciplina.status}</span>
              </div>
              <p>{disciplina.professor}</p>

              <div className="progresso-linha">
                <span>Disponibilidade</span>
                <span>{disciplina.progresso}%</span>
              </div>
              <div className="barra-progresso">
                <div
                  className="barra-progresso-preenchida"
                  style={{ width: `${disciplina.progresso}%` }}
                ></div>
              </div>

              <button className="botao">Acessar Disciplina</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default DisciplinasPage;