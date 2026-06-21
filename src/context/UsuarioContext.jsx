import { createContext, useContext, useState } from "react";

const UsuarioContext = createContext();

export function UsuarioProvider({ children }) {
  const [usuario, setUsuario] = useState({
    nome: "Aluno Teste",
    email: "aluno@email.com",
  });

  function login(dadosUsuario) {
    setUsuario(dadosUsuario);
  }

  function logout() {
    setUsuario(null);
  }

  return (
    <UsuarioContext.Provider value={{ usuario, login, logout }}>
      {children}
    </UsuarioContext.Provider>
  );
}

export function useUsuario() {
  return useContext(UsuarioContext);
}