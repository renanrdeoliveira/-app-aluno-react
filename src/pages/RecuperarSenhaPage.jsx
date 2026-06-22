import { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";

function RecuperarSenhaPage() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!email) {
      setErro("Informe seu e-mail para continuar.");
      return;
    }

    const emailValido = email.includes("@") && (email.endsWith(".com") || email.endsWith(".com.br"));

    if (!emailValido) {
      setErro("Informe um e-mail válido (ex: nome@email.com).");
      return;
    }

    setErro("");
    setEnviado(true);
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
          <h1>Recuperar senha</h1>
          <p>Informe seu e-mail para receber as instruções de recuperação.</p>

          <form onSubmit={handleSubmit}>
            <InputField
              label="Endereço de e-mail"
              id="email"
              name="email"
              placeholder="user@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={erro}
            />
            <Button type="submit">Enviar instruções</Button>
          </form>

          {enviado && <p>Verifique seu e-mail para continuar a recuperação.</p>}
        </div>
      </main>
    </div>
  );
}

export default RecuperarSenhaPage;