import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

function CadastroPage() {
  const [cpf, setCpf] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!cpf) {
      setErro("Informe seu CPF para continuar.");
      return;
    }

    setErro("");
    navigate("/cadastro/dados");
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
          <p>Passo 1 de 2. Por favor, insira seu CPF para prosseguir.</p>

          <form onSubmit={handleSubmit}>
            <InputField
              label="CPF"
              id="cpf"
              name="cpf"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              error={erro}
            />
            <Button type="submit">Prosseguir</Button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CadastroPage;