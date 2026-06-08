import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Catalogo from "./pages/Catalogo";
import Admin from "./pages/Admin";
import MeusEmprestimos from "./pages/MeusEmprestimos";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/cadastro" element={<Cadastro />} />
  <Route path="/catalogo" element={<Catalogo />} />
  <Route path="/admin" element={<Admin />} />
  <Route path="/meus-emprestimos" element={<MeusEmprestimos />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;