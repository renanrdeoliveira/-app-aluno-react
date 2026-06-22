import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUsuario } from "../context/UsuarioContext";
import InputField from "../components/InputField";
import Button from "../components/Button";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useUsuario();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !senha) {
      setErro("Preencha e-mail e senha para continuar.");
      return;
    }

    const emailValido = email.includes("@") && (email.endsWith(".com") || email.endsWith(".com.br"));

    if (!emailValido) {
      setErro("Informe um e-mail válido (ex: nome@email.com).");
      return;
    }

    const resultado = login(email, senha);

    if (!resultado.sucesso) {
      setErro(resultado.mensagem);
      return;
    }

    setErro("");
    navigate("/dashboard");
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
          <h1>Bem-vindo de volta</h1>
          <p>Por favor, insira suas credenciais para acessar seu painel acadêmico</p>

          <form onSubmit={handleSubmit}>
            <InputField
              label="Endereço de e-mail"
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
            <p><Link to="/recuperar-senha">Esqueceu sua senha?</Link></p>
            <Button type="submit">Entrar</Button>
          </form>

          <p className="registro">
            Não tem conta? <Link to="/cadastro">Registre-se agora</Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;