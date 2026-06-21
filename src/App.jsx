import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UsuarioProvider } from "./context/UsuarioContext";
import LoginPage from "./pages/LoginPage";
import RecuperarSenhaPage from "./pages/RecuperarSenhaPage";
import NovaSenhaPage from "./pages/NovaSenhaPage";
import CadastroPage from "./pages/CadastroPage";
import CadastroDadosPage from "./pages/CadastroDadosPage";
import DashboardPage from "./pages/DashboardPage";
import DisciplinasPage from "./pages/DisciplinasPage";
import PerfilPage from "./pages/PerfilPage";
import TutorIAPage from "./pages/TutorIAPage";

function App() {
  return (
    <UsuarioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/recuperar-senha" element={<RecuperarSenhaPage />} />
          <Route path="/nova-senha" element={<NovaSenhaPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route path="/cadastro/dados" element={<CadastroDadosPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/disciplinas" element={<DisciplinasPage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/tutoria" element={<TutorIAPage />} />
        </Routes>
      </BrowserRouter>
    </UsuarioProvider>
  );
}

export default App;