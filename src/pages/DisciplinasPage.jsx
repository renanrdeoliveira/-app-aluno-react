import Sidebar from "../components/Sidebar";

const disciplinas = [
  { id: 1, nome: "Front-end", professor: "Lucas Beskow Vergara", periodo: "5ª fase" },
  { id: 2, nome: "Banco de Dados", professor: "Professor Exemplo", periodo: "5ª fase" },
  { id: 3, nome: "Engenharia de Software", professor: "Professor Exemplo", periodo: "5ª fase" },
  { id: 4, nome: "Programação Orientada a Objetos", professor: "Professor Exemplo", periodo: "5ª fase" },
];

function DisciplinasPage() {
  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <h1>Disciplinas</h1>
        <p>Veja abaixo as disciplinas do seu semestre.</p>

        <div className="cards">
          {disciplinas.map((disciplina) => (
            <div className="card" key={disciplina.id}>
              <h2>{disciplina.nome}</h2>
              <p>Professor: {disciplina.professor}</p>
              <p>{disciplina.periodo}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default DisciplinasPage;