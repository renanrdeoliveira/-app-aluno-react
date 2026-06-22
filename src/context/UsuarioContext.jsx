import { createContext, useContext, useState } from "react";

const UsuarioContext = createContext();

export function UsuarioProvider({ children }) {
  const [usuariosCadastrados, setUsuariosCadastrados] = useState([]);
  const [usuario, setUsuario] = useState(null);

  function cadastrar(novoUsuario) {
    setUsuariosCadastrados((listaAtual) => [...listaAtual, novoUsuario]);
  }

  function login(email, senha) {
    const encontrado = usuariosCadastrados.find(
      (u) => u.email === email && u.senha === senha
    );

    if (!encontrado) {
      return { sucesso: false, mensagem: "E-mail ou senha incorretos. Verifique seus dados ou cadastre-se." };
    }

    setUsuario(encontrado);
    return { sucesso: true };
  }

  function logout() {
    setUsuario(null);
  }

  return (
    <UsuarioContext.Provider value={{ usuario, cadastrar, login, logout }}>
      {children}
    </UsuarioContext.Provider>
  );
}

export function useUsuario() {
  return useContext(UsuarioContext);
}