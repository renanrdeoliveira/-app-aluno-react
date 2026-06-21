import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

function CadastroDadosPage() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome || !telefone || !email || !senha) {
      setErro("Preencha todos os campos para finalizar o cadastro.");
      return;
    }

    if (!email.includes("@")) {
      setErro("Informe um e-mail válido.");
      return;
    }

    setErro("");
    navigate("/");
  }

  return (
    <div className="container">
      <aside>
        <p>
          Educação não é aprendizado de fatos, mas o treinamento da mente para pensar.
          <span>Albert Einstein</span>
        </p>
      </aside>
      <main>
        <div className="cadastro">
          <h1>Cadastre-se</h1>
          <p>Passo 2 de 2. Por favor, insira os dados para finalizar.</p>

          <form onSubmit={handleSubmit}>
            <InputField
              label="Nome"
              id="nome"
              name="nome"
              placeholder="Digite seu nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
            <InputField
              label="Telefone"
              id="telefone"
              name="telefone"
              placeholder="(99) 99999-9999"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />
            <InputField
              label="E-mail"
              id="email"
              name="email"
              placeholder="user@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Senha"
              id="senha"
              name="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              error={erro}
            />
            <Button type="submit">Cadastrar</Button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CadastroDadosPage;