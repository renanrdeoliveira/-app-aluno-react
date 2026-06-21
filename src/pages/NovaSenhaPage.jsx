import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

function NovaSenhaPage() {
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!senha || !confirmarSenha) {
      setErro("Preencha os dois campos de senha.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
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
          <h1>Nova senha</h1>
          <p>Crie uma nova senha para acessar sua conta.</p>

          <form onSubmit={handleSubmit}>
            <InputField
              label="Nova senha"
              id="senha"
              name="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            <InputField
              label="Confirmar senha"
              id="confirmarSenha"
              name="confirmarSenha"
              type="password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              error={erro}
            />
            <Button type="submit">Salvar nova senha</Button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default NovaSenhaPage;