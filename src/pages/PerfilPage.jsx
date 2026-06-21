import { useState } from "react";
import { useUsuario } from "../context/UsuarioContext";
import Sidebar from "../components/Sidebar";

function iniciais(nome) {
  if (!nome) return "";
  const partes = nome.trim().split(" ");
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function PerfilPage() {
  const { usuario } = useUsuario();
  const [abaAtiva, setAbaAtiva] = useState("dados");

  return (
    <div className="app-interno">
      <Sidebar />

      <main className="conteudo">
        <div className="perfil-cabecalho">
          <div className="avatar">{iniciais(usuario?.nome)}</div>
          <div>
            <h1>{usuario?.nome}</h1>
            <p>Engenharia de Software • 3ª fase</p>
          </div>
        </div>

        <div className="abas">
          <button
            className={abaAtiva === "dados" ? "aba ativa" : "aba"}
            onClick={() => setAbaAtiva("dados")}
          >
            Dados Pessoais
          </button>
          <button
            className={abaAtiva === "config" ? "aba ativa" : "aba"}
            onClick={() => setAbaAtiva("config")}
          >
            Configurações
          </button>
          <button
            className={abaAtiva === "seguranca" ? "aba ativa" : "aba"}
            onClick={() => setAbaAtiva("seguranca")}
          >
            Segurança
          </button>
        </div>

        {abaAtiva === "dados" && (
          <div className="tabela-dados">
            <div className="linha-dado">
              <span>Nome Completo</span>
              <strong>{usuario?.nome}</strong>
            </div>
            <div className="linha-dado">
              <span>Endereço de E-mail</span>
              <strong>{usuario?.email}</strong>
            </div>
            <div className="linha-dado">
              <span>Matrícula / CPF</span>
              <strong>***.***.***-89</strong>
            </div>
            <div className="linha-dado">
              <span>Número de Telefone</span>
              <strong>Não fornecido</strong>
            </div>
          </div>
        )}

        {abaAtiva === "config" && (
          <div className="tabela-dados">
            <p>Configurações da conta em breve.</p>
          </div>
        )}

        {abaAtiva === "seguranca" && (
          <div className="tabela-dados">
            <p>Opções de segurança em breve.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default PerfilPage;